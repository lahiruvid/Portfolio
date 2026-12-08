function safeJsonParse(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage can be blocked; the page still works */
  }
}

const I18N = {
  en: {
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.about": "About",
    "nav.contact": "Contact",
    "hero.status": "Open to roles in Italy (visa sponsorship) or remote",
    "hero.h1": "Java & Spring Boot engineer who ships to production.",
    "hero.lead":
      "Nearly 5 years building enterprise microservices with Spring Boot, Kafka and React for US clients. I also run my own product end to end: Terraform, Docker and CI/CD on AWS.",
    "cta.viewProjects": "See my work",
    "cta.cv": "Download CV",
    "cta.contact": "Contact",
    "link.copyEmail": "Copy email",
    "link.call": "Call",
    "card.role": "Software Engineer · Java, Spring Boot, React",
    "card.loc": "Sri Lanka · relocating to Italy with sponsorship, or remote",
    "stat.exp": "Production experience",
    "projects.kicker": "Selected work",
    "projects.h2": "Projects",
    "projects.sub": "Real systems with public code. Each one has a link you can open.",
    "feat.badge1": "Independent project · in production",
    "feat.arka.p":
      "Task and notification system for a small Italian service company (20+ staff). Staff get their daily tasks and reminders automatically instead of by hand on paper and WhatsApp. The client uses it in production.",
    "feat.arka.b1":
      "JWTs are verified offline against the project's signing keys (RS256 / ES256; HS256 refused), so no extra call to the auth service.",
    "feat.arka.b2":
      "An idempotent transactional outbox means a notification is never lost or sent twice. A scheduled relay retries failed ones.",
    "feat.arka.b3":
      "Infrastructure as code: Terraform builds the AWS server, and GitHub Actions runs 38 automated tests, builds the image, and deploys over SSH.",
    "feat.arka.b4":
      "Also built and tested on two scale-up branches: AWS (Kafka, RabbitMQ, Eureka, Resilience4j) and Oracle Always Free (Ampere ARM).",
    "feat.arka.live": "Live product",
    "feat.arka.repo": "Source code",
    "feat.badge3": "Personal project",
    "feat.nv.p":
      "Reminder service for small hospitality businesses such as Italian B&Bs. It records a visit and sends the returning-visit reminder automatically.",
    "feat.nv.b1":
      "Two Spring Boot 3.4 services: a visit-api that publishes to Kafka (hexagonal ports, Kafka adapter) and a worker that sends the reminder through RabbitMQ.",
    "feat.nv.repo": "Source code",
    "feat.badge2": "Chrome extension · live",
    "feat.wix.h3": "Wix to Shopify Magic Formatter",
    "feat.wix.p": "Chrome extension that reads Wix product pages and turns them into clean Shopify imports.",
    "feat.wix.b1":
      "Uses native Extension APIs to parse, normalise and migrate content blocks, cutting merchant migration time.",
    "feat.wix.b2": "Privacy-first: data stays in the browser.",
    "feat.wix.live": "Chrome Web Store",
    "exp.kicker": "Where I have worked",
    "exp.h2": "Experience",
    "exp.len": "4 years 9 months",
    "exp.role1": "Software Engineer (Full Stack)",
    "exp.company1": "Care Systems South Asia (Pvt) Ltd · Colombo · working with US-based product teams",
    "exp.b11":
      "Moved legacy monolith modules to containerised Spring Boot microservices, using Kafka, RabbitMQ, Hibernate and common design patterns.",
    "exp.b12":
      "Built secure REST APIs and middleware for the enterprise healthcare workforce-management platform used by US clients, including links to third-party insurance validation.",
    "exp.b13":
      "Designed workforce-management systems that handle large personnel and healthcare records. Wrote and tuned SQL queries and schemas.",
    "exp.b14":
      "Mentored 3+ junior engineers. Added unit tests (Mockito/JUnit) and Postman API checks, cutting post-release defects by over 60%.",
    "exp.b15":
      "Led sprint work in Agile/Scrum from requirements to production. Built and tuned React.js UIs from Figma prototypes, cutting client-side page load by about 40%.",
    "skills.kicker": "Toolbox",
    "skills.h2": "Technical skills",
    "skills.backend": "Backend",
    "skills.frontend": "Frontend",
    "skills.cloud": "Cloud and DevOps",
    "skills.data": "Data and tools",
    "edu.h3": "Education, certification and languages",
    "edu.d1": "BSc (Hons) in ICT — Software Technology",
    "edu.d1s":
      "University of Sri Jayewardenepura, Sri Lanka · Jan 2017 – Jun 2022 · English medium (certified on transcript)",
    "edu.d3": "Building with the Claude API",
    "edu.d3s": "Claude Academy (Anthropic), course completion badge",
    "edu.verify": "verify badge",
    "edu.d2": "G.C.E. Advanced Level (Engineering Technology)",
    "edu.d2s": "St. Thomas’ College, Matale · Island Rank 46, District Rank 3 · Z-Score 2.6116",
    "edu.d5": "Languages",
    "edu.d5s": "Sinhala (native), English (C1, professional), Italian (beginner)",
    "about.kicker": "A short intro",
    "about.h2": "About",
    "about.p":
      "I am a Java back-end engineer with nearly 5 years in production. I built enterprise healthcare software for US teams, then built and deployed my own product for an Italian client. I like clear code, automated tests and systems that can be rebuilt from code. I am looking for a team in Italy that can sponsor my visa, or a remote role, where I can keep learning and ship.",
    "contact.kicker": "Let's talk",
    "contact.h2": "Contact",
    "contact.sub":
      "I am open to software engineering roles in Italy with visa sponsorship, and to remote roles. I reply quickly and can share more code on request.",
    "contact.linkedin": "LinkedIn profile",
    "pitch.h3": "At a glance",
    "kv.role": "Role",
    "kv.roleVal": "Java / Spring Boot back-end engineer",
    "kv.exp": "Experience",
    "kv.expVal": "4 years 9 months",
    "kv.where": "Location",
    "kv.whereVal": "Sri Lanka · needs visa sponsorship for Italy",
    "kv.avail": "Availability",
    "kv.availVal": "Immediate",
    "footer.top": "Back to top",
    "toast.emailCopied": "Email copied",
    "toast.copyFailed": "Copy failed",
  },
  it: {
    "nav.projects": "Progetti",
    "nav.experience": "Esperienza",
    "nav.skills": "Competenze",
    "nav.about": "Profilo",
    "nav.contact": "Contatto",
    "hero.status": "Disponibile per ruoli in Italia (con sponsorizzazione del visto) o da remoto",
    "hero.h1": "Ingegnere Java e Spring Boot che porta il software in produzione.",
    "hero.lead":
      "Quasi 5 anni a sviluppare microservizi enterprise con Spring Boot, Kafka e React per clienti USA. Gestisco anche un mio prodotto end to end: Terraform, Docker e CI/CD su AWS.",
    "cta.viewProjects": "Vedi i miei lavori",
    "cta.cv": "Scarica il CV",
    "cta.contact": "Contatto",
    "link.copyEmail": "Copia email",
    "link.call": "Chiama",
    "card.role": "Software Engineer · Java, Spring Boot, React",
    "card.loc": "Sri Lanka · trasferimento in Italia con sponsorizzazione, o remoto",
    "stat.exp": "Esperienza in produzione",
    "projects.kicker": "Lavori scelti",
    "projects.h2": "Progetti",
    "projects.sub": "Sistemi reali con codice pubblico. Ognuno ha un link da aprire.",
    "feat.badge1": "Progetto indipendente · in produzione",
    "feat.arka.p":
      "Sistema di task e notifiche per una piccola azienda di servizi italiana (20+ dipendenti). Il personale riceve compiti e promemoria giornalieri in automatico, invece che a mano su carta e WhatsApp. Il cliente lo usa in produzione.",
    "feat.arka.b1":
      "I JWT sono verificati offline con le chiavi di firma del progetto (RS256 / ES256; HS256 rifiutato), senza chiamate extra al servizio di autenticazione.",
    "feat.arka.b2":
      "Un transactional outbox idempotente evita notifiche perse o duplicate. Un relay pianificato riprova quelle fallite.",
    "feat.arka.b3":
      "Infrastructure as code: Terraform crea il server AWS, e GitHub Actions esegue 38 test automatici, costruisce l'immagine e fa il deploy via SSH.",
    "feat.arka.b4":
      "Costruito e testato anche su due branch di scale-up: AWS (Kafka, RabbitMQ, Eureka, Resilience4j) e Oracle Always Free (Ampere ARM).",
    "feat.arka.live": "Prodotto live",
    "feat.arka.repo": "Codice sorgente",
    "feat.badge3": "Progetto personale",
    "feat.nv.p":
      "Servizio di promemoria per piccole attività di ospitalità come i B&B italiani. Registra una visita e invia in automatico il promemoria per la visita successiva.",
    "feat.nv.b1":
      "Due servizi Spring Boot 3.4: una visit-api che pubblica su Kafka (porte esagonali, adapter Kafka) e un worker che invia il promemoria tramite RabbitMQ.",
    "feat.nv.repo": "Codice sorgente",
    "feat.badge2": "Estensione Chrome · live",
    "feat.wix.h3": "Wix to Shopify Magic Formatter",
    "feat.wix.p": "Estensione Chrome che legge le pagine prodotto Wix e le trasforma in importazioni Shopify pulite.",
    "feat.wix.b1":
      "Usa le Extension API native per analizzare, normalizzare e migrare i blocchi di contenuto, riducendo il tempo di migrazione dei commercianti.",
    "feat.wix.b2": "Privacy-first: i dati restano nel browser.",
    "feat.wix.live": "Chrome Web Store",
    "exp.kicker": "Dove ho lavorato",
    "exp.h2": "Esperienza",
    "exp.len": "4 anni e 9 mesi",
    "exp.role1": "Software Engineer (Full Stack)",
    "exp.company1": "Care Systems South Asia (Pvt) Ltd · Colombo · con team di prodotto USA",
    "exp.b11":
      "Migrazione di moduli da monolite legacy a microservizi Spring Boot containerizzati, con Kafka, RabbitMQ, Hibernate e design pattern.",
    "exp.b12":
      "REST API e middleware sicuri per la piattaforma enterprise di workforce management healthcare usata da clienti USA, inclusi collegamenti a servizi terzi di validazione assicurativa.",
    "exp.b13":
      "Progettazione di sistemi di workforce management che gestiscono grandi volumi di dati su personale e sanità. Scrittura e ottimizzazione di query e schemi SQL.",
    "exp.b14":
      "Mentoring di 3+ ingegneri junior. Test unitari (Mockito/JUnit) e controlli API con Postman, con una riduzione dei difetti post-rilascio di oltre il 60%.",
    "exp.b15":
      "Guida degli sprint Agile/Scrum dai requisiti alla produzione. Interfacce React.js da prototipi Figma, con tempi di caricamento lato client ridotti di circa il 40%.",
    "skills.kicker": "Strumenti",
    "skills.h2": "Competenze tecniche",
    "skills.backend": "Backend",
    "skills.frontend": "Frontend",
    "skills.cloud": "Cloud e DevOps",
    "skills.data": "Dati e strumenti",
    "edu.h3": "Formazione, certificazioni e lingue",
    "edu.d1": "Laurea (Hons) in ICT — Software Technology",
    "edu.d1s":
      "University of Sri Jayewardenepura, Sri Lanka · gen 2017 – giu 2022 · corso in inglese (certificato nel transcript)",
    "edu.d3": "Building with the Claude API",
    "edu.d3s": "Claude Academy (Anthropic), badge di completamento del corso",
    "edu.verify": "verifica il badge",
    "edu.d2": "G.C.E. Advanced Level (Engineering Technology)",
    "edu.d2s": "St. Thomas’ College, Matale · 46° posto nazionale, 3° distretto · Z-Score 2.6116",
    "edu.d5": "Lingue",
    "edu.d5s": "Singalese (madrelingua), inglese (C1, professionale), italiano (base)",
    "about.kicker": "Breve presentazione",
    "about.h2": "Profilo",
    "about.p":
      "Sono un ingegnere back-end Java con quasi 5 anni in produzione. Ho sviluppato software enterprise per la sanità per team USA, poi ho costruito e messo online un mio prodotto per un cliente italiano. Mi piacciono il codice chiaro, i test automatici e i sistemi ricostruibili da codice. Cerco un team in Italia che possa sponsorizzare il mio visto, oppure un ruolo remoto, dove continuare a imparare e consegnare.",
    "contact.kicker": "Parliamone",
    "contact.h2": "Contatto",
    "contact.sub":
      "Sono aperto a ruoli di software engineering in Italia con sponsorizzazione del visto e a ruoli da remoto. Rispondo rapidamente e posso condividere altro codice su richiesta.",
    "contact.linkedin": "Profilo LinkedIn",
    "pitch.h3": "In sintesi",
    "kv.role": "Ruolo",
    "kv.roleVal": "Ingegnere back-end Java / Spring Boot",
    "kv.exp": "Esperienza",
    "kv.expVal": "4 anni e 9 mesi",
    "kv.where": "Posizione",
    "kv.whereVal": "Sri Lanka · serve sponsorizzazione del visto per l'Italia",
    "kv.avail": "Disponibilità",
    "kv.availVal": "Immediata",
    "footer.top": "Torna su",
    "toast.emailCopied": "Email copiata",
    "toast.copyFailed": "Copia non riuscita",
  },
};

