// ==================== НАЛАШТУВАННЯ GOOGLE ПРЕЗЕНТАЦІЇ ТА APPS SCRIPT ====================
// Вставте сюди URL вебдодатка Google Apps Script (закінчується на /exec)
const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx8kNZTOi2u7tSACd55Tnor8zgGc5qCgEviH2-_xoZfaH6AvV5Q5iB5rNGHH4iALKw/exec";

async function sendGreetingToGoogleSlides(payload) {
  if (!GOOGLE_APPS_SCRIPT_URL || !GOOGLE_APPS_SCRIPT_URL.startsWith("https://script.google.com/")) {
    return { sent: false, reason: "missing_url" };
  }
  try {
    await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    return { sent: true };
  } catch (err) {
    return { sent: false, reason: err.toString() };
  }
}

// ==================== 11 ОСНОВНИХ ПИТАНЬ (ЗА ТЕМАМИ ПРЕЗЕНТАЦІЇ СБУ) ====================
const safetyBalls = [
  {
    id: 1,
    x: 50, y: 27, color: "red",
    topic: "Вступ • Можливості та ризики онлайн",
    q: "1. У соцмережах тобі пише незнайомець із приємною аватаркою та пропонує «просте завдання за гроші». Що важливо пам'ятати?",
    options: [
      "За звичайним повідомленням у мережі може приховуватися спроба вербування ворожими спецслужбами",
      "Якщо профіль має гарне фото, йому можна повністю довіряти",
      "Підлітків ніколи не намагаються втягнути в небезпечні доручення"
    ],
    correct: 0,
    explanation: "Правильно! Ворог маскується під звичайних користувачів, а діти й підлітки також можуть стати об'єктами уваги вербувальників."
  },
  {
    id: 2,
    x: 41, y: 38, color: "gold",
    topic: "Як працює маніпуляція",
    q: "2. Як зазвичай розвивається сценарій вербування в інтернеті?",
    options: [
      "Звичайне знайомство → формування довіри чи обіцянка заробітку → «невелике» прохання → небезпечні протиправні завдання",
      "Незнайомець одразу в першому реченні розкриває свої справжні наміри",
      "Вербування відбувається лише під час особистої зустрічі на вулиці"
    ],
    correct: 0,
    explanation: "Саме так: вербування починається поступово — з довіри, симпатії або обіцянки легких грошей за нібито дрібне доручення."
  },
  {
    id: 3,
    x: 59, y: 39, color: "blue",
    topic: "Сценарій 1 • «Швидкий підробіток»",
    q: "3. У чаті з'являється «Інна HR» і пропонує швидкий підробіток: сфотографувати будівлю чи щось залишити у вказаному місці, але просить нікому не казати. Яка ознака вказує на небезпеку?",
    options: [
      "Таємні доручення без зрозумілого замовника та вимога приховувати це від батьків і дорослих",
      "Наявність смайликів у повідомленні",
      "Те, що повідомлення надіслано ввечері"
    ],
    correct: 0,
    explanation: "Точно! Гроші за таємні фото чи передачі та вимога мовчати перед батьками — прямий сигнал небезпеки."
  },
  {
    id: 4,
    x: 34, y: 51, color: "purple",
    topic: "Сценарій 2 • Невідомий пакунок",
    q: "4. Незнайомий «кур'єр» просить за оплату занести сумку або пакунок до військової частини чи іншого об'єкта. Як потрібно вчинити?",
    options: [
      "Категорично відмовитися: не брати, не переносити й не передавати невідомі предмети від незнайомців",
      "Погодитися, якщо добре заплатять і сумка виглядає легкою",
      "Відкрити сумку самостійно на вулиці"
    ],
    correct: 0,
    explanation: "Вірно! Ви не знаєте, що всередині, а «просто доставка» може втягнути вас у тяжкий злочин або наразити на смертельну небезпеку."
  },
  {
    id: 5,
    x: 50, y: 50, color: "red",
    topic: "Сценарій 3 • Знайомство в мережі",
    q: "5. Новий онлайн-знайомий («Аліса») швидко входить у довіру, розпитує про твою адресу, щоденні маршрути та просить зробити «невелику послугу». У чому ризик?",
    options: [
      "За приємним спілкуванням може стояти маніпулятор, який збирає особисті дані для подальшого втягнення у небезпечні дії",
      "Жодного ризику немає, якщо ви спілкуєтеся вже два дні",
      "Адресу та маршрути безпечно надсилати всім підписникам"
    ],
    correct: 0,
    explanation: "Правильно! Довіру використовують як інструмент маніпуляції — не діліться адресою, маршрутами та даними про близьких."
  },
  {
    id: 6,
    x: 66, y: 52, color: "gold",
    topic: "Сценарій 4 • Залякування та шантаж",
    q: "6. Тобі пише невідомий «слідчий», лякає «кримінальною справою» і каже, що «питання можна вирішити», якщо сфотографувати об'єкт інфраструктури. Що робити?",
    options: [
      "Не панікувати, не платити й не виконувати жодних вимог — одразу розповісти батькам і повідомити СБУ",
      "Швидко виконати вимогу, щоб «закрити справу»",
      "Переказати гроші незнайомцю на картку"
    ],
    correct: 0,
    explanation: "Саме так! Справжні правоохоронці не вирішують справи в месенджерах і не вимагають фотографувати об'єкти."
  },
  {
    id: 7,
    x: 27, y: 65, color: "blue",
    topic: "П'ять тривожних сигналів",
    q: "7. Скільки тривожних сигналів із п'яти (легкі гроші, прохання фотографувати об'єкти, таємні завдання, погрози, вимога мовчати) достатньо, щоб зупинитися?",
    options: [
      "Навіть однієї такої ознаки достатньо, щоб зупинитися та порадитися з дорослим",
      "Потрібно дочекатися, поки спрацюють усі п'ять одночасно",
      "Жодна з цих ознак не є приводом для хвилювання"
    ],
    correct: 0,
    explanation: "Правильно! Навіть один тривожний сигнал — це вагомий привід припинити спілкування й звернутися до дорослих."
  },
  {
    id: 8,
    x: 43, y: 64, color: "purple",
    topic: "Алгоритм дій при спробі вербування",
    q: "8. Який правильний порядок дій, якщо незнайомець пропонує підозріле завдання?",
    options: [
      "Не погоджуватися → за можливості зберегти докази (скріншоти) → розповісти дорослим → повідомити СБУ або поліцію",
      "Домовитися про зустріч і спробувати самостійно викрити співрозмовника",
      "Почати сперечатися і провокувати вербувальника в чаті"
    ],
    correct: 0,
    explanation: "Вірно! Не проводьте власних розслідувань і не йдіть на зустріч — зафіксуйте докази та зверніться до дорослих і правоохоронців."
  },
  {
    id: 9,
    x: 58, y: 65, color: "red",
    topic: "Канали звернення до СБУ",
    q: "9. Куди можна безкоштовно та конфіденційно повідомити про спробу вербування ворогом?",
    options: [
      "За безкоштовним номером СБУ 1516 або через офіційний чат-бот «Спали ФСБшника» (t.me/spaly_fsb_bot)",
      "Лише в коментарях під випадковим відео в соцмережах",
      "Повідомляти нікуди не потрібно, достатньо просто видалити чат"
    ],
    correct: 0,
    explanation: "Точно! Лінія СБУ 1516 та офіційний чат-бот «Спали ФСБшника» створені саме для своєчасного повідомлення про вербування."
  },
  {
    id: 10,
    x: 33, y: 78, color: "gold",
    topic: "Практична ситуація",
    q: "10. Незнайомець пропонує 3000 грн за фотографію певного об'єкта у твоєму місті. Яке рішення є правильним?",
    options: [
      "Відмовитися, не виконувати завдання навіть якщо воно здається простим, і повідомити дорослих та правоохоронців",
      "Зробити фото здалеку, щоб ніхто не помітив",
      "Попросити друга сфотографувати замість себе"
    ],
    correct: 0,
    explanation: "Правильно! Ворог використовує такі фото для коригування ударів чи диверсій — виконувати подібні завдання категорично не можна."
  },
  {
    id: 11,
    x: 50, y: 79, color: "blue",
    topic: "Інформаційний імунітет",
    q: "11. Які три запитання варто поставити собі перед тим, як довіритися повідомленню або поширити інформацію?",
    options: [
      "Хто є джерелом? Навіщо це повідомлення? Які можуть бути наслідки?",
      "Скільки лайків під постом? Який шрифт використано? Чи є там музика?",
      "Чи сподобається це друзям? Скільки часу займає читання?"
    ],
    correct: 0,
    explanation: "Чудово! Запитання «Хто?», «Навіщо?» та «Які наслідки?» формують інформаційний імунітет і захищають від маніпуляцій."
  }
];

