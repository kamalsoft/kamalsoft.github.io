// Runs before first paint: paints the saved dark background so a dark-theme visitor does not see a white flash.
// Only sets the page background; the app then draws its own theme. Nothing is sent anywhere.
(function () {
  try {
    if (localStorage.getItem('theme') === 'dark') document.documentElement.style.backgroundColor = '#101025';
  } catch (e) { /* storage blocked: light for this visit */ }
})();