function setTheme(theme) {
  const root = document.documentElement;
  const next = theme === "dark" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  document.body?.setAttribute("data-theme", next);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", next === "dark" ? "#0d121c" : "#f6f3ee");
  storageSet("portfolio.theme.v2", JSON.stringify(next));
}

function getInitialTheme() {
  const stored = safeJsonParse(storageGet("portfolio.theme.v2"));
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyI18n(lang) {
  const dict = I18N[lang] || I18N.en;
  for (const n of document.querySelectorAll("[data-i18n]")) {
    const key = n.getAttribute("data-i18n");
    const val = key ? dict[key] : null;
    if (typeof val === "string") n.textContent = val;
  }
}

function setLang(lang) {
  const next = lang === "it" ? "it" : "en";
  const root = document.documentElement;
  root.setAttribute("data-lang", next);
  root.setAttribute("lang", next);
  storageSet("portfolio.lang", JSON.stringify(next));

  document.getElementById("langEN")?.setAttribute("aria-pressed", String(next === "en"));
  document.getElementById("langIT")?.setAttribute("aria-pressed", String(next === "it"));
  applyI18n(next);
}

function getInitialLang() {
  const stored = safeJsonParse(storageGet("portfolio.lang"));
  return stored === "it" || stored === "en" ? stored : "en";
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "true");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  document.execCommand("copy");
  document.body.removeChild(el);
}