// ==================== ДРУГОРЯДНІ ПИТАННЯ ПО КОЛЯДКАХ ====================
const carolQuestions = [
  {
    q: "Яка українська колядка стала всесвітньо відомою завдяки обробці Миколи Леонтовича під назвою «Carol of the Bells»?",
    options: ["«Щедрик»", "«Нова радість стала»", "«Добрий вечір тобі, пане господарю»"],
    correct: 0,
    note: "«Щедрик» в обробці Миколи Леонтовича підкорив увесь світ як «Carol of the Bells»."
  },
  {
    q: "Продовжіть відомий рядок колядки: «Нова радість стала, яка не бувала, над вертепом звізда ясна...»",
    options: ["«...увесь світ осіяла»", "«...на ялинці засіяла»", "«...у віконце заглядала»"],
    correct: 0,
    note: "«Над вертепом звізда ясна увесь світ осіяла» — одна з найвідоміших українських колядок."
  },
  {
    q: "Що традиційно носять колядники попереду гурту як символ Вифлеємської зорі?",
    options: ["Різдвяну восьмикутну зірку", "Новорічний будильник", "Спортивний кубок"],
    correct: 0,
    note: "Восьмикутна різдвяна зірка — головний атрибут українських колядників."
  },
  {
    q: "Як у колядці «Добрий вечір тобі, пане господарю» закликають радіти святу?",
    options: ["«Радуйся! Ой радуйся, земле, Син Божий народився!»", "«Співаймо, танцюймо до самого ранку!»", "«Зустрічаймо весну на порозі!»"],
    correct: 0,
    note: "Цей приспів знає кожен українець з дитинства."
  },
  {
    q: "Хто за українською традицією першим заходить до хати колядувати на Різдво?",
    options: ["Хлопці та чоловіки (полазники), що символізує добробут і злагоду", "Лише листоноша", "Ніхто не заходить до вечора"],
    correct: 0,
    note: "За народним звичаєм першим колядником-полазником вважали хлопчика або чоловіка."
  },
  {
    q: "Чим колядки відрізняються від щедрівок за часом виконання?",
    options: ["Колядки співають на Різдво, а щедрівки — на Щедрий вечір (перед Новим роком / Маланкою)", "Колядки співають улітку, а щедрівки навесні", "Різниці взагалі немає"],
    correct: 0,
    note: "Колядки славлять Різдво Христове, а щедрівки бажають щедрого нового року."
  },
  {
    q: "Який традиційний мандрівний ляльковий театр супроводжує різдвяні колядування в Україні?",
    options: ["Вертеп", "Балаган", "Пантоміма"],
    correct: 0,
    note: "Український вертеп поєднує різдвяну виставу, колядки та народний гумор."
  },
  {
    q: "Яка головна обрядова страва стоїть на столі, коли приходять колядники?",
    options: ["Кутя з пшениці, маку, меду та горіхів", "Вареники з полуницею", "Паска та писанки"],
    correct: 0,
    note: "Кутя та узвар — обов'язкові символи різдвяного столу."
  },
  {
    q: "Продовжіть рядки колядки: «Небо і земля нині торжествують, ангели й люди...»",
    options: ["«...весело празднують»", "«...тихо колядують»", "«...подарунки пакують»"],
    correct: 0,
    note: "«Ангели й люди весело празднують» — класична українська колядка."
  },
  {
    q: "Що традиційно дарують господарі колядникам за щирі побажання?",
    options: ["Солодощі, пампухи, яблука, горіхи або дрібні гроші на коляду", "Зошити з математики", "Зимові рукавиці"],
    correct: 0,
    note: "Господарі завжди щедро дякують колядникам гостинцями."
  },
  {
    q: "Як називається різдвяний сніп із колосків пшениці чи жита, який ставлять на покуті?",
    options: ["Дідух", "Обжинок", "Коровай"],
    correct: 0,
    note: "Дідух символізує врожай, добробут і зв'язок поколінь."
  }
];

