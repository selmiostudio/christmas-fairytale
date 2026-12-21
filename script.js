"use strict";

/* Подключение видеороликов */
const VIDEO_ENABLED = [true, true, true];

const $ = id => document.getElementById(id);
const q = (s, root = document) => [...root.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => a + (b - a) * t;

const smooth = t => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};

const range = (t, a, b) => smooth((t - a) / (b - a));
const pulse = (t, a, b, c, d) =>
  range(t, a, b) * (1 - range(t, c, d));

const motion = matchMedia("(prefers-reduced-motion: reduce)");

const stage = $("stage");
const story = $("story");
const globe = $("globe");
const layers = q(".globe-layer");
const mini = q(".mini-ornament");

const book = $("book");
const camera = $("book-camera");
const cover = $("cover");
const front = $("front-page");
const left = $("village-page");
const bookScene = $("book-scene");
const final = $("final");
const dialog = $("share-dialog");

/* Переводы */

const translations = {
  ru: {
    brand: "Зимняя сказка",
    edition: "Новогодняя сказка · 2027",
    language: "Язык",
    skip: "К поздравлению",
    intro: "Немного волшебства для тебя",
    sweet: "Пусть твои дни будут сладкими",
    dream: "И пусть твои мечты сбываются",
    cover: "Счастливого Рождества и Нового года",
    makeWish: "Загадай желание",
    scroll: "Прокрути, чтобы открыть сказку",
    final: "Немного волшебства становится ещё прекраснее, когда им делишься.",
    wishButton: "Загадать желание",
    send: "Отправить сказку",
    replay: "Посмотреть ещё раз",
    to: "Кому",
    from: "От кого",
    link: "Твоя персональная ссылка",
    copy: "Скопировать ссылку",
    share: "Поделиться",
    copied: "Ссылка скопирована",
    manual: "Выдели и скопируй ссылку вручную.",
    wished: "Пусть твоё желание обязательно сбудется.",
    dear: "Дорогой человек!",
    forYou: n => "Для тебя, " + n + "!",
    love: "С любовью.",
    signed: n => "С любовью, " + n,
    close: "Закрыть",
    musicOn: "Включить музыку",
    musicOff: "Выключить музыку",
    book: "Открыть или закрыть открытку",
    letter: [
      "Пусть Новый год принесёт тебе прекрасные моменты, неожиданные радости и исполнение заветных мечтаний.",
      "Пусть твой дом будет наполнен теплом, сердце — любовью, а каждый день дарит поводы для улыбки.",
      "Пусть у тебя будет больше времени на любимые занятия и людей, рядом с которыми ты счастлив.",
      "И пусть немного волшебства находит тебя, где бы ты ни был.",
      "Счастливого Рождества и Нового года!"
    ]
  },

  hy: {
    brand: "Ձմեռային հեքիաթ",
    edition: "Ամանորյա հեքիաթ · 2027",
    language: "Լեզու",
    skip: "Դեպի շնորհավորանք",
    intro: "Մի փոքրիկ հրաշք՝ քեզ համար",
    sweet: "Թող քո օրերը քաղցր լինեն",
    dream: "Եվ թող երազանքներդ իրականանան",
    cover: "Շնորհավոր Ամանոր և Սուրբ Ծնունդ",
    makeWish: "Երազանք պահիր",
    scroll: "Սահեցրու՝ հեքիաթը բացելու համար",
    final: "Մի փոքր հրաշքն ավելի գեղեցիկ է դառնում, երբ կիսվում ես դրանով։",
    wishButton: "Երազանք պահել",
    send: "Ուղարկել հեքիաթը",
    replay: "Դիտել ևս մեկ անգամ",
    to: "Ում",
    from: "Ումից",
    link: "Քո անհատական հղումը",
    copy: "Պատճենել հղումը",
    share: "Կիսվել",
    copied: "Հղումը պատճենված է",
    manual: "Ընտրիր և պատճենիր հղումը։",
    wished: "Թող երազանքդ անպայման իրականանա։",
    dear: "Սիրելի՛ մարդ",
    forYou: n => "Քեզ համար, " + n + "։",
    love: "Սիրով։",
    signed: n => "Սիրով՝ " + n,
    close: "Փակել",
    musicOn: "Միացնել երաժշտությունը",
    musicOff: "Անջատել երաժշտությունը",
    book: "Բացել կամ փակել բացիկը",
    letter: [
      "Թող Նոր տարին քեզ պարգևի հրաշալի պահեր, անսպասելի ուրախություններ և նվիրական երազանքների իրականացում։",
      "Թող տունդ լցված լինի ջերմությամբ, սիրտդ՝ սիրով, իսկ ամեն օր ժպտալու նոր առիթներ բերի։",
      "Թող ավելի շատ ժամանակ ունենաս սիրելի զբաղմունքներիդ և այն մարդկանց համար, որոնց կողքին երջանիկ ես։",
      "Եվ թող մի փոքր հրաշք գտնի քեզ, որտեղ էլ լինես։",
      "Շնորհավոր Ամանոր և Սուրբ Ծնունդ։"
    ]
  },

  en: {
    brand: "Winter Fairytale",
    edition: "A Christmas fairytale · 2027",
    language: "Language",
    skip: "Skip to the greeting",
    intro: "A little magic, just for you",
    sweet: "May your days be sweet",
    dream: "And may your dreams come true",
    cover: "Merry Christmas and Happy New Year",
    makeWish: "Make a wish",
    scroll: "Scroll to discover the fairytale",
    final: "A little magic is even more beautiful when you share it.",
    wishButton: "Make a wish",
    send: "Send the fairytale",
    replay: "Watch again",
    to: "To",
    from: "From",
    link: "Your personal link",
    copy: "Copy link",
    share: "Share",
    copied: "Link copied",
    manual: "Select and copy the link manually.",
    wished: "May your wish come true.",
    dear: "Dear friend!",
    forYou: n => "For you, " + n + "!",
    love: "With love.",
    signed: n => "With love, " + n,
    close: "Close",
    musicOn: "Turn music on",
    musicOff: "Turn music off",
    book: "Open or close the card",
    letter: [
      "May the New Year bring you beautiful moments, unexpected joys and the fulfillment of your dearest dreams.",
      "May your home be filled with warmth, your heart with love, and every day give you a reason to smile.",
      "May you have more time for the things you love and the people who make you happy.",
      "And may a little magic find you wherever you are.",
      "Merry Christmas and Happy New Year!"
    ]
  }
};

