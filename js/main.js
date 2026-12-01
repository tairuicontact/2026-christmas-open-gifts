/* =========================================================
   聖誕倒數禮物盒 Christmas Gifts — 網站互動
   ========================================================= */
(() => {
  "use strict";

  const SITE = window.SITE || {};
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. 套用 config.js ---------- */
  $$("[data-config-text]").forEach((el) => {
    const v = SITE[el.dataset.configText];
    if (v) el.textContent = v;
  });

  $$("[data-config-href]").forEach((el) => {
    const v = SITE[el.dataset.configHref];
    if (v) {
      el.href = v;
    } else if (el.dataset.configHref === "downloadUrl") {
      // 還沒設定下載網址：先導到安裝區
      el.href = "#quickstart";
      el.removeAttribute("target");
    } else {
      // 其他連結（例如 Google 表單）還沒設定：顯示「準備中」，不能點
      el.removeAttribute("href");
      el.removeAttribute("target");
      el.setAttribute("aria-disabled", "true");
      el.classList.add("is-disabled");
      if (el.dataset.pendingText) el.textContent = el.dataset.pendingText;
    }
  });

  const mailBtn = $("#mailBtn");
  if (mailBtn) {
    if (SITE.email) {
      const subject = encodeURIComponent(SITE.mailSubject || "");
      const body = encodeURIComponent(SITE.reportTemplate || "");
      mailBtn.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    } else {
      mailBtn.addEventListener("click", (e) => { e.preventDefault(); alert("Email 還沒設定（js/config.js）"); });
    }
  }

  /* ---------- 2. 手機選單 ---------- */
  const toggle = $("#navToggle");
  const menu = $("#navMenu");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
    menu.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("is-open") && !e.target.closest(".nav")) setMenu(false);
  });

  /* ---------- 3. 捲動時目前區塊高亮 ---------- */
  const navLinks = $$('.nav__menu a[href^="#"]:not(.btn)');
  const linkFor = new Map(navLinks.map((a) => [a.getAttribute("href").slice(1), a]));
  const spySections = [...linkFor.keys()].map((id) => document.getElementById(id)).filter(Boolean);

  const updateSpy = () => {
    const line = window.innerHeight * 0.35;
    let current = spySections[0];
    for (const s of spySections) {
      if (s.getBoundingClientRect().top <= line) current = s;
    }
    navLinks.forEach((a) => a.classList.remove("is-active"));
    const active = current && linkFor.get(current.id);
    if (active) active.classList.add("is-active");
  };

  /* ---------- 4. 回到頂端 ---------- */
  const toTop = $(".to-top");
  const onScroll = () => {
    updateSpy();
    toTop.classList.toggle("is-visible", window.scrollY > window.innerHeight);
  };
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  onScroll();

  /* ---------- 5. 媒體：延遲載入、自動播放、缺檔顯示佔位 ---------- */
  const markMissing = (el) => {
    const fig = el.closest(".media");
    if (fig) fig.classList.add("is-missing");
    else el.classList.add("is-missing");
  };

  // 圖片：讀不到就顯示佔位框
  $$("img").forEach((img) => {
    const check = () => { if (img.naturalWidth === 0) markMissing(img); };
    if (img.complete) check();
    else img.addEventListener("error", () => markMissing(img), { once: true });
  });

  // 影片：捲到附近才載入；全部來源都失敗就顯示佔位框
  const videos = $$("video");
  const loadVideo = (video) => {
    if (video.dataset.loaded) return;
    video.dataset.loaded = "1";
    const sources = $$("source[data-src]", video);
    sources.forEach((s) => { s.src = s.dataset.src; });
    const last = sources[sources.length - 1];
    if (last) last.addEventListener("error", () => markMissing(video), { once: true });
    video.load();
  };

  // 有些瀏覽器缺 poster 時不會報錯，用 Image 檢查一下
  videos.forEach((v) => {
    const poster = v.getAttribute("poster");
    if (!poster) return;
    const probe = new Image();
    probe.onerror = () => v.removeAttribute("poster");
    probe.src = poster;
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target: video, isIntersecting }) => {
        if (isIntersecting) {
          loadVideo(video);
          if (video.hasAttribute("data-autoplay") && !reduceMotion) {
            video.play().catch(() => {});
          }
        } else if (!video.paused) {
          video.pause();
        }
      });
    }, { rootMargin: "200px 0px" });
    videos.forEach((v) => io.observe(v));
  } else {
    videos.forEach(loadVideo);
  }

  // 減少動態效果：不自動播，改成點一下播放
  if (reduceMotion) {
    videos.forEach((v) => { v.controls = true; });
  }

  /* ---------- 6. 設定分頁 ---------- */
  $$("[data-tabs]").forEach((wrap) => {
    const tabs = $$('[role="tab"]', wrap);
    const select = (tab, focus = false) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        panel.hidden = !on;
        if (on) $$("video", panel).forEach((v) => { loadVideo(v); if (!reduceMotion) v.play().catch(() => {}); });
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        select(tabs[(next + tabs.length) % tabs.length], true);
      });
    });
  });

  /* ---------- 7. FAQ：打開一個就收起其他 ----------
     新瀏覽器靠 <details name="faq"> 自己處理；這段是給舊瀏覽器的備援 */
  const faqItems = $$(".faq__item");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => { if (other !== item) other.open = false; });
    });
  });

  /* ---------- 8. 複製按鈕 ---------- */
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // file:// 或舊瀏覽器的備援
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  };
  const flash = (btn, ok) => {
    const label = btn.dataset.label || btn.textContent;
    btn.dataset.label = label;
    btn.textContent = ok ? "已複製！" : "複製失敗";
    btn.classList.toggle("is-done", ok);
    setTimeout(() => { btn.textContent = label; btn.classList.remove("is-done"); }, 1600);
  };

  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => flash(btn, await copyText(btn.dataset.copy)));
  });
  const tplBtn = $("#copyTemplate");
  if (tplBtn) tplBtn.addEventListener("click", async () => flash(tplBtn, await copyText(SITE.reportTemplate || "")));

  /* ---------- 9. 配色切換：深藍（預設）⇄ 粉色 ---------- */
  const themeBtn = $("#themeToggle");
  if (themeBtn) {
    const root = document.documentElement;
    const render = () => {
      const pink = root.dataset.theme === "pink";
      // 按鈕顯示「按下去會換成什麼」
      themeBtn.innerHTML = pink
        ? '<span aria-hidden="true">🌙</span> 深藍'
        : '<span aria-hidden="true">🌸</span> 粉色';
      themeBtn.setAttribute("aria-label", pink ? "切換成深藍配色" : "切換成粉色配色");
    };
    themeBtn.addEventListener("click", () => {
      const toPink = root.dataset.theme !== "pink";
      if (toPink) root.dataset.theme = "pink"; else delete root.dataset.theme;
      try { localStorage.setItem("theme", toPink ? "pink" : "navy"); } catch {}
      render();
    });
    render();
  }

  /* ---------- 10. 捲動進場動畫 ---------- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    const targets = $$(".section__head, .card, .step, .faq__item");
    targets.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach((el) => io.observe(el));
  }
})();
