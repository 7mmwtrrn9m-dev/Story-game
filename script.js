
"use strict";

/* =========================================================
   АРХИВ 37 — сценарий и игровая логика
   ========================================================= */

const chapters = [
  {
    title: "Письмо без отправителя",
    eyebrow: "Входящее письмо",
    scene: "letter",
    caption: "Входящее письмо · 17 октября 1895",
    story: "Лондон, октябрь 1895 года. В агентство поступает письмо без обратного адреса. Неизвестный отправитель просит найти исчезнувший архив, который разделили на несколько частей.",
    extra: "На конверте есть четыре отметки: фотография здания, обозначение B.W., время 21:37 и дата, написанная другим почерком.",
    puzzles: [
      {
        id: "timeline",
        title: "Последовательность событий",
        description: "Восстановить порядок записей из письма.",
        type: "sequence",
        prompt: "В письме сохранились четыре записи. Архивариус нумеровал события по порядку, но лист был перемешан.",
        document: "Записи из конверта:\n\n«Письмо было запечатано после того, как часы остановились».\n«Фотографию здания сделали до посещения клуба».\n«В клубе оставили обозначение B.W.».\n«Часы остановились в 21:37».\n\nВосстановите порядок событий.",
        items: [
          "Письмо запечатано",
          "Часы остановились в 21:37",
          "Посещение клуба, отметка B.W.",
          "Сделана фотография здания"
        ],
        correct: [4, 3, 2, 1],
        hint: [
          "Письмо говорит, что фотография появилась до посещения клуба.",
          "Часы остановились после посещения клуба, но до запечатывания письма.",
          "Порядок: фотография → клуб → часы → письмо."
        ],
        journal: "Первое письмо подтверждает, что B.W. — важное обозначение, а время 21:37 повторяется в материалах."
      },
      {
        id: "forged",
        title: "Чужой почерк",
        description: "Определить, какая запись была добавлена позже.",
        type: "choice",
        prompt: "На листе есть четыре записи. Архивариус отмечал каждую запись одинаковыми чернилами, кроме одной.",
        document: "1. «Проверить восточную дверь» — коричневые чернила.\n2. «Сверить клубный журнал» — коричневые чернила.\n3. «Время: 21:37» — коричневые чернила.\n4. «Не открывать архив» — чёрные чернила.\n\nВнизу листа указано: «Чёрные чернила появились после закрытия агентства».",
        options: [
          "Проверить восточную дверь",
          "Сверить клубный журнал",
          "Время: 21:37",
          "Не открывать архив"
        ],
        answer: "Не открывать архив",
        hint: [
          "Сравните цвет чернил.",
          "Только одна запись сделана чёрными чернилами.",
          "Поздняя запись — «Не открывать архив»."
        ],
        journal: "Кто-то пытался остановить расследование уже после того, как письмо было составлено."
      },
      {
        id: "blackwood",
        title: "Обозначение B.W.",
        description: "Раскрыть сокращение на конверте.",
        type: "text",
        prompt: "На обратной стороне фотографии здания видны две буквы: B.W. В письме есть подсказка.",
        document: "«Ищи не место, где хранят книги, а место, где хранят разговоры. Там, где тёмное дерево помнит имена посетителей».\n\nВ старом городском справочнике отмечен клуб Blackwood.",
        answer: [
          "blackwood",
          "blackwood club",
          "клуб blackwood",
          "клуб блэквуд",
          "блэквуд"
        ],
        placeholder: "Название места",
        hint: [
          "Это не библиотека и не архив.",
          "Подсказка говорит о клубе, где встречались посетители.",
          "Название клуба — Blackwood."
        ],
        journal: "B.W. расшифровывается как Blackwood. Следующее место расследования — закрытый клуб."
      }
    ]
  },

  {
    title: "Последний посетитель",
    eyebrow: "Клуб Blackwood",
    scene: "club",
    caption: "Blackwood · клубный журнал",
    story: "Blackwood — закрытый клуб с тёмными деревянными панелями и старым журналом посетителей. Архивариус бывал здесь несколько раз. Последняя запись в журнале вычеркнута.",
    extra: "Три человека дали показания. Только один из них мог изменить журнал после закрытия клуба.",
    puzzles: [
      {
        id: "suspect",
        title: "Три показания",
        description: "Найти подозреваемого, который солгал.",
        type: "choice",
        prompt: "Сопоставьте показания посетителей с журналом.",
        document: "Архивариус: «Я ушёл до девяти».\n\nУправляющий: «После девяти я запер восточную дверь. Никто не входил».\n\nПоследний посетитель: «Я пришёл в 21:20 и сразу ушёл».\n\nВ журнале указано: восточная дверь была открыта в 21:37. Ключ от неё хранился только у управляющего.",
        options: [
          "Архивариус",
          "Управляющий",
          "Последний посетитель"
        ],
        answer: "Управляющий",
        hint: [
          "Кто имел доступ к восточной двери?",
          "Журнал фиксирует, что дверь была открыта после заявленного времени закрытия.",
          "Управляющий солгал о том, что дверь была заперта."
        ],
        journal: "Управляющий скрыл факт открытия восточной двери в 21:37."
      },
      {
        id: "cipher",
        title: "Запись в журнале",
        description: "Расшифровать короткое послание.",
        type: "text",
        prompt: "На полях журнала написано: «Прочти последнюю букву каждой строки».",
        document: "Дневник посетителя:\n\n«В старом зале пахло дымоМ»\n«На столе лежал ключЕ»\n«У окна стоял человекЛ»\n«В журнале не было имёнА»\n\nСоставьте слово из последних букв.",
        answer: ["мела"],
        placeholder: "Полученное слово",
        hint: [
          "Посмотрите на последнюю букву каждой строки.",
          "Буквы образуют слово, связанное с местом хранения документов.",
          "Ответ: МЕЛА. Оно указывает на меловую отметку в следующей улике."
        ],
        journal: "В журнале обнаружено послание «МЕЛА». На старых архивных коробках есть меловые обозначения."
      },
      {
        id: "room",
        title: "Комната за дверью",
        description: "Выбрать правильное место поиска.",
        type: "choice",
        prompt: "В клубе есть три помещения. Где искать следующую улику?",
        document: "В журнале уборки указано:\n\nЗал — ежедневно протирают столы.\nБиблиотека — пыль на полках не трогали неделю.\nПодвал — дверь заперта, но на полу нет меловых следов.\n\nНа коробке из письма есть белый след мела. Архивариус оставлял отметки на предметах, которые переносил.",
        options: [
          "В главном зале",
          "В библиотеке",
          "В подвале"
        ],
        answer: "В библиотеке",
        hint: [
          "След мела должен остаться там, где предмет долго не трогали.",
          "Сопоставьте отметку с описанием уборки.",
          "Ищите в библиотеке."
        ],
        journal: "В библиотеке клуба найден билет, ведущий к архиву Кёнигсберга."
      }
    ]
  },

  {
    title: "След на другом берегу",
    eyebrow: "Кёнигсбергский архив",
    scene: "journey",
    caption: "Кёнигсберг · железнодорожный архив",
    story: "Среди клубных документов найден билет и несколько страниц дневника. След ведёт в Кёнигсберг — город, в котором архивариус собирал материалы о старых поездках.",
    extra: "На полях дневника упоминаются два отдельных кольца с изображением креста. Они были внесены в каталог как личные вещи, а не как пара.",
    puzzles: [
      {
        id: "route",
        title: "Маршрут по билету",
        description: "Восстановить последовательность станций.",
        type: "sequence",
        prompt: "На железнодорожном билете станции указаны в неправильном порядке.",
        document: "Маршрут архивариуса:\n\n«Сначала Лондон. Затем пересадка в Берлине. После неё — Кёнигсберг. Последняя отметка сделана в порту».\n\nРасставьте станции по маршруту.",
        items: [
          "Порт",
          "Кёнигсберг",
          "Лондон",
          "Берлин"
        ],
        correct: [3, 4, 2, 1],
        hint: [
          "Пересадка была в Берлине.",
          "Кёнигсберг был после Берлина, порт — последней точкой.",
          "Лондон → Берлин → Кёнигсберг → порт."
        ],
        journal: "Маршрут подтверждён. Архивариус перевозил документы через Кёнигсберг."
      },
      {
        id: "diary",
        title: "Страницы дневника",
        description: "Восстановить порядок записей.",
        type: "sequence",
        prompt: "Страницы дневника перемешаны. По тексту определите их порядок.",
        document: "Страница A: «После прибытия я спрятал билет».\n\nСтраница B: «Перед отъездом я получил билет».\n\nСтраница C: «В порту я оставил последнюю отметку».\n\nСтраница D: «В Берлине я сменил поезд».\n\nСоберите последовательность.",
        items: [
          "Оставил отметку в порту",
          "Прибыл и спрятал билет",
          "Сменил поезд в Берлине",
          "Получил билет"
        ],
        correct: [4, 3, 2, 1],
        hint: [
          "Начните с получения билета.",
          "Смена поезда была до прибытия.",
          "Порядок: билет → Берлин → прибытие → порт."
        ],
        journal: "Дневник подтверждает, что билет был спрятан после прибытия, а не до поездки."
      },
      {
        id: "rings",
        title: "Каталог личных вещей",
        description: "Найти предмет, который связан с архивом.",
        type: "choice",
        prompt: "В каталоге описаны четыре предмета. Какой из них упоминается в дневнике?",
        document: "Запись 14: серебряная цепочка с круглым медальоном.\n\nЗапись 15: два отдельных кольца, каждое с изображением креста.\n\nЗапись 16: латунный ключ с гравировкой.\n\nЗапись 17: карманные часы с треснувшим стеклом.",
        options: [
          "Серебряная цепочка",
          "Два отдельных кольца с крестами",
          "Латунный ключ",
          "Карманные часы"
        ],
        answer: "Два отдельных кольца с крестами",
        hint: [
          "Дневник говорит о двух личных предметах.",
          "Это не одно украшение с двумя соединёнными элементами.",
          "Нужны два отдельных кольца, каждое с крестом."
        ],
        journal: "Каталог подтвердил описание двух отдельных колец с крестами."
      }
    ]
  },

  {
    title: "Две фотографии",
    eyebrow: "Личный архив",
    scene: "photos",
    caption: "Фотографический архив · повреждённые снимки",
    story: "В личном архиве обнаружены две разорванные фотографии. Их края повреждены, но на обороте сохранились архивные пометки. Каждая фотография относится к отдельной части дела.",
    extra: "Восстановите снимки. Сопоставляйте края фрагментов, а не только изображение.",
    puzzles: [
      {
        id: "photo1",
        title: "Первая фотография",
        description: "Восстановить снимок из шести фрагментов.",
        type: "photo",
        photo: 1,
        prompt: "Фрагменты первой фотографии перепутаны. Соедините их по краевым отметкам.",
        document: "На обороте есть пометка: «Дорога. Первая часть».",
        date: "05.08.1995",
        journal: "Первая фотография восстановлена. На обороте дата: 05.08.1995. Архивная пометка — «Дорога»."
      },
      {
        id: "photo2",
        title: "Вторая фотография",
        description: "Восстановить второй снимок.",
        type: "photo",
        photo: 2,
        prompt: "Вторая фотография была разорвана отдельно. Соедините фрагменты по краевым отметкам.",
        document: "На обороте сохранилась пометка: «Личное. Вторая часть».",
        date: "06.09.1993",
        journal: "Вторая фотография восстановлена. На обороте дата: 06.09.1993. Архивная пометка — «Личное»."
      },
      {
        id: "checksum",
        title: "Правило архивариуса",
        description: "Определить способ расчёта контрольного числа.",
        type: "choice",
        prompt: "В архиве найдено объяснение контрольных чисел.",
        document: "«Контрольное число каждой даты получается сложением всех её цифр. Результат не сокращают до одной цифры».\n\nПример: 02.01.1900\n\n0 + 2 + 0 + 1 + 1 + 9 + 0 + 0 = 13",
        options: [
          "Сложить день, месяц и год как числа",
          "Сложить все цифры даты и не сокращать результат",
          "Перемножить день и месяц",
          "Сложить только последние четыре цифры года"
        ],
        answer: "Сложить все цифры даты и не сокращать результат",
        hint: [
          "Посмотрите на пример 02.01.1900.",
          "В примере складываются отдельные цифры, включая нули.",
          "Нужно сложить все цифры даты и оставить полученное число."
        ],
        journal: "Правило контрольных чисел найдено: сложить все цифры каждой даты отдельно."
      }
    ]
  },

  {
    title: "Последний замок",
    eyebrow: "Финальная часть архива",
    scene: "safe",
    caption: "Секретное хранилище · последний замок",
    story: "Все улики собраны. В последнем документе указано, что две части архива нельзя складывать вместе. Каждая часть хранит собственное контрольное число.",
    extra: "«Сначала дорога. Затем личное. Не складывай две части — поставь их рядом».\n\nПеред вами последний замок.",
    puzzles: [
      {
        id: "final",
        title: "Код последнего замка",
        description: "Ввести код, полученный из двух дат.",
        type: "lock",
        prompt: "Используйте даты на восстановленных фотографиях и найденное правило архивариуса.",
        document: "Первая часть — «Дорога».\nВторая часть — «Личное».\n\nПолучите контрольное число каждой даты отдельно. Затем соедините результаты в указанном порядке.",
        answer: "3737",
        hint: [
          "На первой фотографии дата 05.08.1995. Сложите все её цифры.",
          "На второй фотографии дата 06.09.1993. Сложите все её цифры отдельно. Не складывайте два результата между собой.",
          "Оба контрольных числа равны 37. Соедините их в порядке «Дорога» → «Личное»."
        ],
        journal: "Последний замок открыт. Архив найден."
      }
    ]
  }
];