/* Персонализация поздравления */

const params = new URLSearchParams(location.search);

const cleanName = s =>
  Array.from(String(s || "").trim()).slice(0, 24).join("");

const recipient = cleanName(params.get("to"));
const sender = cleanName(params.get("from"));

let lang = Object.hasOwn(translations, params.get("lang"))
  ? params.get("lang")
  : "ru";

let letterChars = [];
let typed = -1;
let wishActive = false;
let wishFinished = false;
let wishTimer = null;

function translate() {
  const t = translations[lang];

  document.documentElement.lang = lang;
  document.title = t.brand + " • 2027";

  q("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    if (t[k]) el.textContent = t[k];
  });

  $("language").value = lang;
  $("language").setAttribute("aria-label", t.language);
  $("close-dialog").setAttribute("aria-label", t.close);

  book.setAttribute("aria-label", t.book);

  $("greeting").textContent = recipient
    ? t.forYou(recipient)
    : t.dear;

  $("greeting").classList.toggle(
    "long-name",
    recipient.length > 12
  );

  $("signature").textContent = sender
    ? t.signed(sender)
    : t.love;

  $("letter-text").replaceChildren();
  letterChars = [];

  t.letter.forEach((line, i) => {
    const p = document.createElement("p");

    if (i === t.letter.length - 1) {
      p.className = "letter-finale";
    }

    line.split(" ").forEach((word, j) => {
      if (j) p.append(document.createTextNode(" "));

      const w = document.createElement("span");
      w.style.whiteSpace = "nowrap";

      for (const c of word) {
        const el = document.createElement("span");
        el.textContent = c;
        w.append(el);
        letterChars.push(el);
      }

      p.append(w);
    });

    $("letter-text").append(p);
  });

  typed = -1;

  if (wishFinished) {
    $("final-message").textContent = t.wished;
  }

  updateLink();
  updateSound();
  render();
}

