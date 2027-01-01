const returnLink = document.querySelector('.home-icon');

function updateReturnLink() {
  const fromNews = window.location.hash === '#from-news';
  returnLink.href = fromNews ? '/about' : '/';
  returnLink.classList.toggle('back-to-news', fromNews);
  returnLink.textContent = fromNews ? '← News' : '⌂';
  returnLink.setAttribute('aria-label', fromNews ? 'News' : 'Home');
}

updateReturnLink();
window.addEventListener('hashchange', updateReturnLink);
