const newsTop = document.querySelector('.news-top');
function updateNewsHeaderHeight() {
  document.documentElement.style.setProperty('--news-header-height', newsTop.offsetHeight + 'px');
}
updateNewsHeaderHeight();
new ResizeObserver(updateNewsHeaderHeight).observe(newsTop);
