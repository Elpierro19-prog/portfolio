// Mes données : à modifier ici
const EMAIL = "pierricklocoh19@gmail.com";
const roles = ["développeur en formation", "passionné de réseaux", "curieux de vente en ligne"];

const competences = [
  {n:"Algorithmique", c:"Programmation", l:90, i:"Alg", bg:"#1E1B16", fg:"#F0B429"},
  {n:"Python", c:"Programmation", l:70, i:"Py", bg:"#306998", fg:"#FFD43B"},
  {n:"C", c:"Programmation", l:75, i:"C", bg:"#5C6BC0", fg:"#fff"},
  {n:"C++", c:"Programmation", l:60, i:"C++", bg:"#00599C", fg:"#fff"},
  {n:"C#", c:"Programmation", l:50, i:"C#", bg:"#68217A", fg:"#fff"},
  {n:"Pascal", c:"Programmation", l:65, i:"Pa", bg:"#0b2a6b", fg:"#fff"},
  {n:"SQL", c:"Données", l:70, i:"SQL", bg:"#E48E00", fg:"#fff"},
  {n:"Cisco CCNA", c:"Réseaux", l:60, i:"CC", bg:"#1F6B52", fg:"#fff"},
  {n:"Commutation et VLAN", c:"Réseaux", l:50, i:"VL", bg:"#1F6B52", fg:"#fff"},
  {n:"Vente en ligne", c:"E-commerce", l:50, i:"EC", bg:"#0a5bd8", fg:"#fff"},
  {n:"Boutique en ligne", c:"E-commerce", l:50, i:"EC", bg:"#0a5bd8", fg:"#fff"},
  {n:"HTML, CSS, JavaScript", c:"Web", l:70, i:"JS", bg:"#F7DF1E", fg:"#111"},
  {n:"PHP", c:"Web", l:40, i:"PHP", bg:"#777BB4", fg:"#fff"},
  {n:"Git et GitHub", c:"Outils", l:65, i:"Git", bg:"#05070d", fg:"#fff"}
];

const projets = [
  {t:"Tableau de bord des résultats", st:"Terminé", d:"Une application React qui affiche le classement, les statistiques et le podium des résultats d’une promotion de 48 étudiants, à partir des notes de chaque UE.", tags:["React","JavaScript","Statistiques"], url:"https://github.com/Elpierro19-prog"},
  {t:"Snake", st:"Terminé", d:"Le jeu du serpent en Python avec la bibliothèque turtle : menu avec trois niveaux de difficulté, score affiché, détection des murs et du corps, et un écran de fin pour recommencer.", tags:["Python","Jeu","Logique"], url:"https://github.com/Elpierro19-prog"},
  {t:"Devine le nombre", st:"Terminé", d:"Un jeu en C pour deviner un nombre : trois modes (1 à 20, 1 à 50, 1 à 100) avec un nombre de tentatives limité, des indices plus grand ou plus petit, et une vérification des saisies.", tags:["C","Jeu","Algorithmique"], url:"https://github.com/Elpierro19-prog"},
  {t:"CotisPro", st:"En construction", d:"Suivi des membres et des cotisations d’une association : liste des membres, paiements, retards et bilan, avec un tableau de bord clair.", tags:["Python","SQL"], url:"https://github.com/Elpierro19-prog"},
  {t:"Caisse et stock d’une boutique familiale", st:"Idée", d:"Informatiser une boutique qui vend au quotidien sans outil numérique : enregistrer les ventes, suivre le stock et les dettes des clients, voir le bilan de la journée.", tags:["Python","SQL","E-commerce"], url:"https://github.com/Elpierro19-prog"}
];

const certifications = [
  {t:"Certification en langage C", o:"Cody Tech", i:"C", bg:"#5C6BC0", fg:"#fff"},
  {t:"Badge en gestion de projet", o:"Kickoff", i:"GP", bg:"#0a5bd8", fg:"#fff"}
];

const parcours = [
  {y:"2026 – aujourd’hui", t:"2e année d’informatique, IAI-Togo", d:"Bases de données, programmation orientée objet, sécurité, cryptographie et réseaux."},
  {y:"2025 – aujourd’hui", t:"Formation Cisco CCNA", d:"Commutation, VLAN, modèles OSI et TCP/IP, configuration avec Cisco IOS."},
  {y:"Formation suivie", t:"Formation e-commerce", d:"Vendre en ligne : créer et gérer une activité de commerce électronique.", hot:true},
  {y:"2025 – 2026", t:"1re année d’informatique, IAI-Togo", d:"Admis avec 60 crédits sur 60, moyenne de 16,35/20, premier sur 48 étudiants."},
  {y:"2024 – 2025", t:"Baccalauréat série C4, 2e partie", d:"Lycée Agoè-Nyivé Centre, mention Assez Bien."},
  {y:"2023 – 2024", t:"Baccalauréat série C4, 1re partie", d:"Lycée Agoè-Nyivé Centre, mention Bien."}
];

