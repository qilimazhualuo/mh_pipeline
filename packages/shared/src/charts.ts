import {
  Chart,
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  DoughnutController,
  PieController,
  ArcElement,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  Filler,
  Tooltip,
  Legend
} from 'chart.js'

Chart.register(
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  DoughnutController,
  PieController,
  ArcElement,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  Filler,
  Tooltip,
  Legend
)

Chart.defaults.font.family = '"Source Sans 3", system-ui, -apple-system, "Segoe UI", sans-serif'
Chart.defaults.font.size = 11
Chart.defaults.color = '#8a95a5'

export const chartGrid = {
  color: '#eef2f7',
  drawTicks: false as const
}
