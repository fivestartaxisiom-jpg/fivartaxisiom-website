/* Fits the big name to the screen, takes ?n=&t= overrides, closes on tap or back. */
(function(){
  var board = document.querySelector('.board');
  var box = document.querySelector('.board__name');
  var span = box && box.querySelector('span');
  var compEl = document.querySelector('.board__company');
  function param(name){ try { return new URLSearchParams(location.search).get(name) || ''; } catch(e){ return ''; } }
  var qn = param('n'), qt = param('t');
  if (qn && span) span.textContent = qn;
  if (qt && compEl) { compEl.textContent = qt; compEl.hidden = false; }
  function fit(){
    if(!box||!span) return;
    var maxW = box.clientWidth * 0.96, maxH = box.clientHeight * 0.94;
    span.style.fontSize = '160px';
    var size = 160;
    // Binary search down until the text fits both width and height.
    var lo = 14, hi = 320, best = 14;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      span.style.fontSize = mid + 'px';
      if (span.scrollWidth <= maxW + 1 && span.scrollHeight <= maxH + 1) { best = mid; lo = mid + 1; }
      else hi = mid - 1;
    }
    span.style.fontSize = best + 'px';
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', function(){ setTimeout(fit, 150); });
  try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(function(){}); } catch(e){}
  try { if (document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(function(){}); } catch(e){}
  if (document.readyState !== 'loading') fit(); else document.addEventListener('DOMContentLoaded', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  function close(){
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function(){}); } catch(e){}
    try { window.close(); } catch(e){}
    setTimeout(function(){
      if (history.length > 1) history.back();
      else { document.body.innerHTML = '<div style="height:100%;display:flex;align-items:center;justify-content:center;color:#fff;font:16px sans-serif">Board closed</div>'; }
    }, 150);
  }
  document.addEventListener('click', function(e){
    if (e.target && e.target.closest && e.target.closest('a')) return;
    close();
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' || e.key === 'Backspace') close(); });
  window.closeBoard = close;
})();