const couches = [
  [7,"Application","Ce que l’utilisateur utilise : navigateur, messagerie, DNS.","Protocoles : HTTP, DNS, SMTP."],
  [6,"Présentation","Met les données dans un format compris par les deux côtés et peut les chiffrer.","Exemples : chiffrement, compression."],
  [5,"Session","Ouvre, maintient et ferme la conversation entre deux machines.","Exemples : sessions, reprise d’un échange."],
  [4,"Transport","Découpe les données et assure leur livraison grâce aux ports.","Protocoles : TCP (fiable) et UDP (rapide)."],
  [3,"Réseau","Donne des adresses IP aux machines et choisit le chemin des paquets.","Équipement : routeur."],
  [2,"Liaison","Fait circuler les trames d’une machine à l’autre grâce aux adresses MAC.","Équipement : switch, avec VLAN et table MAC."],
  [1,"Physique","Transporte les bits sous forme de signaux électriques, lumineux ou radio.","Support : câbles, fibre, Wi-Fi."]
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
const souris = matchMedia("(hover: hover)").matches;

function choisirTheme(nom) {
  document.documentElement.dataset.theme = nom;
  $("#mode").textContent = nom === "sombre" ? "☀️ Clair" : "🌙 Sombre";
  try { localStorage.setItem("mode", nom); } catch (e) {}
}
let garde = null;
try { garde = localStorage.getItem("mode"); } catch (e) {}
choisirTheme(garde === "clair" || garde === "sombre" ? garde : (matchMedia("(prefers-color-scheme: dark)").matches ? "sombre" : "clair"));
$("#mode").onclick = () => choisirTheme(document.documentElement.dataset.theme === "sombre" ? "clair" : "sombre");

$("#burger").onclick = () => {
  const ouvert = $("#menu").classList.toggle("open");
  $("#burger").setAttribute("aria-expanded", ouvert);
};
$("#menu").onclick = e => { if (e.target.tagName === "A") $("#menu").classList.remove("open"); };
const liens = $$("nav a");
const blocs = liens.map(a => $(a.getAttribute("href")));
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#barre").style.width = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100 + "%";
  const y = scrollY + 140;
  blocs.forEach((b, i) => liens[i].classList.toggle("on", y >= b.offsetTop && y < b.offsetTop + b.offsetHeight));
}, {passive: true});
$("#annee").textContent = new Date().getFullYear();

const mots = "LOCOH Eco Pierrick Evrard".split(" ");
$("#nom").innerHTML = mots.map((m, w) =>
  `<span class="mot${w >= 2 ? " acc" : ""}">` +
  [...m].map((l, i) => `<span class="l" style="animation-delay:${(w * 5 + i) * 40}ms">${l}</span>`).join("") + "</span>"
).join(" ");

const motsBande = ["PYTHON", "C", "C++", "C#", "SQL", "PASCAL", "CCNA", "E-COMMERCE"];
const ligne = motsBande.map(m => `<span>${m} &nbsp;✦&nbsp; </span>`).join("");
$(".piste").innerHTML = ligne.repeat(4);

let r = 0, c = 0, efface = false;
function ecrire() {
  const mot = roles[r];
  $("#typed").textContent = mot.slice(0, c);
  if (!efface && c === mot.length) { efface = true; return setTimeout(ecrire, 1600); }
  if (efface && c === 0) { efface = false; r = (r + 1) % roles.length; }
  c += efface ? -1 : 1;
  setTimeout(ecrire, efface ? 35 : 70);
}
ecrire();

const cats = ["Tout", ...new Set(competences.map(s => s.c))];
$("#filtres").innerHTML = cats.map((c, i) => `<button class="fil${i ? "" : " on"}" data-c="${c}">${c}</button>`).join("");
$("#grille").innerHTML = competences.map(s =>
  `<div class="skill" data-c="${s.c}"><div class="top"><span class="ico" style="background:${s.bg};color:${s.fg}">${s.i}</span>${s.n}<em>${s.l}%</em></div><div class="bar"><i data-l="${s.l}"></i></div></div>`
).join("");
$("#filtres").onclick = e => {
  const b = e.target.closest(".fil"); if (!b) return;
  $$(".fil").forEach(x => x.classList.toggle("on", x === b));
  $$(".skill").forEach(s => s.classList.toggle("hide", b.dataset.c !== "Tout" && s.dataset.c !== b.dataset.c));
};

$("#projets").innerHTML = projets.map((p, i) =>
  `<button class="card" data-i="${i}"><h3>${p.t}</h3><p>${p.d}</p><div class="tags"><span class="st">${p.st}</span>${p.tags.map(t => `<span>${t}</span>`).join("")}</div></button>`
).join("");
$("#projets").onclick = e => {
  const carte = e.target.closest(".card"); if (!carte) return;
  const p = projets[carte.dataset.i];
  $("#mTitre").textContent = p.t;
  $("#mTexte").textContent = p.d;
  $("#mTags").innerHTML = `<span class="st">${p.st}</span>` + p.tags.map(t => `<span>${t}</span>`).join("");
  $("#mLien").href = p.url;
  $("#modal").classList.add("open");
  $("#fermer").focus();
};
const fermer = () => $("#modal").classList.remove("open");
$("#fermer").onclick = fermer;
$("#modal").onclick = e => { if (e.target.id === "modal") fermer(); };
addEventListener("keydown", e => { if (e.key === "Escape") fermer(); });