// ==================== СТАН ЗАСТОСУНКУ (LOCALSTORAGE) ====================
const STORAGE_USER_KEY = "nvk_shel_ny_student_v1";
const STORAGE_PROGRESS_KEY = "nvk_shel_ny_progress_v1";
const STORAGE_GALLERY_KEY = "nvk_shel_ny_gallery_v1";

let student = {
  studentClass: "",
  fullName: ""
};

try {
  const savedUser = JSON.parse(localStorage.getItem(STORAGE_USER_KEY));
  if (savedUser && savedUser.studentClass && savedUser.fullName) {
    student = savedUser;
  }
} catch (e) {}

let progress = {
  solvedIds: [],
  safetyScore: 0,
  carolScore: 0
};

try {
  const savedProg = JSON.parse(localStorage.getItem(STORAGE_PROGRESS_KEY));
  if (savedProg && Array.isArray(savedProg.solvedIds)) {
    progress = savedProg;
  }
} catch (e) {}

const defaultGreetings = [];

let greetingsList = [];
try {
  const savedGal = JSON.parse(localStorage.getItem(STORAGE_GALLERY_KEY));
  if (savedGal && Array.isArray(savedGal)) {
    greetingsList = savedGal;
  } else {
    greetingsList = [];
  }
} catch (e) {
  greetingsList = [];
}

function areAllElevenSolved() {
  for (let i = 1; i <= 11; i++) {
    if (!progress.solvedIds.includes(i)) return false;
  }
  return true;
}

function isQuestCompleted() {
  return areAllElevenSolved() && progress.solvedIds.includes(12);
}

function saveStudent() {
  localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(student));
  updateStudentUI();
}

function saveProgress() {
  localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
  updateStatsUI();
}

