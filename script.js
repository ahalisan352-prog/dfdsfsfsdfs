// Configuration
const CONFIG = {
    APPS: {
        TERMINAL: {
            name: "Terminal",
            commands: {
                help: `
Available commands:
help     - Show this help
clear    - Clear terminal
whoami   - Show current user
date     - Show current date
neofetch - System information
ls       - List files
pwd      - Current directory
echo     - Print message
hack     - Hack the matrix
calc     - Calculator
weather  - Weather info
                `,
                clear: function() { 
                    const output = document.getElementById(this.outputId);
                    output.innerHTML = ''; 
                    return 'Terminal cleared.';
                },
                whoami: "user: root@hacker-os",
                date: () => new Date().toString(),
                neofetch: `
HACKER OS v2.0
-----------------
OS: Hacker OS Simulator
User: root@hacker-os
Shell: JavaScript Terminal
Theme: Matrix Green
Kernel: Web 4.0
Uptime: 24/7
                `,
                hack: "Initiating hack sequence... █▒▒▒▒▒▒▒▒▒ 10%",
                ls: "file1.txt  file2.md  secret/  documents/  system/  logs/",
                pwd: "/home/root/hacker-os",
                echo: function(args) { return args.join(' '); },
                calc: function(args) {
                    try {
                        return eval(args.join(' '));
                    } catch {
                        return "Calculation error";
                    }
                },
                weather: "Location: Cyberspace | Temp: 72°F | Condition: Cloudy with a chance of firewalls"
            }
        },
        BROWSER: {
            name: "Web Browser",
            homepage: "https://www.google.com"
        }
    }
};

// State management
let state = {
    openApps: [],
    zIndex: 1000
};

// Initialize system
function initSystem() {
    updateTime();
    setInterval(updateTime, 1000);
    console.log('Hacker OS Simulator loaded successfully!');
}

function updateTime() {
    document.getElementById('time').textContent = new Date().toLocaleTimeString();
}

// App management
function openApp(appType) {
    const appId = `${appType}-${Date.now()}`;
    
    if (appType === 'terminal') {
        createTerminal(appId);
    } else if (appType === 'browser') {
        createBrowser(appId);
    } else if (appType === 'filemanager') {
        createFileManager(appId);
    } else if (appType === 'settings') {
        createSettings(appId);
    }
    
    state.openApps.push({ id: appId, type: appType });
    updateTaskbar();
    toggleStartMenu();
}

function createTerminal(appId) {
    const windowHtml = `
        <div class="app-window" id="${appId}" style="top: 100px; left: 100px; width: 600px; height: 400px; z-index: ${state.zIndex++}">
            <div class="window-header">
                <span class="window-title">Terminal - root@hacker-os</span>
                <div class="window-controls">
                    <button onclick="minimizeApp('${appId}')">_</button>
                    <button onclick="closeApp('${appId}')">×</button>
                </div>
            </div>
            <div class="window-body">
                <div class="terminal-output" id="${appId}-output">
                    <div>Welcome to Hacker OS Terminal v2.0</div>
                    <div>Type 'help' for available commands</div>
                </div>
                <div class="terminal-input-line">
                    <span class="prompt">root@hacker-os:~#</span>
                    <input type="text" class="terminal-input" id="${appId}-input" onkeypress="handleTerminalInput(event, '${appId}')">
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('app-windows').insertAdjacentHTML('beforeend', windowHtml);
    document.getElementById(`${appId}-input`).focus();
}

function createBrowser(appId) {
    const windowHtml = `
        <div class="app-window" id="${appId}" style="top: 150px; left: 200px; width: 800px; height: 500px; z-index: ${state.zIndex++}">
            <div class="window-header">
                <span class="window-title">Web Browser</span>
                <div class="window-controls">
                    <button onclick="minimizeApp('${appId}')">_</button>
                    <button onclick="closeApp('${appId}')">×</button>
                </div>
            </div>
            <div class="window-body">
                <div class="browser-url-bar">
                    <input type="text" id="${appId}-url" value="${CONFIG.APPS.BROWSER.homepage}" onkeypress="handleBrowserUrl(event, '${appId}')">
                    <button onclick="navigateBrowser('${appId}')">Go</button>
                </div>
                <iframe class="browser-content" id="${appId}-content" src="${CONFIG.APPS.BROWSER.homepage}"></iframe>
            </div>
        </div>
    `;
    
    document.getElementById('app-windows').insertAdjacentHTML('beforeend', windowHtml);
}

function createFileManager(appId) {
    const windowHtml = `
        <div class="app-window" id="${appId}" style="top: 200px; left: 300px; width: 700px; height: 450px; z-index: ${state.zIndex++}">
            <div class="window-header">
                <span class="window-title">File Manager</span>
                <div class="window-controls">
                    <button onclick="minimizeApp('${appId}')">_</button>
                    <button onclick="closeApp('${appId}')">×</button>
                </div>
            </div>
            <div class="window-body">
                <div class="file-manager">
                    <div class="file-sidebar">
                        <div class="file-item" onclick="openFolder('home')">🏠 Home</div>
                        <div class="file-item" onclick="openFolder('documents')">📁 Documents</div>
                        <div class="file-item" onclick="openFolder('system')">⚙️ System</div>
                        <div class="file-item" onclick="openFolder('secret')">🔒 Secret</div>
                    </div>
                    <div class="file-content" id="${appId}-content">
                        <h3>Welcome to File Manager</h3>
                        <p>Select a folder from the sidebar to browse files.</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('app-windows').insertAdjacentHTML('beforeend', windowHtml);
}

