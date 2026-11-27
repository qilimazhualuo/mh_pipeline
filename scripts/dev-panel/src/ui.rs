use std::sync::Arc;
use std::time::{Duration, Instant};

use crossterm::event::{
    self, Event, KeyCode, KeyEvent, KeyEventKind, KeyModifiers, MouseButton, MouseEvent,
    MouseEventKind,
};
use ratatui::layout::{Constraint, Direction, Layout, Rect};
use ratatui::style::{Color, Modifier, Style};
use ratatui::text::{Line, Span};
use ratatui::widgets::{Block, BorderType, Clear, List, ListItem, Padding, Paragraph};
use ratatui::Frame;
use tui_panel_select::clipboard::copy_to_clipboard;
use tui_panel_select::SelectablePanel;
use unicode_width::UnicodeWidthChar;

use crate::process_util::open_url;
use crate::runtime::{LogEntry, Runtime, ServiceState};

const WHEEL_STEP_LINES: i32 = 3;
const STATUS_FLASH_MS: u64 = 2500;
/// 插在双宽字符后，让「字符下标 ≈ 终端列」骗过 tui-panel-select；复制前剥掉
const GEOMETRY_PAD: char = '\u{200B}';

const ACCENT: Color = Color::Cyan;
const MUTED: Color = Color::DarkGray;
const OK: Color = Color::Green;
const WARN: Color = Color::Yellow;
const BAD: Color = Color::Red;
const LINK: Color = Color::LightBlue;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum LogScope {
    Current,
    All,
}

#[derive(Debug, Clone)]
struct LinkHover {
    row: u16,
    col_from: u16,
    col_to: u16,
    url: String,
}

pub struct App {
    pub runtime: Runtime,
    cursor: usize,
    log_scope: LogScope,
    /// 日志 wrapped 行滚动；None = 贴底跟随
    log_scroll: Option<u16>,
    log_panel: SelectablePanel,
    log_area: Rect,
    log_scroll_now: u16,
    log_content: Arc<str>,
    /// 拖选中：冻结内容与滚动，避免实时日志把选区冲烂
    selecting: bool,
    /// 左键按下坐标；抬起时若几乎没拖且按住 Ctrl，尝试点开 URL
    mouse_press: Option<(u16, u16)>,
    /// Ctrl 悬停在链接上时的高亮
    link_hover: Option<LinkHover>,
    should_quit: bool,
    exit_after_shutdown: bool,
    status_flash: Option<(Instant, String)>,
}

impl App {
    pub fn new(runtime: Runtime) -> Self {
        Self {
            runtime,
            cursor: 0,
            log_scope: LogScope::Current,
            log_scroll: None,
            log_panel: SelectablePanel::new(),
            log_area: Rect::default(),
            log_scroll_now: 0,
            log_content: Arc::from(""),
            selecting: false,
            mouse_press: None,
            link_hover: None,
            should_quit: false,
            exit_after_shutdown: false,
            status_flash: None,
        }
    }

    pub fn should_quit(&self) -> bool {
        self.should_quit
    }

    pub fn tick(&mut self) {
        self.runtime.poll_events();
        if self.exit_after_shutdown && self.runtime.is_shutdown_finished() {
            self.should_quit = true;
        }
        let service_count = self.runtime.services().len();
        if service_count == 0 {
            self.cursor = 0;
        } else if self.cursor >= service_count {
            self.cursor = service_count - 1;
        }
    }

    pub fn request_exit(&mut self) {
        if self.exit_after_shutdown {
            return;
        }
        self.exit_after_shutdown = true;
        self.runtime.request_shutdown();
        if self.runtime.is_shutdown_finished() {
            self.should_quit = true;
        }
    }

    pub fn handle_event(&mut self, event: Event) {
        if self.runtime.is_shutting_down() {
            return;
        }
        match event {
            Event::Key(key_event) if key_event.kind == KeyEventKind::Press => {
                self.handle_key(key_event);
            }
            Event::Mouse(mouse_event) => self.handle_mouse(mouse_event),
            _ => {}
        }
    }

