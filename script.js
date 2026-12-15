const translations = {
  en: {
    pageTitles: {
      home: "O.f.B.s",
      about: "O.f.B.s",
      music: "O.f.B.s",
      contact: "O.f.B.s",
    },
    metaDescriptions: {
      home: "Enter the world of O.f.B.s — independent artist, uncompromising sound.",
      about: "Meet O.f.B.s — the ideas and instinct behind the music.",
      music: "Discover music from O.f.B.s. New sounds are on the way.",
      contact: "Contact O.f.B.s for bookings, collaborations and other enquiries.",
    },
    homeLinkAria: "O.f.B.s home",
    menuToggle: "Toggle navigation",
    mainNavAria: "Main navigation",
    navHome: "Home",
    navAbout: "About",
    navMusic: "Music",
    navContact: "Contact",
    languageSwitcherAria: "Choose language",
    heroHeading: 'WELCOME TO<br>MY PAGE.<br><span class="outline-text">O.f.B.s.</span><br><span class="highlight-text">MUSIC IS WHAT I DO FOR FUN.</span>',
    heroImageAria: "Atmospheric portrait in a dark studio",
    introHeading: 'Not here to fit in.<br><span>Here to feel something.</span>',
    introLink: "Get to know O.f.B.s",
    musicHeading: 'MY MUSIC<br>SOUNDS<br><em>LIKE THIS.</em>',
    musicLink: "Enter the music page",
    footerNavAria: "Footer navigation",
    aboutHeading: 'A LITTLE<br>HARD TO <span class="highlight-text">DEFINE.</span>',
    aboutImageAria: "Artist silhouette in dramatic yellow light",
    aboutStory: 'Music has always been my life—I also love to dance—but about 18 years ago, a good friend showed me a music production program called FL Studio. I discovered that you could actually create music using just the demo version, which is available as a free download online...<br><br>That’s how it all began, and I’ve stuck with it ever since...<br><br>I’ve always just downloaded the latest version...<br><br>And for years, I’ve worked exclusively with the demo version of FL Studio. That’s why, in every track, you can hear a point where an instrument simply cuts out for a few seconds...<br><br>The way I construct my music...<br><br>...is a method no one else uses. It’s incredibly cumbersome and complicated—but it’s how I learned to work, and I’m sticking with it...',
    creativityKicker: "MY OTHER LINE OF CREATIVITY",
    creativityHeading: "BEYOND THE SOUND.",
    creativityCaption1: "Shaping space with geometry.",
    creativityCaption2: "Drawing a new rhythm into architecture.",
    creativityCaption3: "Turning ceilings into color.",
    creativityCaption4: "Finding flow in structure.",
    soundsHeading: "CHECK OUT MY SOUNDS.",
    soundsLink: "Go to the music page",
    musicLibraryHeading: "MY MUSIC",
    contactHeading: 'LET\'S MAKE<br><span class="highlight-text">SOMETHING</span><br>HAPPEN.',
    contactEmailLabel: "EMAIL",
  },
  de: {
    pageTitles: {
      home: "O.f.B.s",
      about: "O.f.B.s",
      music: "O.f.B.s",
      contact: "O.f.B.s",
    },
    metaDescriptions: {
      home: "Entdecke die Welt von O.f.B.s — unabhängiger Künstler, kompromissloser Sound.",
      about: "Lerne O.f.B.s kennen — die Ideen und Instinkte hinter der Musik.",
      music: "Entdecke die Musik von O.f.B.s. Neue Sounds sind unterwegs.",
      contact: "Kontaktiere O.f.B.s für Buchungen, Kooperationen und andere Anfragen.",
    },
    homeLinkAria: "O.f.B.s Startseite",
    menuToggle: "Navigation umschalten",
    mainNavAria: "Hauptnavigation",
    navHome: "Startseite",
    navAbout: "Über",
    navMusic: "Musik",
    navContact: "Kontakt",
    languageSwitcherAria: "Sprache wählen",
    heroHeading: 'WILLKOMMEN AUF<br>MEINER SEITE.<br><span class="outline-text">O.f.B.s.</span><br><span class="highlight-text">MUSIK MACH ICH EINFACH ZUM SPASS.</span>',
    heroImageAria: "Atmosphärisches Porträt in einem dunklen Studio",
    introHeading: 'Nicht zum Anpassen.<br><span>Hier geht es ums Gefühl.</span>',
    introLink: "O.f.B.s kennenlernen",
    musicHeading: 'MEINE MUSIK<br>KLINGT<br><em>SO.</em>',
    musicLink: "Musikseite besuchen",
    footerNavAria: "Fußnavigation",
    aboutHeading: 'EIN WENIG<br>SCHWER ZU <span class="highlight-text">DEFINIEREN.</span>',
    aboutImageAria: "Künstlersilhouette in dramatischem gelbem Licht",
    aboutStory: 'Musik war schon immer mein Leben – ich tanze auch gern –, aber vor etwa 18 Jahren hat mir ein guter Freund ein Musikproduktionsprogramm namens FL Studio gezeigt. Ich habe entdeckt, dass man mit der Demo-Version tatsächlich Musik erstellen kann, die kostenlos online heruntergeladen werden kann...<br><br>So hat alles begonnen, und dabei bin ich bis heute geblieben...<br><br>Ich habe einfach immer die neueste Version heruntergeladen...<br><br>Und jahrelang habe ich ausschließlich mit der Demo-Version von FL Studio gearbeitet. Deshalb hört man in jedem Track an einer Stelle, wie ein Instrument für ein paar Sekunden einfach aussetzt...<br><br>Die Art, wie ich meine Musik aufbaue...<br><br>...ist eine Methode, die niemand sonst verwendet. Sie ist unglaublich mühsam und kompliziert – aber so habe ich gelernt zu arbeiten, und dabei bleibe ich...',
    creativityKicker: "MEINE ANDERE KREATIVITÄTSRICHTUNG",
    creativityHeading: "JENSEITS DES SOUNDS.",
    creativityCaption1: "Raum mit Geometrie gestalten.",
    creativityCaption2: "Neue Rhythmen in Architektur zeichnen.",
    creativityCaption3: "Decken in Farbe verwandeln.",
    creativityCaption4: "Fluss in Strukturen finden.",
    soundsHeading: "HÖR DIR MEINE SOUNDS AN.",
    soundsLink: "Zur Musikseite",
    musicLibraryHeading: "MEINE MUSIK",
    contactHeading: 'LASST UNS<br><span class="highlight-text">ETWAS</span><br>ENTSTEHEN.',
    contactEmailLabel: "E-MAIL",
  },
};

