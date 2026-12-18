const galleryTabs = [...document.querySelectorAll('.gallery-list [role="tab"]')];
const compactGallery = matchMedia('(max-width: 720px)');
const galleryList = document.querySelector('.gallery-list');
const gallery = document.getElementById('gallery-view');
const galleryImage = document.getElementById('gallery-img');
const galleryDescription = document.getElementById('gallery-description');
const dialog = document.querySelector('.image-dialog');
const dialogImage = document.getElementById('dialog-img');
const screenshotInfo = {
  "view-control": [
    "/images/5.0/control.webp",
    "HaloTV 5.0 控制中心",
    "集中调整常用设置。点下方的「编辑控制中心」，可替换或隐藏快捷入口。"
  ],
  "view-editor": [
    "/images/5.0/editor.webp",
    "HaloTV 5.0 编辑控制中心",
    "选中一个可编辑的位置，再到右侧挑选新功能。"
  ],
  "view-double": [
    "/images/5.0/double.webp",
    "HaloTV 5.0 双排桌面",
    "每排可放 4 到 8 个应用，单排、第二排预览、双排随你选。"
  ],
  "view-mapping": [
    "/images/5.0/mapping.webp",
    "HaloTV 5.0 按键映射",
    "为常用应用设置 3 个遥控器快捷键，只在普通桌面生效。"
  ],
  "view-clock": [
    "/images/5.0/clock.webp",
    "HaloTV 5.0 翻页时钟",
    "播放音乐时，时钟下方也可以显示歌曲信息。"
  ]
};

function selectTab(tabs, selected) {
  for (const tab of tabs) {
    tab.setAttribute('aria-selected', String(tab === selected));
    tab.tabIndex = tab === selected ? 0 : -1;
  }
}

function setGalleryOrientation() {
  galleryList.setAttribute('aria-orientation', compactGallery.matches ? 'horizontal' : 'vertical');
}
compactGallery.addEventListener('change', setGalleryOrientation);
setGalleryOrientation();

for (const tab of galleryTabs) {
  tab.addEventListener('click', () => {
    const [source, alt, caption] = screenshotInfo[tab.dataset.shot];
    selectTab(galleryTabs, tab);
    gallery.setAttribute('aria-labelledby', tab.id);
    galleryImage.src = source;
    galleryImage.alt = alt;
    galleryDescription.textContent = caption;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      galleryImage.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 200 });
    }
  });
}

function enableTabArrows(tabs, isVertical) {
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('keydown', event => {
      const previous = isVertical() ? 'ArrowUp' : 'ArrowLeft';
      const next = isVertical() ? 'ArrowDown' : 'ArrowRight';
      const destinations = {
        [previous]: (index + tabs.length - 1) % tabs.length,
        [next]: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      if (!(event.key in destinations)) return;
      event.preventDefault();
      const target = tabs[destinations[event.key]];
      target.focus();
      target.click();
    });
  }
}
enableTabArrows(galleryTabs, () => !compactGallery.matches);

function showImagePreview(image) {
  dialogImage.src = image.currentSrc || image.src;
  dialogImage.alt = image.alt;
  dialog.showModal();
}

document.querySelector('.gallery-zoom').addEventListener('click', () => showImagePreview(galleryImage));
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const quark = document.getElementById('quark-download');
function openQuarkFromFragment() {
  if (location.hash === '#quark-download') quark.open = true;
}
document.querySelector('a[href="#quark-download"]').addEventListener('click', () => {
  quark.open = true;
});
window.addEventListener('hashchange', openQuarkFromFragment);
openQuarkFromFragment();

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

document.getElementById('copy-quark-share').addEventListener('click', async () => {
  const share = document.getElementById('quark-share-content');
  const status = document.getElementById('quark-copy-status');
  try {
    await navigator.clipboard.writeText(share.textContent);
    status.textContent = '已复制完整分享内容。';
  } catch {
    status.textContent = copyWithSelection(share.textContent)
      ? '已复制完整分享内容。'
      : '无法复制，请打开夸克网盘链接。';
  }
});
