const dialog = document.querySelector('.image-dialog');
const dialogImage = document.getElementById('dialog-img');
// Chapter times refer to the remote focus changes in the 5.0 device capture.
const chapters = [
  [0, '云视听极光','#3194ff'], [2.35,'原桌面','#8660ff'], [5.4,'优酷','#20bfff'],
  [8.4,'微信','#3ed597'], [11.25,'哔哩哔哩','#ff5296'], [13.6,'网易云音乐','#ff4a61']
];
const stage = document.querySelector('.cinema');
const clip = document.querySelector('#focus-film');
const toggle = document.querySelector('#toggle');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let current = -1;
let running = !reduced.matches && !navigator.connection?.saveData;
let visible = true;
function highlight(index) {
  if (index === current) return;
  current = index;
  stage.style.setProperty('--tint',chapters[index][2]);
  dots.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i === index)));
}
function sync() {
  toggle.setAttribute('aria-label',running ? '暂停轮播' : '播放轮播');
  toggle.querySelector('use').setAttribute('href',running ? '#icon-pause' : '#icon-play');
  if (!running || !visible || document.hidden || dialog.open) {
    clip.pause();
  } else {
    clip.play().catch(error=>{
      if (error.name !== 'AbortError') {running = false;sync();}
    });
  }
}
// Some static hosts ignore Range. A local blob keeps manual seeking available
// on those hosts without forcing a full download before first paint.
let localFilm;
let pendingSeek = 0;
async function seekTo(index) {
  const request = ++pendingSeek;
  const time = chapters[index][0] + 0.95;
  if (clip.readyState === 0) {
    clip.preload = 'auto';
    clip.onloadedmetadata = () => {
      clip.onloadedmetadata = null;
      seekTo(index);
    };
    clip.load();
    return;
  }
  if (clip.src.startsWith('http') &&
      (!clip.seekable.length || clip.seekable.end(0) < time)) {
    try {
      localFilm ??= fetch(clip.src).then(response => {
        if (!response.ok) throw Error('Video unavailable');
        return response.blob();
      }).then(blob=>URL.createObjectURL(blob));
      const src = await localFilm;
      if (request !== pendingSeek) return;
      clip.src = src;
      seekTo(index);
      return;
    } catch {
      localFilm = null;
    }
  }
  clip.currentTime = time;
}
const dots = chapters.map(([,name], index) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.title = name;
  dot.setAttribute('aria-label', '查看'+name+'壁纸');
  dot.onclick = () => {
    running = false;
    sync();
    highlight(index);
    seekTo(index);
  };
  document.querySelector('.dots').append(dot);
  return dot;
});
clip.ontimeupdate = () => {
  let index = 0;
  while (index+1 < chapters.length && clip.currentTime >= chapters[index+1][0]) index++;
  highlight(index);
};
toggle.onclick = () => {running = !running;sync()};
stage.onkeydown = e => {
  if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  const next = dots[(current + (e.key === 'ArrowRight' ? 1 : -1) + dots.length)%dots.length];
  next.click();
  next.focus();
};
document.addEventListener('visibilitychange',sync);
if (reduced.addEventListener) reduced.addEventListener('change',()=>{
  if (reduced.matches) { running = false; sync(); }
});
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(stage);
}
highlight(0);
sync();

const video = dialog.querySelector('video');
function openMovie(url,time=0) {
  if (!dialog.showModal) {location.href = url;return}
  dialogImage.hidden = true;
  video.src = url;
  video.onloadedmetadata = () => { if (time) video.currentTime = time; };
  video.hidden = false;
  dialog.showModal();
  sync();
  video.play().catch(()=>{});
}
document.querySelector('.screen').onclick = () => openMovie(clip.src,clip.currentTime);
document.querySelector('.gallery').addEventListener('click', event => {
  const link = event.target.closest('.gallery-zoom');
  if (!link || !dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  dialogImage.src = link.href;
  dialogImage.alt = link.querySelector('img').alt;
  dialogImage.hidden = false;
  video.hidden = true;
  dialog.showModal();
  sync();
});
document.querySelector('#movie').onclick = e => {
  e.preventDefault();
  openMovie(e.currentTarget.href);
};
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
dialog.onclose = () => {video.pause();sync()};
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
function setMenu(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('use').setAttribute('href',open ? '#icon-close' : '#icon-menu');
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{ if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('keydown',e=>{
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false);menu.focus(); }
});
function copyWithSelection(text) {
  const input = document.createElement('textarea');
  input.value = text;
  input.readOnly = true;
  input.style.position = 'fixed';
  input.style.opacity = '0';
  const previousFocus = document.activeElement;
  document.body.append(input);
  try {
    input.select();
    input.setSelectionRange(0, text.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    input.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}
const statusText = document.querySelector('.toast');
let notice;
document.querySelectorAll('.disk button').forEach((button,i) => {
  const link = button.previousElementSibling;
  const provider = link.querySelector('.mark').nextSibling.textContent.trim();
  function useShareText() {
    return i === 0 && !document.getElementById(location.hash.slice(1))?.classList.contains('cloud-target');
  }
  if (i === 0) {
    function updateCopyLabel() {
      button.title = useShareText() ? '复制夸克分享内容' : '复制夸克网盘链接';
      button.setAttribute('aria-label', button.title);
    }
    updateCopyLabel();
    window.addEventListener('hashchange', updateCopyLabel);
  }
  button.onclick = async () => {
    const shareText = useShareText();
    const content = shareText ? document.getElementById('quark-share-content').textContent : link.href;
    let copied;
    try { await navigator.clipboard.writeText(content); copied=true; }
    catch {copied = copyWithSelection(content)}
    if (!copied) {window.prompt('请手动复制网盘地址',link.href);return}
    statusText.textContent = shareText ? '已复制夸克分享内容' : '已复制'+provider+'链接';
    clearTimeout(notice);
    notice = setTimeout(()=>statusText.textContent='',2300);
  };
});
