const signed = {"text":"{\"kind\":\"official websites\",\"official\":[\"https://sornisith.github.io/\",\"https://sornisith.github.io/nz-modules/\",\"https://sornisith.github.io/layout-demo/\",\"https://sornisith.github.io/layout-editor/\",\"https://sornisith.github.io/support-me/\"],\"date\":\"2026-12-27\"}","signature":"MW2Ndce+mC/hNVPgI7CpmEeUwi+o05sEBHeelclQwVpVyPfhEAnk1DBj16J3krDqyHTRlIEKKnfmw1gDIPixOQ==","key":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEQH9EcaSC08WS4cxF6qUtkk5YCzn839kBCm9bk4JNpgSBrBfG55SNZQ0KEl4QF7iFWynHDxuGYJvELL2IEwMDGg=="};
// Shows next to the logo if this is one of the signed websites. Signed with: node sign.mjs sign KEY
(async () => {
  const home = 'https://github.com/SORNISITH/sornisith.github.io#official', logo = document.querySelector('[data-official], header h1, h1');
  if (!signed || !logo || window !== window.top) return;
  const bytes = text => Uint8Array.from(atob(text), c => c.charCodeAt(0)), kind = { name: 'ECDSA', namedCurve: 'P-256', hash: 'SHA-256' };
  const key = await crypto.subtle.importKey('spki', bytes(signed.key), kind, false, ['verify']);
  const valid = await crypto.subtle.verify(kind, key, bytes(signed.signature), new TextEncoder().encode(signed.text));
  const here = location.origin + location.pathname.replace(/index\.html$/, ''), sites = valid ? JSON.parse(signed.text).official : [];
  const official = sites.some(site => new URL(site).pathname === '/' ? here === site : (here + '/').startsWith(site));
  if (!official && /^(localhost|127\.0\.0\.1|)$/.test(location.hostname)) return;
  const mark = document.createElement('a'), icon = '<svg width="1.15em" height="1.15em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg>';
  mark.href = home;
  mark.innerHTML = official ? icon + (innerWidth < 480 ? '' : 'Official') : 'Unofficial copy';
  mark.ariaLabel = official ? 'Official website' : 'Unofficial copy';
  mark.title = official ? 'Signed by SORNISITH for this address. Always check the address bar too.' : 'This address is not in the signed list of SORNISITH.';
  mark.id = 'official-mark';
  Object.assign(mark.style, { display: 'inline-flex', alignItems: 'center', gap: '.25em', flex: 'none', alignSelf: 'center', width: 'fit-content', margin: innerWidth < 480 ? '0 .3rem' : '0 .6rem', padding: '.2em .55em', font: '700 13px/1.3 Iosevka, ui-monospace, Menlo, Consolas, monospace', letterSpacing: 'normal', whiteSpace: 'nowrap', verticalAlign: 'middle', textDecoration: 'none', color: '#fff', background: official ? '#1a7f37' : '#5a6470' });
  if (/^H\d$/.test(logo.tagName)) logo.append(mark); else logo.after(mark);
})().catch(error => console.warn('official mark:', error));