/* =========================================================
   Состояние игры
   ========================================================= */

const state = {
  currentChapter: 0,
  solved: new Set(),
  journal: [],
  activePuzzle: null,
  selectedOption: "",
  photoTiles: [],
  selectedTile: null,
  hintLevel: 0
};

const $ = (id) => document.getElementById(id);

const modal = $("modal");
const modalContent = $("modalContent");
const feedback = $("modalFeedback");
const hintPanel = $("hintPanel");

function normalize(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[ё]/g, "е")
    .replace(/[.,!?;:'"“”«»\-]/g, "")
    .replace(/\s+/g, " ");
}

function currentChapter() {
  return chapters[state.currentChapter];
}

function allPuzzles() {
  return chapters.flatMap((chapter) => chapter.puzzles);
}

function chapterSolved(index) {
  return chapters[index].puzzles.every(
    (puzzle) => state.solved.has(puzzle.id)
  );
}

function chapterUnlocked(index) {
  if (index === 0) return true;
  return chapterSolved(index - 1);
}

function totalSolved() {
  return state.solved.size;
}

function totalPuzzles() {
  return allPuzzles().length;
}

/* =========================================================
   Отрисовка интерфейса
   ========================================================= */

function render() {
  renderNavigation();
  renderChapter();
  renderProgress();
}

function renderNavigation() {
  const nav = $("chapterNav");
  nav.innerHTML = "";

  chapters.forEach((chapter, index) => {
    const button = document.createElement("button");
    button.className = "chapter-link";
    button.disabled = !chapterUnlocked(index);
    button.classList.toggle("active", index === state.currentChapter);

    const roman = ["I", "II", "III", "IV", "V"][index];
    const complete = chapterSolved(index);

    button.innerHTML = `
      <span class="chapter-index">${roman}</span>
      <span class="chapter-name">${chapter.title}</span>
      <span class="chapter-check">${complete ? "✓" : ""}</span>
    `;

    button.addEventListener("click", () => {
      if (!chapterUnlocked(index)) return;
      state.currentChapter = index;
      render();
    });

    nav.appendChild(button);
  });
}

function renderChapter() {
  const chapter = currentChapter();

  $("chapterEyebrow").textContent = chapter.eyebrow;
  $("chapterTitle").textContent = chapter.title;
  $("chapterNumber").innerHTML =
    `${["I", "II", "III", "IV", "V"][state.currentChapter]} <span>/ V</span>`;
  $("storyText").textContent = chapter.story;
  $("storyExtra").textContent = chapter.extra;
  $("artCaption").textContent = chapter.caption;
  $("sceneArt").dataset.scene = chapter.scene;

  const list = $("puzzleList");
  list.innerHTML = "";

  chapter.puzzles.forEach((puzzle, index) => {
    const solved = state.solved.has(puzzle.id);
    const button = document.createElement("button");
    button.className = "puzzle-card";
    button.classList.toggle("solved", solved);
    button.disabled = solved;

    button.innerHTML = `
      <div class="puzzle-card-top">
        <span>Материал ${String(index + 1).padStart(2, "0")}</span>
        <span>${solved ? "✓" : "↗"}</span>
      </div>
      <div class="puzzle-card-title">${puzzle.title}</div>
      <div class="puzzle-card-description">${puzzle.description}</div>
      <div class="puzzle-card-status">${solved ? "Улика подтверждена" : "Изучить материал"}</div>
    `;

    button.addEventListener("click", () => openPuzzle(puzzle));
    list.appendChild(button);
  });

  const solvedInChapter = chapter.puzzles.filter(
    (puzzle) => state.solved.has(puzzle.id)
  ).length;

  $("chapterProgress").textContent =
    `${solvedInChapter} / ${chapter.puzzles.length}`;

  $("chapterFooter").classList.toggle(
    "hidden",
    !chapterSolved(state.currentChapter)
  );

  const nextButton = $("nextChapterButton");

  nextButton.textContent =
    state.currentChapter === chapters.length - 1
      ? "Завершить расследование"
      : "Следующая глава →";
}

function renderProgress() {
  const solved = totalSolved();
  const total = totalPuzzles();

  $("progressText").textContent = `${solved} / ${total}`;
  $("progressBar").style.width = `${(solved / total) * 100}%`;

  $("statusText").textContent =
    solved === total ? "Дело раскрыто" : "Дело открыто";
}

/* =========================================================
   Открытие заданий
   ========================================================= */

function openPuzzle(puzzle) {
  if (state.solved.has(puzzle.id)) return;

  state.activePuzzle = puzzle;
  state.selectedOption = "";
  state.photoTiles = [];
  state.selectedTile = null;
  state.hintLevel = 0;

  hintPanel.classList.add("hidden");
  hintPanel.textContent = "";
  feedback.textContent = "";
  feedback.className = "feedback";

  $("modalEyebrow").textContent = "Материал дела";
  $("modalNumber").textContent =
    String(allPuzzles().findIndex((p) => p.id === puzzle.id) + 1)
      .padStart(2, "0");
  $("modalTitle").textContent = puzzle.title;

  resetModalActions();
  renderPuzzleContent(puzzle);

  modal.classList.remove("hidden");
}

function renderPuzzleContent(puzzle) {
  modalContent.innerHTML = "";

  const prompt = document.createElement("p");
  prompt.textContent = puzzle.prompt;
  modalContent.appendChild(prompt);

  if (puzzle.document) {
    const documentBox = document.createElement("div");
    documentBox.className = "document";

    const title = document.createElement("div");
    title.className = "document-title";
    title.textContent = "Документ из архива";

    const body = document.createElement("div");
    body.style.whiteSpace = "pre-line";
    body.textContent = puzzle.document;

    documentBox.append(title, body);
    modalContent.appendChild(documentBox);
  }

  if (puzzle.type === "choice") renderChoice(puzzle);
  if (puzzle.type === "text") renderTextInput(puzzle);
  if (puzzle.type === "sequence") renderSequence(puzzle);
  if (puzzle.type === "photo") renderPhoto(puzzle);
  if (puzzle.type === "lock") renderLock(puzzle);

  $("checkButton").classList.toggle(
    "hidden",
    puzzle.type === "photo"
  );
}

function renderChoice(puzzle) {
  const list = document.createElement("div");
  list.className = "option-list";

  puzzle.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.textContent = option;

    button.addEventListener("click", () => {
      state.selectedOption = option;

      list.querySelectorAll(".option-button").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });

      feedback.textContent = "";
      feedback.className = "feedback";
    });

    list.appendChild(button);
  });

  modalContent.appendChild(list);
}

