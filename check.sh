#!/usr/bin/env bash
# check.sh: names modules that index.html does not have, and links that do not open
set -euo pipefail
cd "$(dirname "$0")"
site=https://sornisith.github.io bad=0
while read -r name; do
	grep -q "/nz-modules/modules/$name/\"" index.html || { echo "not on the page: $name"; bad=1; }
done < <(curl -fsS "$site/nz-modules/sitemap.xml" | grep -oE '/modules/[a-z0-9-]+/</loc>' | cut -d/ -f3)
links=$({ grep -oE 'href="/[^"]+"' index.html | cut -d'"' -f2 | sed "s#^#$site#"; grep -oE 'https://sornisith[^<]+' sitemap.xml; } | sort -u)
xargs -P 8 -I{} sh -c 'curl -fsSL -o /dev/null "{}" 2>/dev/null || { echo "does not open: {}"; exit 1; }' <<<"$links" || bad=1
[ $bad = 0 ] && echo "ok: $(wc -l <<<"$links") links"
exit $bad