function toast(message) {
  const t = document.createElement("div");
  t.textContent = message;
  t.setAttribute("role", "status");
  const dark = document.documentElement.getAttribute("data-theme") === "dark";
  Object.assign(t.style, {
    position: "fixed",
    left: "50%",
    bottom: "22px",
    transform: "translateX(-50%)",
    zIndex: "999",
    padding: "10px 16px",
    borderRadius: "999px",
    border: dark ? "1px solid rgba(255,255,255,0.16)" : "1px solid rgba(23,32,46,0.14)",
    background: dark ? "rgba(10,14,24,0.9)" : "rgba(255,253,249,0.95)",
    color: dark ? "rgba(255,255,255,0.94)" : "rgba(23,32,46,0.92)",
    boxShadow: "0 14px 40px rgba(0,0,0,0.25)",
    fontSize: "14px",
    maxWidth: "calc(100% - 40px)",
    textAlign: "center",
  });
  document.body.appendChild(t);
  window.setTimeout(() => {
    t.style.transition = "opacity 0.3s ease";
    t.style.opacity = "0";
    window.setTimeout(() => t.remove(), 350);
  }, 1400);
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => io.observe(el));
  // Safety net: never leave content hidden if the observer does not fire.
  window.setTimeout(() => items.forEach((el) => el.classList.add("is-in")), 2500);
}

