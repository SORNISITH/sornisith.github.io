# sornisith.github.io: personal website

The page at https://sornisith.github.io/: links, modules and app templates. Every push to `main` updates it.

## Change the page

| File | Content |
| --- | --- |
| `index.html` | texts, links, colors, layout, honeycomb and font; a new module is one `<li>` line |
| `pages.js` | adds new public repos with a page to "Try it in your browser"; the text is the repo description |
| `sitemap.xml` | addresses for search engines; a new page here is one `<url>` line |
| `robots.txt` | the sitemaps of all sites under this address |
| `check.sh` | names modules that `index.html` does not have, and links that do not open |
| `google6c828f04295c3235.html` | shows Google who owns the site, do not delete |
| `example/`, `example-sw.js` | module examples: the real Go programs as WebAssembly (`NAME/go.wasm.gz`), run by `go.js` in the tab of the visitor |
| `example/style.css` | style of the examples; `make page-example` in the main repo copies it into every page and builds every `go.wasm.gz` |
| `share.png` | picture for links in chats, 1200 x 630 |

```bash
# edit the files, then:
./check.sh
git add -A && git commit -m "update page" && git push
```

- Font: Iosevka, small version inside `index.html`, license in `FONT-LICENSE`.

## Official

The green mark in the footer, or beside the title, means: this address is in the list that SORNISITH signed.

| Website | Checked with |
| --- | --- |
| `sornisith.github.io/`, `/nz-modules/`, `/layout-demo/`, `/layout-editor/`, `/support-me/` | `official.js`, one signed list |
| `/nzkey-flash/`, `/nzkey-vault/` | their own signature for every file |

```bash
node sign.mjs verify          # checks the signature, here and online
node sign.mjs sign KEY.pem    # owner only: after a change of the list in sign.mjs
```

- Key (SHA-256): `4dbad5e6 25b33ca9 aa992028 198d2abc 8fc4e6ab e8558e03 80d63a85 d5fef3b1`, the same as NzKey Flash and NzKey Vault.
- A mark alone is no proof, a fake page can draw it: always check the address bar.
- The list signs addresses, not the content of the pages.
- The private key is never on GitHub.