$("language").addEventListener("change", () => {
  lang = $("language").value;
  translate();
});

/* Размеры и состояние анимации */

let W = innerWidth;
let H = stage.clientHeight;
let mobile = W <= 700;
let pageW = 0;
let globeW = 0;
let maxScroll = 1;
let timeline = 0;

const entryStart = performance.now();

let desired = 0;
let lastTime = 0;
let lastPivot = 0;
let angle = 0;
let angularV = 0;
let dragGlobe = 0;
let dragging = false;
let dragStart = null;
let finalOpen = 0;
let openState = 0;
let rotation = 0;
let rotationV = 0;
let bookDrag = null;
let finalMode = false;
let wishAmount = 0;
let wishStart = 0;

function measure() {
  W = stage.clientWidth;
  H = stage.clientHeight;
  mobile = W <= 700;
  pageW = camera.offsetWidth;
  globeW = globe.offsetWidth;

  maxScroll = Math.max(
    1,
    story.offsetHeight - stage.offsetHeight
  );

  setProgress();
  resizeSnow();
}

function setProgress() {
  desired = clamp(
    (window.scrollY - story.offsetTop) / maxScroll
  ) * 11;
}

window.addEventListener("scroll", setProgress, {
  passive: true
});

window.addEventListener("resize", measure, {
  passive: true
});

/* Появление текста по буквам */

function setTyping(ratio) {
  const n = Math.round(
    letterChars.length * clamp(ratio)
  );

  if (n === typed) return;

  if (typed === -1) {
    letterChars.forEach((el, i) => {
      el.style.visibility = i < n
        ? "visible"
        : "hidden";
    });
  } else {
    for (
      let i = Math.min(typed, n);
      i < Math.max(typed, n);
      i++
    ) {
      letterChars[i].style.visibility =
        i < n ? "visible" : "hidden";
    }
  }

  typed = n;
}

function placeMini(p, i) {
  const t = range(
    p,
    4.42 + i * .23,
    5.16 + i * .27
  );

  mini[i].style.opacity = t;

  mini[i].style.transform =
    "translateY(" + (-190 * (1 - t)) +
    "%) scale(" + mix(.58, 1, t) + ")";
}

/* Воспроизведение видео */

const videoStates = layers.map(el => {
  const video = el.querySelector("video");

  const state = {
    video,
    el,
    wanted: false,
    loading: false,
    failed: false,
    blocked: false,
    ready: false
  };

  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;

  video.addEventListener("playing", () => {
    state.ready = true;
    el.classList.add("video-ready");
  });

  video.addEventListener("error", () => {
    state.failed = true;
    state.ready = false;
    el.classList.remove("video-ready");
  });

  return state;
});

function playSceneVideo(state) {
  const v = state.video;

  if (
    !state.wanted ||
    state.failed ||
    state.loading ||
    state.blocked ||
    !v.paused
  ) return;

  if (!v.getAttribute("src")) {
    v.src = v.dataset.src;
  }

  v.muted = true;
  state.loading = true;

  Promise.resolve(v.play())
    .then(() => {
      state.loading = false;

      if (!state.wanted) {
        v.pause();
      }
    })
    .catch(error => {
      state.loading = false;

      if (error.name === "NotAllowedError") {
        state.blocked = true;
      }

      if (error.name === "NotSupportedError") {
        state.failed = true;
        state.el.classList.remove("video-ready");
      }
    });
}

function updateVideos(opacity, globeOpacity) {
  videoStates.forEach((state, i) => {
    const wanted =
      VIDEO_ENABLED[i] &&
      opacity[i] > .02 &&
      globeOpacity > .04 &&
      !document.hidden &&
      !motion.matches;

    if (!wanted) {
      state.wanted = false;

      if (!state.video.paused) {
        state.video.pause();
      }

      return;
    }

    state.wanted = true;
    playSceneVideo(state);
  });
}