function renderTextInput(puzzle) {
  const input = document.createElement("input");
  input.className = "answer-input";
  input.type = "text";
  input.placeholder = puzzle.placeholder || "Введите ответ";
  input.autocomplete = "off";
  input.id = "answerInput";

  modalContent.appendChild(input);
  input.focus();
}

function renderSequence(puzzle) {
  const list = document.createElement("div");
  list.className = "sequence-list";

  puzzle.items.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "sequence-row";

    const label = document.createElement("span");
    label.textContent = item;

    const select = document.createElement("select");
    select.dataset.index = index;

    const blank = document.createElement("option");
    blank.value = "";
    blank.textContent = "Порядок";
    select.appendChild(blank);

    for (let number = 1; number <= puzzle.items.length; number++) {
      const option = document.createElement("option");
      option.value = number;
      option.textContent = number;
      select.appendChild(option);
    }

    row.append(label, select);
    list.appendChild(row);
  });

  modalContent.appendChild(list);
}

/* =========================================================
   Фотографии
   ========================================================= */

function photoFragments(photo) {
  if (photo === 1) {
    return [
      { left: "разрыв", right: "кольцо", text: "Старая дорога" },
      { left: "кольцо", right: "ключ", text: "Тёмное окно" },
      { left: "ключ", right: "лист", text: "Часы на стене" },
      { left: "лист", right: "крест", text: "Отметка 21:37" },
      { left: "крест", right: "перо", text: "Письмо на столе" },
      { left: "перо", right: "край", text: "Дата на обороте" }
    ];
  }

  return [
    { left: "разрыв", right: "перо", text: "Светлая комната" },
    { left: "перо", right: "лист", text: "Открытый дневник" },
    { left: "лист", right: "ключ", text: "Две отдельные вещи" },
    { left: "ключ", right: "кольцо", text: "Знак на бумаге" },
    { left: "кольцо", right: "крест", text: "Личная запись" },
    { left: "крест", right: "край", text: "Дата на обороте" }
  ];
}

