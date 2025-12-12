window.APP_RAW_CONTENT = [];

// Helper to register content from separate files
window.registerContent = function (markdown) {
    window.APP_RAW_CONTENT.push(markdown);
};

document.addEventListener('DOMContentLoaded', () => {
    // Wait a tick to ensure all scripts loaded if async
    setTimeout(() => {
        const sections = window.ContentParser.parse(window.APP_RAW_CONTENT);
        const dashboard = document.getElementById('dashboard');
        dashboard.innerHTML = '';

        const wm = new window.WindowManager('window-container');

        // Inject SVG
        if (window.DASHBOARD_SVG) {
            dashboard.innerHTML = window.DASHBOARD_SVG;

            // Add Tagline
            const taglineHTML = `
                <div class="dashboard-tagline">
                    <h3>Empowering Your Document Workflow</h3>
                    <p>Experience a secure, local AI ecosystem designed to transform your documents into actionable intelligence and seamlessly integrate with your daily tasks.</p>
                </div>
            `;
            dashboard.insertAdjacentHTML('beforeend', taglineHTML);
        } else {
            dashboard.innerHTML = '<div class="loading-state">Error: Dashboard SVG not loaded.</div>';
        }

        // Demo Button Logic
        const demoBtn = document.getElementById('btn-demo');
        if (demoBtn) {
            demoBtn.addEventListener('click', () => {
                const section = sections.find(s => s.title.includes('Unlock'));
                if (section) wm.createWindow(section);
            });
        }

        // QR Zoom Logic
        const qrBtn = document.getElementById('btn-qr');
        if (qrBtn) {
            qrBtn.addEventListener('click', () => {
                const qrSection = {
                    id: 'qr-zoom',
                    title: 'Scan Code',
                    icon: 'fa-qrcode',
                    content: `
<div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 10px;">
    <div style="background: white; padding: 10px; border-radius: 16px; box-shadow: 0 5px 20px rgba(0,0,0,0.2); margin-bottom: 15px;">
        <div id="qr-target" style="width: 250px; height: 250px;"></div>
    </div>
    <div style="text-align: center;">
        <h2 style="margin: 0 0 8px 0; font-size: 1.3rem;">Scan to Save Contact</h2>
        <p style="margin: 0; font-size: 0.9rem; color: var(--text-muted);">Launch Camera • Point at Code</p>
    </div>
</div>
                    `
                };
                wm.createWindow(qrSection);

                // Generate QR Code with vCard
                setTimeout(() => {
                    const qrContainer = document.getElementById('qr-target');
                    if (qrContainer) {
                        qrContainer.innerHTML = ''; // Clear previous
                        const vCardText = `BEGIN:VCARD
VERSION:3.0
N:Ninon;Orlee;C.;;
FN:Orlee C. Ninon
TITLE:Technology Lead
ORG:AION-SIDEKICK
TEL;TYPE=CELL,VOICE:0917-8050683
EMAIL:ocninon@gmail.com
END:VCARD`;

                        new QRCode(qrContainer, {
                            text: vCardText,
                            width: 250,
                            height: 250,
                            colorDark: "#000000",
                            colorLight: "#ffffff",
                            correctLevel: QRCode.CorrectLevel.M
                        });
                    }
                }, 100);
            });
        }

        // Section Mapping
        // Map data-key from SVG to partial Section Title
        const keyMap = {
            '01': 'Experience Layer',
            '02': 'Intelligence Layer',
            '03': 'Knowledge Layer',
            '04': 'Platform Layer',
            '05': 'Typical Flow',
            '06': 'Why This Matters',
            'center': 'AION-SIDEKICK' // Maps to Intro
        };

        // Attach Click Listeners
        const interactiveNodes = dashboard.querySelectorAll('.clickable-node');
        interactiveNodes.forEach(node => {
            node.addEventListener('click', (e) => {
                // Prevent bubbling if necessary, though SVG structure is flat
                e.stopPropagation();

                const key = node.getAttribute('data-key');
                const mapTarget = keyMap[key] || key;

                // Find section
                const section = sections.find(s => s.title.includes(mapTarget));

                if (section) {
                    wm.createWindow(section);
                } else {
                    console.log('No section found for key:', key);
                }
            });
        });

        // Theme Toggle
        const themeBtn = document.getElementById('theme-toggle');
        let isDark = true;
        themeBtn.addEventListener('click', () => {
            isDark = !isDark;
            if (!isDark) {
                document.body.setAttribute('data-theme', 'light');
                themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            } else {
                document.body.removeAttribute('data-theme');
                themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            }
        });
    }, 50);
});