function saveGallery() {
  localStorage.setItem(STORAGE_GALLERY_KEY, JSON.stringify(greetingsList));
  updateStatsUI();
  renderGallery();
}

// ==================== TOAST ПІДКАЗКА ====================
const toastEl = document.getElementById("toast-msg");
let toastTimer = null;

function showToast(text) {
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 3600);
}

// ==================== РЕЄСТРАЦІЯ УЧНЯ ====================
const regModal = document.getElementById("reg-modal");
const regForm = document.getElementById("reg-form");
const regClassInput = document.getElementById("reg-class");
const regFullnameInput = document.getElementById("reg-fullname");
const regError = document.getElementById("reg-error");
const studentPill = document.getElementById("student-pill");
const studentPillText = document.getElementById("student-pill-text");

function getStudentSignature() {
  if (student.fullName && student.studentClass) {
    return student.fullName + ", " + student.studentClass;
  }
  return "";
}

function updateStudentUI() {
  if (student.fullName && student.studentClass) {
    studentPill.classList.remove("hidden");
    studentPillText.textContent = "👤 " + student.fullName + " (" + student.studentClass + ")";
  } else {
    studentPill.classList.add("hidden");
  }
}

function openRegistrationModal() {
  regClassInput.value = student.studentClass || "";
  regFullnameInput.value = student.fullName || "";
  regError.classList.add("hidden");
  regModal.classList.add("open");
}

regForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const cls = regClassInput.value.trim();
  const name = regFullnameInput.value.trim();
  if (!cls || !name) {
    regError.classList.remove("hidden");
    return;
  }
  student.studentClass = cls;
  student.fullName = name;
  saveStudent();
  regModal.classList.remove("open");
});

document.getElementById("btn-change-student").addEventListener("click", openRegistrationModal);

// ==================== СНІГ НА ФОНІ ====================
const snowLayer = document.getElementById("snow-layer");
const snowChars = ["❄️", "❅", "❆", "✨"];
for (let i = 0; i < 24; i++) {
  const span = document.createElement("span");
  span.className = "flake";
  span.textContent = snowChars[i % snowChars.length];
  span.style.left = ((i * 39) % 100) + "%";
  span.style.fontSize = (13 + (i % 16)) + "px";
  span.style.opacity = (0.4 + (i % 6) * 0.09).toFixed(2);
  span.style.animationDuration = (7 + (i % 8)) + "s";
  span.style.animationDelay = ((i * 0.6) % 5) + "s";
  snowLayer.appendChild(span);
}

// ==================== ГЕНЕРАТОР КАРТИНКИ-ЛИСТІВКИ НА CANVAS ====================
const canvas = document.getElementById("greeting-canvas");
const ctx = canvas.getContext("2d");
let uploadedCustomDataUrl = "";

