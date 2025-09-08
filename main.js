/* Theme toggle with localStorage + preferred color scheme, smooth scroll, toast, mailto form, copy to clipboard */
(function () {
  var STORAGE_KEY = 'prefers-theme';
  var Theme = { Light: 'light', Dark: 'dark' };
  var docEl = document.documentElement;

  function getSystemScheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? Theme.Dark
      : Theme.Light;
  }

  function getStoredTheme() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (_) { return null; }
  }
  function storeTheme(theme) {
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (_) {}
  }
  function applyTheme(theme) {
    var t = theme || getStoredTheme() || getSystemScheme();
    docEl.setAttribute('data-theme', t);
    var toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(t === Theme.Dark));
  }

  function showToast(msg) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.hidden = true; }, 2200);
  }

  function setupSmoothScroll() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href === '#') return;
      var id = href.slice(1);
      var target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
      }
    });
  }

  function setupThemeToggle() {
    var toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;
    toggleBtn.addEventListener('click', function () {
      var current = docEl.getAttribute('data-theme');
      var next = current === Theme.Dark ? Theme.Light : Theme.Dark;
      applyTheme(next);
      storeTheme(next);
    });
  }

  function setupSystemSync() {
    if (!window.matchMedia) return;
    var media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', function (e) {
      if (!getStoredTheme()) applyTheme(e.matches ? Theme.Dark : Theme.Light);
    });
  }

  function setupFooterYear() {
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function setupContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('f-name').value.trim();
      var email = document.getElementById('f-email').value.trim();
      var message = document.getElementById('f-message').value.trim();
      if (!name || !email || !message) {
        showToast('Please fill out all fields.');
        return;
        }
      var subject = 'Portfolio Contact from ' + name;
      var body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
      var mailto = 'mailto:cihanorakli1@icloud.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);
      showToast('Opening your email app…');
      window.location.href = mailto;
    });
  }

  function setupCopyPhone() {
    var btn = document.getElementById('copy-phone');
    if (!btn || !navigator.clipboard) return;
    var number = '+905386130256';
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(number).then(function () {
        showToast('Phone number copied');
      }).catch(function () {
        showToast('Copy failed');
      });
    });
  }

  // ACO: Projects data and rendering
  var projects = [
    {
      title: 'Mango 2048',
      description: 'A fruit-themed 2048-style game where fruits merge as you combine tiles to reach the mango.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      demoUrl: 'https://cihanorakli.github.io/mango2048/',
      repoUrl: ''
    },
    {
      title: 'Farklı Kim?',
      description: 'A multiplayer guessing game for 3–6 players on one device: one gets a different word; others get similar ones. Players discuss and identify the odd one out.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      demoUrl: 'https://cihanorakli.github.io/farklikim/',
      repoUrl: ''
    }
  ];

  function renderProjects() {
    var grid = document.getElementById('projects-grid');
    if (!grid) return;
    grid.textContent = 'Loading projects…';
    // Simulate micro task to show loading quickly, then render
    setTimeout(function () {
      grid.textContent = '';
      projects.forEach(function (p, idx) {
        var article = document.createElement('article');
        article.className = 'card';
        article.setAttribute('aria-labelledby', 'proj-' + idx + '-title');

        var body = document.createElement('div');
        body.className = 'card-body';

        var h3 = document.createElement('h3');
        h3.id = 'proj-' + idx + '-title';
        h3.className = 'card-title';
        h3.textContent = p.title;

        var desc = document.createElement('p');
        desc.className = 'card-text clamp-2';
        desc.textContent = p.description;

        var tags = document.createElement('ul');
        tags.className = 'tag-list';
        tags.setAttribute('role', 'list');
        (p.tech || []).forEach(function (t) {
          var li = document.createElement('li');
          li.textContent = t;
          tags.appendChild(li);
        });

        var actions = document.createElement('div');
        actions.className = 'card-actions';
        var demo = document.createElement('a');
        demo.className = 'button small';
        demo.href = p.demoUrl;
        demo.target = '_blank';
        demo.rel = 'noopener';
        demo.textContent = 'View Demo';
        actions.appendChild(demo);
        if (p.repoUrl) {
          var repo = document.createElement('a');
          repo.className = 'button small';
          repo.href = p.repoUrl;
          repo.target = '_blank';
          repo.rel = 'noopener';
          repo.textContent = 'Repo';
          actions.appendChild(repo);
        }

        body.appendChild(h3);
        body.appendChild(desc);
        body.appendChild(tags);
        body.appendChild(actions);
        article.appendChild(body);
        grid.appendChild(article);
      });
    }, 0);
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme();
    setupThemeToggle();
    setupSystemSync();
    setupSmoothScroll();
    setupFooterYear();
    setupContactForm();
    setupCopyPhone();
    renderProjects();
  });
})();

/*
  TODOs to customize:
  - If you want to default to dark regardless of system, set STORAGE_KEY at first load
  - Replace mailto target if your email changes
*/
