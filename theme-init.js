/* Apply the saved theme before first paint (light when nothing is saved). Nothing is sent anywhere. */
(function () {
  var t = "light";
  try { var s = localStorage.getItem("theme"); if (s === "light" || s === "dark") t = s; } catch (e) {}
  document.documentElement.dataset.theme = t;
})();
