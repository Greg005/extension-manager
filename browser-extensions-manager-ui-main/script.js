// script.js
const extensions = [
      { name: 'DevLens', icon: 'assets/images/logo-devlens.svg', color: '#c6f6d5', description: 'Quickly inspect page layouts and visualize element boundaries.', active: true },
      { name: 'StyleSpy', icon: 'assets/images/logo-style-spy.svg', color: '#bee3f8', description: 'Instantly analyze and copy CSS from any webpage element.', active: true },
      { name: 'SpeedBoost', icon: 'assets/images/logo-speed-boost.svg', color: '#fed7d7', description: 'Optimizes browser resource usage to accelerate page loading.', active: false },
      { name: 'JSONWizard', icon: 'assets/images/logo-json-wizard.svg', color: '#e9d5ff', description: 'Formats, validates, and prettifies JSON responses in-browser.', active: true },
      { name: 'TabMaster Pro', icon: 'assets/images/logo-tab-master-pro.svg', color: '#ddd6fe', description: 'Organizes browser tabs into groups and sessions.', active: true },
      { name: 'ViewportBuddy', icon: 'assets/images/logo-viewport-buddy.svg', color: '#bfdbfe', description: 'Simulates various screen resolutions directly within the browser.', active: false },
      { name: 'Markup Notes', icon: 'assets/images/logo-markup-notes.svg', color: '#b2f5ea', description: 'Enables annotation and notes directly onto webpages for collaborative debugging.', active: true },
      { name: 'GridGuides', icon: 'assets/images/logo-grid-guides.svg', color: '#ddd6fe', description: 'Overlay customizable grids and alignment guides on any webpage.', active: false },
      { name: 'Palette Picker', icon: 'assets/images/logo-palette-picker.svg', color: '#a7f3d0', description: 'Instantly extracts color palettes from any webpage.', active: true },
      { name: 'LinkChecker', icon: 'assets/images/logo-link-checker.svg', color: '#fde68a', description: 'Scans and highlights broken links on any page.', active: true },
      { name: 'DOM Snapshot', icon: 'assets/images/logo-dom-snapshot.svg', color: '#a5f3fc', description: 'Capture and export DOM structures quickly.', active: false },
      { name: 'ConsolePlus', icon: 'assets/images/logo-console-plus.svg', color: '#d9f99d', description: 'Enhanced developer console with advanced filtering and logging.', active: true }
    ];

    let currentFilter = 'all';
    const extensionsGrid = document.getElementById('extensionsGrid');

    function renderExtensions() {
        extensionsGrid.innerHTML = '';
        extensions.forEach((ext,index) => {
            const card = document.createElement('div');
            card.className = 'extension-card';
            card.dataset.index = index;

            if (currentFilter === 'active' && !ext.active) {
                card.classList.add('hidden');
            } else if (currentFilter === 'inactive' && ext.active) {
                card.classList.add('hidden');
            }

             card.innerHTML = `
          <div class="extension-header">
            <div class="extension-icon" style="background-color: ${ext.color}">
              <img src="${ext.icon}" alt="${ext.name} icon">
            </div>
            <div class="extension-info">
              <h3>${ext.name}</h3>
              <p>${ext.description}</p>
            </div>
          </div>
          <div class="extension-footer">
            <button class="remove-btn">Remove</button>
            <div class="toggle-switch ${ext.active ? 'active' : ''}" data-index="${index}">
              <div class="toggle-slider"></div>
            </div>
          </div>
        `;

        extensionsGrid.appendChild(card);
      });

      document.querySelectorAll('.toggle-switch').forEach(toggle => {
        toggle.addEventListener('click', function() {
          const index = parseInt(this.dataset.index);
          extensions[index].active = !extensions[index].active;
          this.classList.toggle('active');
        });
      });
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentFilter = this.dataset.filter;
        renderExtensions();
      });
    });

    document.getElementById('themeToggle').addEventListener('click', function() {
      document.body.classList.toggle('dark');
      document.body.classList.toggle('light');
    });

    renderExtensions();