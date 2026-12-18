
// imports........
const { app, BrowserWindow, Menu } = require('electron');
const { ElectronBlocker } = require('@cliqz/adblocker-electron');
const fetch = require('cross-fetch');
const path = require('path');

async function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        title: 'Chess.com',
        icon: path.join(__dirname, 'assets', 'logo.png'), // makes the logo work
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });


	win.webContents.on('before-input-event', (event, input) => {
	    if (input.key === 'F11' && input.type === 'keyDown') {
	        event.preventDefault();
	        win.setFullScreen(!win.isFullScreen());
	    }
	});

    // adblocker
    const blocker = await ElectronBlocker.fromPrebuiltAdsAndTracking(fetch);

	// enable it
    blocker.enableBlockingInSession(win.webContents.session);

	// open chess com
    win.loadURL('https://www.chess.com');
}

app.whenReady().then(() => {
    Menu.setApplicationMenu(null); // just to remove the "[FILE][VIEW]..." stuff at the top
    createWindow();
});


app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
