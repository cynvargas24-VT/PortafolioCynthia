(function () {
  "use strict";

  var T = {
    es: {
      htmlTitle: "Cynthia Vargas Téllez · Proyectos con inteligencia artificial",
      metaDesc: "Portafolio de Cynthia Vargas Téllez: proyectos de comunicación visual, formación y soluciones digitales con inteligencia artificial.",
      logoAlt: "Logo de Cynthia Vargas T., consultoría en riesgos laborales",
      heroTitle: "Proyectos con inteligencia artificial",
      heroName: "Cynthia Vargas Téllez",
      heroText: "Soy fisioterapeuta y especialista en seguridad y salud en el trabajo. Utilizo la IA para desarrollar proyectos de comunicación visual, formación y soluciones digitales para distintos sectores.",
      heroBtn: "Ver proyectos",
      p1Sub: "Guion, imágenes y animación.",
      p2Sub: "Diseño web y video de presentación.",
      b1Btn: "Ver los videos",
      b2Btn: "Explorar el proyecto",
      samplesTitle: "Muestras de trabajo",
      sectionTitle: "Proyectos",
      p1Title: "Videos promocionales para un taller de IA",
      p1Text: "Produje dos videos para promocionar un taller de introducción a la inteligencia artificial de seis horas. Escribí los guiones, generé las imágenes, definí la secuencia visual y animé las escenas.",
      p1V1: "Video promocional 1",
      p1V2: "Video promocional 2",
      posterLabel: "Material complementario",
      posterCap: "Cartel del taller.",
      posterAlt: "Cartel del taller de introducción a la inteligencia artificial",
      toolsLabel: "Herramientas utilizadas",
      p2Title: "Portafolio visual con contacto por WhatsApp",
      p2Text: "Creé una página web desde cero: diseñé sus secciones, organicé las fotografías, creé marcas de agua y configuré los botones de contacto por WhatsApp. También generé códigos QR para compartir la página y produje un video de presentación.",
      p2V: "Video de presentación",
      p2Btn: "Visitar el proyecto",
      p3Title: "Plataforma de seguimiento de seguridad y salud en el trabajo",
      p3Tag: "En desarrollo",
      p3Text: "Estoy desarrollando, con apoyo de IA, una plataforma para el seguimiento de la seguridad y salud en el trabajo."
    },
    fr: {
      htmlTitle: "Cynthia Vargas Téllez · Projets avec l'intelligence artificielle",
      metaDesc: "Portfolio de Cynthia Vargas Téllez : projets de communication visuelle, de formation et de solutions numériques avec l'intelligence artificielle.",
      logoAlt: "Logo de Cynthia Vargas T., conseil en risques professionnels",
      heroTitle: "Projets avec l'intelligence artificielle",
      heroName: "Cynthia Vargas Téllez",
      heroText: "Je suis physiothérapeute et spécialiste en sécurité et santé au travail. J'utilise l'IA pour développer des projets de communication visuelle, de formation et de solutions numériques pour différents secteurs.",
      heroBtn: "Voir les projets",
      p1Sub: "Scénario, images et animation.",
      p2Sub: "Conception web et vidéo de présentation.",
      b1Btn: "Voir les vidéos",
      b2Btn: "Explorer le projet",
      samplesTitle: "Échantillons de travail",
      sectionTitle: "Projets",
      p1Title: "Vidéos promotionnelles pour un atelier d'IA",
      p1Text: "J'ai produit deux vidéos pour promouvoir un atelier d'introduction à l'intelligence artificielle de six heures. J'ai écrit les scripts, généré les images, défini la séquence visuelle et animé les scènes.",
      p1V1: "Vidéo promotionnelle 1",
      p1V2: "Vidéo promotionnelle 2",
      posterLabel: "Matériel complémentaire",
      posterCap: "Affiche de l'atelier.",
      posterAlt: "Affiche de l'atelier d'introduction à l'intelligence artificielle",
      toolsLabel: "Outils utilisés",
      p2Title: "Portfolio visuel avec contact par WhatsApp",
      p2Text: "J'ai créé une page web de zéro : j'ai conçu ses sections, organisé les photographies, créé des filigranes et configuré les boutons de contact par WhatsApp. J'ai aussi généré des codes QR pour partager la page et produit une vidéo de présentation.",
      p2V: "Vidéo de présentation",
      p2Btn: "Visiter le projet",
      p3Title: "Plateforme de suivi de la sécurité et de la santé au travail",
      p3Tag: "En développement",
      p3Text: "Je développe, avec l'appui de l'IA, une plateforme pour le suivi de la sécurité et de la santé au travail."
    },
    en: {
      htmlTitle: "Cynthia Vargas Téllez · Projects with artificial intelligence",
      metaDesc: "Portfolio of Cynthia Vargas Téllez: visual communication, training and digital solution projects built with artificial intelligence.",
      logoAlt: "Logo of Cynthia Vargas T., occupational risk consulting",
      heroTitle: "Projects with artificial intelligence",
      heroName: "Cynthia Vargas Téllez",
      heroText: "I'm a physiotherapist and an occupational health and safety specialist. I use AI to develop visual communication, training and digital solution projects for different sectors.",
      heroBtn: "View projects",
      p1Sub: "Script, images and animation.",
      p2Sub: "Web design and introduction video.",
      b1Btn: "Watch the videos",
      b2Btn: "Explore the project",
      samplesTitle: "Work samples",
      sectionTitle: "Projects",
      p1Title: "Promotional videos for an AI workshop",
      p1Text: "I produced two videos to promote a six-hour introductory workshop on artificial intelligence. I wrote the scripts, generated the images, defined the visual sequence and animated the scenes.",
      p1V1: "Promotional video 1",
      p1V2: "Promotional video 2",
      posterLabel: "Supporting material",
      posterCap: "Workshop poster.",
      posterAlt: "Poster of the introductory workshop on artificial intelligence",
      toolsLabel: "Tools used",
      p2Title: "Visual portfolio with WhatsApp contact",
      p2Text: "I built a website from scratch: I designed its sections, organized the photographs, created watermarks and set up the WhatsApp contact buttons. I also generated QR codes to share the page and produced an introduction video.",
      p2V: "Introduction video",
      p2Btn: "Visit the project",
      p3Title: "Occupational health and safety tracking platform",
      p3Tag: "In development",
      p3Text: "I'm developing, with AI support, a platform for tracking occupational health and safety."
    }
  };

  var KEY = "cvt-lang";
  var meta = document.querySelector('meta[name="description"]');

  function apply(lang) {
    var d = T[lang] || T.es;
    document.documentElement.lang = lang;
    document.title = d.htmlTitle;
    if (meta) meta.setAttribute("content", d.metaDesc);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (d[k] != null) el.textContent = d[k];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-alt");
      if (d[k] != null) el.setAttribute("alt", d[k]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (d[k] != null) el.setAttribute("aria-label", d[k]);
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
  }

  function save(lang) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
  function load() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      apply(l);
      save(l);
    });
  });

  var saved = load();
  if (saved && saved !== "es" && T[saved]) apply(saved);

  // Un solo video a la vez, y solo cuando el visitante lo decide.
  var videos = document.querySelectorAll("video");
  videos.forEach(function (v) {
    v.addEventListener("play", function () {
      videos.forEach(function (o) { if (o !== v) o.pause(); });
    });
  });
})();