    fn handle_key(&mut self, key: KeyEvent) {
        let ctrl = key.modifiers.contains(KeyModifiers::CONTROL);
        match key.code {
            KeyCode::Char('c') if ctrl => self.request_exit(),
            KeyCode::Char('q') => self.request_exit(),
            KeyCode::Up => self.move_cursor(-1),
            KeyCode::Down => self.move_cursor(1),
            KeyCode::PageUp => self.scroll_logs(-(self.log_viewport_rows() as i32 / 2).max(1)),
            KeyCode::PageDown => self.scroll_logs((self.log_viewport_rows() as i32 / 2).max(1)),
            KeyCode::Home => self.log_scroll = Some(0),
            KeyCode::End | KeyCode::Char('G') => self.log_scroll = None,
            KeyCode::Tab => {
                self.log_scope = match self.log_scope {
                    LogScope::Current => LogScope::All,
                    LogScope::All => LogScope::Current,
                };
                self.log_scroll = None;
                self.log_panel.clear_selection();
            }
            KeyCode::Char(' ') => {
                if let Some(service) = self.runtime.services().get(self.cursor) {
                    let package_name = service.package_name.clone();
                    self.runtime.toggle_selected(&package_name);
                }
            }
            KeyCode::Char('s') => self.runtime.save_selection(),
            KeyCode::Enter | KeyCode::Char('a') => self.runtime.start_all_selected(),
            KeyCode::Delete | KeyCode::Backspace | KeyCode::Char('x') => {
                self.runtime.stop_service(self.cursor);
            }
            KeyCode::Char('r') => self.runtime.start_or_restart_service(self.cursor),
            KeyCode::Char('l') if ctrl => self.clear_logs(),
            KeyCode::Char('c') if !ctrl => self.clear_logs(),
            _ => {}
        }
    }

    fn handle_mouse(&mut self, mouse: MouseEvent) {
        let area = self.log_area;
        let scroll = self.log_scroll_now;
        let ctrl = mouse.modifiers.contains(KeyModifiers::CONTROL);
        let inside = mouse.column >= area.x
            && mouse.column < area.x.saturating_add(area.width)
            && mouse.row >= area.y
            && mouse.row < area.y.saturating_add(area.height);

        match mouse.kind {
            MouseEventKind::ScrollUp => {
                if self.selecting {
                    return;
                }
                if inside || area.width > 0 {
                    self.scroll_logs(-WHEEL_STEP_LINES);
                }
                self.refresh_link_hover(area, scroll, mouse.column, mouse.row, ctrl && inside);
            }
            MouseEventKind::ScrollDown => {
                if self.selecting {
                    return;
                }
                if inside || area.width > 0 {
                    self.scroll_logs(WHEEL_STEP_LINES);
                }
                self.refresh_link_hover(area, scroll, mouse.column, mouse.row, ctrl && inside);
            }
            MouseEventKind::Moved => {
                self.refresh_link_hover(area, scroll, mouse.column, mouse.row, ctrl && inside);
            }
            MouseEventKind::Down(MouseButton::Left) => {
                if inside {
                    self.mouse_press = Some((mouse.column, mouse.row));
                    // Ctrl+点击留给打开链接，别开拖选
                    if ctrl {
                        self.selecting = false;
                        self.log_panel.clear_selection();
                    } else {
                        // 开始拖选时钉死当前视口，别让 live 跟着跳
                        self.log_scroll = Some(scroll);
                        self.selecting = true;
                        self.log_panel
                            .begin_selection(area, scroll, (mouse.column, mouse.row));
                    }
                } else {
                    self.selecting = false;
                    self.mouse_press = None;
                    self.link_hover = None;
                    self.log_panel.clear_selection();
                }
            }
            MouseEventKind::Drag(MouseButton::Left) => {
                if ctrl {
                    return;
                }
                if self.selecting || self.log_panel.has_selection() {
                    self.selecting = true;
                    self.log_panel
                        .extend_selection(area, scroll, (mouse.column, mouse.row));
                }
            }
            MouseEventKind::Up(MouseButton::Left) => {
                let press = self.mouse_press.take();
                let is_click = press
                    .map(|(press_col, press_row)| {
                        press_col.abs_diff(mouse.column) <= 1
                            && press_row.abs_diff(mouse.row) <= 1
                    })
                    .unwrap_or(false);

                if ctrl && is_click && inside {
                    if let Some(hit) =
                        self.url_hit_at_log_point(area, scroll, mouse.column, mouse.row)
                    {
                        if open_url(&hit.url) {
                            self.flash_status(format!("已打开 {}", hit.url));
                        } else {
                            self.flash_status("打开浏览器失败");
                        }
                        self.log_panel.clear_selection();
                        self.selecting = false;
                        return;
                    }
                }

                if self.selecting || self.log_panel.has_selection() {
                    self.log_panel
                        .extend_selection(area, scroll, (mouse.column, mouse.row));
                    if let Some(raw_text) = self.log_panel.selected_text() {
                        let cleaned = strip_geometry_pad(&raw_text);
                        if !cleaned.trim().is_empty() {
                            copy_to_clipboard(&cleaned);
                            self.flash_status("已复制到剪贴板");
                        }
                    }
                }
                self.selecting = false;
                self.refresh_link_hover(area, scroll, mouse.column, mouse.row, ctrl && inside);
            }
            _ => {
                self.refresh_link_hover(area, scroll, mouse.column, mouse.row, ctrl && inside);
            }
        }
    }

