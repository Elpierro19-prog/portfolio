(() => {
const zone = $("#mZone");
let minuteur = null, clavier = null;

function arreter() {
  $(".box").classList.remove("jeu");
  clearInterval(minuteur);
  if (clavier) removeEventListener("keydown", clavier);
  minuteur = clavier = null;
}

function bouton(texte, action) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "btn"; b.textContent = texte; b.onclick = action;
  return b;
}

function ligne(...elements) {
  const d = document.createElement("div");
  d.className = "ligne"; d.append(...elements);
  return d;
}

// Snake : mêmes règles que snake.py (3 niveaux, serpent de 4 cases, murs et corps)
function snake() {
  arreter();
  $(".box").classList.add("jeu");
  zone.innerHTML = '<p>Choisissez un niveau, puis utilisez les flèches ou glissez le doigt.</p><div class="ligne" id="niveaux"></div><p id="score" style="text-align:center">SCORE : 0</p><canvas width="580" height="580"></canvas><div class="croix"><span></span><button type="button" data-d="haut">▲</button><span></span><button type="button" data-d="gauche">◀</button><button type="button" data-d="bas">▼</button><button type="button" data-d="droite">▶</button></div>';
  const ctx = zone.querySelector("canvas").getContext("2d");
  const N = 29, pas = {haut: [0, -1], bas: [0, 1], gauche: [-1, 0], droite: [1, 0]};
  let corps, pomme, dir, suivante, score, fini = true;

  const dessiner = () => {
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, 580, 580);
    ctx.fillStyle = "#ff3b30"; ctx.beginPath(); ctx.arc(pomme[0] * 20 + 10, pomme[1] * 20 + 10, 9, 0, 7); ctx.fill();
    ctx.fillStyle = "#2ecc40";
    corps.forEach(c => ctx.fillRect(c[0] * 20 + 1, c[1] * 20 + 1, 18, 18));
  };
  const nouvellePomme = () => {
    do pomme = [Math.floor(Math.random() * N), Math.floor(Math.random() * N)];
    while (corps.some(c => c[0] === pomme[0] && c[1] === pomme[1]));
  };
  const tour = () => {
    if (!suivante) return;
    dir = suivante;
    const tete = [corps[0][0] + pas[dir][0], corps[0][1] + pas[dir][1]];
    const mange = tete[0] === pomme[0] && tete[1] === pomme[1];
    const reste = mange ? corps : corps.slice(0, -1);
    if (tete[0] < 0 || tete[0] >= N || tete[1] < 0 || tete[1] >= N || reste.some(c => c[0] === tete[0] && c[1] === tete[1])) {
      clearInterval(minuteur); fini = true;
      ctx.fillStyle = "#fff"; ctx.font = "bold 48px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("GAME OVER", 290, 280);
      ctx.font = "26px sans-serif"; ctx.fillText("Choisissez un niveau pour recommencer", 290, 330);
      return;
    }
    corps = [tete, ...reste];
    if (mange) { score++; zone.querySelector("#score").textContent = "SCORE : " + score; nouvellePomme(); }
    dessiner();
  };
  const lancer = vitesse => {
    clearInterval(minuteur);
    corps = [0, 1, 2, 3].map(i => [14 - i, 14]);
    dir = "droite"; suivante = null; score = 0; fini = false;
    zone.querySelector("#score").textContent = "SCORE : 0";
    nouvellePomme(); dessiner();
    minuteur = setInterval(tour, vitesse);
  };
  const aller = d => {
    const interdit = {haut: "bas", bas: "haut", gauche: "droite", droite: "gauche"};
    if (!fini && d !== interdit[dir]) suivante = d;
  };

  zone.querySelector("#niveaux").append(bouton("Facile", () => lancer(150)), bouton("Normal", () => lancer(100)), bouton("Difficile", () => lancer(50)));
  zone.querySelector(".croix").onclick = e => { if (e.target.dataset.d) aller(e.target.dataset.d); };
  clavier = e => {
    const d = {ArrowUp: "haut", ArrowDown: "bas", ArrowLeft: "gauche", ArrowRight: "droite"}[e.key];
    if (d) { e.preventDefault(); aller(d); }
  };
  addEventListener("keydown", clavier);
  let depart = null;
  const toile = zone.querySelector("canvas");
  toile.onpointerdown = e => depart = [e.clientX, e.clientY];
  toile.onpointerup = e => {
    if (!depart) return;
    const x = e.clientX - depart[0], y = e.clientY - depart[1];
    if (Math.max(Math.abs(x), Math.abs(y)) > 20) aller(Math.abs(x) > Math.abs(y) ? (x > 0 ? "droite" : "gauche") : (y > 0 ? "bas" : "haut"));
  };
  corps = [0, 1, 2, 3].map(i => [14 - i, 14]); pomme = [20, 14]; dessiner();
}

