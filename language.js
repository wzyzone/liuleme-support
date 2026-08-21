// 上架后只需把最终商店地址粘贴到这里，主页的两个下载按钮会同时启用。
const APP_STORE_URL = '';

function storedLanguage() {
  try {
    return localStorage.getItem('liuleme-language');
  } catch (_) {
    return null;
  }
}

function preferredLanguage() {
  const requested = new URL(window.location.href).searchParams.get('lang');
  if (requested === 'zh' || requested === 'en') return requested;

  const stored = storedLanguage();
  if (stored === 'zh' || stored === 'en') return stored;

  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || 'en'];
  const primaryLanguage = String(languages[0] || 'en').toLowerCase();
  return primaryLanguage.startsWith('zh') ? 'zh' : 'en';
}

function applyLanguage(language, { persist = false } = {}) {
  document.querySelectorAll('[data-content]').forEach((content) => {
    content.classList.toggle('hidden', content.dataset.content !== language);
  });
  document.querySelectorAll('[data-language]').forEach((item) => {
    item.classList.toggle('active', item.dataset.language === language);
    item.setAttribute('aria-pressed', String(item.dataset.language === language));
  });
  document.querySelectorAll('[data-zh][data-en]').forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll('[data-alt-zh][data-alt-en]').forEach((element) => {
    element.alt = element.dataset[`alt${language === 'zh' ? 'Zh' : 'En'}`];
  });
  document.querySelectorAll('[data-aria-zh][data-aria-en]').forEach((element) => {
    element.setAttribute(
      'aria-label',
      element.dataset[`aria${language === 'zh' ? 'Zh' : 'En'}`],
    );
  });
  document.querySelectorAll('[data-src-zh][data-src-en]').forEach((element) => {
    const source = element.dataset[language === 'zh' ? 'srcZh' : 'srcEn'];
    if (source && element.getAttribute('src') !== source) element.src = source;
  });
  document.querySelectorAll('[data-app-store-link]').forEach((link) => {
    if (APP_STORE_URL) {
      link.href = APP_STORE_URL;
      link.removeAttribute('aria-disabled');
      link.removeAttribute('tabindex');
      link.textContent = link.dataset[language];
    } else {
      link.href = '#';
      link.setAttribute('aria-disabled', 'true');
      link.setAttribute('tabindex', '-1');
      link.textContent = link.dataset[language === 'zh' ? 'pendingZh' : 'pendingEn'];
    }
  });

  document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
  const title = document.body.dataset[`title${language === 'zh' ? 'Zh' : 'En'}`];
  if (title) document.title = title;

  if (persist) {
    try {
      localStorage.setItem('liuleme-language', language);
    } catch (_) {
      // Language switching still works when browser storage is unavailable.
    }
  }
}

document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => {
    applyLanguage(button.dataset.language, { persist: true });
  });
});

document.addEventListener('click', (event) => {
  if (event.target.closest('[data-app-store-link][aria-disabled="true"]')) {
    event.preventDefault();
  }
});

applyLanguage(preferredLanguage());

const revealItems = document.querySelectorAll('.reveal');
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
}