    fn refresh_link_hover(
        &mut self,
        area: Rect,
        scroll: u16,
        column: u16,
        row: u16,
        active: bool,
    ) {
        if !active || self.selecting {
            self.link_hover = None;
            return;
        }
        self.link_hover = self.url_hit_at_log_point(area, scroll, column, row);
    }

    fn url_hit_at_log_point(
        &self,
        area: Rect,
        scroll: u16,
        column: u16,
        row: u16,
    ) -> Option<LinkHover> {
        if row < area.y || column < area.x {
            return None;
        }
        let row_index = usize::from(row.saturating_sub(area.y));
        let display_col = usize::from(column.saturating_sub(area.x));
        let rows = self.log_panel.visible_rows(scroll, area.height);
        let row_line = rows.get(row_index)?;
        let line_text = line_to_string(row_line);
        let (col_from, col_to, url) = find_url_hit(&line_text, display_col)?;
        Some(LinkHover {
            row,
            col_from: area.x.saturating_add(col_from as u16),
            col_to: area.x.saturating_add(col_to as u16),
            url,
        })
    }

    fn flash_status(&mut self, message: impl Into<String>) {
        self.status_flash = Some((Instant::now(), message.into()));
    }

    fn clear_logs(&mut self) {
        let index = match self.log_scope {
            LogScope::All => -1,
            LogScope::Current => self.cursor as isize,
        };
        self.runtime.clear_logs(index);
        self.log_panel.clear_selection();
        self.log_scroll = None;
    }

    fn move_cursor(&mut self, delta: isize) {
        let service_count = self.runtime.services().len();
        if service_count == 0 {
            return;
        }
        let next = (self.cursor as isize + delta).clamp(0, service_count as isize - 1) as usize;
        if next != self.cursor {
            self.cursor = next;
            self.log_scroll = None;
            self.log_panel.clear_selection();
        }
    }

    fn log_viewport_rows(&self) -> u16 {
        self.log_area.height.max(1)
    }

    fn scroll_logs(&mut self, delta: i32) {
        let total = self.log_panel.total_rows();
        let viewport = u32::from(self.log_viewport_rows());
        let max_scroll = total.saturating_sub(viewport) as u16;
        if max_scroll == 0 {
            self.log_scroll = None;
            return;
        }
        let base = self.log_scroll.unwrap_or(max_scroll).min(max_scroll);
        let next = (i32::from(base) + delta).clamp(0, i32::from(max_scroll)) as u16;
        self.log_scroll = if next >= max_scroll { None } else { Some(next) };
    }

    fn current_logs(&self) -> &[LogEntry] {
        match self.log_scope {
            LogScope::All => self.runtime.all_logs(),
            LogScope::Current => self.runtime.service_logs(self.cursor),
        }
    }

