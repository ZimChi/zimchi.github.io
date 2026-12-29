const returnLink = document.querySelector('.home-icon');

function updateReturnLink() {
  const fromNews = window.location.hash === '#from-news';
  returnLink.href = fromNews ? '/about#news' : '/';
  returnLink.textContent = fromNews ? '← News' : '⌂';
  returnLink.setAttribute('aria-label', fromNews ? 'News' : 'Home');
}

updateReturnLink();
window.addEventListener('hashchange', updateReturnLink);
