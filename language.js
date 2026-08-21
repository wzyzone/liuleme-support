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
  return languages.some((language) => language.startsWith('zh')) ? 'zh' : 'en';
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

applyLanguage(preferredLanguage());
