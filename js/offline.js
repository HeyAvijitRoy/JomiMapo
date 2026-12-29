if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register(document.currentScript.dataset.worker).catch((err) => {
    console.warn('Offline support unavailable:', err);
  });
}