function drawGreetingCard(wishText, authorText, theme) {
  const w = canvas.width;
  const h = canvas.height;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  if (theme === "red") {
    grad.addColorStop(0, "#7f0000");
    grad.addColorStop(1, "#b71c1c");
  } else if (theme === "emerald") {
    grad.addColorStop(0, "#0b3d24");
    grad.addColorStop(1, "#1b5e20");
  } else if (theme === "ukraine") {
    grad.addColorStop(0, "#0d47a1");
    grad.addColorStop(0.55, "#1565c0");
    grad.addColorStop(1, "#f9a825");
  } else {
    grad.addColorStop(0, "#071d2e");
    grad.addColorStop(1, "#123f5c");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "#ffd54f";
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
  ctx.font = "20px Segoe UI";
  const snowCoords = [[45, 55], [420, 60], [70, 140], [415, 165], [50, 290], [425, 295], [240, 48]];
  for (let i = 0; i < snowCoords.length; i++) {
    ctx.fillText("❄️", snowCoords[i][0], snowCoords[i][1]);
  }

  ctx.fillStyle = "#2e7d32";
  ctx.beginPath();
  ctx.moveTo(240, 56);
  ctx.lineTo(185, 130);
  ctx.lineTo(295, 130);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(240, 95);
  ctx.lineTo(170, 175);
  ctx.lineTo(310, 175);
  ctx.closePath();
  ctx.fill();

  ctx.font = "22px Segoe UI";
  ctx.fillText("⭐", 228, 60);
  ctx.fillStyle = "#ff5252";
  ctx.beginPath(); ctx.arc(225, 115, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffd54f";
  ctx.beginPath(); ctx.arc(258, 122, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#4fc3f7";
  ctx.beginPath(); ctx.arc(212, 156, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffeb3b";
  ctx.beginPath(); ctx.arc(265, 158, 6, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = "#ffd54f";
  ctx.font = "bold 22px Segoe UI";
  ctx.textAlign = "center";
  ctx.fillText("🎄 З Новим роком та Різдвом! 🎄", w / 2, 212);

  ctx.fillStyle = "#ffffff";
  ctx.font = "17px Segoe UI";
  const cleanWish = (wishText || "Миру, безпеки та світлих свят!").trim();
  const words = cleanWish.split(" ");
  let line = "";
  let y = 244;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > 390 && i > 0) {
      ctx.fillText(line.trim(), w / 2, y);
      line = words[i] + " ";
      y += 24;
      if (y > 296) break;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), w / 2, y);

  ctx.fillStyle = "#81d4fa";
  ctx.font = "bold 15px Segoe UI";
  const sign = authorText ? ("Від: " + authorText.trim() + " • НВК «ШЕЛ»") : "Від: Учня НВК «ШЕЛ»";
  ctx.fillText(sign, w / 2, 326);
}

// Очищаємо старі стартові картки у localStorage і робимо стіну порожньою на старті
if (!localStorage.getItem("nvk_shel_ny_gallery_cleared_v1")) {
  greetingsList = [];
  localStorage.setItem(STORAGE_GALLERY_KEY, JSON.stringify([]));
  localStorage.setItem("nvk_shel_ny_gallery_cleared_v1", "1");
}

// ==================== ПОБУДОВА 12 КУЛЬОК НА ЯЛИНЦІ ====================
const treeStage = document.getElementById("tree-stage");

function renderTreeOrnaments() {
  const old = treeStage.querySelectorAll(".ornament");
  old.forEach(el => el.remove());

  for (let i = 0; i < safetyBalls.length; i++) {
    const b = safetyBalls[i];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ornament " + b.color + (progress.solvedIds.includes(b.id) ? " solved" : "");
    btn.style.left = b.x + "%";
    btn.style.top = b.y + "%";
    btn.textContent = b.id;
    btn.title = "Кулька №" + b.id + ": " + b.topic;
    btn.addEventListener("click", () => openSafetyBallModal(b));
    treeStage.appendChild(btn);
  }

  const unlocked12 = areAllElevenSolved();
  const solved12 = progress.solvedIds.includes(12);
  const btn12 = document.createElement("button");
  btn12.type = "button";

  let cls12 = "ornament ";
  if (!unlocked12) {
    cls12 += "locked-art";
  } else if (solved12) {
    cls12 += "special-art solved";
  } else {
    cls12 += "special-art unlocked-pulse";
  }

  btn12.className = cls12;
  btn12.style.left = "67%";
  btn12.style.top = "79%";
  btn12.textContent = "12";
  btn12.title = unlocked12
    ? "Кулька №12: Створити новорічну листівку та завершити квест"
    : "Кулька №12 заблокована: спочатку відкрий усі 11 кульок!";
  btn12.addEventListener("click", () => openGreetingBallModal());
  treeStage.appendChild(btn12);
}

// ==================== МОДАЛЬНЕ ВІКНО ТА ЛОГІКА ПИТАНЬ ====================
const modal = document.getElementById("quest-modal");
const modalTag = document.getElementById("modal-tag");
const standardContent = document.getElementById("standard-ball-content");
const greetingContent = document.getElementById("greeting-ball-content");
const modalQText = document.getElementById("modal-q-text");
const modalOptions = document.getElementById("modal-options");
const modalFeedback = document.getElementById("modal-feedback");
const carolSection = document.getElementById("carol-bonus-section");
const carolQText = document.getElementById("carol-q-text");
const carolOptions = document.getElementById("carol-options");
const carolFeedback = document.getElementById("carol-feedback");
const modalDoneBtn = document.getElementById("modal-done-btn");

document.getElementById("modal-close").addEventListener("click", () => {
  modal.classList.remove("open");
});

modalDoneBtn.addEventListener("click", () => {
  modal.classList.remove("open");
  if (areAllElevenSolved() && !progress.solvedIds.includes(12)) {
    showToast("🎉 Усі 11 кульок відкрито! Тепер натисни на кульку №12, щоб завантажити листівку й завершити квест!");
  }
});

function openSafetyBallModal(ball) {
  standardContent.classList.remove("hidden");
  greetingContent.classList.add("hidden");
  modalTag.textContent = "Кулька №" + ball.id + " • " + ball.topic;
  modalQText.textContent = ball.q;
  modalOptions.innerHTML = "";
  modalFeedback.className = "feedback-panel";
  modalFeedback.textContent = "";
  carolSection.className = "carol-bonus-panel";
  modalDoneBtn.classList.add("hidden");

  const indexed = ball.options.map((text, idx) => ({ text, isCorrect: idx === ball.correct }));
  indexed.sort(() => Math.random() - 0.5);

  let mainAnswered = false;
  indexed.forEach(opt => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opt-btn";
    btn.textContent = opt.text;
    btn.addEventListener("click", () => {
      if (mainAnswered) return;
      mainAnswered = true;

      const allBtns = modalOptions.querySelectorAll(".opt-btn");
      allBtns.forEach((b, k) => {
        b.disabled = true;
        if (indexed[k].isCorrect) b.classList.add("correct");
      });

      if (opt.isCorrect) {
        modalFeedback.textContent = "✅ " + ball.explanation;
        if (!progress.solvedIds.includes(ball.id)) {
          progress.solvedIds.push(ball.id);
          progress.safetyScore += 10;
          saveProgress();
          renderTreeOrnaments();
        }
      } else {
        btn.classList.add("wrong");
        modalFeedback.textContent = "⚠️ Не зовсім так. " + ball.explanation;
      }
      modalFeedback.classList.add("show");

      if (areAllElevenSolved() && !progress.solvedIds.includes(12)) {
        modalDoneBtn.textContent = "Усі 11 відкрито! Перейти до кульки №12 🎨";
      } else {
        modalDoneBtn.textContent = "Продовжити до ялинки 🎄";
      }

      loadCarolBonusIntoModal(ball.id);
      modalDoneBtn.classList.remove("hidden");
    });
    modalOptions.appendChild(btn);
  });

  modal.classList.add("open");
}

function loadCarolBonusIntoModal(ballId) {
  const carol = carolQuestions[(ballId - 1) % carolQuestions.length];
  carolQText.textContent = carol.q;
  carolOptions.innerHTML = "";
  carolFeedback.className = "feedback-panel";
  carolFeedback.textContent = "";

  const indexed = carol.options.map((text, idx) => ({ text, isCorrect: idx === carol.correct }));
  indexed.sort(() => Math.random() - 0.5);

  let carolAnswered = false;
  indexed.forEach(opt => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opt-btn";
    btn.textContent = opt.text;
    btn.addEventListener("click", () => {
      if (carolAnswered) return;
      carolAnswered = true;

      const allBtns = carolOptions.querySelectorAll(".opt-btn");
      allBtns.forEach((b, k) => {
        b.disabled = true;
        if (indexed[k].isCorrect) b.classList.add("correct");
      });

      if (opt.isCorrect) {
        progress.carolScore += 1;
        saveProgress();
        carolFeedback.textContent = "🎶 Браво! +1 бонусний бал! " + carol.note;
      } else {
        btn.classList.add("wrong");
        carolFeedback.textContent = "❄️ Правильна відповідь інша. " + carol.note;
      }
      carolFeedback.classList.add("show");
    });
    carolOptions.appendChild(btn);
  });

  carolSection.classList.add("show");
}

// ==================== КУЛЬКА №12: СТУДІЯ ПРИВІТАНЬ ====================
const inpAuthor = document.getElementById("inp-author");
const inpWish = document.getElementById("inp-wish");
const inpTheme = document.getElementById("inp-theme");
const inpFile = document.getElementById("inp-file");

function refreshPreview() {
  if (uploadedCustomDataUrl) return;
  drawGreetingCard(inpWish.value, inpAuthor.value, inpTheme.value);
}

inpAuthor.addEventListener("input", refreshPreview);
inpWish.addEventListener("input", refreshPreview);
inpTheme.addEventListener("change", () => {
  uploadedCustomDataUrl = "";
  inpFile.value = "";
  refreshPreview();
});
document.getElementById("btn-redraw-canvas").addEventListener("click", () => {
  uploadedCustomDataUrl = "";
  inpFile.value = "";
  refreshPreview();
});

inpFile.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    const img = new Image();
    img.onload = function() {
      ctx.fillStyle = "#071d2e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
      const nw = img.width * scale;
      const nh = img.height * scale;
      ctx.drawImage(img, (canvas.width - nw) / 2, (canvas.height - nh) / 2, nw, nh);
      uploadedCustomDataUrl = canvas.toDataURL("image/jpeg", 0.85);
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

function openGreetingBallModal(forceFromGallery = false) {
  if (!forceFromGallery && !areAllElevenSolved()) {
    const solvedCount = progress.solvedIds.filter(id => id >= 1 && id <= 11).length;
    const leftCount = 11 - solvedCount;
    showToast("🔒 Кулька №12 відкриється після проходження всіх 11 кульок! Залишилося відкрити: " + leftCount + ".");
    return;
  }

  standardContent.classList.add("hidden");
  greetingContent.classList.remove("hidden");
  modalTag.textContent = "🎨 Кулька №12 • Фінальне завдання";
  uploadedCustomDataUrl = "";
  inpFile.value = "";
  inpAuthor.value = getStudentSignature();
  drawGreetingCard(inpWish.value, inpAuthor.value, inpTheme.value);
  modal.classList.add("open");
}

document.getElementById("btn-add-from-gallery").addEventListener("click", () => {
  if (!areAllElevenSolved()) {
    const solvedCount = progress.solvedIds.filter(id => id >= 1 && id <= 11).length;
    showToast("🔒 Спочатку відкрий усі 11 кульок на ялинці (залишилося " + (11 - solvedCount) + "), щоб розблокувати листівку №12!");
    switchPage("tree");
    return;
  }
  openGreetingBallModal(false);
});

document.getElementById("btn-publish-greeting").addEventListener("click", async () => {
  const author = inpAuthor.value.trim() || getStudentSignature() || "Учень НВК «ШЕЛ»";
  const wish = inpWish.value.trim() || "З Новим роком та Різдвом Христовим!";
  const finalImg = uploadedCustomDataUrl || canvas.toDataURL("image/png");

  const now = new Date();
  const dateStr = String(now.getDate()).padStart(2, "0") + "." +
                  String(now.getMonth() + 1).padStart(2, "0") + "." +
                  now.getFullYear();

  greetingsList.unshift({
    id: "g_" + Date.now(),
    author: author,
    wish: wish,
    date: dateStr,
    likes: 1,
    image: finalImg
  });

  if (!progress.solvedIds.includes(12)) {
    progress.solvedIds.push(12);
    progress.safetyScore += 15;
  }

  saveGallery();
  saveProgress();
  renderTreeOrnaments();
  modal.classList.remove("open");

  const totalPoints = progress.safetyScore + progress.carolScore;
  const slideResult = await sendGreetingToGoogleSlides({
    author: author,
    fullName: student.fullName || "",
    studentClass: student.studentClass || "",
    wish: wish,
    date: dateStr,
    score: totalPoints + " / 136",
    image: finalImg
  });

  if (slideResult.sent) {
    showToast("✅ Листівку відправлено у вашу Google Презентацію!");
  } else {
    showToast("ℹ️ Листівку збережено на сайті. Вставте посилання Apps Script у GOOGLE_APPS_SCRIPT_URL, щоб слайди додавалися в презентацію.");
  }

  // Відкриваємо підсумкові результати квесту після завантаження зображення у кульці №12
  openResultsModal();
});

// ==================== ВІКНО ПІДСУМКОВИХ РЕЗУЛЬТАТІВ ====================
const resultsModal = document.getElementById("results-modal");

function openResultsModal() {
  const studentDisplay = getStudentSignature() || "Учень НВК «ШЕЛ»";
  const totalPoints = progress.safetyScore + progress.carolScore;

  document.getElementById("res-student-line").textContent = "👤 Учасник: " + studentDisplay;
  document.getElementById("res-balls").textContent = progress.solvedIds.length + " / 12";
  document.getElementById("res-safety").textContent = progress.safetyScore + " / 125";
  document.getElementById("res-carols").textContent = progress.carolScore + " / 11";
  document.getElementById("res-total").textContent = totalPoints + " / 136";

  let rankText = "🏅 Знавець кібербезпеки та різдвяних традицій";
  if (totalPoints >= 132) {
    rankText = "👑 Абсолютний чемпіон кібербезпеки та колядок!";
  } else if (totalPoints >= 120) {
    rankText = "🛡️ Експерт цифрової безпеки НВК «ШЕЛ»!";
  }
  document.getElementById("res-rank-badge").textContent = rankText;

  resultsModal.classList.add("open");
}

document.getElementById("results-close").addEventListener("click", () => {
  resultsModal.classList.remove("open");
});

document.getElementById("btn-res-to-gallery").addEventListener("click", () => {
  resultsModal.classList.remove("open");
  switchPage("gallery");
});

document.getElementById("btn-res-to-tree").addEventListener("click", () => {
  resultsModal.classList.remove("open");
  switchPage("tree");
});

document.getElementById("btn-open-results-banner").addEventListener("click", openResultsModal);
document.getElementById("btn-banner-gallery").addEventListener("click", () => switchPage("gallery"));

// ==================== ДЕТАЛЬНИЙ ПЕРЕГЛЯД КАРТИНКИ (LIGHTBOX) ====================
const lightboxModal = document.getElementById("lightbox-modal");
const lbAuthorTag = document.getElementById("lb-author-tag");
const lbImg = document.getElementById("lb-img");
const lbWish = document.getElementById("lb-wish");
const lbDate = document.getElementById("lb-date");
const lbLikeBtn = document.getElementById("lb-like-btn");
let activeLightboxId = null;

function openLightbox(item) {
  activeLightboxId = item.id;
  lbAuthorTag.textContent = "🎅 " + item.author;
  lbImg.src = item.image;
  lbWish.textContent = item.wish;
  lbDate.textContent = "📅 Опубліковано: " + item.date;
  lbLikeBtn.textContent = "❤️ Вподобати (" + item.likes + ")";
  lightboxModal.classList.add("open");
}

document.getElementById("lb-close").addEventListener("click", () => {
  lightboxModal.classList.remove("open");
  activeLightboxId = null;
});

lightboxModal.addEventListener("click", (e) => {
  if (e.target === lightboxModal) {
    lightboxModal.classList.remove("open");
    activeLightboxId = null;
  }
});

lbLikeBtn.addEventListener("click", () => {
  if (!activeLightboxId) return;
  const item = greetingsList.find(g => g.id === activeLightboxId);
  if (!item) return;
  item.likes += 1;
  lbLikeBtn.textContent = "❤️ Вподобати (" + item.likes + ")";
  saveGallery();
});

// ==================== ВІДОБРАЖЕННЯ ОКРЕМОЇ СТОРІНКИ ПРИВІТАНЬ ====================
const galleryGrid = document.getElementById("gallery-grid");

function renderGallery() {
  galleryGrid.innerHTML = "";
  if (!greetingsList.length) {
    galleryGrid.innerHTML = '<p class="panel-desc no-mb">На стіні поки немає листівок. Пройдіть 11 кульок на ялинці та додайте листівку у кульці №12!</p>';
    return;
  }
  greetingsList.forEach(item => {
    const card = document.createElement("article");
    card.className = "greeting-card";

    const imgBtn = document.createElement("button");
    imgBtn.type = "button";
    imgBtn.className = "greeting-img-btn";
    imgBtn.title = "Натисни, щоб переглянути листівку детальніше";
    imgBtn.addEventListener("click", () => openLightbox(item));

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = "Новорічна листівка від " + item.author;

    const zoomHint = document.createElement("span");
    zoomHint.className = "zoom-hint";
    zoomHint.textContent = "🔍 Збільшити";

    imgBtn.appendChild(img);
    imgBtn.appendChild(zoomHint);

    const body = document.createElement("div");
    body.className = "greeting-body";

    const topInfo = document.createElement("div");
    const authorEl = document.createElement("div");
    authorEl.className = "greeting-author";
    authorEl.textContent = "🎅 " + item.author;

    const wishEl = document.createElement("p");
    wishEl.className = "greeting-caption";
    wishEl.textContent = item.wish;

    topInfo.appendChild(authorEl);
    topInfo.appendChild(wishEl);

    const meta = document.createElement("div");
    meta.className = "greeting-meta";

    const dateSpan = document.createElement("span");
    dateSpan.textContent = "📅 " + item.date;

    const likeBtn = document.createElement("button");
    likeBtn.type = "button";
    likeBtn.className = "like-btn";
    likeBtn.textContent = "❤️ " + item.likes;
    likeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      item.likes += 1;
      saveGallery();
    });

    meta.appendChild(dateSpan);
    meta.appendChild(likeBtn);

    body.appendChild(topInfo);
    body.appendChild(meta);

    card.appendChild(imgBtn);
    card.appendChild(body);
    galleryGrid.appendChild(card);
  });
}

