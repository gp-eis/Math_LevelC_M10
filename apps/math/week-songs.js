(() => {
  'use strict';
  const player = document.querySelector('[data-math-song-player]');
  const weeks = Array.from(document.querySelectorAll('[data-song-week]'));
  const requestedWeek = new URLSearchParams(location.search).get('week');
  const selection = weeks.find(link => link.dataset.songWeek === requestedWeek) || weeks[0];
  if (!player || !selection) return;

  const { songWeek, songSrc, songPoster } = selection.dataset;
  const level = player.dataset.level;
  const caption = `Math · Level ${level} · Month 10 · Week ${songWeek}`;
  selection.setAttribute('aria-current', 'page');
  document.title = `GP Math · Level ${level} · Week ${songWeek} Song`;
  window.M10AMedia.mount({
    root: player,
    kind: 'song',
    week: Number(songWeek),
    caption,
    media: { src: songSrc, poster: songPoster, label: `${caption} Song` },
  });

  const video = player.querySelector('video');
  video.addEventListener('error', () => {
    player.querySelector('.week-song-note').textContent = 'The song could not load. Refresh this page to try again.';
  });
})();
