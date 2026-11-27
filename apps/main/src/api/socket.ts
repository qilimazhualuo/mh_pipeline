export type SocketListener = (data: unknown) => void

export interface SocketClient {
  connect(): void
  send(data: unknown): void
  on(listener: SocketListener): () => void
  close(): void
}

function resolveUrl(path: string) {
  if (/^wss?:\/\//.test(path)) return path
  const base = import.meta.env.VITE_WS_BASE
  const suffix = path.startsWith('/') ? path : `/${path}`
  if (base) return `${base.replace(/\/$/, '')}${suffix}`
  const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:'
  return `${protocol}//${location.host}${suffix}`
}

/** 连接、发送、订阅、关闭。断线后自动重连，close() 之后不再重连。 */
export function createSocket(path = '/ws'): SocketClient {
  let socket: WebSocket | null = null
  let timer = 0
  let closedByUser = false
  const listeners = new Set<SocketListener>()

  function connect() {
    closedByUser = false
    window.clearTimeout(timer)
    socket = new WebSocket(resolveUrl(path))
    socket.onmessage = (event) => {
      let data: unknown = event.data
      if (typeof event.data === 'string') {
        try {
          data = JSON.parse(event.data)
        } catch {
          data = event.data
        }
      }
      listeners.forEach((listener) => listener(data))
    }
    socket.onclose = () => {
      socket = null
      if (!closedByUser) timer = window.setTimeout(connect, 3000)
    }
  }

  function send(data: unknown) {
    if (socket?.readyState !== WebSocket.OPEN) return
    socket.send(typeof data === 'string' ? data : JSON.stringify(data))
  }

  function on(listener: SocketListener) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  function close() {
    closedByUser = true
    window.clearTimeout(timer)
    socket?.close()
    socket = null
  }

  return { connect, send, on, close }
}
