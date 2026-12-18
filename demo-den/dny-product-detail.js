(()=>{const main=document.getElementById('mgMainImage'),thumbs=Array.from(document.querySelectorAll('.mg-thumb-item')),box=document.getElementById('mgLightbox'),large=document.getElementById('mgLbImage');if(!main||!thumbs.length)return;let current=0,scale=1,previousFocus;const urls=thumbs.map(t=>new URL(t.dataset.src||t.querySelector('img').getAttribute('src'),document.baseURI).href);
// When the full-size file is online only, use this exact gallery item's local preview on error.
function useLocalPreview(event) {
  const image = event.currentTarget;
  const preview = thumbs[current].querySelector('img')?.getAttribute('src');
  if (image.src !== urls[current] || new URL(image.src).hostname !== 'dny.com.vn' ||
      !(preview?.startsWith('assets/') || preview?.startsWith('./assets/'))) return;
  urls[current] = new URL(preview, document.baseURI).href;
  main.src = urls[current];
  if (large) large.src = urls[current];
}
main.addEventListener('error', useLocalPreview);
large?.addEventListener('error', useLocalPreview);
function select(i){current=(i+urls.length)%urls.length;main.src=urls[current];thumbs.forEach((t,n)=>{t.classList.toggle('active',n===current);t.setAttribute('aria-pressed',String(n===current))});if(large)large.src=urls[current];scale=1;if(large)large.style.transform=''}window.mgSelectImage=select;window.mgOpenLightbox=()=>{previousFocus=document.activeElement;select(current);box.classList.add('dny-open');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.tabIndex=-1;box.focus();document.body.style.overflow='hidden'};function close(){box.classList.remove('dny-open');document.body.style.overflow='';previousFocus?.focus()}window.mgCloseLightbox=e=>{if(!e||e.target===box||e.target.closest('.mg-close'))close()};window.mgPrevImage=e=>{e?.stopPropagation();select(current-1)};window.mgNextImage=e=>{e?.stopPropagation();select(current+1)};window.mgZoomBtn=(e,d)=>{e?.stopPropagation();scale=Math.max(.5,Math.min(3,scale+d));large.style.transform='scale('+scale+')';const label=box.querySelector('.mg-zm-btn[style]');if(label)label.textContent=Math.round(scale*100)+'%'};thumbs.forEach((t,i)=>{t.tabIndex=0;t.setAttribute('role','button');t.setAttribute('aria-label','Xem ảnh sản phẩm '+(i+1));t.onclick=()=>select(i);t.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(i)}}});main.parentElement.onclick=window.mgOpenLightbox;document.addEventListener('keydown',e=>{if(!box.classList.contains('dny-open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')select(current-1);if(e.key==='ArrowRight')select(current+1)});select(0)})();
