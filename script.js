document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('toggleBtn');
  const videoFrame = document.getElementById('videoFrame');
  const video = document.getElementById('wildlifeVideo');

  const LABEL_PLAY = '▶ PLAY DOSSIER FOOTAGE';
  const LABEL_HIDE = '■ HIDE & PAUSE';

  function setButtonState(isPlaying) {
    toggleBtn.textContent = isPlaying ? LABEL_HIDE : LABEL_PLAY;
    toggleBtn.setAttribute('aria-pressed', String(isPlaying));
  }

  toggleBtn.addEventListener('click', () => {
    const isHidden = videoFrame.classList.contains('is-hidden');

    if (isHidden) {
      videoFrame.classList.remove('is-hidden');
      video.play();
      return;
    }

    if (!video.paused) {
      video.pause();
      videoFrame.classList.add('is-hidden');
    } else {
      video.play();
    }
  });

  video.addEventListener('play', () => setButtonState(true));
  video.addEventListener('pause', () => setButtonState(false));
});