function resumeSceneVideos() {
  videoStates.forEach(state => {
    if (state.blocked) {
      state.blocked = false;
      playSceneVideo(state);
    }
  });
}

window.addEventListener(
  "pointerdown",
  resumeSceneVideos,
  { passive: true }
);

window.addEventListener("keydown", resumeSceneVideos);

/* Главная анимация */

function render(now = performance.now()) {

  const p = timeline;
  const a = range(p, .75, 1.82);
  const b = range(p, 2.5, 3.58);
  const c = range(p, 4.02, 5.18);

  const goalX = W * (
    mobile
      ? mix(mix(.5, .58, a), .42, b)
      : mix(mix(.5, .72, a), .28, b)
  );

  const goalY = H * (
    mobile
      ? mix(.38, .35, a)
      : mix(.29, .19, a)
  );

  const treeTargetX = W / 2 + pageW * .015;
  const treeTargetY = H / 2 - pageW * .15;

  const introDrop = motion.matches
    ? 0
    : (
      1 - range((now - entryStart) / 1000, 0, 1.2)
    ) * (1 - range(p, 0, .5)) * H * .38;

  const gx = mix(goalX, treeTargetX, c);
  const gy = mix(goalY, treeTargetY, c) - introDrop;

  const scale = mix(1, mobile ? .14 : .15, c);
  let gopacity = 1 - range(p, 4.95, 5.25);

  const gAngle = motion.matches ? 0 : angle;

  globe.style.transform =
    "translate3d(" +
    (gx - W * .5 - globeW * .5) + "px," +
    (gy - H * .5) + "px,0) rotate(" +
    gAngle + "deg) scale(" + scale + ")";

  globe.style.opacity = gopacity;

  globe.style.pointerEvents =
    gopacity > .5 ? "auto" : "none";

  globe.querySelector(".thread").style.opacity =
    1 - range(p, 4.1, 4.9);

  const aa = range(p, 1.23, 1.61);
  const bb = range(p, 2.98, 3.36);

  const op = [
    1 - aa,
    aa * (1 - bb),
    bb
  ];

  layers.forEach((l, i) => {
    l.style.opacity = op[i];
  });

  $("blizzard").style.opacity = motion.matches
    ? 0
    : .86 * Math.max(
      pulse(p, 1.03, 1.29, 1.52, 1.83),
      pulse(p, 2.77, 3.03, 3.27, 3.62)
    );

  $("title1").style.opacity =
    1 - range(p, .5, 1.22);

  $("title2").style.opacity =
    pulse(p, 1, 1.65, 2.45, 3.03);

  $("title3").style.opacity =
    pulse(p, 2.71, 3.43, 4.0, 4.55);

  $("scroll-cue").style.opacity =
    1 - range(p, .38, .95);

  const showBook = range(p, 3.85, 4.85);

  bookScene.style.opacity = showBook;

  const open =
    range(p, 5.26, 6.52) *
    (1 - range(p, 9.15, 9.92));

  const zoomLeft =
    pulse(p, 6.5, 7.2, 7.52, 8.16);

  const zoomRight =
    pulse(p, 7.52, 8.16, 8.85, 9.32);

  const finalFade = range(p, 9.85, 10.48);

  finalMode = p >= 10.18;

  if (
    p < 9.7 &&
    (wishActive || wishFinished || finalOpen)
  ) {
    resetFinal();
  }

  const isInteractive = finalFade > .65;

  final.style.opacity = finalFade;

  final.style.pointerEvents =
    isInteractive ? "auto" : "none";

  final.inert = !isInteractive;

  final.setAttribute(
    "aria-hidden",
    String(!isInteractive)
  );

  bookScene.style.pointerEvents = "none";

  book.style.pointerEvents =
    isInteractive ? "auto" : "none";

  bookScene.style.zIndex =
    p < 4.95 ? "3" : "6";

  book.tabIndex = isInteractive ? 0 : -1;

  book.setAttribute(
    "role",
    isInteractive ? "button" : "group"
  );

  book.setAttribute(
    "aria-expanded",
    String((finalMode ? openState : open) > .5)
  );

  book.style.cursor =
    isInteractive ? "grab" : "default";

  let openValue = finalMode ? openState : open;

  let baseScale = mobile
    ? mix(1, .66, openValue)
    : 1;

  let zoom = baseScale;
  let x = pageW * baseScale * openValue * .5;
  let y = (1 - showBook) * H * .75;

  /* Приближение к страницам */

  if (zoomLeft > 0 || zoomRight > 0) {

    const closeScale = mobile ? 1.16 : 1.32;

    zoom = mix(
      baseScale,
      closeScale,
      Math.max(zoomLeft, zoomRight)
    );

    x = zoom * pageW *
      (.5 + .5 * zoomLeft - .5 * zoomRight) *
      openValue;
  }

  if (finalFade > 0) {

    const fScale = mobile ? .72 : .77;
    const openScale = mobile ? .60 : .75;

    zoom = mix(
      zoom,
      mix(fScale, openScale, openValue),
      finalFade
    );

    x = mix(
      x,
      pageW * zoom * openValue * .5,
      finalFade
    );

    y = mix(
      y,
      -H * (mobile ? .13 : .12),
      finalFade
    );
  }

  /* Сцена с желанием */

  if (wishActive || wishFinished) {

    const r = wishFinished
      ? 1
      : range((now - wishStart) / 1000, 0, 1.3);

    wishAmount = r;

    zoom = mix(
      zoom,
      mobile ? 1.03 : 1.13,
      r
    );

    x = mix(x, zoom * pageW, r);
    y = mix(y, -H * .065, r);
  }

  camera.style.transform =
    "translate3d(" + x + "px," +
    y + "px,0) scale(" + zoom + ")";

  const idle =
    finalMode &&
    !bookDrag &&
    !motion.matches &&
    !wishActive &&
    !wishFinished
      ? Math.sin(now / 2700) * 3
      : 0;

  book.style.transform =
    "rotateY(" +
    (
      (
        finalMode &&
        !wishActive &&
        !wishFinished
          ? rotation
          : 0
      ) + idle
    ) + "deg)";

  cover.style.transform =
    "rotateY(" + (-180 * openValue) + "deg)";

  front.style.visibility =
    openValue > .51 ? "hidden" : "visible";

  left.style.visibility =
    openValue < .49 ? "hidden" : "visible";

  mini.forEach((_, i) => placeMini(p, i));

  const typing =
    motion.matches || finalMode || p > 9
      ? 1
      : p < 7.85
        ? 0
        : range(p, 7.85, 8.83);

  setTyping(typing);

  $("progress-fill").style.width =
    (p / 11 * 100) + "%";

  updateVideos(op, gopacity);
}