function renderPhoto(puzzle) {
  const initialOrder = puzzle.photo === 1
    ? [3, 0, 5, 2, 1, 4]
    : [2, 5, 0, 4, 1, 3];

  state.photoTiles = initialOrder.slice();

  const help = document.createElement("p");
  help.className = "photo-help";
  help.textContent =
    "Нажмите на один фрагмент, затем на другой, чтобы поменять их местами. Соберите фрагменты в правильном порядке.";
  modalContent.appendChild(help);

  const grid = document.createElement("div");
  grid.className = "photo-grid";
  grid.id = "photoGrid";

  renderPhotoGrid(puzzle, grid);
  modalContent.appendChild(grid);
}

function renderPhotoGrid(puzzle, grid) {
  const fragments = photoFragments(puzzle.photo);
  grid.innerHTML = "";

  state.photoTiles.forEach((tileIndex, position) => {
    const button = document.createElement("button");
    button.className = "photo-tile";
    button.dataset.position = position;

    const tile = fragments[tileIndex];

    button.innerHTML = `
      <span>
        ${tile.left} → ${tile.right}<br>
        ${tile.text}
      </span>
    `;

    button.addEventListener("click", () => selectPhotoTile(position));
    grid.appendChild(button);
  });
}

function selectPhotoTile(position) {
  const puzzle = state.activePuzzle;
  const grid = $("photoGrid");

  if (!grid || !puzzle) return;

  const buttons = [...grid.querySelectorAll(".photo-tile")];

  if (state.selectedTile === null) {
    state.selectedTile = position;

    buttons.forEach((button, index) => {
      button.classList.toggle("selected", index === position);
    });

    return;
  }

  if (state.selectedTile === position) {
    state.selectedTile = null;
    buttons.forEach((button) => button.classList.remove("selected"));
    return;
  }

  const first = state.selectedTile;
  const second = position;

  [
    state.photoTiles[first],
    state.photoTiles[second]
  ] = [
    state.photoTiles[second],
    state.photoTiles[first]
  ];

  state.selectedTile = null;

  renderPhotoGrid(puzzle, grid);

  const solvedOrder = state.photoTiles.every(
    (value, index) => value === index
  );

  if (solvedOrder) {
    solvePuzzle(puzzle);
  }
}

