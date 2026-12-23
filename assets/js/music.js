(() => {
  const player = document.querySelector('.music');
  const track = player.querySelector('audio');
  const toggle = player.querySelector('.music-toggle');
  const label = player.querySelector('.season');
  const next = player.querySelector('.music-next');
  const scenery = document.getElementById('scenery');
  const seasons = ['Spring', 'Summer', 'Autumn', 'Winter'];
  let index = startingSeason();
  const mute = player.querySelector('.music-mute');
  const volume = player.querySelector('input');
  const status = document.querySelector('.music-status');

  function startingSeason() {
    const key = 'vivaldi.lastStart';
    try {
      const last = localStorage.getItem(key);
      const choices = seasons.filter(season => season !== last);
      const selected = choices[Math.floor(Math.random() * choices.length)];
      localStorage.setItem(key, selected);
      return seasons.indexOf(selected);
    } catch {
      // Browsers that block storage still get a random start.
      return Math.floor(Math.random() * seasons.length);
    }
  }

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
    toggle.title = (playing ? 'Pause ' : 'Play ') + seasons[index] + ' by Vivaldi';
    toggle.setAttribute('aria-label', toggle.title);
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

  function startOnClick(event) {
    if (!event.isTrusted || event.target.closest('.effects-toggle')) return;
    document.removeEventListener('click', startOnClick);
    if (track.paused && !track.muted && track.volume > 0 && !track.error) play();
  }

  async function play({ autoplay = false } = {}) {
    // An explicit play request also cancels the fallback, even if paused later.
    document.removeEventListener('click', startOnClick);
    status.textContent = '';
    const file = 'assets/audio/' + seasons[index].toLowerCase() + '.mp3';
    if (track.getAttribute('src') !== file || track.error) track.src = file;
    try {
      await track.play();
    } catch (error) {
      if (error.name === 'NotAllowedError') {
        syncPlayback();
        if (autoplay) document.addEventListener('click', startOnClick);
        else status.textContent = 'Allow audio in your browser, then press play.';
      } else if (error.name !== 'AbortError') {
        reportError();
      }
    }
  }

  function showLandscape(season) {
    const photo = new Image();
    photo.alt = '';
    photo.dataset.season = season;
    photo.decoding = 'async';
    // Only the current season may replace the photo after a quick series of skips.
    photo.onload = () => {
      if (season === seasons[index]) scenery.replaceChildren(photo);
    };
    photo.onerror = () => {
      if (season === seasons[index]) scenery.replaceChildren();
    };
    photo.src = 'assets/img/seasons/' + season.toLowerCase() + '.jpg';
  }

  function showSeason() {
    label.textContent = seasons[index];
    document.dispatchEvent(new CustomEvent('seasonchange', { detail: seasons[index] }));
    showLandscape(seasons[index]);
    next.title = 'Next: ' + seasons[(index + 1) % seasons.length];
    next.setAttribute('aria-label', next.title);
    syncPlayback();
  }

  function advance(keepPlaying) {
    index = (index + 1) % seasons.length;
    status.textContent = '';
    showSeason();
    if (keepPlaying) play();
  }

  toggle.addEventListener('click', () => {
    if (track.paused || track.error) play();
    else track.pause();
  });
  next.addEventListener('click', () => advance(!track.paused && !track.error));
  track.addEventListener('ended', () => advance(true));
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
  showSeason();
  player.hidden = false;
  play({ autoplay: true });
})();
