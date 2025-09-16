(function () {
  const head = document.head;

  function ensure(selector, create) {
    const el = head.querySelector(selector);
    if (el) return el;
    const made = create();
    head.appendChild(made);
    return made;
  }

  // Title/meta/icon
  if (!document.title) document.title = "complacent";

  ensure('meta[charset]', () => {
    const m = document.createElement('meta');
    m.setAttribute('charset', 'UTF-8');
    return m;
  });

  ensure('meta[name="viewport"]', () => {
    const m = document.createElement('meta');
    m.name = 'viewport';
    m.content = 'width=device-width, initial-scale=1.0';
    return m;
  });

  ensure('link[rel="icon"]', () => {
    const l = document.createElement('link');
    l.rel = 'icon';
    l.href = 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🫥</text></svg>';
    return l;
  });

  // Fonts (don’t block reveal on these)
  ensure('link[rel="preconnect"][href="https://fonts.googleapis.com"]', () => {
    const l = document.createElement('link');
    l.rel = 'preconnect';
    l.href = 'https://fonts.googleapis.com';
    return l;
  });
  ensure('link[rel="preconnect"][href="https://fonts.gstatic.com"]', () => {
    const l = document.createElement('link');
    l.rel = 'preconnect';
    l.href = 'https://fonts.gstatic.com';
    l.crossOrigin = 'anonymous';
    return l;
  });
  ensure('link[data-shared-font]', () => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Major+Mono+Display&display=swap';
    l.setAttribute('data-shared-font', '1');
    return l;
  });

  // Main stylesheet
  const cssLink = ensure('link#stylesheet', () => {
    const l = document.createElement('link');
    l.id = 'stylesheet';
    l.rel = 'stylesheet';
    l.href = 'styles.css';           // NOTE: absolute path; change if your site expects relative
    return l;
  });

  // Reveal logic: fade in once, quickly, with multiple safety nets
  let revealed = false;
  function reveal() {
    if (revealed) return;
    revealed = true;
    document.documentElement.style.opacity = '1';
  }

  // 1) Prefer to reveal when CSS finishes (best no-FOUC)
  if (cssLink.sheet) {
    // already parsed (from cache)
    reveal();
  } else {
    cssLink.addEventListener('load', reveal, { once: true });
    cssLink.addEventListener('error', reveal, { once: true }); // don’t hang on 404
  }

  // 2) Hard timeout so we never stay hidden
  setTimeout(reveal, 1200);

  // 3) As a final guard, reveal on DOMContentLoaded if nothing else fired
  document.addEventListener('DOMContentLoaded', reveal, { once: true });
})();