function resetFinal() {

  clearTimeout(wishTimer);

  wishTimer = null;
  wishActive = false;
  wishFinished = false;
  wishAmount = 0;
  finalOpen = 0;
  openState = 0;
  rotation = 0;
  rotationV = 0;

  left.classList.remove("wishing");

  $("wish-button").hidden = false;

  $("final-message").textContent =
    translations[lang].final;
}

/* Плавное движение и физика маятника */

function animate(now) {

  const dt =
    Math.min(40, now - (lastTime || now)) / 16.667;

  lastTime = now;

  timeline = motion.matches
    ? desired
    : mix(timeline, desired, Math.min(1, .16 * dt));

  const pivot = timeline;

  const acceleration = pivot - lastPivot;

  lastPivot = pivot;

  if (!dragging) {

    angularV +=
      (dragGlobe - angle) * .025 * dt -
      acceleration * 2.9;

    angularV *= Math.pow(.89, dt);

    angle = clamp(
      angle + angularV * dt,
      -18,
      18
    );

    dragGlobe *= .92;

  } else {

    angle = mix(angle, dragGlobe, .23);

  }

  openState = mix(
    openState,
    finalOpen,
    Math.min(1, .11 * dt)
  );

  if (!bookDrag) {

    rotationV *= Math.pow(.91, dt);

    rotation = clamp(
      rotation + rotationV * dt,
      -32,
      32
    );

    rotation *= Math.pow(.987, dt);
  }

  render(now);
  drawSnow(now);

  requestAnimationFrame(animate);
}