    fn build_log_text(&self) -> String {
        let logs = self.current_logs();
        if logs.is_empty() {
            return "还没有日志，Space 勾选后按 Enter 启动。".to_string();
        }
        format_logs_plain(logs, self.log_scope, &self.runtime)
    }

    pub fn draw(&mut self, frame: &mut Frame) {
        let area = frame.area();
        let root = Layout::default()
            .direction(Direction::Vertical)
            .constraints([Constraint::Min(10), Constraint::Length(4)])
            .split(area);

        let body = Layout::default()
            .direction(Direction::Horizontal)
            .constraints([
                Constraint::Percentage(38),
                Constraint::Length(1),
                Constraint::Percentage(62),
            ])
            .split(root[0]);

        self.draw_services(frame, body[0]);
        self.draw_logs(frame, body[2]);
        self.draw_footer(frame, root[1]);
    }

    fn panel_block<'a>(title: Line<'a>, bottom: Option<Line<'a>>) -> Block<'a> {
        let mut block = Block::bordered()
            .border_type(BorderType::Rounded)
            .border_style(Style::default().fg(ACCENT))
            .padding(Padding::horizontal(1))
            .title(title);
        if let Some(bottom_title) = bottom {
            block = block.title_bottom(bottom_title);
        }
        block
    }

    fn draw_services(&self, frame: &mut Frame, area: Rect) {
        let selected_count = self.runtime.selected_names().len();
        let running_count = self.runtime.running_count();
        let title = Line::from(vec![
            Span::styled(" 服务 ", Style::default().fg(ACCENT).add_modifier(Modifier::BOLD)),
            Span::styled(
                format!(" {selected_count} 勾 · {running_count} 跑 "),
                Style::default().fg(MUTED),
            ),
        ]);
        let block = Self::panel_block(title, None);
        let inner = block.inner(area);
        frame.render_widget(&block, area);

        let services = self.runtime.services();
        let viewport_rows = inner.height as usize;
        let (list_start, list_end) = visible_window(services.len(), self.cursor, viewport_rows);

        let items: Vec<ListItem> = services[list_start..list_end]
            .iter()
            .enumerate()
            .map(|(offset, service)| {
                let index = list_start + offset;
                let is_cursor = index == self.cursor;
                let is_checked = self.runtime.is_selected(&service.package_name);
                ListItem::new(service_row(service, is_cursor, is_checked))
            })
            .collect();

        let list = List::new(items);
        frame.render_widget(list, inner);
    }

