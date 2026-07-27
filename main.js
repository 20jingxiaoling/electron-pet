const { app, BrowserWindow, screen } = require('electron');

function createWindow() {
  // 获取当前屏幕的工作区尺寸（排除任务栏）
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;

  // 设置窗口大小（建议和你的图片尺寸一致，比如200×200）
  const winWidth = 100;
  const winHeight = 180;

  // 创建窗口，并指定右下角坐标
  const win = new BrowserWindow({
    width: winWidth,
    height: winHeight,
    x: width - winWidth - 30,    // 距离屏幕右边30像素
    y: height - winHeight - 30,  // 距离屏幕底部30像素
    transparent: true,           // 开启透明背景
    frame: false,                // 隐藏窗口边框
    alwaysOnTop: true,           // 始终置顶
    resizable: false,            // 禁止调整窗口大小（防止显示错乱）
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);