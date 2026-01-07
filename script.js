const CONFIG = {
    headColors: [
        '#FFFFFF', '#F7EDE2', '#F9FAFB', '#D1D5DB', '#9CA3AF',
        '#FCA5A5', '#FDBA74', '#FCD34D', '#BEF264', '#86EFAC',
        '#6EE7B7', '#93C5FD', '#A5B4FC', '#C4B5FD', '#F9A8D4'
    ],
    // Special animated backgrounds
    specialBgs: [
        { id: 'matrix', name: 'Matrix', type: 'animated' },
        { id: 'code', name: 'Cyber', type: 'animated' },
        { id: 'binary', name: 'Hacker', type: 'animated' },
        { id: 'digital', name: 'Neon', type: 'animated' }
    ],
    // Normal color backgrounds (10 colors)
    bgColors: [
        { color: '#D67A5B', name: 'OG Orange' },
        { color: '#FF6B6B', name: 'Fire' },
        { color: '#4ECDC4', name: 'Mint' },
        { color: '#45B7D1', name: 'Sky' },
        { color: '#FFA07A', name: 'Peach' },
        { color: '#98D8C8', name: 'Seafoam' },
        { color: '#6C5CE7', name: 'Purple' },
        { color: '#A29BFE', name: 'Lavender' },
        { color: '#FF7675', name: 'Rose' },
        { color: '#74B9FF', name: 'Ocean' }
    ],
    // Symbols for inside the head
    symbols: [
        { id: 'flower', name: 'Flower', path: 'M48,32 L52,32 L51,40 L59,33 L62,37 L54,42 L63,42 L63,48 L55,48 L62,53 L59,57 L51,50 L52,58 L48,58 L49,50 L41,57 L38,53 L45,48 L37,48 L37,42 L46,42 L38,37 L41,33 L49,40 Z' },
        { id: 'star', name: 'Star', path: 'M50,30 L53,42 L65,42 L55,50 L59,62 L50,54 L41,62 L45,50 L35,42 L47,42 Z' },
        { id: 'heart', name: 'Heart', path: 'M50,60 L35,45 Q30,35 40,32 Q50,28 50,40 Q50,28 60,32 Q70,35 65,45 Z' },
        { id: 'bolt', name: 'Bolt', path: 'M55,28 L45,45 L52,45 L45,65 L60,42 L52,42 Z' },
        { id: 'diamond', name: 'Diamond', path: 'M50,28 L65,48 L50,68 L35,48 Z' },
        { id: 'skull', name: 'Skull', path: 'M40,35 Q35,35 35,45 L35,55 Q35,60 40,60 L42,60 L42,65 L47,65 L47,60 L53,60 L53,65 L58,65 L58,60 L60,60 Q65,60 65,55 L65,45 Q65,35 60,35 Z M42,45 A3,3 0 1,1 42,51 A3,3 0 1,1 42,45 M58,45 A3,3 0 1,1 58,51 A3,3 0 1,1 58,45' },
        { id: 'moon', name: 'Moon', path: 'M55,30 Q40,35 40,50 Q40,65 55,70 Q35,65 35,50 Q35,35 55,30 Z' },
        { id: 'fire', name: 'Fire', path: 'M50,28 Q55,40 60,45 Q65,55 55,65 Q50,55 50,50 Q50,55 45,65 Q35,55 40,45 Q45,40 50,28 Z' },
        { id: 'cross', name: 'Cross', path: 'M45,30 L55,30 L55,42 L67,42 L67,52 L55,52 L55,68 L45,68 L45,52 L33,52 L33,42 L45,42 Z' },
        { id: 'eye', name: 'Eye', path: 'M30,48 Q50,30 70,48 Q50,66 30,48 Z M50,40 A8,8 0 1,1 50,56 A8,8 0 1,1 50,40 M50,44 A4,4 0 1,1 50,52 A4,4 0 1,1 50,44' }
    ]
};

let state = {
    currentTab: 'head',
    headColor: '#FFFFFF',
    bgColor: '#D67A5B',
    bgName: 'OG Orange',
    bgType: 'color', // 'color' or 'animated'
    bgAnimated: null,
    symbol: 'flower'
};

document.addEventListener('DOMContentLoaded', () => {
    init();
});

function init() {
    renderColors();

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.tab-btn.active').classList.remove('active');
            btn.classList.add('active');
            state.currentTab = btn.dataset.tab;
            renderColors();
        });
    });

    document.getElementById('randomize-btn').addEventListener('click', randomize);
    document.getElementById('download-btn').addEventListener('click', download);

    updatePreview();
}