function renderLock(puzzle) {
  const help = document.createElement("p");
  help.className = "photo-help";
  help.textContent =
    "Введите четыре цифры. Код можно получить только из найденных дат и правила архивариуса.";
  modalContent.appendChild(help);

  const input = document.createElement("input");
  input.className = "answer-input";
  input.type = "text";
  input.inputMode = "numeric";
  input.maxLength = 4;
  input.placeholder = "••••";
  input.id = "answerInput";
  input.autocomplete = "off";

  modalContent.appendChild(input);
  input.focus();
}

/* =========================================================
   Проверка ответов
   ========================================================= */

function checkAnswer() {
  const puzzle = state.activePuzzle;
  if (!puzzle) return;

  if (puzzle.type === "choice") {
    if (!state.selectedOption) {
      showFeedback("Сначала выберите ответ.", "error");
      return;
    }

    if (normalize(state.selectedOption) === normalize(puzzle.answer)) {
      solvePuzzle(puzzle);
    } else {
      showFeedback(
        "Это не совпадает с уликами. Проверьте документы ещё раз.",
        "error"
      );
    }

    return;
  }

  if (puzzle.type === "text") {
    const input = $("answerInput");
    const value = normalize(input ? input.value : "");

    if (puzzle.answer.some((answer) => normalize(answer) === value)) {
      solvePuzzle(puzzle);
    } else {
      showFeedback(
        "Ответ не подтверждён материалами дела.",
        "error"
      );
    }

    return;
  }

  if (puzzle.type === "sequence") {
    const selects = [...modalContent.querySelectorAll("select")];
    const values = selects.map((select) => Number(select.value));

    if (values.some((value) => !value)) {
      showFeedback("Заполните все позиции.", "error");
      return;
    }

    if (new Set(values).size !== values.length) {
      showFeedback(
        "Каждое место в последовательности должно использоваться один раз.",
        "error"
      );
      return;
    }

    const correct = values.every(
      (value, index) => value === puzzle.correct[index]
    );

    if (correct) {
      solvePuzzle(puzzle);
    } else {
      showFeedback(
        "Последовательность не сходится. Проверьте порядок событий.",
        "error"
      );
    }

    return;
  }

  if (puzzle.type === "lock") {
    const input = $("answerInput");
    const value = normalize(input ? input.value : "");

    if (value === puzzle.answer) {
      solvePuzzle(puzzle);
    } else {
      showFeedback(
        "Замок не открылся. Сверьте обе даты и порядок частей.",
        "error"
      );
    }
  }
}

function showFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = `feedback ${type || ""}`;
}

/* =========================================================
   Завершение задания
   ========================================================= */

function solvePuzzle(puzzle) {
  if (state.solved.has(puzzle.id)) return;

  state.solved.add(puzzle.id);

  if (puzzle.journal) {
    state.journal.push({
      title: puzzle.title,
      text: puzzle.journal
    });
  }

  if (puzzle.type === "photo") {
    state.journal.push({
      title: `Дата на фотографии ${puzzle.photo}`,
      text: `На обороте обнаружена дата: ${puzzle.date}.`
    });
  }

  if (puzzle.id === "final") {
    closePuzzle();
    render();
    showEnding();
    return;
  }

  if (puzzle.type === "photo") {
    showFeedback(
      `Фотография восстановлена. На обороте дата: ${puzzle.date}`,
      "success"
    );
  } else {
    showFeedback(
      "Улика подтверждена. Материал добавлен в журнал.",
      "success"
    );
  }

  $("checkButton").classList.add("hidden");

  const actions = document.querySelector(".modal-actions");
  actions.innerHTML = "";

  const journalButton = document.createElement("button");
  journalButton.className = "text-button";
  journalButton.textContent = "Открыть журнал";
  journalButton.addEventListener("click", () => {
    closePuzzle();
    openJournal();
  });

  const nextButton = document.createElement("button");
  nextButton.className = "primary-button";
  nextButton.textContent = "Продолжить";
  nextButton.addEventListener("click", () => {
    closePuzzle();
    render();
  });

  actions.append(journalButton, nextButton);
  renderProgress();
}

