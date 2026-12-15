"use strict";

(() => {
  const $ = (id) => document.getElementById(id);
  const chapters = window.chapters || (typeof window !== "undefined" ? window.chapters : null);

  // script.js contains the original, untouched manuscript data. Expose it through
  // a small bridge added below if the original script keeps it lexical.
  const manuscript = window.bookChapters || chapters;
  if (!Array.isArray(manuscript) || manuscript.length === 0) {
    console.error("Не удалось загрузить главы книги. Проверьте порядок подключения script.js и reader.js.");
    return;
  }

  const ui = {
    cover: $("cover"), reader: $("reader"), open: $("openBook"),
    paper: $("paper"), kicker: $("chapterKicker"), title: $("chapterTitle"),
    body: $("chapterBody"), notes: $("marginNotes"), page: $("pageNumber"),
    counter: $("chapterCounter"), progress: $("progressBar"),
    prev: $("previousButton"), next: $("nextButton"), nextText: $("nextTextButton"),
    back: $("backToCover"), contents: $("contentsButton"),
    artifacts: $("artifactsButton"), artifactCollection: $("artifactCollection"), artifactCountLabel: $("artifactCountLabel"), artifactsCount: $("artifactsCount"), contentsOverlay: $("contentsOverlay"),
    artifactsOverlay: $("artifactsOverlay"), noteOverlay: $("noteOverlay"),
    endOverlay: $("endOverlay"), contentsList: $("contentsList"),
    artifactDetail: $("artifactDetail"), noteDetail: $("noteDetail"),
    readAgain: $("readAgain"), closeEnd: $("closeEnd"),
    openLetter: $("openLetter"), letterOverlay: $("letterOverlay"),
    letterEnvelope: $("letterEnvelope"), letterPaper: $("letterPaper")
  };

  let current = 0;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartAt = 0;
  let suppressClickUntil = 0;

  const pad = (n) => String(n).padStart(2, "0");

  const artifactCatalog = {
    flower: { title: "Засушенный цветок", subtitle: "Первый след · 14 октября 1989", image: "assets/pressed-flower.svg", description: "Белый полевой цветок, прижатый между страницами. Рядом сохранилась узкая полоска бумаги с датой — 14 октября 1989 года. На обороте едва заметная буква: «М». Похоже, этот цветок положили сюда в день, когда книга впервые стала чьей-то личной историей." },
    note: { title: "Сложенная записка", subtitle: "Слова, оставленные не на полях", image: "assets/folded-letter.svg", description: "На внутреннем сгибе проступает подпись: Марта. «Я оставила тебе эту книгу не для того, чтобы ты согласился со мной. Просто дочитай её. Я не умею закончить этот разговор одним письмом». Бумага сложена так, будто её много раз открывали и снова убирали." },
    ticket: { title: "Старый билет в кино", subtitle: "Два места рядом · октябрь 1989", image: "assets/ticket-stub.svg", description: "Два соседних места в небольшом кинотеатре. На обороте другим почерком написано: «В следующий раз фильм выбираешь ты». Подпись — Антон. Теперь понятно, что второй читатель не просто отвечал на полях: у этой книги была общая история с обоими." },
    bookmark: { title: "Лента-закладка", subtitle: "Последняя отметка · два имени", image: "assets/ribbon-bookmark.svg", description: "К выцветшей ленте прикреплена тонкая бумажная полоска. На ней два имени: «Марта» и «Антон». Ниже — короткая строка: «Я дочитал. Если ты ещё хочешь — поговорим». Это не объясняет, чем всё закончилось. Но показывает, что однажды один из них всё-таки вернулся к разговору." }
  };
  const discoveries = [
    { id: "flower", chapter: 0, after: 9 },
    { id: "note", chapter: 10, after: 15 },
    { id: "ticket", chapter: 15, after: 20 },
    { id: "bookmark", chapter: 20, after: 8 }
  ];
  const storageKey = "pagesRememberFoundArtifacts";
  let foundArtifacts = new Set();
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(saved)) foundArtifacts = new Set(saved.filter(id => artifactCatalog[id]));
  } catch (_) {}
  function updateArtifactCount() {
    const count = foundArtifacts.size;
    if (ui.artifactsCount) ui.artifactsCount.textContent = count + "/4";
    if (ui.artifactCountLabel) ui.artifactCountLabel.textContent = count + " ИЗ 4 НАЙДЕНО";
  }
  function renderArtifactCollection() {
    if (!ui.artifactCollection) return;
    ui.artifactCollection.replaceChildren();
    Object.entries(artifactCatalog).forEach(([id, item]) => {
      const unlocked = foundArtifacts.has(id);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "artifact-card" + (unlocked ? " discovered" : " undiscovered");
      button.disabled = !unlocked;
      const img = document.createElement("img");
      img.className = "artifact-thumb" + (id === "note" ? " letter" : id === "bookmark" ? " bookmark" : "");
      img.src = item.image; img.alt = "";
      const copy = document.createElement("span");
      const title = document.createElement("b"); title.textContent = unlocked ? item.title : "Неизвестный предмет";
      const small = document.createElement("small"); small.textContent = unlocked ? item.subtitle : "Найдите его между страницами";
      copy.append(title, small);
      const state = document.createElement("span"); state.className = "artifact-state"; state.textContent = unlocked ? "↗" : "· · ·";
      button.append(img, copy, state);
      if (unlocked) button.addEventListener("click", () => showArtifact(id));
      ui.artifactCollection.append(button);
    });
    updateArtifactCount();
  }
  function collectArtifact(id) {
    if (!artifactCatalog[id]) return;
    foundArtifacts.add(id);
    try { window.localStorage.setItem(storageKey, JSON.stringify([...foundArtifacts])); } catch (_) {}
    renderArtifactCollection();
    showOverlay(ui.artifactsOverlay);
    showArtifact(id);
  }

  function safeText(value) {
    return String(value == null ? "" : value);
  }

  function showOverlay(el) {
    if (!el) return;
    el.classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function hideOverlay(el) {
    if (!el) return;
    el.classList.add("hidden");
    if (!document.querySelector(".overlay:not(.hidden)")) {
      document.body.classList.remove("modal-open");
    }
  }

  function hideAllOverlays() {
    document.querySelectorAll(".overlay").forEach((el) => el.classList.add("hidden"));
    document.body.classList.remove("modal-open");
  }

  function renderNotes(chapter) {
    const notes = Array.isArray(chapter.notes) ? chapter.notes : [];
    const byAnchor = new Map();
    notes.forEach((note) => {
      const anchor = Number.isInteger(note.after) ? note.after : -1;
      if (!byAnchor.has(anchor)) byAnchor.set(anchor, []);
      byAnchor.get(anchor).push(note);
    });
    const findsByAnchor = new Map();
    discoveries.filter(item => item.chapter === current).forEach(item => {
      if (!findsByAnchor.has(item.after)) findsByAnchor.set(item.after, []);
      findsByAnchor.get(item.after).push(item);
    });
    ui.body.replaceChildren();
    const paragraphs = Array.isArray(chapter.text) ? chapter.text : [];
    paragraphs.forEach((paragraph, index) => {
      const p = document.createElement("p");
      p.textContent = safeText(paragraph);
      ui.body.append(p);
      (byAnchor.get(index) || []).forEach((note) => {
        const group = document.createElement("button");
        group.type = "button";
        group.className = "inline-note note-trigger";
        group.setAttribute("aria-label", "Открыть диалог на полях");
        const first = document.createElement("span");
        first.className = "note-handwriting ink-first";
        first.textContent = safeText(note.text);
        group.append(first);
        if (note.reply) {
          const reply = document.createElement("span");
          reply.className = "note-reply ink-second";
          reply.textContent = safeText(note.reply);
          group.append(reply);
        }
        const hint = document.createElement("small");
        hint.textContent = "нажмите, чтобы прочитать";
        group.append(hint);
        group.addEventListener("click", () => {
          ui.noteDetail.replaceChildren();
          const heading = document.createElement("div");
          heading.className = "note-modal-mark";
          heading.textContent = "ДВА ЧИТАТЕЛЯ · ОДНА ИСТОРИЯ";
          ui.noteDetail.append(heading);
          const quote = document.createElement("blockquote");
          quote.className = "note-modal-first";
          quote.textContent = safeText(note.text);
          ui.noteDetail.append(quote);
          if (note.reply) {
            const answer = document.createElement("blockquote");
            answer.className = "note-modal-reply";
            answer.textContent = safeText(note.reply);
            ui.noteDetail.append(answer);
          }
          showOverlay(ui.noteOverlay);
        });
        ui.body.append(group);
      });
      (findsByAnchor.get(index) || []).forEach((item) => {
        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "inline-artifact" + (foundArtifacts.has(item.id) ? " collected" : "");
        trigger.setAttribute("aria-label", "Найти предмет: " + artifactCatalog[item.id].title);
        trigger.innerHTML = '<span class="artifact-spark">✧</span><span class="artifact-hint">' +
          (foundArtifacts.has(item.id) ? "уже найдено" : "что-то осталось между страницами") + '</span>';
        trigger.addEventListener("click", () => collectArtifact(item.id));
        ui.body.append(trigger);
      });
    });
    ui.notes.replaceChildren();
  }

  function renderContents() {
    ui.contentsList.replaceChildren();
    manuscript.forEach((chapter, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "contents-item" + (index === current ? " active" : "");
      button.innerHTML = "";
      const name = document.createElement("span");
      name.textContent = safeText(chapter.kicker || ("Страница " + (index + 1)));
      const title = document.createElement("small");
      title.textContent = safeText(chapter.title || "");
      button.append(name, title);
      button.addEventListener("click", () => {
        hideAllOverlays();
        goTo(index);
      });
      ui.contentsList.append(button);
    });
  }

  function renderChapter() {
    const chapter = manuscript[current];
    ui.kicker.textContent = safeText(chapter.kicker);
    ui.title.textContent = safeText(chapter.title);
    renderNotes(chapter);
    ui.page.textContent = pad(current + 1);
    ui.counter.textContent = pad(current + 1) + " / " + pad(manuscript.length);
    ui.progress.style.width = (((current + 1) / manuscript.length) * 100) + "%";
    ui.prev.disabled = current === 0;
    ui.next.disabled = current === manuscript.length - 1;
    ui.nextText.textContent = current === manuscript.length - 1 ? "Конец →" : "Далее →";
    ui.paper.scrollTop = 0;
    renderContents();
  }

  function goTo(index) {
    current = Math.max(0, Math.min(manuscript.length - 1, index));
    renderChapter();
    ui.paper.classList.remove("page-arrive");
    void ui.paper.offsetWidth;
    ui.paper.classList.add("page-arrive");
  }

  function next() {
    if (current < manuscript.length - 1) {
      goTo(current + 1);
    } else {
      showOverlay(ui.endOverlay);
    }
  }

  function previous() {
    if (current > 0) goTo(current - 1);
  }

  function openBook() {
    ui.cover.classList.add("leaving");
    window.setTimeout(() => {
      ui.cover.classList.add("hidden");
      ui.reader.classList.remove("hidden");
      document.body.classList.add("reading-mode");
      goTo(0);
    }, 260);
  }

  function closeBook() {
    hideAllOverlays();
    ui.reader.classList.add("hidden");
    ui.cover.classList.remove("hidden", "leaving");
    document.body.classList.remove("reading-mode");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showArtifact(kind) {
    const item = artifactCatalog[kind];
    if (!item) return;
    ui.artifactDetail.replaceChildren();
    const illustration = document.createElement("img");
    illustration.className = "artifact-illustration";
    illustration.alt = "";
    illustration.src = item.image;
    const eyebrow = document.createElement("div");
    eyebrow.className = "artifact-eyebrow";
    eyebrow.textContent = item.subtitle;
    const heading = document.createElement("h3");
    heading.textContent = item.title;
    const paragraph = document.createElement("p");
    paragraph.textContent = item.description;
    ui.artifactDetail.append(illustration, eyebrow, heading, paragraph);
    ui.artifactDetail.classList.remove("hidden");
    ui.artifactDetail.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // Bind directly to the real button. Keep delegation as a secondary route.
  let opening = false;
  const startOpening = () => {
    if (opening) return;
    opening = true;
    openBook();
    window.setTimeout(() => { opening = false; }, 500);
  };
  ui.open.addEventListener("click", startOpening);
  document.addEventListener("click", (event) => {
    const trigger = event.target && event.target.closest ? event.target.closest("#openBook") : null;
    if (trigger) startOpening();
  });
  ui.prev.addEventListener("click", previous);
  ui.next.addEventListener("click", next);
  ui.nextText.addEventListener("click", next);
  ui.back.addEventListener("click", closeBook);
  ui.contents.addEventListener("click", () => showOverlay(ui.contentsOverlay));
  ui.artifacts.addEventListener("click", () => {
    ui.artifactDetail.classList.add("hidden");
    renderArtifactCollection();
    showOverlay(ui.artifactsOverlay);
  });
  ui.readAgain.addEventListener("click", () => {
    hideAllOverlays();
    goTo(0);
  });
  ui.closeEnd.addEventListener("click", () => hideOverlay(ui.endOverlay));
  ui.openLetter.addEventListener("click", () => {
    ui.letterEnvelope.classList.remove("opened");
    ui.letterPaper.classList.add("hidden");
    hideOverlay(ui.endOverlay);
    showOverlay(ui.letterOverlay);
  });
  ui.letterEnvelope.addEventListener("click", () => {
    if (ui.letterEnvelope.classList.contains("opened")) return;
    ui.letterEnvelope.classList.add("opened");
    window.setTimeout(() => ui.letterPaper.classList.remove("hidden"), 420);
  });

  document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => hideOverlay($(button.getAttribute("data-close"))));
  });

  document.querySelectorAll(".overlay").forEach((overlay) => {
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) hideOverlay(overlay);
    });
  });


  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hideAllOverlays();
    if (!ui.reader.classList.contains("hidden") && !document.querySelector(".overlay:not(.hidden)")) {
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    }
  });

  // Pointer gestures support iPhone/iPad touch, trackpads and mouse.
  let pointerStart = null;
  ui.paper.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest("button, a, input, textarea, select, [role='button']")) return;
    pointerStart = { x: event.clientX, y: event.clientY, at: Date.now(), id: event.pointerId };
  }, { passive: true });

  ui.paper.addEventListener("pointerup", (event) => {
    if (!pointerStart || pointerStart.id !== event.pointerId) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    const elapsed = Date.now() - pointerStart.at;
    pointerStart = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2 && elapsed < 1100) {
      suppressClickUntil = Date.now() + 400;
      if (dx < 0) next();
      else previous();
    }
  }, { passive: true });

  ui.paper.addEventListener("pointercancel", () => { pointerStart = null; }, { passive: true });
  ui.paper.addEventListener("click", (event) => {
    if (Date.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  renderArtifactCollection();
  renderChapter();
  window.__bookReaderReady = true;
})();