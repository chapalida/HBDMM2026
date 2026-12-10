const scene1 = document.getElementById('scene1');
const scene2 = document.getElementById('scene2');
const scene3 = document.getElementById('scene3');

// Scene 1 and 2
// Zoom IN: screen 1 grows past the viewer, screen 2 grows from small to full size
document.getElementById('toScene2').addEventListener('click', () => {
  scene1.classList.remove('active');
  scene1.classList.add('past');
  scene2.classList.add('active');
});

// Scene 2 and 3
document.getElementById('toScene3').addEventListener('click', () => {
  scene2.classList.remove('active');
  scene2.classList.add('past');
  scene3.classList.add('active');
});

const popups = document.querySelectorAll('.popup');

function openPopup(id) {
  const p = document.getElementById(id);
  p.classList.add('open');
  const v = p.querySelector('video');
  if (v) v.play().catch(() => {});      // ignore autoplay blocks
}

function closePopups() {
  popups.forEach(p => {
    p.classList.remove('open');
    const v = p.querySelector('video');
    if (v) { v.pause(); v.currentTime = 0; }
  });
}

document.getElementById('openVideo').addEventListener('click',   () => openPopup('popupVideo'));
document.getElementById('openPicture').addEventListener('click', () => openPopup('popupPicture'));
document.getElementById('openMail').addEventListener('click',    () => openPopup('popupMail'));

document.querySelectorAll('.circleClose').forEach(b => b.addEventListener('click', closePopups));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopups(); });