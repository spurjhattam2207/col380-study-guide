document.addEventListener('DOMContentLoaded', function () {
    /* ── Active page link ─────────────────────────────────────────── */
    var path = window.location.pathname;
    var links = document.querySelectorAll('.sidebar__nav a');
    links.forEach(function (a) {
        var href = a.getAttribute('href');
        if (!href) return;
        // Normalize both to just the filename
        var hrefFile = href.split('/').pop();
        var pathFile = path.split('/').pop() || 'index.html';
        if (hrefFile === pathFile) a.classList.add('active');
    });

    /* ── Mobile hamburger ─────────────────────────────────────────── */
    var hamburger = document.getElementById('hamburger');
    var sidebar   = document.getElementById('sidebar');
    var overlay   = document.getElementById('sidebar-overlay');

    if (hamburger && sidebar) {
        hamburger.addEventListener('click', function () {
            sidebar.classList.toggle('open');
            if (overlay) overlay.classList.toggle('show');
        });
    }

    if (overlay) {
        overlay.addEventListener('click', function () {
            sidebar.classList.remove('open');
            overlay.classList.remove('show');
        });
    }

    /* ── IntersectionObserver: highlight sidebar link for visible h2 ─ */
    var headings = document.querySelectorAll('.content h2[id], .content h3[id]');
    if (headings.length === 0) return;

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var id = entry.target.getAttribute('id');
                document.querySelectorAll('.sidebar__nav a.sub').forEach(function (a) {
                    a.classList.remove('active');
                    if (a.getAttribute('href') === '#' + id) a.classList.add('active');
                });
            }
        });
    }, { rootMargin: '-10% 0px -70% 0px', threshold: 0 });

    headings.forEach(function (h) { observer.observe(h); });

    /* ── Copy buttons ─────────────────────────────────────────────── */
    document.querySelectorAll('.copy-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var code = btn.closest('.code-block').querySelector('code');
            if (!code) return;
            navigator.clipboard.writeText(code.textContent).then(function () {
                btn.textContent = 'Copied!';
                btn.classList.add('copied');
                setTimeout(function () {
                    btn.textContent = 'Copy';
                    btn.classList.remove('copied');
                }, 2000);
            });
        });
    });
});
