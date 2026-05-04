(function () {
    var THEMES = {
        dark:  { bg: '#0f1117', fg: '#e2e8f0' },
        light: { bg: '#f8f9fa', fg: '#1a1a2e' }
    };

    function applyTheme(theme) {
        var t = THEMES[theme] || THEMES.dark;
        var el = document.documentElement;
        el.setAttribute('data-theme', theme);
        // Force colors immediately so there's no dependency on CSS variable resolution
        el.style.backgroundColor = t.bg;
        el.style.color = t.fg;
    }

    var saved = localStorage.getItem('col380-theme') || 'dark';
    applyTheme(saved);

    document.addEventListener('DOMContentLoaded', function () {
        var btn = document.getElementById('theme-toggle');
        if (!btn) return;

        function updateBtn(theme) {
            btn.textContent = theme === 'dark' ? '☀' : '◑';
            btn.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
        }
        updateBtn(saved);

        btn.addEventListener('click', function () {
            var current = document.documentElement.getAttribute('data-theme');
            var next = current === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            localStorage.setItem('col380-theme', next);
            updateBtn(next);
        });
    });
})();
