const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("path");

const HOME_URL = "https://lumen-os-pro.base44.app";
let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: "#0b1020",
    title: "Lumen-OS Windows Simulator",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, "preload.js")
    }
  });

  mainWindow.once("ready-to-show", () => mainWindow.show());
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://") || url.startsWith("http://")) shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.loadURL(HOME_URL).catch(() => showOffline());
  mainWindow.webContents.on("did-fail-load", (_event, code, description, validatedURL, isMainFrame) => {
    if (isMainFrame && validatedURL === HOME_URL) showOffline(description || String(code));
  });
  mainWindow.on("closed", () => { mainWindow = null; });
}

function showOffline(reason = "") {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  mainWindow.loadFile(path.join(__dirname, "offline.html"), {
    query: { reason: String(reason).slice(0, 180) }
  });
}

ipcMain.handle("lumen:retry-online", async () => {
  if (!mainWindow || mainWindow.isDestroyed()) return false;
  try {
    await mainWindow.loadURL(HOME_URL);
    return true;
  } catch {
    showOffline("Die Verbindung zur Lumen-OS-Webseite ist fehlgeschlagen.");
    return false;
  }
});

ipcMain.handle("lumen:open-web", () => shell.openExternal(HOME_URL));

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});