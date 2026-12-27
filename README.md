# sornisith.github.io: personal website

The page at https://sornisith.github.io/: links, modules, app templates and other code. Every push to `main` updates it.

## Change the page

| File | Content |
| --- | --- |
| `index.html` | texts, links, colors, layout, honeycomb and font; a new module is one `<li>` line |
| `pages.js` | adds new public repos with a page to "Try it in your browser"; the text is the repo description |
| `sitemap.xml` | addresses for search engines; a new page here is one `<url>` line |
| `robots.txt` | the sitemaps of all sites under this address |
| `check.sh` | names modules that `index.html` does not have, and links that do not open |
| `google6c828f04295c3235.html` | shows Google who owns the site, do not delete |
| `share.png` | picture for links in chats, 1200 x 630 |

```bash
# edit the files, then:
./check.sh
git add -A && git commit -m "update page" && git push
```

- Font: Iosevka, small version inside `index.html`, license in `FONT-LICENSE`.