/* =========================================================
   Закрытие и сброс окна задания
   ========================================================= */

function resetModalActions() {
  const actions = document.querySelector(".modal-actions");

  actions.innerHTML = `
    <button id="hintButton" class="text-button">Подсказка</button>
    <button id="checkButton" class="primary-button">Проверить</button>
  `;

  $("hintButton").addEventListener("click", showHint);
  $("checkButton").addEventListener("click", checkAnswer);
}

function closePuzzle() {
  modal.classList.add("hidden");
  state.activePuzzle = null;
  state.selectedTile = null;

  resetModalActions();
}

/* =========================================================
   Подсказки
   ========================================================= */

function showHint() {
  const puzzle = state.activePuzzle;
  if (!puzzle || !puzzle.hint) return;

  state.hintLevel = Math.min(
    state.hintLevel + 1,
    puzzle.hint.length
  );

  hintPanel.textContent = puzzle.hint[state.hintLevel - 1];
  hintPanel.classList.remove("hidden");

  if (state.hintLevel === puzzle.hint.length) {
    $("hintButton").textContent = "Подсказки использованы";
  }
}

/* =========================================================
   Журнал улик
   ========================================================= */

function openJournal() {
  const entries = $("journalEntries");
  entries.innerHTML = "";

  if (!state.journal.length) {
    const empty = document.createElement("p");
    empty.className = "journal-intro";
    empty.textContent =
      "Пока нет подтверждённых улик. Изучите материалы первой главы.";
    entries.appendChild(empty);
  } else {
    state.journal.forEach((entry, index) => {
      const item = document.createElement("div");
      item.className = "journal-entry";

      const title = document.createElement("h3");
      title.textContent =
        `${String(index + 1).padStart(2, "0")} · ${entry.title}`;

      const text = document.createElement("p");
      text.textContent = entry.text;

      item.append(title, text);
      entries.appendChild(item);
    });
  }

  $("journalModal").classList.remove("hidden");
}

