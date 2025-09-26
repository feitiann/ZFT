// 语言切换
document.getElementById('langToggle').addEventListener('click', () => {
  const zhElems = document.querySelectorAll('[data-lang="zh"]');
  const enElems = document.querySelectorAll('[data-lang="en"]');
  const isZhVisible = zhElems[0].style.display !== 'none';
  zhElems.forEach(el => el.style.display = isZhVisible ? 'none' : '');
  enElems.forEach(el => el.style.display = isZhVisible ? '' : 'none');
});