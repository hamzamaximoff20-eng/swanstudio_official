(() => {
  const base = document.body.dataset.base || "";
  const page = document.body.dataset.page;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const link = (text, href, className) => {
    const node = el("a", className, text);
    node.href = base + href;
    return node;
  };
  const navItems = [
    ["home", "HOME", "index.html"], ["games", "GAMES", "pages/find-sarah.html"],
    ["universe", "UNIVERSE", "pages/universe.html"], ["archive", "ARCHIVES", "pages/archive.html"],
    ["characters", "CHARACTERS", "pages/characters.html"], ["media", "MEDIA", "pages/media.html"],
    ["news", "NEWS", "pages/news.html"], ["about", "ABOUT", "pages/about.html"]
  ];

  const header = document.querySelector("#site-header");
  const top = el("div", "top-bar");
  top.append(el("span", "", "SWAN STUDIO  /  INDEPENDENT GAME DEVELOPMENT"), el("span", "", "SWAN_OS v.1.0   ●   SYSTEM ONLINE"));
  const masthead = el("div", "masthead");
  const brand = link("", "index.html", "brand");
  brand.setAttribute("aria-label", "Swan Studio home");
  brand.append(el("span", "brand-symbol", "S"), el("span", "brand-name", "SWAN STUDIO"), el("span", "brand-subtitle", "INDEPENDENT WORLDS"));
  const headerRight = el("div", "header-right");
  headerRight.append(el("span", "header-status", "●  ALL SYSTEMS OPERATIONAL"));
  const clock = el("time", "clock");
  headerRight.append(clock);
  masthead.append(brand, headerRight);
  const nav = el("nav", "main-nav");
  nav.setAttribute("aria-label", "Main navigation");
  const navList = el("div", "nav-list");
  navItems.forEach(([key, label, href], index) => {
    const item = link("", href, "nav-link" + (key === page ? " active" : ""));
    if (key === page) item.setAttribute("aria-current", "page");
    item.append(el("span", "nav-index", String(index + 1).padStart(2, "0")), document.createTextNode(label));
    navList.append(item);
  });
  nav.append(navList);
  header.append(top, masthead, nav);
  const updateClock = () => {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };
  updateClock();
  setInterval(updateClock, 60000);

  const footer = document.querySelector("#site-footer");
  const footerMain = el("div", "footer-main");
  const footerBrand = el("div");
  footerBrand.append(el("div", "footer-brand", "SWAN STUDIO"), el("p", "", "Independent worlds. Unanswered questions."));
  const footerLinks = el("div", "footer-links");
  footerLinks.append(link("ABOUT THE STUDIO", "pages/about.html"), link("EXPLORE THE ARCHIVE", "pages/archive.html"), link("NEWS & UPDATES", "pages/news.html"));
  footerMain.append(footerBrand, footerLinks);
  const footerBottom = el("div", "footer-bottom");
  footerBottom.append(el("span", "", "© SWAN STUDIO  /  ALL RIGHTS RESERVED"), el("span", "", "END OF TRANSMISSION"));
  const soundButton = el("button", "sound-button");
  soundButton.type = "button";
  let soundEnabled = false;
  try { soundEnabled = sessionStorage.getItem("swan-sound") === "on"; } catch (_) { /* Storage is optional. */ }
  const audio = siteData.sound ? new Audio(base + siteData.sound) : null;
  if (audio) audio.loop = true;
  const updateSound = () => {
    soundButton.textContent = "SOUND: " + (soundEnabled && audio && audio.paused ? "RESUME" : soundEnabled ? "ON" : "OFF");
    soundButton.setAttribute("aria-pressed", String(soundEnabled));
    soundButton.title = audio ? "Toggle optional ambient sound" : "Sound preference (no audio asset supplied)";
  };
  updateSound();
  soundButton.addEventListener("click", async () => {
    const resume = soundEnabled && audio && audio.paused;
    if (!resume) soundEnabled = !soundEnabled;
    if (audio) {
      if (soundEnabled) {
        try { await audio.play(); } catch (_) { soundEnabled = false; }
      } else audio.pause();
    }
    try { sessionStorage.setItem("swan-sound", soundEnabled ? "on" : "off"); } catch (_) { /* Storage is optional. */ }
    updateSound();
  });
  footerBottom.append(soundButton);
  const secret = el("button", "secret-trigger", "SYS");
  secret.type = "button";
  secret.setAttribute("aria-label", "Inspect system status");
  const secretMessage = el("span", "secret-message", "NO ADDITIONAL RECORDS FOUND.");
  secretMessage.hidden = true;
  secret.addEventListener("click", () => { secretMessage.hidden = !secretMessage.hidden; });
  footerBottom.append(secret, secretMessage);
  footer.append(footerMain, footerBottom);

  document.querySelectorAll("[data-close-dialog]").forEach(button => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  const timeline = document.querySelector("#timeline");
  if (timeline) {
    const detail = document.querySelector("#timeline-detail");
    const buttons = [];
    const select = index => {
      buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
      const item = siteData.timeline[index];
      detail.replaceChildren(el("p", "eyebrow", "CHRONOLOGY / " + item.year), el("h2", "", item.title), el("p", "", item.description));
      if (item.link) detail.append(link("OPEN PROJECT FILE ↗", item.link, "text-link"));
    };
    siteData.timeline.forEach((item, index) => {
      const button = el("button", "timeline-entry");
      button.type = "button";
      button.append(el("span", "timeline-year", item.year), el("span", "timeline-dot"), el("span", "timeline-title", item.title), el("span", "timeline-action", "VIEW FILE ↗"));
      button.addEventListener("click", () => select(index));
      buttons.push(button);
      timeline.append(button);
    });
    if (buttons.length) select(0);
  }

  const archiveList = document.querySelector("#archive-list");
  if (archiveList) {
    const categories = document.querySelector("#archive-categories");
    const search = document.querySelector("#archive-search");
    const count = document.querySelector("#archive-count");
    const dialog = document.querySelector("#record-dialog");
    const content = document.querySelector("#record-content");
    let activeCategory = "All files";
    const showRecord = record => {
      content.replaceChildren(el("p", "eyebrow warning-text", record.classification + " / " + record.id), el("h2", "", record.title));
      const meta = el("p", "record-meta", "CATEGORY: " + record.category + "   /   ACCESSED: " + record.timestamp);
      content.append(meta, el("p", "document-body", record.body));
      dialog.showModal();
    };
    const render = () => {
      const query = search.value.trim().toLowerCase();
      const records = siteData.archive.filter(record =>
        (activeCategory === "All files" || record.category === activeCategory) &&
        [record.id, record.title, record.category, record.classification, record.preview].some(value => value.toLowerCase().includes(query))
      );
      archiveList.replaceChildren();
      count.textContent = records.length + " FILE(S)";
      records.forEach(record => {
        const button = el("button", "archive-item");
        button.type = "button";
        const info = el("span", "archive-item-info");
        info.append(el("strong", "", record.title), el("small", "", record.id + " / " + record.preview));
        button.append(el("span", "file-icon", "▤"), info, el("span", "classification", record.classification), el("span", "file-arrow", "↗"));
        button.addEventListener("click", () => showRecord(record));
        archiveList.append(button);
      });
      if (!records.length) archiveList.append(el("p", "empty-state", "NO FILES FOUND. TRY ANOTHER SEARCH."));
    };
    ["All files", ...new Set(siteData.archive.map(record => record.category))].forEach(category => {
      const button = el("button", "category-button", category);
      button.type = "button";
      button.setAttribute("aria-pressed", String(category === activeCategory));
      button.addEventListener("click", () => {
        activeCategory = category;
        categories.querySelectorAll("button").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        render();
      });
      categories.append(button);
    });
    search.addEventListener("input", render);
    render();
  }

  const characters = document.querySelector("#character-list");
  if (characters) siteData.characters.forEach(character => {
    const card = el("article", "character-card window");
    const bar = el("div", "window-bar");
    bar.append(el("span", "", "▣  PERSONNEL RECORD"), el("span", "", character.classification));
    const img = el("img", "character-image");
    img.src = base + character.image;
    img.alt = "Portrait placeholder for " + character.name;
    img.loading = "lazy";
    const info = el("div", "panel-content");
    info.append(el("p", "eyebrow", character.game), el("h2", "", character.name), el("p", "", character.description), el("p", "record-meta", "CLASSIFICATION / " + character.classification));
    card.append(bar, img, info);
    characters.append(card);
  });

  const mediaGrid = document.querySelector("#media-grid");
  if (mediaGrid) {
    const dialog = document.querySelector("#lightbox");
    const image = document.querySelector("#lightbox-image");
    const caption = document.querySelector("#lightbox-caption");
    let current = 0;
    const show = index => {
      current = (index + siteData.media.length) % siteData.media.length;
      const item = siteData.media[current];
      image.src = base + item.image;
      image.alt = item.alt;
      caption.textContent = item.title + "  /  " + (current + 1) + " OF " + siteData.media.length;
    };
    siteData.media.forEach((item, index) => {
      const button = el("button", "media-card");
      button.type = "button";
      const img = el("img");
      img.src = base + item.image;
      img.alt = item.alt;
      img.loading = "lazy";
      button.append(img, el("span", "media-category", item.category), el("strong", "", item.title), el("span", "media-open", "OPEN FILE ↗"));
      button.addEventListener("click", () => { show(index); dialog.showModal(); });
      mediaGrid.append(button);
    });
    document.querySelector("#media-prev").addEventListener("click", () => show(current - 1));
    document.querySelector("#media-next").addEventListener("click", () => show(current + 1));
    dialog.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
  }

  const news = document.querySelector("#news-list");
  if (news) siteData.news.forEach(article => {
    const card = el("article", "news-card window");
    const img = el("img");
    img.src = base + article.image;
    img.alt = "Cover image for " + article.title;
    img.loading = "lazy";
    const content = el("div", "panel-content");
    content.append(el("p", "eyebrow", article.tag + " / " + article.date), el("h2", "", article.title), el("p", "", article.summary));
    const details = el("details");
    details.append(el("summary", "text-link", "READ FULL REPORT"), el("p", "", article.body));
    content.append(details);
    card.append(img, content);
    news.append(card);
  });
  document.querySelector("#script-warning")?.remove();
})();