if (souris && !calme) {
  $$(".card").forEach(k => {
    k.addEventListener("mousemove", e => {
      const b = k.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      k.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
    });
    k.addEventListener("mouseleave", () => k.style.transform = "");
  });
}

$("#certifs").innerHTML = certifications.map(c =>
  `<div class="certif"><span class="ico" style="background:${c.bg};color:${c.fg}">${c.i}</span><div><small>${c.o}</small><strong>${c.t}</strong></div></div>`
).join("");
$("#parcours").innerHTML = parcours.map(s =>
  `<div class="step${s.hot ? " hot" : ""}"><small>${s.y}</small><h3>${s.t}</h3><p>${s.d}</p></div>`
).join("");

$("#couches").innerHTML = couches.map((o, i) => `<button class="layer" data-i="${i}"><b>${o[0]}</b>${o[1]}</button>`).join("");
function montrerCouche(i) {
  const o = couches[i];
  $("#detail").innerHTML = `<h3>Couche ${o[0]} : ${o[1]}</h3><p>${o[2]}</p><p>${o[3]}</p>`;
  $$(".layer").forEach((b, k) => b.classList.toggle("on", k === i));
}
$("#couches").onclick = e => { const b = e.target.closest(".layer"); if (b) montrerCouche(+b.dataset.i); };
montrerCouche(5);

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
}
$("#form").onsubmit = e => {
  e.preventDefault();
  const f = e.target;
  const v = {nom: f.nom.value.trim(), mail: f.mail.value.trim(), msg: f.msg.value.trim()};
  const erreurs = {
    nom: v.nom ? "" : "Indique ton nom.",
    mail: /^\S+@\S+\.\S+$/.test(v.mail) ? "" : "Entre une adresse e-mail valide.",
    msg: v.msg.length >= 10 ? "" : "Écris au moins 10 caractères."
  };
  ["nom", "mail", "msg"].forEach(k => f[k].nextElementSibling.textContent = erreurs[k]);
  if (Object.values(erreurs).some(Boolean)) return;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Message de " + v.nom)}&body=${encodeURIComponent(v.msg + "\n\n" + v.mail)}`;
  toast("Ta messagerie s’ouvre, il reste à envoyer.");
  f.reset();
};
// Copie l’e-mail ou le numéro au clic, au cas où la messagerie ne s’ouvre pas
$$('.social a[href^="mailto"], .social a[href^="tel"]').forEach(a => {
  a.addEventListener("click", () => {
    if (navigator.clipboard) navigator.clipboard.writeText(a.textContent).then(() => toast(a.textContent + " copié"), () => {});
  });
});

// Chiffres qui montent
function compter(el) {
  const fin = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0), suf = el.dataset.suf || "";
  if (calme) return;
  const debut = performance.now();
  (function pas(t) {
    const p = Math.min((t - debut) / 1400, 1);
    el.textContent = (fin * (1 - Math.pow(1 - p, 3))).toLocaleString("fr-FR", {minimumFractionDigits: dec, maximumFractionDigits: dec}) + suf;
    if (p < 1) requestAnimationFrame(pas);
  })(debut);
}

// Apparition au défilement
const obs = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in");
  en.target.querySelectorAll(".bar i").forEach(b => b.style.width = b.dataset.l + "%");
  en.target.querySelectorAll("[data-to]").forEach(compter);
  obs.unobserve(en.target);
}), {threshold: .15});
$$(".reveal").forEach(el => obs.observe(el));

if (souris && !calme) {
  const zone = $("#hero");
  zone.addEventListener("mousemove", e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    $$(".px").forEach(p => p.style.transform = `translate(${x * p.dataset.d}px, ${y * p.dataset.d}px)`);
  });
}

// Fond technologique : points reliés
if (!calme) {
  const toile = $("#fx"), ctx = toile.getContext("2d");
  let points = [];
  const taille = () => {
    toile.width = innerWidth; toile.height = innerHeight;
    points = Array.from({length: Math.min(70, Math.floor(innerWidth / 18))}, () => ({x: Math.random() * toile.width, y: Math.random() * toile.height, a: Math.random() * .5 - .25, b: Math.random() * .5 - .25}));
  };
  taille();
  addEventListener("resize", () => { if (innerWidth !== toile.width) taille(); else toile.height = innerHeight; });
  (function dessiner() {
    ctx.clearRect(0, 0, toile.width, toile.height);
    ctx.fillStyle = ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--a").trim();
    points.forEach((p, n) => {
      p.x = (p.x + p.a + toile.width) % toile.width; p.y = (p.y + p.b + toile.height) % toile.height;
      ctx.globalAlpha = .7; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill();
      for (const q of points.slice(n + 1)) {
        const l = Math.hypot(p.x - q.x, p.y - q.y);
        if (l < 120) { ctx.globalAlpha = (1 - l / 120) * .4; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
    });
    requestAnimationFrame(dessiner);
  })();
}