    fn draw_logs(&mut self, frame: &mut Frame, area: Rect) {
        let scope_label = match self.log_scope {
            LogScope::All => "全部".to_string(),
            LogScope::Current => self
                .runtime
                .services()
                .get(self.cursor)
                .map(|service| short_label(&service.label, 28))
                .unwrap_or_else(|| "-".to_string()),
        };

        // 先用与最终一致的 block 算 inner，避免选区坐标和画面错位
        let following = self.log_scroll.is_none() && !self.selecting;
        let status_spans = if let Some(hover) = self.link_hover.as_ref() {
            vec![
                Span::styled(
                    " 链接 ",
                    Style::default().fg(LINK).add_modifier(Modifier::BOLD | Modifier::UNDERLINED),
                ),
                Span::styled(
                    format!("Ctrl+单击打开 · {} ", short_label(&hover.url, 36)),
                    Style::default().fg(LINK),
                ),
            ]
        } else if self.selecting {
            vec![
                Span::styled(" 拖选中 ", Style::default().fg(ACCENT).add_modifier(Modifier::BOLD)),
                Span::styled("· 松手复制 ", Style::default().fg(MUTED)),
            ]
        } else if following {
            vec![
                Span::styled(" ● 实时 ", Style::default().fg(OK)),
                Span::styled("· 拖选复制 · Ctrl悬停链接 ", Style::default().fg(MUTED)),
            ]
        } else {
            vec![
                Span::styled(" 已暂停 ", Style::default().fg(WARN).add_modifier(Modifier::BOLD)),
                Span::styled("· End 回底 · Ctrl悬停链接 ", Style::default().fg(MUTED)),
            ]
        };
        let title = Line::from(vec![
            Span::styled(" 日志 ", Style::default().fg(ACCENT).add_modifier(Modifier::BOLD)),
            Span::styled(format!("· {scope_label} "), Style::default().fg(Color::White)),
        ]);
        let block = Self::panel_block(title, Some(Line::from(status_spans).right_aligned()));
        let inner = block.inner(area);

        // 拖选期间冻结快照；ANSI 上色 + 双宽垫 ZWSP，选区列才准
        if !self.selecting {
            let log_text = pad_ansi_for_geometry(&self.build_log_text());
            if log_text.as_str() != self.log_content.as_ref() {
                self.log_content = Arc::from(log_text);
            }
        }
        self.log_panel
            .set_ansi_content(Arc::clone(&self.log_content), inner.width.max(1) as usize);

        let total = self.log_panel.total_rows();
        let max_scroll = total.saturating_sub(u32::from(inner.height.max(1))) as u16;
        let scroll = if self.selecting {
            self.log_scroll_now.min(max_scroll)
        } else {
            self.log_scroll.unwrap_or(max_scroll).min(max_scroll)
        };
        self.log_area = inner;
        self.log_scroll_now = scroll;

        frame.render_widget(Clear, area);
        frame.render_widget(&block, area);

        // 补一行数到顶栏右侧已有 status；这里再画总数到左下角太挤，塞进 title 即可
        let _ = total;

        let rows = self.log_panel.visible_rows(scroll, inner.height);
        let empty_logs = self.current_logs().is_empty();
        let mut row_texts: Vec<(u16, String)> = Vec::with_capacity(rows.len());
        for (row_index, row_line) in rows.into_iter().enumerate() {
            let row_y = inner.y.saturating_add(row_index as u16);
            if row_y >= inner.y.saturating_add(inner.height) {
                break;
            }
            row_texts.push((row_y, line_to_string(&row_line)));
            let styled = if empty_logs {
                Paragraph::new(row_line).style(
                    Style::default().fg(MUTED).add_modifier(Modifier::ITALIC),
                )
            } else {
                // 别盖灰，保留 ANSI 解析出来的颜色
                Paragraph::new(row_line)
            };
            frame.render_widget(
                styled,
                Rect {
                    x: inner.x,
                    y: row_y,
                    width: inner.width,
                    height: 1,
                },
            );
        }

        let panel_right = inner.x.saturating_add(inner.width);
        // Ctrl 悬停链接：下划线 + 亮色，类似终端可点提示
        if let Some(hover) = self.link_hover.as_ref() {
            let buffer = frame.buffer_mut();
            let paint_to = hover.col_to.min(panel_right);
            for cell_x in hover.col_from..paint_to {
                if let Some(cell) = buffer.cell_mut((cell_x, hover.row)) {
                    cell.set_style(
                        cell.style()
                            .fg(LINK)
                            .add_modifier(Modifier::UNDERLINED | Modifier::BOLD),
                    );
                }
            }
        }

        // 选区反色：库给的是「垫字后字符下标」；跳过 ZWSP，双宽字涂满两格
        for (row, col_from, col_to) in self.log_panel.highlight_cells(inner, scroll) {
            if col_to <= col_from || row < inner.y || row >= inner.y.saturating_add(inner.height) {
                continue;
            }
            let row_text = row_texts
                .iter()
                .find(|(row_y, _)| *row_y == row)
                .map(|(_, text)| text.as_str())
                .unwrap_or("");
            if !row_text.is_empty() && row_text.chars().all(|ch| ch == GEOMETRY_PAD) {
                continue;
            }
            let buffer = frame.buffer_mut();
            let mut cell_x = col_from;
            while cell_x < col_to.min(panel_right) {
                let local = usize::from(cell_x.saturating_sub(inner.x));
                match nth_char(row_text, local) {
                    Some(GEOMETRY_PAD) => {
                        cell_x = cell_x.saturating_add(1);
                    }
                    Some(ch) => {
                        let glyph_width =
                            UnicodeWidthChar::width(ch).unwrap_or(1).max(1) as u16;
                        for offset in 0..glyph_width {
                            let paint_x = cell_x.saturating_add(offset);
                            if paint_x >= panel_right || paint_x >= col_to {
                                break;
                            }
                            if let Some(cell) = buffer.cell_mut((paint_x, row)) {
                                cell.set_style(cell.style().add_modifier(Modifier::REVERSED));
                            }
                        }
                        // 垫字后下标步进 1；双宽显示占的第二格对应下一个 ZWSP 下标
                        cell_x = cell_x.saturating_add(1);
                    }
                    None => {
                        if let Some(cell) = buffer.cell_mut((cell_x, row)) {
                            cell.set_style(cell.style().add_modifier(Modifier::REVERSED));
                        }
                        cell_x = cell_x.saturating_add(1);
                    }
                }
            }
        }
    }

