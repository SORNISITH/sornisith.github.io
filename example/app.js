(function(){
  const THEMES = {"default":{"scheme":"light dark","bg":"light-dark(#f2f2f2,#14171b)","panel":"light-dark(#fff,#1c2025)","head":"light-dark(#e9e9e9,#272c33)","line":"light-dark(#c8c8c8,#3d444d)","line2":"light-dark(#dcdcdc,#2e343b)","text":"light-dark(#222,#dfe3e8)","muted":"light-dark(#636363,#9ba4ae)","primary":"light-dark(#1f5fa8,#7db7f2)","on-primary":"light-dark(#fff,#08213a)","good":"light-dark(#1a7f37,#62cf7f)","bad":"light-dark(#c0392b,#ff8f82)","warn":"light-dark(#8a5a00,#e6b450)","nav":"#1f2d3d","on-nav":"#fff","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"gruvbox-dark":{"scheme":"dark","bg":"#282828","panel":"#32302f","head":"#3c3836","line":"#665c54","line2":"#504945","text":"#ebdbb2","muted":"#bdae93","primary":"#83a598","on-primary":"#282828","good":"#b8bb26","bad":"#fb7a68","warn":"#fabd2f","nav":"#1d2021","on-nav":"#ebdbb2","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"gruvbox-light":{"scheme":"light","bg":"#f2e5bc","panel":"#fbf1c7","head":"#ebdbb2","line":"#bdae93","line2":"#d5c4a1","text":"#3c3836","muted":"#665c54","primary":"#076678","on-primary":"#fbf1c7","good":"#5f5b0a","bad":"#9d0006","warn":"#7c4f00","nav":"#3c3836","on-nav":"#fbf1c7","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"nord":{"scheme":"dark","bg":"#2e3440","panel":"#3b4252","head":"#434c5e","line":"#5b6780","line2":"#4c566a","text":"#eceff4","muted":"#c3ccdb","primary":"#88c0d0","on-primary":"#2e3440","good":"#a3be8c","bad":"#eba0a6","warn":"#ebcb8b","nav":"#242933","on-nav":"#eceff4","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"dracula":{"scheme":"dark","bg":"#282a36","panel":"#343746","head":"#44475a","line":"#6272a4","line2":"#4b4f66","text":"#f8f8f2","muted":"#b9c0dc","primary":"#bd93f9","on-primary":"#282a36","good":"#50fa7b","bad":"#ff8585","warn":"#f1fa8c","nav":"#191a21","on-nav":"#f8f8f2","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"tokyo-night":{"scheme":"dark","bg":"#1a1b26","panel":"#24283b","head":"#292e42","line":"#414868","line2":"#343a55","text":"#c0caf5","muted":"#9aa5ce","primary":"#7aa2f7","on-primary":"#1a1b26","good":"#9ece6a","bad":"#f7768e","warn":"#e0af68","nav":"#16161e","on-nav":"#c0caf5","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"catppuccin-mocha":{"scheme":"dark","bg":"#181825","panel":"#1e1e2e","head":"#313244","line":"#585b70","line2":"#45475a","text":"#cdd6f4","muted":"#a6adc8","primary":"#89b4fa","on-primary":"#1e1e2e","good":"#a6e3a1","bad":"#f38ba8","warn":"#f9e2af","nav":"#11111b","on-nav":"#cdd6f4","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"catppuccin-latte":{"scheme":"light","bg":"#e6e9ef","panel":"#fafbfd","head":"#dce0e8","line":"#acb0be","line2":"#ccd0da","text":"#4c4f69","muted":"#5c5f77","primary":"#1a5ae0","on-primary":"#ffffff","good":"#2b7a1c","bad":"#c40d35","warn":"#875300","nav":"#4c4f69","on-nav":"#eff1f5","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"solarized-dark":{"scheme":"dark","bg":"#002b36","panel":"#073642","head":"#0d4452","line":"#3b6671","line2":"#1f4f5b","text":"#eee8d5","muted":"#a3b1b1","primary":"#53ade8","on-primary":"#002b36","good":"#b1c100","bad":"#ff8f87","warn":"#e0ad1c","nav":"#00212b","on-nav":"#eee8d5","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"solarized-light":{"scheme":"light","bg":"#eee8d5","panel":"#fdf6e3","head":"#e6dfca","line":"#bdb59f","line2":"#d6cfba","text":"#073642","muted":"#556a71","primary":"#1a69a4","on-primary":"#fdf6e3","good":"#5a6600","bad":"#bd211d","warn":"#7d5b00","nav":"#073642","on-nav":"#fdf6e3","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"one-dark":{"scheme":"dark","bg":"#21252b","panel":"#282c34","head":"#333842","line":"#5c6370","line2":"#3e4451","text":"#d7dae0","muted":"#abb2bf","primary":"#61afef","on-primary":"#21252b","good":"#98c379","bad":"#ec8f96","warn":"#e5c07b","nav":"#181a1f","on-nav":"#d7dae0","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"kanagawa":{"scheme":"dark","bg":"#1f1f28","panel":"#2a2a37","head":"#363646","line":"#54546d","line2":"#3f3f52","text":"#dcd7ba","muted":"#a6a69c","primary":"#7e9cd8","on-primary":"#16161d","good":"#98bb6c","bad":"#f08a94","warn":"#e6c384","nav":"#16161d","on-nav":"#dcd7ba","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"everforest":{"scheme":"dark","bg":"#2d353b","panel":"#343f44","head":"#3d484d","line":"#5c6a72","line2":"#475258","text":"#d3c6aa","muted":"#b3bbae","primary":"#a7c080","on-primary":"#2d353b","good":"#83c092","bad":"#f0a0a1","warn":"#dbbc7f","nav":"#232a2e","on-nav":"#d3c6aa","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"rose-pine":{"scheme":"dark","bg":"#191724","panel":"#1f1d2e","head":"#26233a","line":"#524f67","line2":"#403d52","text":"#e0def4","muted":"#a39fbd","primary":"#c4a7e7","on-primary":"#191724","good":"#9ccfd8","bad":"#eb6f92","warn":"#f6c177","nav":"#12101a","on-nav":"#e0def4","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"zenburn":{"scheme":"dark","bg":"#383838","panel":"#3f3f3f","head":"#4f4f4f","line":"#6f6f6f","line2":"#5a5a5a","text":"#dcdccc","muted":"#c0c0b0","primary":"#8cd0d3","on-primary":"#2b2b2b","good":"#9fc59f","bad":"#ecb3b3","warn":"#f0dfaf","nav":"#2b2b2b","on-nav":"#dcdccc","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"modus-operandi":{"scheme":"light","bg":"#f2f2f2","panel":"#ffffff","head":"#e0e0e0","line":"#9f9f9f","line2":"#c4c4c4","text":"#000000","muted":"#595959","primary":"#0031a9","on-primary":"#ffffff","good":"#006800","bad":"#a60000","warn":"#6f5500","nav":"#1e1e1e","on-nav":"#ffffff","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"},"modus-vivendi":{"scheme":"dark","bg":"#000000","panel":"#1e1e1e","head":"#303030","line":"#646464","line2":"#535353","text":"#ffffff","muted":"#a8a8a8","primary":"#2fafff","on-primary":"#000000","good":"#44bc44","bad":"#ff7f79","warn":"#d0bc00","nav":"#0d0e1c","on-nav":"#ffffff","font":"Iosevka,\"Iosevka Term\",ui-monospace,Menlo,Consolas,\"Noto Sans Khmer\",monospace","gap":"12px","round":"0","border":"1px solid var(--nz-line)","shadow":"none"}};

  function themeCSS(name) {
    const t = THEMES[name] || THEMES["default"];
    const vars = Object.entries(t).map(([k, v]) => `--nz-${k}:${v}`).join(";");
    return `:root{color-scheme:${t.scheme};${vars}}`;
  }

  function applyThemeToDoc(doc, name) {
    if (!doc || !doc.head) return;
    let st = doc.getElementById("nz-theme");
    if (!st) {
      st = doc.createElement("style");
      st.id = "nz-theme";
      doc.head.insertBefore(st, doc.head.firstChild);
    }
    st.textContent = themeCSS(name);
    const innerSel = doc.querySelector("select");
    if (innerSel && Array.from(innerSel.options).some(o => o.value === name || (name === "default" && o.value === ""))) {
      innerSel.value = name === "default" && Array.from(innerSel.options).some(o => o.value === "") ? "" : name;
    }
  }

  const sel = document.getElementById("theme-select");
  const frame = document.getElementById("preview");
  let live = false;
  let current = localStorage.getItem("nz-example-theme") || "default";
  if (sel) sel.value = current;

  function setTheme(name) {
    current = name || "default";
    localStorage.setItem("nz-example-theme", current);
    if (sel) sel.value = current;
    if (live) { frame.src = "/?theme=" + encodeURIComponent(name === "default" ? "" : name); return; }
    if (frame && frame.contentDocument) {
      applyThemeToDoc(frame.contentDocument, current);
      const view = frame.contentDocument.getElementById("view");
      if (view && view.contentDocument) applyThemeToDoc(view.contentDocument, current);
    }
  }

  if (sel) {
    sel.addEventListener("change", () => setTheme(sel.value));
  }
  if (frame) {
    frame.addEventListener("load", () => {
      const doc = frame.contentDocument;
      if (!doc || live) return;
      applyThemeToDoc(doc, current);
      doc.querySelectorAll("select").forEach(s => {
        if (Array.from(s.options).some(o => o.value === "nord")) {
          s.addEventListener("change", () => setTheme(s.value || "default"));
        }
      });
      doc.querySelectorAll("form").forEach(f => {
        f.addEventListener("submit", ev => {
          ev.preventDefault();
          let note = doc.getElementById("static-preview-toast");
          if (!note) {
            note = doc.createElement("p");
            note.id = "static-preview-toast";
            note.style.cssText = "position:fixed;bottom:10px;right:10px;margin:0;padding:.45rem .75rem;background:var(--nz-nav,#1f2d3d);color:var(--nz-on-nav,#fff);font-size:.82rem;border:1px solid var(--nz-line,#ccc)";
            doc.body.appendChild(note);
          }
          note.textContent = "Static preview: run `go run ./example` locally for live POST actions.";
        });
      });
    });
  }

  // runs the real Go program of the example in a worker, the preview then opens its pages
  async function run() {
    const note = document.querySelector(".panel-head .note");
    const say = text => { note.textContent = "(" + text + ")"; };
    if (!navigator.serviceWorker || !window.DecompressionStream) { say("static preview, this browser cannot run Go"); return; }
    const out = document.createElement("pre");
    out.className = "go-log";
    out.setAttribute("aria-label", "Output of the Go program");
    out.textContent = "$ go run ./example\n";
    frame.after(out);
    const go = new Worker("/example/go.js");
    go.onmessage = async ({ data }) => {
      if (data.log) { out.textContent = (out.textContent + data.log).slice(-20000); out.scrollTop = out.scrollHeight; }
      if (data.got) say(data.got < data.total ? `loading Go ${Math.round(100 * data.got / data.total)}% of ${(data.total / 1e6).toFixed(1)} MB` : "starting Go");
      if (data.ready) {
        await navigator.serviceWorker.ready;
        live = true;
        say("live: the Go program runs in this tab, reload starts it again");
        frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-modals allow-downloads allow-popups allow-popups-to-escape-sandbox");
        frame.removeAttribute("srcdoc");
        if (current === "default") frame.src = "/"; else setTheme(current);
      }
      if (data.error || data.exit) say("static preview, Go stopped: " + (data.error || "see the output"));
    };
    go.onerror = () => say("static preview, Go did not start");
    navigator.serviceWorker.addEventListener("message", ({ data, ports }) => {
      // cookies the page sets with JavaScript; the others stay in the Go program
      if (document.cookie) data.headers.push(["cookie", document.cookie]);
      go.postMessage(data, [ports[0]]);
    });
    navigator.serviceWorker.startMessages();
    go.postMessage({ run: location.pathname.split("/")[2] });
    try {
      await navigator.serviceWorker.register("/example-sw.js");
      await navigator.serviceWorker.ready;
    } catch { say("static preview, this browser cannot run Go"); go.terminate(); return; }
  }
  if (frame) run();

  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.getAttribute("data-copy"));
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent);
        const orig = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => btn.textContent = orig, 1200);
      } catch (_) {}
    });
  });

  document.querySelectorAll("[data-tab]").forEach(tab => {
    tab.addEventListener("click", () => {
      const id = tab.getAttribute("data-tab");
      document.querySelectorAll("[data-tab]").forEach(t => t.classList.toggle("active", t === tab));
      document.querySelectorAll("[data-pane]").forEach(p => p.classList.toggle("hidden", p.getAttribute("data-pane") !== id));
    });
  });

  const filterInput = document.getElementById("filter");
  if (filterInput) {
    filterInput.addEventListener("input", () => {
      const q = filterInput.value.trim().toLowerCase();
      document.querySelectorAll("[data-mod]").forEach(card => {
        const hay = card.getAttribute("data-mod");
        card.classList.toggle("hidden", q && !hay.includes(q));
      });
    });
  }
})();