function setupNav() {
  const nav = document.getElementById("nav");
  const btn = document.getElementById("menuBtn");
  const close = () => {
    nav?.classList.remove("is-open");
    btn?.setAttribute("aria-expanded", "false");
  };
  btn?.addEventListener("click", () => {
    const open = nav?.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(Boolean(open)));
  });
  nav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  if (!("IntersectionObserver" in window)) return;
  const links = [...(nav?.querySelectorAll("a") || [])];
  const byId = new Map(links.map((a) => [a.getAttribute("href")?.slice(1), a]));
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => a.classList.remove("is-active"));
        byId.get(e.target.id)?.classList.add("is-active");
      }
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  byId.forEach((_, id) => {
    const sec = id && document.getElementById(id);
    if (sec) spy.observe(sec);
  });
}

function main() {
  document.getElementById("year").textContent = String(new Date().getFullYear());

  setTheme(getInitialTheme());
  setLang(getInitialLang());

  document.getElementById("langEN")?.addEventListener("click", () => setLang("en"));
  document.getElementById("langIT")?.addEventListener("click", () => setLang("it"));

  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    setTheme(isDark ? "light" : "dark");
  });

  const copyEmail = document.getElementById("copyEmail");
  copyEmail?.addEventListener("click", async () => {
    const email = copyEmail.getAttribute("data-copy");
    if (!email) return;
    const lang = document.documentElement.getAttribute("data-lang") || "en";
    try {
      await copyText(email);
      toast(I18N[lang]?.["toast.emailCopied"] || I18N.en["toast.emailCopied"]);
    } catch {
      toast(I18N[lang]?.["toast.copyFailed"] || I18N.en["toast.copyFailed"]);
    }
  });

  setupNav();
  setupReveal();
}

main();
