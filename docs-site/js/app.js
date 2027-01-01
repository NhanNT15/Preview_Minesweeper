(function () {
  const D = window.DOCS_DATA;
  const state = {
    activeId: "ov-mvvm",
    search: ""
  };

  const $ = (sel) => document.querySelector(sel);
  const sidebarNav = $("#sidebarNav");
  const pageBody = $("#pageBody");
  const tocList = $("#tocList");
  const searchInput = $("#globalSearch");
  const searchBanner = $("#searchResultsBanner");
  const glossaryModal = $("#glossaryModal");
  const glossaryTitle = $("#glossaryTitle");
  const glossaryBody = $("#glossaryBody");
  const themeToggle = $("#themeToggle");
  const sidebar = $("#sidebar");

  // --- Theme (Light / Dark) ---
  function initTheme() {
    const saved = localStorage.getItem("docs_theme");
    if (saved === "dark") document.documentElement.classList.add("dark");
    updateThemeBtn();
    themeToggle.addEventListener("click", () => {
      document.documentElement.classList.toggle("dark");
      localStorage.setItem("docs_theme", document.documentElement.classList.contains("dark") ? "dark" : "light");
      updateThemeBtn();
    });
  }

  function updateThemeBtn() {
    const isDark = document.documentElement.classList.contains("dark");
    themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  }

  // --- Highlight Glossary Terms inside HTML text ---
  function highlightTerms(html) {
    if (!html) return "";
    const keys = Object.keys(D.glossary).sort((a, b) => b.length - a.length);
    // Avoid replacing inside HTML tags or <code>/<button> attributes
    const parts = html.split(/(<[^>]+>)/g);
    return parts
      .map((part) => {
        if (part.startsWith("<")) return part;
        let out = part;
        for (const term of keys) {
          const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const rx = new RegExp(`\\b(${escaped})\\b`, "g");
          out = out.replace(rx, (m) => `<span class="term-chip" data-term="${term}">${m}</span>`);
        }
        return out;
      })
      .join("");
  }

  // --- Lightweight C# / XAML Syntax Highlighter ---
  function highlightCode(code) {
    const esc = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return esc
      .replace(/(\/\/[^\n]*)/g, '<span class="tok-com">$1</span>')
      .replace(/("(?:[^"\\]|\\.)*")/g, '<span class="tok-str">$1</span>')
      .replace(/\b(public|private|protected|static|readonly|const|class|partial|void|var|if|else|for|foreach|in|while|return|continue|new|await|async|using|try|catch|finally|throw|true|false|null|int|bool|string|double|Task)\b/g, '<span class="tok-kw">$1</span>')
      .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
  }

  // --- Sidebar Rendering ---
  function renderSidebar() {
    sidebarNav.innerHTML = D.sidebar
      .map(
        (grp) => `
      <div class="nav-group" data-group="${grp.id}">
        <button class="nav-group-btn" type="button">
          <span>${grp.title}</span>
          <span class="chevron">▾</span>
        </button>
        <div class="nav-group-items">
          ${grp.items
            .map(
              (item) =>
                `<button class="nav-item ${item.id === state.activeId ? "active" : ""}" data-id="${item.id}" type="button">${item.title}</button>`
            )
            .join("")}
        </div>
      </div>`
      )
      .join("");

    sidebarNav.querySelectorAll(".nav-group-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.parentElement.classList.toggle("collapsed");
      });
    });

    sidebarNav.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateTo(btn.dataset.id);
        sidebar.classList.remove("open");
      });
    });
  }

  // --- Navigation ---
  function navigateTo(id) {
    state.activeId = id;
    sidebarNav.querySelectorAll(".nav-item").forEach((el) => {
      el.classList.toggle("active", el.dataset.id === id);
    });
    renderPage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- Page Renderers ---
  function renderPage(id) {
    if (D.overviews[id]) {
      renderOverview(D.overviews[id]);
    } else if (D.flows[id]) {
      renderFlow(D.flows[id]);
    } else if (id === "glossary-all") {
      renderGlossaryPage();
    } else if (D.files[id]) {
      renderFilePage(id, D.files[id]);
    } else if (id === "qa-defense") {
      renderQaPage();
    }
    buildToc();
  }

  function renderOverview(ov) {
    pageBody.innerHTML = `
      <div class="page-header">
        <span class="badge">${ov.badge}</span>
        <h1>${ov.title}</h1>
        <p class="page-lead">${highlightTerms(ov.lead)}</p>
      </div>
      ${ov.sections
        .map(
          (s) => `
        <section class="card">
          <h2>${s.heading}</h2>
          ${highlightTerms(s.html)}
        </section>`
        )
        .join("")}
      ${
        ov.defenseTip
          ? `<div class="callout defense"><div class="callout-title">💡 Lưu ý khi vấn đáp</div>${highlightTerms(ov.defenseTip)}</div>`
          : ""
      }
    `;
  }

  function renderFlow(flow) {
    pageBody.innerHTML = `
      <div class="page-header">
        <span class="badge service">Interactive Flow</span>
        <h1>${flow.title}</h1>
        <p class="page-lead">${flow.lead}</p>
      </div>
      <div class="flow-canvas">
        ${flow.nodes
          .map(
            (n, i) => `
          <button class="flow-node ${i === 0 ? "selected" : ""}" data-node="${n.id}" type="button">${n.label}</button>
          ${i < flow.nodes.length - 1 ? '<span class="flow-arrow">→</span>' : ""}
        `
          )
          .join("")}
      </div>
      <div id="flowDetail" class="flow-detail"></div>
    `;

    const showNode = (nodeId) => {
      const node = flow.nodes.find((x) => x.id === nodeId) || flow.nodes[0];
      pageBody.querySelectorAll(".flow-node").forEach((b) => b.classList.toggle("selected", b.dataset.node === node.id));
      $("#flowDetail").innerHTML = `
        <h3 style="margin-top:0">${node.label}</h3>
        <p>${highlightTerms(node.desc)}</p>
        ${node.target ? `<button class="link-pill" data-nav="${node.target}" type="button">Xem chi tiết ${node.target} →</button>` : ""}
      `;
    };

    pageBody.querySelectorAll(".flow-node").forEach((b) => {
      b.addEventListener("click", () => showNode(b.dataset.node));
    });
    showNode(flow.nodes[0].id);
  }

  function renderGlossaryPage() {
    const entries = Object.entries(D.glossary);
    pageBody.innerHTML = `
      <div class="page-header">
        <span class="badge">Glossary</span>
        <h1>Từ điển thuật ngữ trọng điểm</h1>
        <p class="page-lead">Tổng hợp các khái niệm cốt lõi thường được hỏi khi bảo vệ đồ án. Toàn bộ định nghĩa đều xem được 100% offline.</p>
      </div>
      ${entries
        .map(
          ([key, g]) => `
        <section class="card">
          <h2>${g.title}</h2>
          <p><strong>Là gì?</strong> ${g.what}</p>
          <p><strong>Dùng ở đâu trong TN_Minesweeper?</strong> ${g.where}</p>
          ${
            g.links.length
              ? `<div class="glossary-links">${g.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">↗ ${l.label}</a>`).join("")}</div>`
              : ""
          }
        </section>`
        )
        .join("")}
    `;
  }

  function renderFilePage(path, f) {
    const badgeCls = f.badge.toLowerCase();
    const renderLinks = (arr) =>
      arr.length
        ? arr.map((p) => `<button class="link-pill" data-nav="${p}" type="button">${p}</button>`).join("")
        : '<span style="color:var(--text-muted);font-size:0.88rem">Không có</span>';

    pageBody.innerHTML = `
      <div class="page-header">
        <span class="badge ${badgeCls}">${f.badge}</span>
        <h1>${path}</h1>
        <p class="page-lead">${highlightTerms(f.summary)}</p>
      </div>

      <section class="card">
        <h2>Vị trí MVVM &amp; Liên kết file</h2>
        <p><strong>Tầng kiến trúc:</strong> ${f.layer}</p>
        <div><strong>Gọi tới:</strong><div class="cross-links">${renderLinks(f.calls)}</div></div>
        <div style="margin-top:10px"><strong>Được gọi bởi:</strong><div class="cross-links">${renderLinks(f.calledBy)}</div></div>
      </section>

      <section class="card">
        <h2>Hàm &amp; Thuộc tính quan trọng</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Tên</th><th>Tham số / Kiểu</th><th>Trả về</th><th>Vai trò</th></tr></thead>
            <tbody>
              ${f.members
                .map(
                  (m) => `<tr><td><code>${m.name}</code></td><td>${m.params}</td><td><code>${m.returns}</code></td><td>${highlightTerms(m.desc)}</td></tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      ${
        f.blocks.length
          ? `<h2>Giải thích chi tiết từng khối code</h2>` +
            f.blocks
              .map(
                (b, idx) => `
          <div class="code-block-card">
            <div class="code-block-head">
              <span>${b.title}</span>
              <button class="copy-btn" data-copy-idx="${idx}" type="button">Copy</button>
            </div>
            <pre class="code-pre"><code>${highlightCode(b.code)}</code></pre>
            <div class="code-explain">
              <div class="explain-row"><div class="explain-label">Đang làm gì?</div><div>${highlightTerms(b.what)}</div></div>
              <div class="explain-row"><div class="explain-label">Tại sao viết vậy?</div><div>${highlightTerms(b.why)}</div></div>
              <div class="explain-row"><div class="explain-label">Nếu bỏ/sai thì sao?</div><div>${highlightTerms(b.impact)}</div></div>
            </div>
          </div>`
              )
              .join("")
          : ""
      }
    `;

    pageBody.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.copyIdx);
        navigator.clipboard?.writeText(f.blocks[idx].code);
        btn.textContent = "Đã copy ✓";
        setTimeout(() => (btn.textContent = "Copy"), 1400);
      });
    });
  }

  function renderQaPage() {
    pageBody.innerHTML = `
      <div class="page-header">
        <span class="badge sql">Ôn tập vấn đáp</span>
        <h1>Câu hỏi &amp; Trả lời mẫu</h1>
        <p class="page-lead">Click vào từng câu hỏi để xem gợi ý trả lời ngắn gọn, đúng trọng tâm khi bảo vệ đồ án.</p>
      </div>
      ${D.qa
        .map(
          (item, i) => `
        <div class="qa-item ${i === 0 ? "open" : ""}">
          <button class="qa-q" type="button"><span>${item.q}</span><span>▾</span></button>
          <div class="qa-a">${highlightTerms(item.a)}</div>
        </div>`
        )
        .join("")}
    `;

    pageBody.querySelectorAll(".qa-q").forEach((btn) => {
      btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
    });
  }

  // --- Right Rail TOC ---
  function buildToc() {
    const headings = pageBody.querySelectorAll("h2");
    if (!headings.length) {
      tocList.innerHTML = '<li style="color:var(--text-muted)">Không có mục con</li>';
      return;
    }
    tocList.innerHTML = Array.from(headings)
      .map((h, i) => {
        const id = `sec-${i}`;
        h.id = id;
        return `<li><a href="#${id}">${h.textContent}</a></li>`;
      })
      .join("");
  }

  // --- Glossary Popover ---
  function openGlossary(term) {
    const g = D.glossary[term];
    if (!g) return;
    glossaryTitle.textContent = g.title;
    glossaryBody.innerHTML = `
      <p><strong>Là gì?</strong> ${g.what}</p>
      <p><strong>Trong dự án:</strong> ${g.where}</p>
      ${
        g.links.length
          ? `<div class="glossary-links">${g.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">↗ ${l.label}</a>`).join("")}</div>`
          : ""
      }
    `;
    glossaryModal.classList.remove("hidden");
  }

  $("#glossaryClose").addEventListener("click", () => glossaryModal.classList.add("hidden"));

  // Delegated clicks for cross-links & glossary terms
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      navigateTo(navBtn.dataset.nav);
      return;
    }
    const termChip = e.target.closest(".term-chip[data-term]");
    if (termChip) {
      openGlossary(termChip.dataset.term);
    }
  });

  // --- Global Instant Search ---
  function buildSearchIndex() {
    const items = [];
    Object.entries(D.overviews).forEach(([id, v]) => items.push({ id, label: v.title, type: "Tổng quan", text: v.lead }));
    Object.entries(D.flows).forEach(([id, v]) => items.push({ id, label: v.title, type: "Flow", text: v.lead }));
    Object.entries(D.files).forEach(([id, f]) => {
      const memText = f.members.map((m) => `${m.name} ${m.desc}`).join(" ");
      items.push({ id, label: id, type: f.badge, text: `${f.summary} ${memText}` });
    });
    Object.entries(D.glossary).forEach(([k, g]) =>
      items.push({ id: "glossary-all", term: k, label: g.title, type: "Thuật ngữ", text: `${g.what} ${g.where}` })
    );
    return items;
  }

  const searchIndex = buildSearchIndex();
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchBanner.classList.add("hidden");
      searchBanner.innerHTML = "";
      return;
    }
    const hits = searchIndex
      .filter((it) => it.label.toLowerCase().includes(q) || it.text.toLowerCase().includes(q))
      .slice(0, 10);

    searchBanner.classList.remove("hidden");
    searchBanner.innerHTML = hits.length
      ? `<strong>Tìm thấy ${hits.length} kết quả cho "${q}":</strong>
         <div class="search-hit-list">
           ${hits
             .map(
               (h) =>
                 `<div class="search-hit" data-hit-id="${h.id}" ${h.term ? `data-hit-term="${h.term}"` : ""}>
                    <span><strong>${h.label}</strong></span>
                    <span class="badge">${h.type}</span>
                  </div>`
             )
             .join("")}
         </div>`
      : `<span>Không tìm thấy kết quả nào cho "<strong>${q}</strong>".</span>`;

    searchBanner.querySelectorAll(".search-hit").forEach((el) => {
      el.addEventListener("click", () => {
        navigateTo(el.dataset.hitId);
        if (el.dataset.hitTerm) openGlossary(el.dataset.hitTerm);
        searchBanner.classList.add("hidden");
      });
    });
  });

  // Keyboard shortcut "/" to focus search
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // Mobile sidebar toggle
  $("#menuToggle").addEventListener("click", () => sidebar.classList.toggle("open"));

  // Init
  initTheme();
  renderSidebar();
  navigateTo(state.activeId);
})();
