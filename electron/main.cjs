// The desktop app: one window showing the built site from dist/.
// Pages are served from a private app:// address so local storage and the
// site's absolute asset paths work just as they do on the web.

const { app, BrowserWindow, Menu, nativeTheme, net, protocol, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const DIST = path.join(__dirname, '..', 'dist');
const ORIGIN = 'app://cloudlingo';

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

let win = null;

function serve(request) {
  const pathname = decodeURIComponent(new URL(request.url).pathname);
  const file = path.join(DIST, pathname === '/' ? 'index.html' : pathname);
  if (!file.startsWith(DIST + path.sep)) return new Response('Not found', { status: 404 });
  return net.fetch(pathToFileURL(file).toString());
}

const isWeb = (url) => /^https?:\/\//.test(url);

function createWindow() {
  win = new BrowserWindow({
    width: 520,
    height: 900,
    minWidth: 360,
    minHeight: 560,
    title: 'cloudlingo',
    icon: path.join(__dirname, 'icon.png'),
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#1a1217' : '#fff5f8',
    autoHideMenuBar: true,
    show: false,
    webPreferences: { sandbox: true },
  });
  win.once('ready-to-show', () => win.show());

  // Links to other sites open in the normal browser, never inside the app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isWeb(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (url.startsWith(ORIGIN)) return;
    event.preventDefault();
    if (isWeb(url)) shell.openExternal(url);
  });

  win.loadURL(`${ORIGIN}/index.html`);
}

// Only one window: opening the app again brings the existing one forward.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });

  app.whenReady().then(() => {
    protocol.handle('app', serve);
    // Hidden until Alt is pressed; mainly so Ctrl +/- zoom works.
    Menu.setApplicationMenu(
      Menu.buildFromTemplate([
        {
          label: 'View',
          submenu: [
            { role: 'reload' },
            { type: 'separator' },
            { role: 'resetZoom' },
            { role: 'zoomIn' },
            { role: 'zoomOut' },
            { type: 'separator' },
            { role: 'togglefullscreen' },
          ],
        },
      ]),
    );
    createWindow();
  });

  app.on('window-all-closed', () => app.quit());
}
