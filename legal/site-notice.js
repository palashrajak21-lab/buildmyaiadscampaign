/* Tracking notice bar for buildmyaiadscampaign.com.
   Shows once per browser until the visitor clicks OK. Tracking is not blocked. */
(function(){
  var KEY = 'bmaac_notice_ok';
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}
  function show(){
    if (document.getElementById('bmaac-notice')) return;
    var css = document.createElement('style');
    css.textContent =
      '#bmaac-notice{position:fixed;left:12px;right:12px;bottom:12px;z-index:950;max-width:560px;margin:0 auto;' +
      'background:#161616;color:#E0E0E0;border:1px solid rgba(245,166,35,.35);border-radius:14px;padding:12px 14px;' +
      'display:flex;gap:12px;align-items:center;font:13px/1.5 Inter,-apple-system,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.5)}' +
      '#bmaac-notice a{color:#F5A623}' +
      '#bmaac-notice button{flex:none;background:#F5A623;color:#000;border:0;border-radius:50px;padding:8px 16px;font-weight:800;font-size:13px;cursor:pointer}';
    document.head.appendChild(css);
    var bar = document.createElement('div');
    bar.id = 'bmaac-notice';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Cookie notice');
    bar.innerHTML = '<span>We use cookies and similar tools (Meta Pixel, Microsoft Clarity) to measure our ads and improve this site. ' +
      'See our <a href="/privacy-policy/#cookies">Privacy Policy</a> to learn more or opt out.</span>' +
      '<button type="button">OK</button>';
    document.body.appendChild(bar);
    /* sit above the landing page's sticky booking bar when it is showing */
    function lift(){
      var s = document.getElementById('sticky-bar');
      var h = 0;
      if (s) { var r = s.getBoundingClientRect(); if (r.top < window.innerHeight) h = window.innerHeight - r.top; }
      bar.style.bottom = (12 + Math.max(0, h)) + 'px';
    }
    lift(); window.addEventListener('scroll', lift, { passive: true }); window.addEventListener('resize', lift);
    bar.querySelector('button').addEventListener('click', function(){
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      bar.remove();
      window.removeEventListener('scroll', lift); window.removeEventListener('resize', lift);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