function renderColors() {
    const grid = document.getElementById('color-grid');
    grid.innerHTML = '';

    if (state.currentTab === 'head') {
        // Head colors
        CONFIG.headColors.forEach(color => {
            const item = document.createElement('div');
            item.className = `color-item ${color.toUpperCase() === state.headColor.toUpperCase() ? 'active' : ''}`;
            item.style.backgroundColor = color;

            item.addEventListener('click', () => {
                state.headColor = color;
                updatePreview();
                renderColors();
            });

            grid.appendChild(item);
        });
    } else if (state.currentTab === 'bg') {
        // Special backgrounds first
        CONFIG.specialBgs.forEach(bg => {
            const wrapper = document.createElement('div');
            wrapper.className = 'color-wrapper';

            const item = document.createElement('div');
            item.className = `color-item special-bg ${state.bgType === 'animated' && state.bgAnimated === bg.id ? 'active' : ''}`;
            item.setAttribute('data-bg-type', bg.id);

            item.addEventListener('click', () => {
                state.bgType = 'animated';
                state.bgAnimated = bg.id;
                updatePreview();
                renderColors();
            });

            const label = document.createElement('div');
            label.className = 'color-name';
            label.textContent = bg.name;

            wrapper.appendChild(item);
            wrapper.appendChild(label);
            grid.appendChild(wrapper);
        });

        // Normal color backgrounds with names
        CONFIG.bgColors.forEach(bgObj => {
            const wrapper = document.createElement('div');
            wrapper.className = 'color-wrapper';

            const item = document.createElement('div');
            item.className = `color-item ${state.bgType === 'color' && bgObj.color.toUpperCase() === state.bgColor.toUpperCase() ? 'active' : ''}`;
            item.style.backgroundColor = bgObj.color;

            item.addEventListener('click', () => {
                state.bgType = 'color';
                state.bgColor = bgObj.color;
                state.bgName = bgObj.name;
                updatePreview();
                renderColors();
            });

            const label = document.createElement('div');
            label.className = 'color-name';
            label.textContent = bgObj.name;

            wrapper.appendChild(item);
            wrapper.appendChild(label);
            grid.appendChild(wrapper);
        });
    } else if (state.currentTab === 'symbol') {
        // Symbol options
        CONFIG.symbols.forEach(sym => {
            const wrapper = document.createElement('div');
            wrapper.className = 'color-wrapper';

            const item = document.createElement('div');
            item.className = `color-item symbol-item ${state.symbol === sym.id ? 'active' : ''}`;

            // Create mini SVG preview
            item.innerHTML = `
                <svg viewBox="0 0 100 100" class="symbol-preview">
                    <path d="${sym.path}" fill="none" stroke="#262626" stroke-width="2"/>
                </svg>
            `;

            item.addEventListener('click', () => {
                state.symbol = sym.id;
                updatePreview();
                renderColors();
            });

            const label = document.createElement('div');
            label.className = 'color-name';
            label.textContent = sym.name;

            wrapper.appendChild(item);
            wrapper.appendChild(label);
            grid.appendChild(wrapper);
        });
    }
}

function updatePreview() {
    const preview = document.getElementById('pfp-preview');
    const headPath = document.getElementById('head-path');
    const symbolPath = document.getElementById('symbol-path');

    // Remove any existing canvas
    const existingCanvas = preview.querySelector('canvas');
    if (existingCanvas) {
        existingCanvas.remove();
    }

    if (state.bgType === 'color') {
        preview.style.backgroundColor = state.bgColor;
    } else {
        preview.style.backgroundColor = '#000';
        createAnimatedBackground(preview, state.bgAnimated);
    }

    headPath.setAttribute('fill', state.headColor);

    // Update symbol
    const symbolData = CONFIG.symbols.find(s => s.id === state.symbol);
    if (symbolData && symbolPath) {
        symbolPath.setAttribute('d', symbolData.path);
    }
}

function createAnimatedBackground(container, type) {
    const canvas = document.createElement('canvas');
    canvas.className = 'animated-bg';
    canvas.width = 320;
    canvas.height = 320;
    container.insertBefore(canvas, container.firstChild);

    const ctx = canvas.getContext('2d');
    let animationId;

    if (type === 'matrix') {
        // Matrix code rain
        const chars = 'ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ01';
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);

        function drawMatrix() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#0F0';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
            animationId = requestAnimationFrame(drawMatrix);
        }
        drawMatrix();
    } else if (type === 'code') {
        // Code symbols rain
        const chars = '{}[]()<>/\\;:=+-*&|!@#$%^';
        const fontSize = 12;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);

        function drawCode() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#00D9FF';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
            animationId = requestAnimationFrame(drawCode);
        }
        drawCode();
    } else if (type === 'binary') {
        // Binary rain
        const fontSize = 12;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);

        function drawBinary() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#00FF00';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = Math.random() > 0.5 ? '1' : '0';
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
            animationId = requestAnimationFrame(drawBinary);
        }
        drawBinary();
    } else if (type === 'digital') {
        // Digital rain with mixed characters
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*';
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);

        function drawDigital() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#FF00FF';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
            animationId = requestAnimationFrame(drawDigital);
        }
        drawDigital();
    }
}

function randomize() {
    state.headColor = CONFIG.headColors[Math.floor(Math.random() * CONFIG.headColors.length)];

    // Randomly choose between color and animated background
    if (Math.random() > 0.5) {
        state.bgType = 'color';
        const bgObj = CONFIG.bgColors[Math.floor(Math.random() * CONFIG.bgColors.length)];
        state.bgColor = bgObj.color;
        state.bgName = bgObj.name;
    } else {
        state.bgType = 'animated';
        state.bgAnimated = CONFIG.specialBgs[Math.floor(Math.random() * CONFIG.specialBgs.length)].id;
    }

    // Randomize symbol
    state.symbol = CONFIG.symbols[Math.floor(Math.random() * CONFIG.symbols.length)].id;

    updatePreview();
    renderColors();
}

async function download() {
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 1000;
    const ctx = canvas.getContext('2d');

    // 1. Fill Background
    if (state.bgType === 'color') {
        ctx.fillStyle = state.bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
        // For animated backgrounds, capture the current frame
        const previewCanvas = document.querySelector('.pfp-preview canvas');
        if (previewCanvas) {
            ctx.drawImage(previewCanvas, 0, 0, canvas.width, canvas.height);
        } else {
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
    }

    // 2. Draw SVG
    const svg = document.getElementById('head-svg');
    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
        // Center the head in the canvas
        const size = canvas.width * 0.85;
        const offset = (canvas.width - size) / 2;
        ctx.drawImage(img, offset, offset, size, size);

        const link = document.createElement('a');
        link.download = `cloudpfp-minimal-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();

        URL.revokeObjectURL(url);
    };
    img.src = url;
}