    fn draw_footer(&self, frame: &mut Frame, area: Rect) {
        let service_count = self.runtime.services().len();
        let selected_count = self.runtime.selected_names().len();
        let running_count = self.runtime.running_count();
        let current = self.runtime.services().get(self.cursor);

        let block = Block::bordered()
            .border_type(BorderType::Rounded)
            .border_style(Style::default().fg(MUTED))
            .padding(Padding::horizontal(1));
        let inner = block.inner(area);
        frame.render_widget(&block, area);

        let (hint_line, status_line) = if self.runtime.is_shutting_down() {
            let progress_text = match self.runtime.shutdown_progress() {
                Some(progress) if progress.finished => {
                    format!("全部 {} 个已关，准备退出", progress.total)
                }
                Some(progress) => {
                    let current_index = (progress.done + 1).min(progress.total);
                    let label = progress
                        .current_label
                        .as_deref()
                        .map(|text| format!(" · {text}"))
                        .unwrap_or_default();
                    format!("关闭中 {current_index}/{}{label}", progress.total)
                }
                None => "关闭中…".to_string(),
            };
            (
                Line::from(Span::styled(
                    "正在关闭，等全部停干净后再退",
                    Style::default().fg(WARN),
                )),
                Line::from(Span::styled(
                    progress_text,
                    Style::default().fg(WARN).add_modifier(Modifier::BOLD),
                )),
            )
        } else {
            let flash = self.status_flash.as_ref().and_then(|(stamp, message)| {
                if stamp.elapsed() < Duration::from_millis(STATUS_FLASH_MS) {
                    Some(message.clone())
                } else {
                    None
                }
            });
            let hint = Line::from(vec![
                key_hint("↑↓", "切服务"),
                key_sep(),
                key_hint("Space", "勾选"),
                key_sep(),
                key_hint("Enter", "启动"),
                key_sep(),
                key_hint("Del", "停"),
                key_sep(),
                key_hint("r", "重启"),
                key_sep(),
                key_hint("c", "清"),
                key_sep(),
                key_hint("s", "存"),
                key_sep(),
                key_hint("Tab", "范围"),
                key_sep(),
                key_hint("滚轮/Pg", "滚日志"),
                key_sep(),
                key_hint("拖选", "复制"),
                key_sep(),
                key_hint("q", "退"),
            ]);
            let status = if let Some(message) = flash {
                Line::from(Span::styled(
                    message,
                    Style::default().fg(OK).add_modifier(Modifier::BOLD),
                ))
            } else {
                Line::from(vec![
                    Span::styled("已选 ", Style::default().fg(MUTED)),
                    Span::styled(
                        format!("{selected_count}/{service_count}"),
                        Style::default().fg(OK).add_modifier(Modifier::BOLD),
                    ),
                    Span::styled("  运行 ", Style::default().fg(MUTED)),
                    Span::styled(
                        format!("{running_count}"),
                        Style::default().fg(ACCENT).add_modifier(Modifier::BOLD),
                    ),
                    Span::styled(
                        format!(
                            "   {} · {}",
                            current.map(|service| service.kind.as_str()).unwrap_or("-"),
                            current
                                .map(|service| service.state.as_str())
                                .unwrap_or("-")
                        ),
                        Style::default().fg(MUTED),
                    ),
                ])
            };
            (hint, status)
        };

        frame.render_widget(Paragraph::new(hint_line), Rect {
            x: inner.x,
            y: inner.y,
            width: inner.width,
            height: 1,
        });
        if inner.height > 1 {
            frame.render_widget(Paragraph::new(status_line), Rect {
                x: inner.x,
                y: inner.y + 1,
                width: inner.width,
                height: 1,
            });
        }
    }
}

