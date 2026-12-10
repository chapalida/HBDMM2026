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

function closeModal() {
  modal.style.display = 'none';
  video.pause();
  video.currentTime = 0; // Rewinds video to the start
}

// Close when clicking the 'X' button
const closeBtn = document.getElementById('closeVideo');
closeBtn.addEventListener('click', closeModal);

// option 1: popup video
const openVideo = document.getElementById('openVideo');
const video = document.getElementById('popupVideo');

// option 2: popup picture
const openPicture = document.getElementById('openPicture');
const picture = document.getElementById('popupPicture');

// option 3: popup mail
const openMail = document.getElementById('openMail');
const mail = document.getElementById('popupMail');

openVideo.addEventListener('click', () => {
  video.style.display = 'block';
  video.play();
});

openPicture.addEventListener('click', () => {
  picture.style.display = 'block';
});

openMail.addEventListener('click', () => {
  mail.style.display = 'block';
});
