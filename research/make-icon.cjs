// Renders an SVG to a 256x256 PNG with Electron. Usage: electron make-icon.cjs <in.svg> <out.png>
const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');

const [input, output] = process.argv.slice(-2);
const SIZE = 256;

app.whenReady().then(async () => {
  const svg = fs.readFileSync(input).toString('base64');
  const win = new BrowserWindow({
    width: SIZE,
    height: SIZE,
    show: false,
    frame: false,
    transparent: true,
    webPreferences: { offscreen: true },
  });
  const html = `<body style="margin:0;background:transparent;overflow:hidden"><img src="data:image/svg+xml;base64,${svg}" width="${SIZE}" height="${SIZE}" style="display:block"></body>`;
  await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  await new Promise((r) => setTimeout(r, 500));
  const image = (await win.webContents.capturePage()).resize({ width: SIZE, height: SIZE, quality: 'best' });
  fs.writeFileSync(output, image.toPNG());
  console.log('wrote', output, image.getSize());
  app.quit();
});
