// Minimal, secure Electron shell for Lanternhaven. It serves the built web
// renderer (dist/) over a custom `app://` origin and loads it into a desktop
// window — no terminal, no dev server, fully offline.
//
// Why a custom protocol instead of file://: a stable, secure origin means
// localStorage persists reliably (so Alana's saved village survives between
// sessions) and the strict `'self'` CSP keeps working. No native modules, no
// IPC needed for the current slice.

const { app, BrowserWindow, shell, protocol, net } = require('electron')
const path = require('path')
const fs = require('fs')

const DIST = path.join(__dirname, '..', 'dist')

const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.map': 'application/json',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
}

// Must be registered before the app is ready.
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } },
])

function createWindow() {
  const win = new BrowserWindow({
    width: 1120,
    height: 840,
    minWidth: 900,
    minHeight: 680,
    title: 'Lanternhaven',
    backgroundColor: '#14162c',
    show: false,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  })

  win.once('ready-to-show', () => win.show())
  win.loadURL('app://local/index.html')

  // Stray external links open in the real browser, never in-app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })
}

app.whenReady().then(() => {
  protocol.handle('app', async (request) => {
    const { pathname } = new URL(request.url)
    let rel = decodeURIComponent(pathname)
    if (rel === '/' || rel === '') rel = '/index.html'
    const filePath = path.normalize(path.join(DIST, rel))
    // Guard against path traversal outside dist/.
    if (!filePath.startsWith(DIST)) return new Response('Forbidden', { status: 403 })
    try {
      const data = await fs.promises.readFile(filePath)
      const ext = path.extname(filePath).toLowerCase()
      return new Response(data, { headers: { 'Content-Type': MIME[ext] || 'application/octet-stream' } })
    } catch {
      return new Response('Not found', { status: 404 })
    }
  })

  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

// `net` is required so esbuild/electron keeps the import; the protocol uses fs.
void net
