console.log("Hello code!");

let resizeExploreElm = document.getElementById("resizeExplorer");

// Resizing logic
let x = 0;
let w = 0;

const mouseDownHandler = function (e) {
    x = e.clientX;
    const styles = window.getComputedStyle(resizeExploreElm);
    w = parseInt(styles.width, 10);

    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
    
    // Add a class to body to prevent text selection during resize
    document.body.classList.add('resizing');
};

const mouseMoveHandler = function (e) {
    const dx = e.clientX - x;
    resizeExploreElm.style.width = `${w + dx}px`;
};

const mouseUpHandler = function () {
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);
    document.body.classList.remove('resizing');
};

const resizers = resizeExploreElm.querySelectorAll('.resizer');
[].forEach.call(resizers, function (resizer) {
    resizer.addEventListener('mousedown', mouseDownHandler);
});

// Simple UI interactions
document.querySelectorAll('.tree-item.folder').forEach(folder => {
    folder.addEventListener('click', () => {
        folder.classList.toggle('open');
        const icon = folder.querySelector('span:first-child');
        if (folder.classList.contains('open')) {
            icon.textContent = 'keyboard_arrow_down';
            folder.querySelector('span:nth-child(2)').textContent = 'folder_open';
        } else {
            icon.textContent = 'keyboard_arrow_right';
            folder.querySelector('span:nth-child(2)').textContent = 'folder';
        }
        
        // Toggle children visibility (mock logic)
        const children = folder.nextElementSibling;
        if (children && children.classList.contains('tree-children')) {
            children.style.display = folder.classList.contains('open') ? 'block' : 'none';
        }
    });
});

document.querySelectorAll('.tree-item.file').forEach(file => {
    file.addEventListener('click', () => {
        document.querySelectorAll('.tree-item.file').forEach(f => f.classList.remove('active'));
        file.classList.add('active');
        
        // Update tab name (mock logic)
        const fileName = file.querySelector('span:last-child').textContent;
        document.querySelector('.tab.active span:nth-child(2)').textContent = fileName;
    });
});

// Handle Run button
document.getElementById('run').addEventListener('click', () => {
    const code = document.getElementById('code').value;
    const terminalOutput = document.getElementById('terminal-output');
    
    // Mock run effect
    const newLine = document.createElement('div');
    newLine.className = 'terminal-line';
    newLine.innerHTML = `<span class="prompt">$</span> <span class="command">go run main.go</span>`;
    terminalOutput.appendChild(newLine);
    
    setTimeout(() => {
        const resultLine = document.createElement('div');
        resultLine.className = 'terminal-line';
        resultLine.textContent = 'Running...';
        terminalOutput.appendChild(resultLine);
        
        setTimeout(() => {
            resultLine.textContent = 'Hello, World! (Execution successful)';
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }, 800);
    }, 200);
});