// Devine le nombre : mêmes modes et messages que Devine.c
function devine() {
  arreter();
  zone.innerHTML = '<p><strong>BIENVENUE DANS LE JEU DE ELPIERRO_19 🎮</strong></p><p>Choisissez un mode de jeu :</p><div class="ligne" id="modes"></div><div id="partie"></div>';
  const partie = zone.querySelector("#partie");
  const jouer = (max, limite) => {
    const secret = Math.floor(Math.random() * max) + 1;
    let essais = 0;
    partie.innerHTML = `<p>J'ai choisi un nombre entre 1 et ${max}. Vous avez ${limite} tentatives.</p><form class="ligne" style="display:flex;max-width:none"><input inputmode="numeric" aria-label="Votre nombre"><button class="btn" type="submit">Valider</button></form><p id="reponse" role="status"></p>`;
    const champ = partie.querySelector("input"), reponse = partie.querySelector("#reponse");
    partie.querySelector("form").onsubmit = e => {
      e.preventDefault();
      const texte = champ.value.trim(), n = Number(texte);
      champ.value = "";
      if (!/^-?\d+$/.test(texte)) return reponse.textContent = `Erreur : « ${texte} » n'est pas un nombre entier.`;
      if (n < 1 || n > max) return reponse.textContent = `Erreur : ${n} est hors de l'intervalle [1 ; ${max}].`;
      essais++;
      if (n === secret || essais === limite) {
        reponse.textContent = n !== secret ? `Perdu ! Le nombre correct était : ${secret}. Choisissez un mode pour rejouer.`
          : essais === 1 ? "INCROYABLE ! Trouvé du PREMIER coup !"
          : `Bravo ! Vous avez trouvé le nombre en ${essais} tentatives. Choisissez un mode pour rejouer.`;
        partie.querySelector("form").remove();
        return;
      }
      reponse.textContent = (n < secret ? "Trop petit : le nombre est PLUS GRAND." : "Trop grand : le nombre est PLUS PETIT.") +
        (essais === limite - 1 ? " ATTENTION : il vous reste UNE SEULE tentative !" : "");
    };
    champ.focus();
  };
  zone.querySelector("#modes").append(bouton("Facile", () => jouer(20, 5)), bouton("Moyen", () => jouer(50, 7)), bouton("Difficile", () => jouer(100, 10)));
}

function voirCode(code) {
  arreter();
  const titre = document.createElement("p"), bloc = document.createElement("pre");
  titre.textContent = code.nom; bloc.textContent = code.texte;
  zone.replaceChildren(titre, bloc);
}

// Boutons de la fenêtre d'un projet
$("#projets").addEventListener("click", e => {
  const carte = e.target.closest(".card"); if (!carte) return;
  const p = projets[carte.dataset.i], code = CODES[p.t];
  const actions = $("#mLien").parentElement;
  arreter(); zone.replaceChildren();
  actions.querySelectorAll("button").forEach(b => b.remove());
  $("#mLien").style.display = "none";
  if (code) actions.append(bouton("Jouer", p.t === "Snake" ? snake : devine), bouton("Voir le code", () => voirCode(code)));
});
new MutationObserver(() => { if (!$("#modal").classList.contains("open")) { arreter(); zone.replaceChildren(); } })
  .observe($("#modal"), {attributes: true, attributeFilter: ["class"]});
})();