function closeJournal() {
  $("journalModal").classList.add("hidden");
}

/* =========================================================
   Переходы между главами
   ========================================================= */

function nextChapter() {
  if (!chapterSolved(state.currentChapter)) return;

  if (state.currentChapter === chapters.length - 1) {
    showEnding();
    return;
  }

  state.currentChapter++;
  render();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* =========================================================
   Финал
   ========================================================= */

function showEnding() {
  $("endingText").textContent =
    "Замок открылся с тихим щелчком. Внутри лежало последнее письмо — не улика и не документ, а личное послание.";

  $("endingLetter").textContent =
    "Анечка,\n\n" +
    "Если ты читаешь это письмо, значит, расследование окончено. " +
    "И, кажется, ты справилась лучше любого детектива в Лондоне.\n\n" +
    "На самом деле за всем этим стоял я.\n\n" +
    "Я хотел пригласить тебя провести один вечер вместе. " +
    "Без сложных загадок, секретных архивов и расследований.\n\n" +
    "Просто кино и ресторан. Хорошая еда, интересный фильм и время вдвоём.\n\n" +
    "Думаю, это дело заслуживает продолжения.\n\n" +
    "Твой загадочный отправитель.";

  $("ending").classList.remove("hidden");
  $("statusText").textContent = "Дело раскрыто";
}

/* =========================================================
   Начать заново
   ========================================================= */

function restartGame() {
  const confirmed = window.confirm(
    "Начать расследование заново? Все найденные улики и прогресс будут сброшены."
  );

  if (!confirmed) return;

  state.currentChapter = 0;
  state.solved.clear();
  state.journal = [];
  state.activePuzzle = null;
  state.selectedOption = "";
  state.photoTiles = [];
  state.selectedTile = null;
  state.hintLevel = 0;

  $("ending").classList.add("hidden");
  closePuzzle();
  closeJournal();
  render();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* =========================================================
   События интерфейса
   ========================================================= */

$("journalButton").addEventListener("click", openJournal);
$("journalClose").addEventListener("click", closeJournal);
$("journalBackdrop").addEventListener("click", closeJournal);

$("modalClose").addEventListener("click", closePuzzle);
$("modalBackdrop").addEventListener("click", closePuzzle);

$("hintButton").addEventListener("click", showHint);
$("checkButton").addEventListener("click", checkAnswer);

$("nextChapterButton").addEventListener("click", nextChapter);
$("restartButton").addEventListener("click", restartGame);
$("endingRestart").addEventListener("click", restartGame);

/* =========================================================
   Запуск
   ========================================================= */

render();
