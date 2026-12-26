// Adds public repos with a web page that this page does not link yet.
const known = new Set([...document.links].map(a => a.href)), list = document.querySelector('#open ul');
// shortcut: the 100 newest repos only, read more pages when there are more.
fetch('https://api.github.com/users/SORNISITH/repos?per_page=100&sort=created').then(r => r.ok ? r.json() : []).then(repos => {
  for (const repo of repos) {
    const url = new URL('/' + repo.name + '/', 'https://sornisith.github.io').href;
    if (!repo.has_pages || repo.fork || repo.archived || repo.name === 'sornisith.github.io' || known.has(url)) continue;
    const row = document.createElement('li'), link = document.createElement('a'), text = document.createElement('span'), address = document.createElement('code');
    link.href = url; link.textContent = repo.name; text.textContent = repo.description || ''; address.textContent = url.slice(8);
    row.append(link, text, address); list.append(row);
  }
}).catch(() => {});
