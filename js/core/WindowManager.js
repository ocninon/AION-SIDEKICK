// ==========================================
// WINDOW MANAGER
// ==========================================
class WindowManager {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.windows = new Map();
        this.zCounter = 1000;
        this.activeWindowId = null;

        this.dragState = {
            isDragging: false,
            targetId: null,
            startX: 0, startY: 0,
            initialLeft: 0, initialTop: 0
        };

        this._initGlobalListeners();
    }

    _initGlobalListeners() {
        document.addEventListener('mousemove', (e) => this._onMouseMove(e));
        document.addEventListener('mouseup', (e) => this._onMouseUp(e));
        document.addEventListener('mousedown', (e) => {
            const win = e.target.closest('.window');
            if (win) this.focusWindow(win.id);
        });
    }

    createWindow(section) {
        if (this.windows.has(section.id)) {
            const win = this.windows.get(section.id);
            this.restoreWindow(win);
            this.focusWindow(section.id);
            return;
        }

        const win = document.createElement('div');
        win.id = section.id;
        win.className = 'window';

        // Stacking Logic
        // Stacking Logic with Center Positioning
        const width = 650;
        const height = 600;
        const offset = (this.windows.size % 10) * 20; // 20px cascade

        let left = (window.innerWidth - width) / 2 + offset;
        let top = (window.innerHeight - height) / 2 + offset;

        // Constraint check
        if (left < 0) left = 20 + offset;
        if (top < 80) top = 80 + offset;

        win.style.top = `${top}px`;
        win.style.left = `${left}px`;
        win.style.zIndex = ++this.zCounter;

        const htmlContent = marked.parse(section.content);

        // Logic to hide search for QR window
        const isQR = section.id === 'qr-zoom';
        const searchDisplay = isQR ? 'style="display:none;"' : '';

        win.innerHTML = `
            <div class="window-header">
                <span class="window-title"><i class="fa-solid ${section.icon}"></i> ${section.title}</span>
                <div class="window-controls">
                    <!-- Action Buttons -->
                    <button class="win-btn btn-copy" title="${isQR ? 'Copy Image' : 'Copy Content'}"><i class="fa-regular fa-copy"></i></button>
                    <button class="win-btn btn-download" title="${isQR ? 'Download Image' : 'Download Markdown'}"><i class="fa-solid fa-download"></i></button>
                    <div class="divider-vertical"></div>
                    <!-- Window Controls -->
                    <button class="win-btn btn-min" title="Minimize"><i class="fa-solid fa-minus"></i></button>
                    <button class="win-btn btn-max" title="Maximize"><i class="fa-regular fa-square"></i></button>
                    <button class="win-btn btn-close" title="Close"><i class="fa-solid fa-xmark"></i></button>
                </div>
            </div>
            <div class="window-search" ${searchDisplay}>
                <div class="search-input-wrapper">
                    <i class="fa-solid fa-magnifying-glass search-icon-deco"></i>
                    <input type="text" class="win-search-input" placeholder="Find in document...">
                </div>
                <div class="search-actions">
                    <span class="match-count"></span>
                    <button class="win-btn btn-prev"><i class="fa-solid fa-angle-up"></i></button>
                    <button class="win-btn btn-next"><i class="fa-solid fa-angle-down"></i></button>
                </div>
            </div>
            <div class="window-content article-format" ${isQR ? 'style="padding-top:0; overflow:hidden;"' : ''}>
                ${htmlContent}
            </div>
            <div class="window-footer">
                <span>Ref: ${section.id}</span>
                <span>Restricted Access</span>
            </div>
        `;

        this.container.appendChild(win);
        this.windows.set(section.id, win);
        this.activeWindowId = section.id;

        this._attachWindowEvents(win, section);

        requestAnimationFrame(() => win.classList.add('visible'));
    }

    _attachWindowEvents(win, section) {
        const header = win.querySelector('.window-header');
        const isQR = section.id === 'qr-zoom';

        // Controls
        win.querySelector('.btn-close').addEventListener('click', () => this.closeWindow(win.id));
        win.querySelector('.btn-min').addEventListener('click', () => this.minimizeWindow(win.id));
        win.querySelector('.btn-max').addEventListener('click', () => this.maximizeWindow(win.id));

        // Interaction: Drag
        header.addEventListener('mousedown', (e) => {
            if (e.target.closest('.win-btn')) return;
            if (win.classList.contains('maximized')) return;

            this.dragState.isDragging = true;
            this.dragState.targetId = win.id;
            this.dragState.startX = e.clientX;
            this.dragState.startY = e.clientY;
            this.dragState.initialLeft = win.offsetLeft;
            this.dragState.initialTop = win.offsetTop;
        });

        // Feature: Copy
        const copyBtn = win.querySelector('.btn-copy');
        copyBtn.addEventListener('click', async () => {
            try {
                if (isQR) {
                    // Copy Generated QR Logic
                    const qrImg = win.querySelector('#qr-target img');
                    if (qrImg) {
                        const response = await fetch(qrImg.src);
                        const blob = await response.blob();
                        await navigator.clipboard.write([
                            new ClipboardItem({ 'image/png': blob })
                        ]);
                    }
                } else {
                    // Default Text Copy
                    await navigator.clipboard.writeText(section.content);
                }

                // Success Feedback
                const icon = copyBtn.querySelector('i');
                icon.className = 'fa-solid fa-check';
                setTimeout(() => icon.className = 'fa-regular fa-copy', 1500);

            } catch (err) {
                console.error('Copy failed:', err);
                alert('Failed to copy. ' + err.message);
            }
        });

        // Feature: Download
        const downloadBtn = win.querySelector('.btn-download');
        downloadBtn.addEventListener('click', () => {
            const a = document.createElement('a');
            if (isQR) {
                // Download Generated QR Logic
                const qrImg = win.querySelector('#qr-target img');
                if (qrImg) {
                    a.href = qrImg.src;
                    a.download = 'AION_SIDEKICK_Contact_QR.png';
                }
            } else {
                // Default Markdown Download
                const blob = new Blob([section.content], { type: 'text/markdown' });
                const url = URL.createObjectURL(blob);
                a.href = url;
                a.download = `${section.title.replace(/\s+/g, '_')}.md`;
                // Cleanup handled below, but we need scope. 
                // Creating concise block for this logic path.
            }

            if (a.href) {
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                if (!isQR && a.href.startsWith('blob:')) URL.revokeObjectURL(a.href);
            }
        });

        // Search Integration
        const searchInput = win.querySelector('.win-search-input');
        const nextBtn = win.querySelector('.btn-next');
        const prevBtn = win.querySelector('.btn-prev');
        const searchEngine = new window.SearchEngine(win);

        searchInput.addEventListener('input', (e) => searchEngine.search(e.target.value));
        nextBtn.addEventListener('click', () => searchEngine.next());
        prevBtn.addEventListener('click', () => searchEngine.prev());
    }

    _onMouseMove(e) {
        if (this.dragState.isDragging && this.dragState.targetId) {
            const win = this.windows.get(this.dragState.targetId);
            const dx = e.clientX - this.dragState.startX;
            const dy = e.clientY - this.dragState.startY;
            win.style.left = `${this.dragState.initialLeft + dx}px`;
            win.style.top = `${this.dragState.initialTop + dy}px`;
        }
    }

    _onMouseUp() {
        this.dragState.isDragging = false;
        this.dragState.targetId = null;
    }

    focusWindow(id) {
        const win = this.windows.get(id);
        if (this.activeWindowId !== id) {
            win.style.zIndex = ++this.zCounter;
            this.activeWindowId = id;
            this.windows.forEach(w => w.classList.remove('active'));
            win.classList.add('active');
        }
    }

    closeWindow(id) {
        const win = this.windows.get(id);
        win.classList.remove('visible');
        setTimeout(() => {
            if (win.parentNode) win.remove();
            this.windows.delete(id);
        }, 200);
    }

    minimizeWindow(id) {
        const win = this.windows.get(id);
        win.classList.toggle('minimized');
    }

    maximizeWindow(id) {
        const win = this.windows.get(id);
        win.classList.toggle('maximized');
        const icon = win.querySelector('.btn-max i');
        icon.className = win.classList.contains('maximized') ? 'fa-regular fa-clone' : 'fa-regular fa-square';
    }

    restoreWindow(win) {
        win.classList.remove('minimized');
    }
}
window.WindowManager = WindowManager;
