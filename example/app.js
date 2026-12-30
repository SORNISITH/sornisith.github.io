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

  const STATIC_DEMOS = {
    "user-ui": { title: "User profile", columns: ["Name", "Contact", "Status"], rows: [["Dara Sok", "dara@example.com", "Active"], ["Sophea Chan", "sophea@example.com", "Active"]] },
    "auth-ui": { title: "Accounts", columns: ["User", "Email", "Status"], rows: [["Dara Sok", "dara@example.com", "Signed in"], ["Sophea Chan", "sophea@example.com", "Email verified"]] },
    "auth-api": { title: "Accounts", columns: ["User", "Email", "Status"], rows: [["Dara Sok", "dara@example.com", "Signed in"], ["Sophea Chan", "sophea@example.com", "Email verified"]] },
    "auth-perm": { title: "Roles and permissions", columns: ["Role", "Access", "Status"], rows: [["root", "All settings", "Protected"], ["admin", "Manage users", "Active"], ["user", "Own records", "Active"]] },
    "auth-perm-ui": { title: "Roles and permissions", columns: ["Role", "Access", "Status"], rows: [["root", "All settings", "Protected"], ["admin", "Manage users", "Active"], ["user", "Own records", "Active"]] },
    "storefront-ui": { title: "Shop products", columns: ["Product", "Price", "Availability"], rows: [["Palm sugar", "$4.00", "In stock"], ["Iced coffee", "$3.50", "In stock"], ["Kampot pepper", "$8.00", "Low stock"]] },
    "ecommerce-ui": { title: "Shop products", columns: ["Product", "Price", "Availability"], rows: [["Palm sugar", "$4.00", "In stock"], ["Iced coffee", "$3.50", "In stock"], ["Kampot pepper", "$8.00", "Low stock"]] },
    "seller-ui": { title: "Seller listings", columns: ["Product", "Price", "Status"], rows: [["Palm sugar", "$4.00", "Published"], ["Iced coffee", "$3.50", "Draft"]] },
    "pcbuild-ui": { title: "PC builds", columns: ["Build", "Budget", "Status"], rows: [["Everyday desktop", "$650", "Ready"], ["Creator workstation", "$1,400", "Draft"]] },
    "pos-ui": { title: "Recent sales", columns: ["Receipt", "Total", "Status"], rows: [["R-1042", "$18.50", "Paid"], ["R-1041", "$32.00", "Paid"]] },
    "booking-ui": { title: "Appointments", columns: ["Customer", "Time", "Status"], rows: [["Dara Sok", "Today · 10:30", "Confirmed"], ["Sophea Chan", "Today · 13:00", "Pending"]] },
    "booking-api": { title: "Appointments", columns: ["Customer", "Time", "Status"], rows: [["Dara Sok", "Today · 10:30", "Confirmed"], ["Sophea Chan", "Today · 13:00", "Pending"]] },
    "ride-ui": { title: "Ride requests", columns: ["Passenger", "Destination", "Status"], rows: [["Dara Sok", "Central Market", "Driver assigned"], ["Sophea Chan", "Riverside", "Waiting"]] },
    "ride-api": { title: "Ride requests", columns: ["Passenger", "Destination", "Status"], rows: [["Dara Sok", "Central Market", "Driver assigned"], ["Sophea Chan", "Riverside", "Waiting"]] },
    "invoice-api": { title: "Invoices", columns: ["Invoice", "Amount", "Status"], rows: [["INV-1042", "$84.00", "Paid"], ["INV-1043", "$26.50", "Due"]] },
    "pay-api": { title: "Payments", columns: ["Reference", "Amount", "Status"], rows: [["PAY-1042", "$84.00", "Complete"], ["PAY-1043", "$26.50", "Pending"]] },
    "pay-ui": { title: "Payments", columns: ["Reference", "Amount", "Status"], rows: [["PAY-1042", "$84.00", "Complete"], ["PAY-1043", "$26.50", "Pending"]] },
    "khqr-api": { title: "KHQR payments", columns: ["Reference", "Amount", "Status"], rows: [["KHQR-1001", "$10.00", "Paid"], ["KHQR-1002", "$24.00", "Waiting"]] },
    "file-ui": { title: "Files", columns: ["File", "Size", "Status"], rows: [["profile-photo.jpg", "248 KB", "Ready"], ["receipt.pdf", "82 KB", "Ready"]] },
    "file-api": { title: "Files", columns: ["File", "Size", "Status"], rows: [["profile-photo.jpg", "248 KB", "Ready"], ["receipt.pdf", "82 KB", "Ready"]] },
    "comment-ui": { title: "Comments", columns: ["Writer", "Comment", "Status"], rows: [["Sophea Chan", "The service was excellent.", "Approved"], ["Dara Sok", "Would recommend.", "Needs review"]] },
    "comment-api": { title: "Comments", columns: ["Writer", "Comment", "Status"], rows: [["Sophea Chan", "The service was excellent.", "Approved"], ["Dara Sok", "Would recommend.", "Needs review"]] },
    "contact-api": { title: "Inbox", columns: ["From", "Message", "Status"], rows: [["Dara Sok", "Please send more details.", "Unread"], ["Sophea Chan", "Thank you for your help.", "Read"]] },
    "newsletter-api": { title: "Subscribers", columns: ["Name", "Email", "Status"], rows: [["Dara Sok", "dara@example.com", "Subscribed"], ["Sophea Chan", "sophea@example.com", "Subscribed"]] },
    "auction-ui": { title: "Auctions", columns: ["Item", "Highest bid", "Status"], rows: [["Camera lens", "$120", "Open"], ["Desk lamp", "$28", "Ending soon"]] },
    "auction-api": { title: "Auctions", columns: ["Item", "Highest bid", "Status"], rows: [["Camera lens", "$120", "Open"], ["Desk lamp", "$28", "Ending soon"]] },
    "repair-ui": { title: "Repair jobs", columns: ["Job", "Customer", "Status"], rows: [["Laptop screen", "Dara Sok", "In progress"], ["Phone battery", "Sophea Chan", "Ready"]] },
    "repair-api": { title: "Repair jobs", columns: ["Job", "Customer", "Status"], rows: [["Laptop screen", "Dara Sok", "In progress"], ["Phone battery", "Sophea Chan", "Ready"]] },
    "staff-ui": { title: "Staff tasks", columns: ["Task", "Assigned to", "Status"], rows: [["Review new orders", "Sophea Chan", "Open"], ["Update stock count", "Dara Sok", "Done"]] },
    "project-ui": { title: "Project tasks", columns: ["Task", "Owner", "Status"], rows: [["Prepare launch", "Sophea Chan", "In progress"], ["Review checklist", "Dara Sok", "Done"]] },
    "print-ui": { title: "Print jobs", columns: ["Job", "Copies", "Status"], rows: [["Invoice batch", "12", "Queued"], ["Store labels", "40", "Ready"]] },
    "print-api": { title: "Print jobs", columns: ["Job", "Copies", "Status"], rows: [["Invoice batch", "12", "Queued"], ["Store labels", "40", "Ready"]] },
    "layout-ui": { title: "Page layouts", columns: ["Page", "Theme", "Status"], rows: [["Home page", "Light", "Published"], ["Staff page", "Dark", "Draft"]] },
    "layout-module-app": { title: "Page layouts", columns: ["Page", "Theme", "Status"], rows: [["Home page", "Light", "Published"], ["Staff page", "Dark", "Draft"]] },
    "settings-api": { title: "App settings", columns: ["Setting", "Value", "Status"], rows: [["Default language", "English", "Saved"], ["Page size", "20 items", "Saved"]] },
    "theme-ui": { title: "Themes", columns: ["Theme", "Mode", "Status"], rows: [["Default", "Light and dark", "Active"], ["Nord", "Dark", "Available"]] },
    "ui-studio": { title: "UI components", columns: ["Component", "Style", "Status"], rows: [["Primary button", "Blue", "Ready"], ["Product card", "Compact", "Ready"]] },
    "support-me": { title: "Support options", columns: ["Method", "Example amount", "Status"], rows: [["KHQR", "$5.00", "Available"], ["PayPal", "$10.00", "Available"]] }
  };

  function renderStaticPreview(doc, frame) {
    const slug = (frame.title || "example").replace(/\s+preview$/i, "").trim().toLowerCase();
    const demo = STATIC_DEMOS[slug] || { title: "Sample records", columns: ["Example", "Details", "Status"], rows: [[slug || "module", "Static preview data", "Ready"], ["Sample item", "Example only", "Available"]] };
    let style = doc.getElementById("static-demo-style");
    if (!style) {
      style = doc.createElement("style");
      style.id = "static-demo-style";
      style.textContent = ".static-demo{box-sizing:border-box;width:100%;max-width:58rem;margin:0 auto;padding:1rem;color:var(--nz-text,#222);font:inherit}.static-demo-head{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-bottom:1rem}.static-demo h1{font-size:1.25rem;margin:0}.static-demo p{margin:.3rem 0;color:var(--nz-muted,#666)}.static-demo button,.static-demo input{font:inherit;padding:.4rem .65rem;border:1px solid var(--nz-line,#ccc);background:var(--nz-panel,#fff);color:var(--nz-text,#222)}.static-demo button{cursor:pointer}.static-demo button.primary{background:var(--nz-primary,#1f5fa8);border-color:var(--nz-primary,#1f5fa8);color:var(--nz-on-primary,#fff)}.static-demo .search{display:block;margin:0 0 1rem}.static-demo .search span{display:block;font-size:.85rem;margin-bottom:.25rem}.static-demo .search input{width:min(100%,24rem)}.static-demo .card{border:1px solid var(--nz-line,#ccc);background:var(--nz-panel,#fff);padding:1rem;overflow:hidden}.static-demo .card-head{display:flex;justify-content:space-between;gap:1rem;align-items:center;flex-wrap:wrap;margin-bottom:.75rem}.static-demo .table-wrap{max-width:100%;overflow-x:auto}.static-demo table{width:100%;table-layout:fixed;border-collapse:collapse;text-align:left}.static-demo th,.static-demo td{overflow-wrap:anywhere}.static-demo th,.static-demo td{padding:.55rem;border-bottom:1px solid var(--nz-line2,var(--nz-line,#ccc));vertical-align:top}.static-demo th{font-size:.85rem;color:var(--nz-muted,#666)}.static-demo .demo-state{white-space:nowrap}.static-demo .demo-state button{padding:.2rem .45rem;font-size:.8rem}.static-demo .foot{font-size:.8rem;margin-top:.8rem}";
      doc.head.appendChild(style);
    }
    const page = doc.createElement("main");
    page.className = "static-demo";
    page.innerHTML = "<div class=\"static-demo-head\"><div><h1></h1><p>Browser-only simulation · sample data</p></div><button type=\"button\" class=\"primary\" data-add>＋ Add sample</button></div><label class=\"search\"><span>Filter records</span><input type=\"search\" placeholder=\"Search sample data\"></label><section class=\"card\"><div class=\"card-head\"><strong></strong><span aria-live=\"polite\"></span></div><div class=\"table-wrap\"><table><thead><tr></tr></thead><tbody></tbody></table></div></section><p class=\"foot\">Actions change only this preview. Reload to reset. No Go endpoint is called.</p>";
    page.querySelector("h1").textContent = demo.title;
    const headings = page.querySelector("thead tr");
    demo.columns.forEach(label => { const th = doc.createElement("th"); th.textContent = label; headings.appendChild(th); });
    const actionHead = doc.createElement("th"); actionHead.textContent = "Demo action"; headings.appendChild(actionHead);
    const body = page.querySelector("tbody");
    const search = page.querySelector("input[type=search]");
    const count = page.querySelector(".card-head span");
    let rows = demo.rows.map(row => [...row]);
    function draw() {
      const query = search.value.trim().toLowerCase();
      body.replaceChildren();
      const visible = rows.filter(row => row.join(" ").toLowerCase().includes(query));
      visible.forEach(row => {
        const tr = doc.createElement("tr");
        row.forEach(value => { const td = doc.createElement("td"); td.textContent = value; tr.appendChild(td); });
        const action = doc.createElement("td"); action.className = "demo-state";
        const button = doc.createElement("button"); button.type = "button"; button.textContent = "Mark reviewed";
        button.addEventListener("click", () => { row[row.length - 1] = "Reviewed in preview"; draw(); });
        action.appendChild(button); tr.appendChild(action); body.appendChild(tr);
      });
      count.textContent = `${visible.length} of ${rows.length} sample records`;
    }
    search.addEventListener("input", draw);
    page.querySelector("[data-add]").addEventListener("click", () => {
      const n = rows.length + 1;
      rows.push([`Sample ${n}`, "Added in this preview", "New"]);
      draw();
    });
    doc.body.replaceChildren(page);
    draw();
  }

  const sel = document.getElementById("theme-select");
  const frame = document.getElementById("preview");
  let current = localStorage.getItem("nz-example-theme") || "default";
  if (sel) sel.value = current;

  function setTheme(name) {
    current = name || "default";
    localStorage.setItem("nz-example-theme", current);
    if (sel) sel.value = current;
    if (frame && frame.contentDocument) applyThemeToDoc(frame.contentDocument, current);
  }

  if (sel) {
    sel.addEventListener("change", () => setTheme(sel.value));
  }
  if (frame) {
    frame.addEventListener("load", () => {
      const doc = frame.contentDocument;
      if (!doc) return;
      applyThemeToDoc(doc, current);
      renderStaticPreview(doc, frame);
      document.querySelectorAll(".panel-head .note").forEach(n => { if (n.textContent.includes("static preview")) n.textContent = "(sample data · browser-only interactions)"; });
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