/* Управление стеклянным шаром */

globe.addEventListener("pointerdown", e => {

  dragging = true;

  dragStart = {
    x: e.clientX
  };

  globe.setPointerCapture(e.pointerId);
});

globe.addEventListener("pointermove", e => {

  if (dragging) {
    dragGlobe = clamp(
      (e.clientX - dragStart.x) * .15,
      -23,
      23
    );
  }
});

function stopGlobe() {

  dragging = false;
  dragGlobe = 0;
  dragStart = null;
}

globe.addEventListener("pointerup", stopGlobe);
globe.addEventListener("pointercancel", stopGlobe);

/* Интерактивная 3D-открытка */

book.addEventListener("pointerdown", e => {

  if (!finalMode || wishActive || wishFinished) {
    return;
  }

  bookDrag = {
    x: e.clientX,
    last: e.clientX,
    moved: false
  };

  book.setPointerCapture(e.pointerId);

  rotationV = 0;
});

book.addEventListener("pointermove", e => {

  if (!bookDrag) return;

  const d = e.clientX - bookDrag.last;

  if (Math.abs(e.clientX - bookDrag.x) > 7) {
    bookDrag.moved = true;
  }

  rotation = clamp(
    rotation + d * .22,
    -32,
    32
  );

  rotationV = d * .12;

  bookDrag.last = e.clientX;
});

book.addEventListener("pointerup", () => {

  if (bookDrag && !bookDrag.moved) {

    finalOpen = finalOpen ? 0 : 1;

    rotation = 0;
    rotationV = 0;
  }

  bookDrag = null;
});

book.addEventListener("pointercancel", () => {
  bookDrag = null;
});

book.addEventListener("keydown", e => {

  if (
    finalMode &&
    (e.key === "Enter" || e.key === " ")
  ) {

    e.preventDefault();

    if (!wishActive && !wishFinished) {

      finalOpen = finalOpen ? 0 : 1;
    }
  }
});

/* Загадать желание */

$("wish-button").addEventListener("click", () => {

  if (wishActive || wishFinished) return;

  wishActive = true;
  wishStart = performance.now();

  finalOpen = 1;
  rotation = 0;
  rotationV = 0;

  $("wish-button").hidden = true;

  left.classList.add("wishing");

  wishTimer = setTimeout(() => {

    wishActive = false;
    wishFinished = true;

    $("final-message").textContent =
      translations[lang].wished;

  }, motion.matches ? 700 : 6100);
});

$("replay").addEventListener("click", () => {

  resetFinal();

  window.scrollTo({
    top: 0,
    behavior: motion.matches ? "instant" : "smooth"
  });
});

/* Падающий снег */

const canvas = $("snow");
const ctx = canvas.getContext("2d");

let flakes = [];
let dpr = 1;
let lastSnow = 0;

function resizeSnow() {

  dpr = Math.min(2, devicePixelRatio || 1);

  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  flakes = Array.from(
    { length: mobile ? 33 : 58 },
    () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: .6 + Math.random() * 1.6,
      s: 8 + Math.random() * 20,
      a: .2 + Math.random() * .48,
      w: Math.random() * 7
    })
  );
}

function drawSnow(now) {

  if (!ctx || motion.matches || document.hidden) {
    return;
  }

  const dt = Math.min(
    .05,
    (now - (lastSnow || now)) / 1000
  );

  lastSnow = now;

  ctx.clearRect(0, 0, W, H);

  flakes.forEach(f => {

    f.y += f.s * dt;

    f.x +=
      Math.sin(now / 1900 + f.w) * 7 * dt;

    if (f.y > H + 5) {
      f.y = -5;
      f.x = Math.random() * W;
    }

    ctx.beginPath();

    ctx.fillStyle =
      "rgba(255,255,255," + f.a + ")";

    ctx.arc(
      f.x,
      f.y,
      f.r,
      0,
      Math.PI * 2
    );

    ctx.fill();
  });
}

