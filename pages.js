// Adds public repos with a web page that this page does not link yet.
const known = new Set([...document.links].map(a => a.href)), list = document.querySelector('#open');
// shortcut: the 100 newest repos only, read more pages when there are more.
fetch('https://api.github.com/users/SORNISITH/repos?per_page=100&sort=created').then(r => r.ok ? r.json() : []).then(repos => {
  for (const repo of repos) {
    const url = new URL('/' + repo.name + '/', 'https://sornisith.github.io').href;
    if (!repo.has_pages || repo.fork || repo.archived || repo.name === 'sornisith.github.io' || known.has(url)) continue;
    const row = document.createElement('li'), link = document.createElement('a'), text = document.createElement('span');
    link.href = url; link.textContent = repo.name; text.textContent = repo.description || '';
    row.append(link, text); list.append(row);
  }
}).catch(() => {});

// honeycomb: two neighbors with a link change places; waits while someone points at it, or cannot see it
const hive = document.querySelector('.hive'), still = matchMedia('(prefers-reduced-motion: reduce)');
const cells = [...hive.querySelectorAll('a')].map(link => {
  const text = link.querySelector('text'), x = +text.getAttribute('x'), y = +text.getAttribute('y');
  return { link, home: { x, y }, now: { x, y } };
});
let seen = true, last;
new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }).observe(hive);
function swap() {
  if (!seen || document.hidden || still.matches || hive.matches(':hover, :focus-within')) return;
  const pairs = cells.flatMap((a, i) => cells.slice(i + 1).filter(b => Math.hypot(a.now.x - b.now.x, a.now.y - b.now.y) < 120).map(b => [a, b])).filter(pair => !last || !pair.some(c => last.includes(c)));
  last = pairs[Math.floor(Math.random() * pairs.length)];
  [last[0].now, last[1].now] = [last[1].now, last[0].now];
  for (const { link, home, now } of last) link.style.translate = `${now.x - home.x}px ${now.y - home.y}px`;
}
setTimeout(swap, 800);
setInterval(swap, 2600);
