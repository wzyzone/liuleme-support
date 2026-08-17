document.querySelectorAll('.language-switch').forEach((switcher) => {
  switcher.querySelectorAll('[data-language]').forEach((button) => {
    button.addEventListener('click', () => {
      const language = button.dataset.language;
      document.querySelectorAll('[data-content]').forEach((content) => {
        content.classList.toggle('hidden', content.dataset.content !== language);
      });
      switcher.querySelectorAll('[data-language]').forEach((item) => {
        item.classList.toggle('active', item.dataset.language === language);
      });
      document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
    });
  });
});