fn key_hint<'a>(key: &'a str, label: &'a str) -> Span<'a> {
    Span::from(format!("{key}:{label}"))
        .style(Style::default().fg(Color::Gray))
}

fn key_sep<'a>() -> Span<'a> {
    Span::styled("  ", Style::default())
}

fn service_row(
    service: &crate::runtime::Service,
    is_cursor: bool,
    is_checked: bool,
) -> Line<'static> {
    let cursor = if is_cursor { "▶" } else { " " };
    let check = if is_checked { "●" } else { "○" };
    let check_color = if is_checked { OK } else { MUTED };
    let state_color = state_color(service.state);
    let label = short_label(&service.label, 26);

    let base = if is_cursor {
        Style::default()
            .fg(Color::Black)
            .bg(ACCENT)
            .add_modifier(Modifier::BOLD)
    } else {
        Style::default()
    };

    Line::from(vec![
        Span::styled(format!("{cursor} "), base),
        Span::styled(
            format!("{check} "),
            if is_cursor {
                base.fg(if is_checked { Color::Black } else { Color::DarkGray })
            } else {
                Style::default().fg(check_color)
            },
        ),
        Span::styled(
            format!("{} ", service.state.glyph()),
            if is_cursor {
                base
            } else {
                Style::default().fg(state_color)
            },
        ),
        Span::styled(label, base),
    ])
}

fn state_color(state: ServiceState) -> Color {
    match state {
        ServiceState::Running => OK,
        ServiceState::Starting | ServiceState::Restarting | ServiceState::Stopping => WARN,
        ServiceState::Crashed => BAD,
        _ => MUTED,
    }
}

fn line_to_string(line: &Line<'_>) -> String {
    line.spans
        .iter()
        .map(|span| span.content.as_ref())
        .collect()
}

fn nth_char(text: &str, index: usize) -> Option<char> {
    text.chars().nth(index)
}

fn strip_geometry_pad(text: &str) -> String {
    text.chars().filter(|ch| *ch != GEOMETRY_PAD).collect()
}

/// 保留 ANSI 序列，只在双宽字符后塞 ZWSP，让选区库的「1 字符 = 1 列」对齐真实显示列
fn pad_ansi_for_geometry(text: &str) -> String {
    let mut out = String::with_capacity(text.len() * 2);
    let mut chars = text.chars().peekable();
    while let Some(ch) = chars.next() {
        if ch == '\u{1b}' {
            out.push(ch);
            match chars.peek().copied() {
                Some('[') => {
                    out.push(chars.next().unwrap());
                    for next in chars.by_ref() {
                        out.push(next);
                        if ('\x40'..='\x7e').contains(&next) {
                            break;
                        }
                    }
                }
                Some(']') => {
                    out.push(chars.next().unwrap());
                    while let Some(next) = chars.next() {
                        out.push(next);
                        if next == '\u{7}' {
                            break;
                        }
                        if next == '\u{1b}' && chars.peek() == Some(&'\\') {
                            out.push(chars.next().unwrap());
                            break;
                        }
                    }
                }
                Some(_) => {
                    if let Some(next) = chars.next() {
                        out.push(next);
                    }
                }
                None => {}
            }
            continue;
        }
        out.push(ch);
        if UnicodeWidthChar::width(ch) == Some(2) {
            out.push(GEOMETRY_PAD);
        }
    }
    out
}

fn is_url_body_char(ch: char) -> bool {
    ch.is_ascii_alphanumeric()
        || matches!(
            ch,
            ':' | '/'
                | '?'
                | '#'
                | '['
                | ']'
                | '@'
                | '!'
                | '$'
                | '&'
                | '\''
                | '('
                | ')'
                | '*'
                | '+'
                | ','
                | ';'
                | '='
                | '-'
                | '.'
                | '_'
                | '%'
                | '~'
        )
}

