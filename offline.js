if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => {
    document.querySelector('#offline-status').textContent = 'Saved for offline viewing on this device.';
  }).catch(() => {});
}
