const signed = {"text":"{\"kind\":\"official websites\",\"official\":[\"https://sornisith.github.io/\",\"https://sornisith.github.io/nz-modules/\",\"https://sornisith.github.io/layout-demo/\",\"https://sornisith.github.io/layout-editor/\",\"https://sornisith.github.io/support-me/\"],\"date\":\"2026-12-27\"}","signature":"MW2Ndce+mC/hNVPgI7CpmEeUwi+o05sEBHeelclQwVpVyPfhEAnk1DBj16J3krDqyHTRlIEKKnfmw1gDIPixOQ==","key":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEQH9EcaSC08WS4cxF6qUtkk5YCzn839kBCm9bk4JNpgSBrBfG55SNZQ0KEl4QF7iFWynHDxuGYJvELL2IEwMDGg=="};
// Shows in the footer if this is one of the signed websites, with the fingerprint of the key. Signed with: node sign.mjs sign KEY
(async () => {
  const home = 'https://github.com/SORNISITH/sornisith.github.io#official';
  if (!signed || window !== window.top) return;
  const bytes = text => Uint8Array.from(atob(text), c => c.charCodeAt(0)), kind = { name: 'ECDSA', namedCurve: 'P-256', hash: 'SHA-256' };
  const key = await crypto.subtle.importKey('spki', bytes(signed.key), kind, false, ['verify']);
  const valid = await crypto.subtle.verify(kind, key, bytes(signed.signature), new TextEncoder().encode(signed.text));
  const print = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes(signed.key)))].map(b => b.toString(16).padStart(2, '0')).join('').match(/.{8}/g).join(' ');
  const here = location.origin + location.pathname.replace(/index\.html$/, ''), sites = valid ? JSON.parse(signed.text).official : [];
  const official = sites.some(site => new URL(site).pathname === '/' ? here === site : (here + '/').startsWith(site));
  if (!official && /^(localhost|127\.0\.0\.1|)$/.test(location.hostname)) return;
  const mark = document.createElement('a');
  mark.id = 'official-mark';
  mark.href = home;
  mark.innerHTML = official ? '<svg width="1.15em" height="1.15em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg>Official' : 'Unofficial copy';
  mark.title = official ? 'Signed by SORNISITH for this address. Key: ' + print : 'This address is not in the signed list of SORNISITH.';
  Object.assign(mark.style, { display: 'inline-flex', alignItems: 'center', gap: '.25em', flex: 'none', width: 'fit-content', padding: '.2em .55em', font: '700 13px/1.3 Iosevka, ui-monospace, Menlo, Consolas, monospace', whiteSpace: 'nowrap', verticalAlign: 'middle', textDecoration: 'none', color: '#fff', background: official ? '#1a7f37' : '#5a6470' });
  // beside the title: the support page, and the editors that fill the screen
  if (/^\/support-me\/|\/(layout-dev|studio|settings-dev)$/.test(location.pathname)) { mark.style.margin = '0 .6rem'; document.querySelector('header h1, h1')?.append(mark); return; }
  let place = document.querySelector('[data-signed]');
  if (place?.dataset.signed === 'small') { place.style.marginLeft = 'auto'; place.append(mark); return; }
  if (!place) document.body.append(place = document.createElement('footer'));
  const text = document.createElement('span'), code = document.createElement('code');
  code.textContent = print;
  text.append(official ? 'Signed by SORNISITH. Key (SHA-256): ' : 'The official address is ' + JSON.parse(signed.text).official[0]);
  if (official) text.append(code);
  Object.assign(code.style, { font: 'inherit', padding: 0, border: 0, background: 'none', color: 'inherit' });
  Object.assign(text.style, { flex: '1 1 16rem', margin: 0, minWidth: 0, overflowWrap: 'anywhere' });
  Object.assign(place.style, { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '.5rem .75rem', font: '400 13px/1.5 Iosevka, ui-monospace, Menlo, Consolas, monospace' });
  if (place.tagName === 'FOOTER') place.style.padding = '1rem 1.25rem';
  place.append(mark, text);
})().catch(error => console.warn('official mark:', error));