fn trim_url_tail(url: &str) -> &str {
    url.trim_end_matches(|ch| {
        matches!(
            ch,
            '.' | ',' | ';' | ':' | '!' | '?' | ')' | ']' | '}' | '>' | '\'' | '"'
        )
    })
}

fn find_urls(text: &str) -> Vec<(usize, String)> {
    let mut found = Vec::new();
    let mut byte_index = 0usize;
    while byte_index < text.len() {
        let rest = &text[byte_index..];
        let scheme_len = if rest.starts_with("https://") {
            Some(8usize)
        } else if rest.starts_with("http://") {
            Some(7usize)
        } else {
            None
        };
        if let Some(scheme_len) = scheme_len {
            let start = byte_index;
            byte_index += scheme_len;
            while byte_index < text.len() {
                let Some(next_ch) = text[byte_index..].chars().next() else {
                    break;
                };
                if !is_url_body_char(next_ch) {
                    break;
                }
                byte_index += next_ch.len_utf8();
            }
            let raw_url = &text[start..byte_index];
            let trimmed = trim_url_tail(raw_url);
            if trimmed.len() > scheme_len {
                found.push((start, trimmed.to_string()));
            }
            continue;
        }
        let Some(next_ch) = rest.chars().next() else {
            break;
        };
        byte_index += next_ch.len_utf8();
    }
    found
}

fn display_col_of_byte(text: &str, target_byte: usize) -> usize {
    let mut current_col = 0usize;
    for (byte_index, ch) in text.char_indices() {
        if byte_index >= target_byte {
            break;
        }
        current_col += UnicodeWidthChar::width(ch).unwrap_or(1).max(1);
    }
    current_col
}

fn find_url_hit(line_text: &str, display_col: usize) -> Option<(usize, usize, String)> {
    let plain = strip_geometry_pad(line_text);
    let mut click_byte = None;
    let mut current_col = 0usize;
    for (byte_index, ch) in plain.char_indices() {
        let glyph_width = UnicodeWidthChar::width(ch).unwrap_or(1).max(1);
        if display_col >= current_col && display_col < current_col + glyph_width {
            click_byte = Some(byte_index);
            break;
        }
        current_col += glyph_width;
    }
    let click_byte = click_byte?;
    for (url_start, url_text) in find_urls(&plain) {
        let url_end = url_start + url_text.len();
        if click_byte >= url_start && click_byte < url_end {
            let col_from = display_col_of_byte(&plain, url_start);
            let col_to = display_col_of_byte(&plain, url_end);
            return Some((col_from, col_to, url_text));
        }
    }
    None
}

fn format_logs_plain(logs: &[LogEntry], scope: LogScope, runtime: &Runtime) -> String {
    let mut lines = Vec::with_capacity(logs.len());
    for entry in logs {
        if scope == LogScope::All {
            let prefix = if entry.service_index < 0 {
                "dev".to_string()
            } else {
                runtime
                    .services()
                    .get(entry.service_index as usize)
                    .map(|service| service.label.clone())
                    .unwrap_or_else(|| "?".to_string())
            };
            lines.push(format!("{} {prefix} {}", entry.time, entry.text));
        } else {
            lines.push(format!("{} {}", entry.time, entry.text));
        }
    }
    lines.join("\n")
}

fn short_label(label: &str, max_length: usize) -> String {
    if label.chars().count() <= max_length {
        return label.to_string();
    }
    let trimmed: String = label.chars().take(max_length.saturating_sub(1)).collect();
    format!("{trimmed}…")
}

fn visible_window(item_count: usize, focus_index: usize, size: usize) -> (usize, usize) {
    if item_count == 0 || size == 0 {
        return (0, 0);
    }
    let half = size / 2;
    let mut start = focus_index.saturating_sub(half);
    let mut end = (start + size).min(item_count);
    start = end.saturating_sub(size);
    end = (start + size).min(item_count);
    (start, end)
}

pub fn poll_event(timeout_ms: u64) -> std::io::Result<Option<Event>> {
    if event::poll(std::time::Duration::from_millis(timeout_ms))? {
        Ok(Some(event::read()?))
    } else {
        Ok(None)
    }
}
