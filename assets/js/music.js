(() => {
  const player = document.querySelector('.music');
  const track = player.querySelector('audio');
  const toggle = player.querySelector('.music-toggle');
  const mute = player.querySelector('.music-mute');
  const volume = player.querySelector('input');
  const status = document.querySelector('.music-status');

  // Some phones manage media volume entirely through the system controls.
  const initialVolume = volume.valueAsNumber / 100;
  try {
    track.volume = initialVolume;
    volume.hidden = Math.round(track.volume * 100) !== volume.valueAsNumber;
  } catch {
    volume.hidden = true;
  }

  function syncPlayback() {
    const playing = !track.paused && !track.error;
    player.classList.toggle('playing', playing);
    toggle.setAttribute('aria-label', playing ? 'Pause East Lake' : 'Play East Lake');
    toggle.title = playing ? 'Pause background music' : 'Play background music';
  }

  function syncVolume() {
    const silent = track.muted || track.volume === 0;
    player.classList.toggle('muted', silent);
    mute.title = silent ? 'Unmute music' : 'Mute music';
    mute.setAttribute('aria-label', mute.title);
    volume.value = track.muted ? 0 : Math.round(track.volume * 100);
  }

  function reportError() {
    status.textContent = 'Music unavailable. Press play to retry.';
    syncPlayback();
  }

  toggle.addEventListener('click', async () => {
    if (!track.paused && !track.error) {
      track.pause();
      return;
    }
    status.textContent = '';
    if (!track.src || track.error) track.src = track.dataset.src;
    try {
      await track.play();
    } catch (error) {
      // Pausing before playback starts cancels the pending play request.
      if (error.name !== 'AbortError') reportError();
    }
  });
  mute.addEventListener('click', () => {
    if (!volume.hidden && track.volume === 0) {
      track.volume = initialVolume;
      track.muted = false;
    } else {
      track.muted = !track.muted;
    }
  });
  volume.addEventListener('input', () => {
    track.volume = volume.valueAsNumber / 100;
    track.muted = false;
  });
  track.addEventListener('volumechange', syncVolume);
  track.addEventListener('play', syncPlayback);
  track.addEventListener('pause', syncPlayback);
  track.addEventListener('error', reportError);

  // Keep pause within reach when the profile scrolls out of view.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      player.classList.toggle('offscreen', !entry.isIntersecting);
    }).observe(player);
  }
  player.hidden = false;
})();