function createSettings(appId) {
    const windowHtml = `
        <div class="app-window" id="${appId}" style="top: 250px; left: 400px; width: 500px; height: 400px; z-index: ${state.zIndex++}">
            <div class="window-header">
                <span class="window-title">System Settings</span>
                <div class="window-controls">
                    <button onclick="minimizeApp('${appId}')">_</button>
                    <button onclick="closeApp('${appId}')">×</button>
                </div>
            </div>
            <div class="window-body">
                <h3>Hacker OS Settings</h3>
                <div class="setting-item">
                    <label>Theme Color:</label>
                    <select onchange="changeTheme(this.value)">
                        <option value="green">Matrix Green</option>
                        <option value="blue">Cyber Blue</option>
                        <option value="red">Neon Red</option>
                        <option value="purple">Hacker Purple</option>
                    </select>
                </div>
                <div class="setting-item">
                    <label>Terminal Font Size:</label>
                    <input type="range" min="12" max="24" value="16" onchange="changeFontSize(this.value)">
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('app-windows').insertAdjacentHTML('beforeend', windowHtml);
}

// Terminal functionality
function handleTerminalInput(event, appId) {
    if (event.key === 'Enter') {
        const inputElement = document.getElementById(`${appId}-input`);
        const outputElement = document.getElementById(`${appId}-output`);
        const command = inputElement.value.trim();
        
        // Add command to output
        outputElement.innerHTML += `<div><span class="prompt">root@hacker-os:~#</span> ${command}</div>`;
        
        // Process command
        let response = processCommand(command, appId);
        outputElement.innerHTML += `<div>${response}</div>`;
        
        // Clear input and scroll to bottom
        inputElement.value = '';
        outputElement.scrollTop = outputElement.scrollHeight;
    }
}

function processCommand(command, appId) {
    const [cmd, ...args] = command.split(' ');
    const commandHandler = CONFIG.APPS.TERMINAL.commands[cmd];
    
    if (!commandHandler) {
        return `Command not found: ${cmd}. Type 'help' for available commands.`;
    }
    
    // Set output ID for clear command
    if (cmd === 'clear') {
        CONFIG.APPS.TERMINAL.commands.clear.outputId = `${appId}-output`;
    }
    
    if (typeof commandHandler === 'function') {
        return commandHandler(args);
    }
    
    return commandHandler;
}

// Browser functionality
function handleBrowserUrl(event, appId) {
    if (event.key === 'Enter') {
        navigateBrowser(appId);
    }
}

function navigateBrowser(appId) {
    const urlInput = document.getElementById(`${appId}-url`);
    const contentFrame = document.getElementById(`${appId}-content`);
    let url = urlInput.value;
    
    if (!url.startsWith('http')) {
        url = 'https://' + url;
    }
    
    contentFrame.src = url;
}

// File Manager functionality
function openFolder(folderName) {
    const files = {
        home: ['profile.config', 'desktop/', 'downloads/', 'system.log'],
        documents: ['project1.hack', 'notes.txt', 'passwords.enc', 'plans.md'],
        system: ['kernel.bin', 'bootloader', 'config.sys', 'network.conf'],
        secret: ['area51.files', 'classified.doc', 'blackhat.tools']
    };
    
    const content = files[folderName].map(file => 
        `<div class="file-item">📄 ${file}</div>`
    ).join('');
    
    // This would need to be connected to the specific file manager instance
    document.querySelector('.file-content').innerHTML = `<h3>${folderName.toUpperCase()}</h3>${content}`;
}

// Window management
function closeApp(appId) {
    document.getElementById(appId).remove();
    state.openApps = state.openApps.filter(app => app.id !== appId);
    updateTaskbar();
}

function minimizeApp(appId) {
    document.getElementById(appId).style.display = 'none';
}

function updateTaskbar() {
    const openAppsElement = document.getElementById('open-apps');
    openAppsElement.innerHTML = state.openApps.map(app => 
        `<div class="taskbar-app" onclick="focusApp('${app.id}')">${app.type}</div>`
    ).join('');
}

function focusApp(appId) {
    const appElement = document.getElementById(appId);
    appElement.style.zIndex = state.zIndex++;
    appElement.style.display = 'block';
}

function toggleStartMenu() {
    const startMenu = document.getElementById('start-menu');
    startMenu.classList.toggle('hidden');
}

// Settings functions
function changeTheme(color) {
    const colors = {
        green: '#00ff00',
        blue: '#0088ff',
        red: '#ff0000',
        purple: '#ff00ff'
    };
    
    document.documentElement.style.setProperty('--main-color', colors[color]);
}

function changeFontSize(size) {
    document.querySelectorAll('.terminal-output, .terminal-input').forEach(el => {
        el.style.fontSize = size + 'px';
    });
}

// Make windows draggable
document.addEventListener('mousedown', function(e) {
    if (e.target.classList.contains('window-header')) {
        const window = e.target.closest('.app-window');
        let offsetX = e.clientX - window.offsetLeft;
        let offsetY = e.clientY - window.offsetTop;
        
        function mouseMoveHandler(e) {
            window.style.left = (e.clientX - offsetX) + 'px';
            window.style.top = (e.clientY - offsetY) + 'px';
        }
        
        function mouseUpHandler() {
            document.removeEventListener('mousemove', mouseMoveHandler);
            document.removeEventListener('mouseup', mouseUpHandler);
        }
        
        document.addEventListener('mousemove', mouseMoveHandler);
        document.addEventListener('mouseup', mouseUpHandler);
    }
});

// Close start menu when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('#start-menu') && !e.target.closest('.start-menu')) {
        document.getElementById('start-menu').classList.add('hidden');
    }
});

// Initialize system when page loads
window.addEventListener('load', initSystem);