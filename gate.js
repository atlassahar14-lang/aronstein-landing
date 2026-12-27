/* own domain: always https (the code gate needs it) */
if (location.protocol === 'http:' && /(^|\.)aronstein\.co\.il$/.test(location.hostname)) location.replace('https://aronstein.co.il' + location.pathname + location.search + location.hash);

/* Supabase password-reset / sign-in links are forwarded to the management system */
(function () {
  try {
    var u = location.hash + location.search;
    if (/(access_token=|type=recovery|error_code=|[?&]code=|token_hash=)/.test(u)) {
      sessionStorage.setItem('aronstein_sys_entry', '1');
      location.replace('https://atlassahar14-lang.github.io/aronstein-pikuach/' + location.search + location.hash);
    }
  } catch (e) {}
})();

/* Soft password gate while the site is in draft. Not shown on localhost. Remove this block to open the site. */
(function () {
  var HASH = '58f966a9a6f34334c5d70a548d1c04674296c826c5c5162d49425ce2fe9b78cf';
  if (location.hostname === 'localhost') return;
  try { if (localStorage.getItem('aronstein_gate_ok') === '1') return; } catch (e) {}
  var root = document.documentElement;
  root.classList.add('locked');
  async function sha(s) {
    var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
  }
  document.addEventListener('DOMContentLoaded', function () {
    var g = document.createElement('div');
    g.id = 'gate';
    g.innerHTML = '<form><b>ארונשטיין</b><label for="gc">האתר בהכנה. קוד גישה</label>' +
      '<input id="gc" type="password" inputmode="numeric" autocomplete="off"><button class="send">כניסה</button><div role="status"></div></form>';
    document.body.append(g);
    var i = g.querySelector('input');
    i.focus();
    g.querySelector('form').onsubmit = async function (e) {
      e.preventDefault();
      if (await sha(i.value.trim()) === HASH) {
        try { localStorage.setItem('aronstein_gate_ok', '1'); } catch (x) {}
        root.classList.remove('locked');
        g.remove();
      } else {
        g.querySelector('[role=status]').textContent = 'קוד שגוי, נסה שוב';
        i.value = '';
        i.focus();
      }
    };
  });
})();
