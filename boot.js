// Runs before the game: plain words when it cannot start, and no browser gestures on top of it.
(function () {
  var d = document, STUCK = 'The game could not start here. Try again, or open the page in Safari, Chrome or Firefox.', gl = null;
  function show(text) { var load = d.getElementById('load'); if (!load || load.dataset.failed) return; load.dataset.failed = 1; load.style.font = '600 20px/1.5 sans-serif'; load.style.padding = '24px'; load.textContent = text; var b = d.createElement('button'); b.textContent = 'Try again'; b.style.cssText = 'font:inherit;margin:18px auto 0;padding:10px 22px;border:0;border-radius:8px;background:#ffb51f;color:#1c1230'; b.onclick = function () { location.reload(); }; load.appendChild(b); }
  d.addEventListener('DOMContentLoaded', function () { try { gl = d.createElement('canvas').getContext('webgl2'); } catch (e) { /* none */ } if (!gl) show('This browser cannot draw the game. Open the page in Safari, Chrome or Firefox, or update your browser.'); else { var lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext(); } });
  addEventListener('error', function (e) { if (!e.target || e.target.tagName !== 'IMG') show(STUCK); }, true); addEventListener('unhandledrejection', function () { show(STUCK); });
  ['gesturestart', 'selectstart', 'dragstart', 'dblclick'].forEach(function (t) { d.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false }); });
})();
