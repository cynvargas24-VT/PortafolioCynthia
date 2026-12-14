(function () {
  "use strict";

  var T = {
    es: {
      htmlTitle: "Cynthia Vargas Téllez · Portafolio",
      metaDesc: "Portafolio de Cynthia Vargas Téllez: proyectos de comunicación visual, formación y soluciones digitales con inteligencia artificial.",
      logoAlt: "Logo de Cynthia Vargas T., seguridad y salud en el trabajo, innovación e inteligencia artificial",
      heroTitle: "Mi portafolio",
      heroName: "Cynthia Vargas Téllez",
      chatBtn: "Hablemos de tu proyecto",
      chatAria: "Escribir por WhatsApp: Hablemos de tu proyecto",
      heroText: "Soy fisioterapeuta y especialista en seguridad y salud en el trabajo. Utilizo la IA para desarrollar proyectos de comunicación visual, formación y soluciones digitales para distintos sectores.",
      sectionTitle: "Proyectos",
      bBtn: "Explorar el proyecto",
      back: "Volver",
      contribTitle: "Mi aportación",
      p1Title: "Videos promocionales para un taller de IA",
      p1Sub: "Guion, imágenes y animación.",
      p1Text: "Produje dos videos para promocionar un taller de introducción a la inteligencia artificial de seis horas. Yo impartí el taller y se entregó certificado de asistencia con el apoyo de <a href='https://fisiopina.com/' target='_blank' rel='noopener'><strong>Fisiopina</strong></a> (red, foro de debate y asociación internacional sin ánimo de lucro, ASBL, dedicada a los fisioterapeutas y radicada en Luxemburgo).",
      p1Contrib: "Escribí los guiones, generé las imágenes, definí la secuencia visual y animé las escenas.",
      p1Diff: "Material de difusión del taller, realizado el 9 de agosto de 2026.",
      zoom: "Ampliar",
      close: "Cerrar",
      v1: "Video 1",
      v2: "Video 2",
      posterLabel: "Material complementario",
      posterCap: "Cartel del taller.",
      posterAlt: "Cartel del taller de introducción a la inteligencia artificial",
      p2Title: "Tarjeta digital con acceso al portafolio",
      p2Sub: "Diseño web y video de presentación.",
      p2Text: "Creé una página web desde cero y produje un video de presentación.",
      p2Contrib: "Diseñé sus secciones, organicé las fotografías, creé marcas de agua y configuré los botones de contacto por WhatsApp. También generé códigos QR para compartir la página.",
      p2VCard: "Video de la tarjeta digital",
      p2Img: "Imagen con código QR",
      p2ImgAlt: "Imagen con código QR de la tarjeta digital",
      p2V: "Video de presentación",
      p2Btn: "Visitar el proyecto",
      p3Tag: "En desarrollo",
      p3Text: "Estoy desarrollando, con apoyo de IA, una plataforma para el seguimiento de la seguridad y salud en el trabajo.",
      eTitle: "Evaluación fisioterapéutica digital",
      eSub: "Historia clínica y valoración en una sola página.",
      eText: "Desarrollé, con apoyo de IA, una herramienta digital para registrar la historia clínica y la evaluación fisioterapéutica en un solo lugar. Cubre todo el recorrido, desde la identificación del paciente hasta el plan de intervención.",
      eNoteTitle: "",
      eNote: "Video que muestra las 15 secciones de esta evaluación. Incluye la posibilidad de subir fotos de posturas, mapa de dolor, historial laboral y más. Todo con datos ficticios.",
      eVideo: "Recorrido por todas las secciones de la herramienta",
      eShot1: "Identificación del paciente",
      eShot1Alt: "Pantalla de identificación del paciente",
      eShot2: "Mapa de dolor",
      eShot2Alt: "Mapa de dolor y registro del dolor",
      eShot3: "Rango de movimiento",
      eShot3Alt: "Tabla de rango de movimiento",
      eContrib: "Diseñé el recorrido de la evaluación, con mapa de dolor, rangos de movimiento, fuerza, pruebas especiales, consentimientos y firma. Genera un resumen que se puede copiar, imprimir o descargar."
    },
    fr: {
      htmlTitle: "Cynthia Vargas Téllez · Portfolio",
      metaDesc: "Portfolio de Cynthia Vargas Téllez : projets de communication visuelle, de formation et de solutions numériques avec l'intelligence artificielle.",
      logoAlt: "Logo de Cynthia Vargas T., sécurité et santé au travail, innovation et intelligence artificielle",
      heroTitle: "Mon portfolio",
      heroName: "Cynthia Vargas Téllez",
      chatBtn: "Parlons de ton projet",
      chatAria: "Écrire sur WhatsApp : Parlons de ton projet",
      heroText: "Je suis physiothérapeute et spécialiste en sécurité et santé au travail. J'utilise l'IA pour développer des projets de communication visuelle, de formation et de solutions numériques pour différents secteurs.",
      sectionTitle: "Projets",
      bBtn: "Explorer le projet",
      back: "Retour",
      contribTitle: "Mon apport",
      p1Title: "Vidéos promotionnelles pour un atelier d'IA",
      p1Sub: "Scénario, images et animation.",
      p1Text: "J'ai produit deux vidéos pour promouvoir un atelier d'introduction à l'intelligence artificielle de six heures. J'ai animé l'atelier moi-même, et un certificat de participation a été remis avec le soutien de <a href='https://fisiopina.com/' target='_blank' rel='noopener'><strong>Fisiopina</strong></a> (réseau, forum de discussion et association internationale à but non lucratif, ASBL, dédiée aux physiothérapeutes et basée au Luxembourg).",
      p1Contrib: "J'ai écrit les scripts, généré les images, défini la séquence visuelle et animé les scènes.",
      p1Diff: "Matériel de diffusion de l'atelier, qui a eu lieu le 9 août 2026.",
      zoom: "Agrandir",
      close: "Fermer",
      v1: "Vidéo 1",
      v2: "Vidéo 2",
      posterLabel: "Matériel complémentaire",
      posterCap: "Affiche de l'atelier.",
      posterAlt: "Affiche de l'atelier d'introduction à l'intelligence artificielle",
      p2Title: "Carte numérique avec accès au portfolio",
      p2Sub: "Conception web et vidéo de présentation.",
      p2Text: "J'ai créé une page web de zéro et produit une vidéo de présentation.",
      p2Contrib: "J'ai conçu ses sections, organisé les photographies, créé des filigranes et configuré les boutons de contact par WhatsApp. J'ai aussi généré des codes QR pour partager la page.",
      p2VCard: "Vidéo de la carte numérique",
      p2Img: "Image avec code QR",
      p2ImgAlt: "Image avec code QR de la carte numérique",
      p2V: "Vidéo de présentation",
      p2Btn: "Visiter le projet",
      p3Tag: "En développement",
      p3Text: "Je développe, avec l'appui de l'IA, une plateforme pour le suivi de la sécurité et de la santé au travail.",
      eTitle: "Évaluation physiothérapeutique numérique",
      eSub: "Dossier clinique et bilan sur une seule page.",
      eText: "J’ai développé, avec l’aide de l’IA, un outil numérique pour consigner le dossier clinique et l’évaluation physiothérapeutique au même endroit. Il couvre tout le parcours, de l’identification du patient au plan d’intervention.",
      eNoteTitle: "",
      eNote: "Vidéo qui présente les 15 sections de cette évaluation. Elle permet d’ajouter des photos de posture, une carte de la douleur, l’historique professionnel et plus encore. Toutes les données sont fictives.",
      eVideo: "Parcours de toutes les sections de l’outil",
      eShot1: "Identification du patient",
      eShot1Alt: "Écran d'identification du patient",
      eShot2: "Carte de la douleur",
      eShot2Alt: "Carte de la douleur et fiche de douleur",
      eShot3: "Amplitude de mouvement",
      eShot3Alt: "Tableau d'amplitude de mouvement",
      eContrib: "J'ai conçu le parcours du bilan, avec carte de la douleur, amplitudes de mouvement, force, tests spéciaux, consentements et signature. Il génère un résumé que l'on peut copier, imprimer ou télécharger."
    },
    en: {
      htmlTitle: "Cynthia Vargas Téllez · Portfolio",
      metaDesc: "Portfolio of Cynthia Vargas Téllez: visual communication, training and digital solution projects built with artificial intelligence.",
      logoAlt: "Logo of Cynthia Vargas T., occupational health and safety, innovation and artificial intelligence",
      heroTitle: "My portfolio",
      heroName: "Cynthia Vargas Téllez",
      chatBtn: "Let's talk about your project",
      chatAria: "Message on WhatsApp: Let's talk about your project",
      heroText: "I'm a physiotherapist and an occupational health and safety specialist. I use AI to develop visual communication, training and digital solution projects for different sectors.",
      sectionTitle: "Projects",
      bBtn: "Explore the project",
      back: "Back",
      contribTitle: "My contribution",
      p1Title: "Promotional videos for an AI workshop",
      p1Sub: "Script, images and animation.",
      p1Text: "I produced two videos to promote a six-hour introductory workshop on artificial intelligence. I taught the workshop myself, and a certificate of attendance was issued with the support of <a href='https://fisiopina.com/' target='_blank' rel='noopener'><strong>Fisiopina</strong></a> (a network, discussion forum and international non-profit association, ASBL, for physiotherapists, based in Luxembourg).",
      p1Contrib: "I wrote the scripts, generated the images, defined the visual sequence and animated the scenes.",
      p1Diff: "Promotional material for the workshop held on August 9, 2026.",
      zoom: "Enlarge",
      close: "Close",
      v1: "Video 1",
      v2: "Video 2",
      posterLabel: "Supporting material",
      posterCap: "Workshop poster.",
      posterAlt: "Poster of the introductory workshop on artificial intelligence",
      p2Title: "Digital card with access to the portfolio",
      p2Sub: "Web design and introduction video.",
      p2Text: "I built a website from scratch and produced an introduction video.",
      p2Contrib: "I designed its sections, organized the photographs, created watermarks and set up the WhatsApp contact buttons. I also generated QR codes to share the page.",
      p2VCard: "Digital card video",
      p2Img: "Image with QR code",
      p2ImgAlt: "Image with the QR code of the digital card",
      p2V: "Introduction video",
      p2Btn: "Visit the project",
      p3Tag: "In development",
      p3Text: "I'm developing, with AI support, a platform for tracking occupational health and safety.",
      eTitle: "Digital physiotherapy assessment",
      eSub: "Clinical history and assessment on a single page.",
      eText: "I developed, with the help of AI, a digital tool to record the clinical history and the physiotherapy assessment in one place. It covers the whole path, from patient identification to the intervention plan.",
      eNoteTitle: "",
      eNote: "Video showing the 15 sections of this assessment. It includes the option to upload posture photos, a pain map, work history and more. All data is fictitious.",
      eVideo: "Walkthrough of every section of the tool",
      eShot1: "Patient identification",
      eShot1Alt: "Patient identification screen",
      eShot2: "Pain map",
      eShot2Alt: "Pain map and pain record",
      eShot3: "Range of motion",
      eShot3Alt: "Range of motion table",
      eContrib: "I designed the assessment flow, with a pain map, ranges of motion, strength, special tests, consents and signature. It generates a summary that can be copied, printed or downloaded."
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
      if (d[k] == null) return;
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = d[k]; else el.textContent = d[k];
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

  var videos = document.querySelectorAll("video");

  // Selector de videos del proyecto 1: muestra uno y pausa el otro.
  document.querySelectorAll(".picker button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-show");
      document.querySelectorAll(".picker button").forEach(function (o) {
        var vid = document.getElementById(o.getAttribute("data-show"));
        var on = o === btn;
        o.setAttribute("aria-pressed", String(on));
        if (vid) { vid.hidden = !on; if (!on) vid.pause(); }
      });
      var v = document.getElementById(id);
      if (v) v.focus({ preventScroll: true });
    });
  });

  // Vistas: portada con banners y una vista por proyecto (#proyecto-1, #proyecto-2).
  var VIEWS = { "proyecto-1": 1, "proyecto-2": 1, "proyecto-3": 1 };
  var first = true;
  function route() {
    var h = (location.hash || "").replace("#", "");
    var view = VIEWS[h] ? h : "home";
    document.body.setAttribute("data-view", view);
    videos.forEach(function (v) { v.pause(); });
    window.scrollTo(0, 0);
    if (view !== "home" && !first) {
      var t = document.querySelector("#view-" + view + " .detail-title");
      if (t) t.focus({ preventScroll: true });
    }
    first = false;
  }
  window.addEventListener("hashchange", route);
  route();

  // Ampliar imágenes y videos al tocarlos.
  var lb = document.getElementById("lightbox");
  var lbBody = lb.querySelector(".lb-body");
  var lbState = null, lastFocus = null;

  function lbShow() {
    videos.forEach(function (v) { v.pause(); });
    lb.hidden = false;
    document.body.classList.add("lb-open");
    lb.querySelector(".lb-close").focus();
  }
  function lbClose() {
    if (lb.hidden) return;
    if (lbState) {
      try { lbState.orig.currentTime = lbState.nv.currentTime; } catch (e) {}
      lbState.nv.pause();
    }
    lbBody.innerHTML = "";
    lbState = null;
    lb.hidden = true;
    document.body.classList.remove("lb-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function openImage(a) {
    lastFocus = a;
    var src = a.getAttribute("href");
    var small = a.querySelector("img");
    lbBody.innerHTML = "";
    var im = document.createElement("img");
    im.src = src;
    im.alt = small ? small.alt : "";
    lbBody.appendChild(im);
    lbShow();
  }
  function openVideo(btn) {
    var box = btn.parentNode;
    var v = box.querySelector("video");
    lastFocus = btn;
    var wasPlaying = !v.paused;
    v.pause();
    lbBody.innerHTML = "";
    var nv = document.createElement("video");
    nv.controls = true;
    nv.setAttribute("playsinline", "");
    nv.preload = "metadata";
    nv.poster = v.getAttribute("poster") || "";
    nv.src = v.querySelector("source").getAttribute("src");
    nv.setAttribute("aria-label", v.getAttribute("aria-label") || "");
    nv.addEventListener("loadedmetadata", function () {
      try { if (v.currentTime) nv.currentTime = v.currentTime; } catch (e) {}
      if (wasPlaying) { var pr = nv.play(); if (pr && pr.catch) pr.catch(function () {}); }
    }, { once: true });
    lbBody.appendChild(nv);
    lbState = { orig: v, nv: nv };
    lbShow();
  }
  document.querySelectorAll('a[data-zoom="image"]').forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); openImage(a); });
  });
  document.querySelectorAll('button[data-zoom="video"]').forEach(function (b) {
    b.addEventListener("click", function () { openVideo(b); });
  });
  lb.querySelector(".lb-close").addEventListener("click", lbClose);
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target === lbBody) lbClose(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") lbClose(); });
  window.addEventListener("hashchange", lbClose);

  // Solo un video a la vez, y solo cuando el visitante lo decide.
  videos.forEach(function (v) {
    v.addEventListener("play", function () {
      videos.forEach(function (o) { if (o !== v) o.pause(); });
    });
  });
})();