/* Снег внутри шара и городка */

for (const [selector, num] of [
  [".globe-flurries", 23],
  [".village-snow", 23]
]) {

  const host = document.querySelector(selector);

  for (let i = 0; i < num; i++) {

    const el = document.createElement("i");

    el.style.left = Math.random() * 100 + "%";
    el.style.top = "-8%";
    el.style.opacity = .22 + Math.random() * .5;

    el.style.animationDuration =
      (3 + Math.random() * 7) + "s";

    el.style.animationDelay =
      (-Math.random() * 10) + "s";

    host.append(el);
  }
}

/* Золотые искры */

let lastSpark = 0;

function sparkle(e) {

  if (
    motion.matches ||
    dialog.open ||
    performance.now() - lastSpark < 85
  ) return;

  lastSpark = performance.now();

  const el = document.createElement("span");

  el.className = "spark";

  el.textContent = Math.random() > .5
    ? "✦"
    : "·";

  el.style.left = e.clientX + "px";
  el.style.top = e.clientY + "px";

  $("sparkles").append(el);

  setTimeout(() => el.remove(), 800);
}

window.addEventListener("pointermove", e => {

  if (e.pointerType === "mouse") sparkle(e);

}, { passive: true });

window.addEventListener("pointerdown", sparkle, {
  passive: true
});

/* Персональная ссылка */

function updateLink() {

  const url = new URL(location.href);

  url.search = "";
  url.hash = "";

  const to = cleanName($("to").value);
  const from = cleanName($("from").value);

  if (to) url.searchParams.set("to", to);

  if (from) url.searchParams.set("from", from);

  if (lang !== "ru") {
    url.searchParams.set("lang", lang);
  }

  $("share-url").value = url.href;
}

$("to").addEventListener("input", updateLink);
$("from").addEventListener("input", updateLink);

$("share-button").addEventListener("click", () => {

  $("share-status").textContent = "";

  updateLink();

  $("native-share").hidden = !navigator.share;

  dialog.showModal();

  $("to").focus();
});

$("close-dialog").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", e => {

  if (e.target === dialog) {

    const r = dialog.getBoundingClientRect();

    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    ) {

      dialog.close();
    }
  }
});

dialog.addEventListener("close", () => {
  $("share-button").focus();
});

$("share-form").addEventListener("submit", e => {
  e.preventDefault();
});

$("copy").addEventListener("click", async () => {

  try {

    await navigator.clipboard.writeText(
      $("share-url").value
    );

    $("share-status").textContent =
      translations[lang].copied;

  } catch {

    try {

      $("share-url").select();

      if (!document.execCommand("copy")) {
        throw Error();
      }

      $("share-status").textContent =
        translations[lang].copied;

    } catch {

      $("share-status").textContent =
        translations[lang].manual;
    }
  }
});

$("native-share").addEventListener("click", async () => {

  try {

    await navigator.share({
      title: translations[lang].brand,
      url: $("share-url").value
    });

  } catch (e) {

    if (e.name !== "AbortError") {

      $("share-status").textContent =
        translations[lang].manual;
    }
  }
});

/* Оригинальная мелодия музыкальной шкатулки */

let soundPref = "auto";

try {

  soundPref =
    localStorage.getItem("fairytale-sound") ||
    "auto";

} catch {}

let audioContext = null;
let volume = null;
let musicTimer = null;
let nextNote = 0;
let step = 0;
let musicPlaying = false;

const melody = [
  72,76,79,81,79,76,74,72,
  74,77,81,84,81,77,76,null,
  76,79,83,84,83,79,77,76,
  74,77,81,79,76,74,72,null,
  72,76,79,84,83,81,79,76,
  77,81,84,86,84,81,79,null,
  76,79,81,83,81,79,76,74,
  72,74,76,79,77,74,72,null
];

