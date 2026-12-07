const galleryTabs = [...document.querySelectorAll('.gallery-list [role="tab"]')];
const compactGallery = matchMedia('(max-width: 720px)');
const galleryList = document.querySelector('.gallery-list');
const gallery = document.getElementById('gallery-view');
const galleryImage = document.getElementById('gallery-img');
const galleryDescription = document.getElementById('gallery-description');
const dialog = document.querySelector('.image-dialog');
const dialogImage = document.getElementById('dialog-img');
const screenshotInfo = {
  control: ['/images/showcase/redesign-control.webp', 'HaloTV 控制中心，使用毛玻璃的常用功能和音量亮度控件', '音量、亮度和常用设置，用遥控器快速调整。'],
  wallpaper: ['/images/showcase/redesign-wallpaper.webp', 'HaloTV 壁纸与屏保，静态壁纸和动态壁纸分类浏览', '静态壁纸、动态壁纸和屏保分类展示，线上和本地素材更好找。'],
  clock: ['/images/showcase/redesign-clock.webp', 'HaloTV 低亮翻页时钟屏保', '翻页时钟开启低亮文字，夜间看时间更柔和。'],
  settings: ['/images/showcase/redesign-settings.webp', 'HaloTV 设置页，左侧栏目和右侧选项', '按栏目浏览设置，进入前先看这栏可以调些什么。'],
  kids: ['/images/showcase/redesign-kids.webp', 'HaloTV 儿童模式与定时休息设置', '设置休息时间，也可以通过答题换取使用时间。']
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
