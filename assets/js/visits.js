// Only the public Umami website ID belongs in the page. The map stays in Umami.
(() => {
  const website = document.currentScript.dataset.websiteId;
  if (!website || location.origin !== 'https://niefeiteng.github.io') return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  // Count the homepage only, excluding referrers, query strings and fragments.
  const payload = { website, hostname: location.hostname, url: '/' };
  fetch('https://gateway.umami.is/api/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    keepalive: true,
    body: JSON.stringify({ type: 'event', payload })
  }).catch(() => {}); // The page must still work if analytics is blocked.
})();