function bell(
  midi,
  time,
  duration = .9,
  strength = .14
) {

  const freq =
    440 * Math.pow(2, (midi - 69) / 12);

  for (const [ratio, amp, decay] of [
    [1, 1, 1],
    [2.01, .21, .55],
    [3.02, .065, .35]
  ]) {

    const osc = audioContext.createOscillator();

    const gain = audioContext.createGain();

    osc.type = "sine";

    osc.frequency.value = freq * ratio;

    gain.gain.setValueAtTime(.0001, time);

    gain.gain.exponentialRampToValueAtTime(
      Math.max(.0002, strength * amp),
      time + .018
    );

    gain.gain.exponentialRampToValueAtTime(
      .0001,
      time + duration * decay
    );

    osc.connect(gain);
    gain.connect(volume);

    osc.start(time);

    osc.stop(time + duration * decay + .04);
  }
}

function scheduleMusic() {

  if (!musicPlaying || !audioContext) return;

  while (
    nextNote < audioContext.currentTime + .45
  ) {

    const n = melody[step % melody.length];

    if (n !== null) {
      bell(n, nextNote, 1.6, .09);
    }

    if (step % 4 === 0) {

      bell(
        [48,53,55,48,57,53,55,48][Math.floor(step / 4) % 8],
        nextNote,
        2.4,
        .055
      );
    }

    if (step % 4 === 2) {

      bell(
        [55,60,62,55,64,60,62,55][Math.floor(step / 4) % 8],
        nextNote,
        1.8,
        .03
      );
    }

    step++;
    nextNote += .50;
  }
}

async function startMusic() {

  if (
    document.hidden ||
    soundPref === "off" ||
    musicPlaying
  ) return;

  try {

    if (!audioContext) {

      const Audio =
        window.AudioContext ||
        window.webkitAudioContext;

      if (!Audio) return;

      audioContext = new Audio();

      volume = audioContext.createGain();

      volume.gain.value = .0001;

      volume.connect(audioContext.destination);
    }

    await audioContext.resume();

    if (
      audioContext.state !== "running" ||
      soundPref === "off"
    ) return;

    musicPlaying = true;

    nextNote = audioContext.currentTime + .07;

    volume.gain.cancelScheduledValues(
      audioContext.currentTime
    );

    volume.gain.setTargetAtTime(
      .35,
      audioContext.currentTime,
      .5
    );

    if (musicTimer) {
      clearInterval(musicTimer);
    }

    scheduleMusic();

    musicTimer = setInterval(scheduleMusic, 180);

    updateSound();

  } catch {

    musicPlaying = false;

    updateSound();
  }
}

function stopMusic() {

  musicPlaying = false;

  clearInterval(musicTimer);

  musicTimer = null;

  if (audioContext) {

    volume.gain.setTargetAtTime(
      .0001,
      audioContext.currentTime,
      .08
    );

    audioContext.suspend().catch(() => {});
  }

  updateSound();
}

function updateSound() {

  const b = $("sound");

  b.setAttribute(
    "aria-pressed",
    String(musicPlaying)
  );

  b.setAttribute(
    "aria-label",
    translations[lang][
      musicPlaying ? "musicOff" : "musicOn"
    ]
  );

  b.title = b.getAttribute("aria-label");
}

$("sound").addEventListener("click", () => {

  soundPref = musicPlaying ? "off" : "on";

  try {

    localStorage.setItem(
      "fairytale-sound",
      soundPref
    );

  } catch {}

  if (soundPref === "off") {
    stopMusic();
  } else {
    startMusic();
  }
});

window.addEventListener("pointerdown", e => {

  if (
    !e.target.closest("#sound") &&
    soundPref !== "off"
  ) {

    startMusic();
  }

}, { passive: true });

window.addEventListener("keydown", e => {

  if (
    !e.target.closest("#sound") &&
    soundPref !== "off"
  ) {

    startMusic();
  }
});

document.addEventListener("visibilitychange", () => {

  if (document.hidden) {

    stopMusic();

  } else if (
    audioContext &&
    soundPref !== "off"
  ) {

    startMusic();
  }
});

/* Запуск */

measure();

timeline = desired;

translate();

requestAnimationFrame(animate);
