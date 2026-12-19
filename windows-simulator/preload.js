const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("lumenSimulator", {
  retryOnline: () => ipcRenderer.invoke("lumen:retry-online"),
  openWeb: () => ipcRenderer.invoke("lumen:open-web")
});