// ==================== ПЕРЕМИКАННЯ СТОРІНОК ТА ОНОВЛЕННЯ СТАТИСТИКИ ====================
const pageTree = document.getElementById("page-tree");
const pageGallery = document.getElementById("page-gallery");
const navTreeBtn = document.getElementById("nav-tree");
const navGalleryBtn = document.getElementById("nav-gallery");
const finishBanner = document.getElementById("quest-finish-banner");

function switchPage(pageName) {
  if (pageName === "gallery") {
    pageTree.classList.remove("active");
    pageGallery.classList.add("active");
    navTreeBtn.classList.remove("active");
    navGalleryBtn.classList.add("active");
    renderGallery();
  } else {
    pageGallery.classList.remove("active");
    pageTree.classList.add("active");
    navGalleryBtn.classList.remove("active");
    navTreeBtn.classList.add("active");
  }
}

navTreeBtn.addEventListener("click", () => switchPage("tree"));
navGalleryBtn.addEventListener("click", () => switchPage("gallery"));
document.getElementById("btn-back-tree").addEventListener("click", () => switchPage("tree"));

function updateStatsUI() {
  document.getElementById("stat-balls").textContent = progress.solvedIds.length;
  document.getElementById("stat-safety").textContent = progress.safetyScore;
  document.getElementById("stat-carols").textContent = progress.carolScore;
  document.getElementById("stat-cards").textContent = greetingsList.length;
  document.getElementById("gallery-badge").textContent = greetingsList.length;

  if (isQuestCompleted()) {
    finishBanner.classList.remove("hidden");
    const totalPts = progress.safetyScore + progress.carolScore;
    document.getElementById("finish-banner-summary").textContent =
      "Загальний результат: " + totalPts + " / 136 балів (безпека: " + progress.safetyScore + ", колядки: " + progress.carolScore + ").";
  } else {
    finishBanner.classList.add("hidden");
  }
}

document.getElementById("btn-reset-progress").addEventListener("click", () => {
  progress = { solvedIds: [], safetyScore: 0, carolScore: 0 };
  saveProgress();
  renderTreeOrnaments();
  showToast("🔄 Прогрес скинуто. Кулька №12 знову заблокована до проходження 1–11.");
});

renderTreeOrnaments();
renderGallery();
updateStatsUI();
updateStudentUI();

if (!student.fullName || !student.studentClass) {
  openRegistrationModal();
}