const page = document.body.dataset.page;

function getTranslation(language, key) {
  const copy = translations[language];
  if (key === "pageTitle") return copy.pageTitles[page];
  if (key === "metaDescription") return copy.metaDescriptions[page];
  return copy.pageCopies?.[page]?.[key] ?? copy[key];
}

function applyLanguage(language) {
  const copy = translations[language];
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = getTranslation(language, element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = getTranslation(language, element.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", getTranslation(language, element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", getTranslation(language, element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.textContent = getTranslation(language, element.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.setAttribute("content", getTranslation(language, element.dataset.i18nContent));
  });

  document.querySelectorAll("button[data-language]").forEach((button) => {
    const isActive = button.dataset.language === language;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  document.documentElement.dataset.language = language;
  localStorage.setItem("ofbs-language", language);
  return copy;
}

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

document.querySelectorAll("button[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language);
  });
});

const savedLanguage = localStorage.getItem("ofbs-language");
applyLanguage(savedLanguage === "de" ? "de" : "en");

document.documentElement.classList.add("js");

document.querySelectorAll(".track-card").forEach((card, index) => {
  if (!card.hasAttribute("data-reveal")) {
    card.setAttribute("data-reveal", "up");
  }
  card.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
});

if (page === "music") {
  const musicPlayers = document.querySelectorAll(".track-card iframe");

  const stopMusic = () => {
    musicPlayers.forEach((player) => {
      if (!player.dataset.originalSrc) {
        player.dataset.originalSrc = player.src;
      }
      player.src = "about:blank";
    });
  };

  const resumeMusic = () => {
    musicPlayers.forEach((player) => {
      if (player.dataset.originalSrc) {
        player.src = player.dataset.originalSrc;
        delete player.dataset.originalSrc;
      }
    });
  };

  window.addEventListener("pagehide", stopMusic);
  window.addEventListener("pageshow", resumeMusic);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopMusic();
    } else {
      resumeMusic();
    }
  });
}

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-revealed"));
}

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const pointerScene = document.querySelector("[data-pointer-scene]");

if (pointerScene && !motionQuery.matches) {
  pointerScene.addEventListener("pointermove", (event) => {
    const bounds = pointerScene.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    pointerScene.style.setProperty("--pointer-x", `${x * 12}px`);
    pointerScene.style.setProperty("--pointer-y", `${y * 12}px`);
  });

  pointerScene.addEventListener("pointerleave", () => {
    pointerScene.style.setProperty("--pointer-x", "0px");
    pointerScene.style.setProperty("--pointer-y", "0px");
  });
}

