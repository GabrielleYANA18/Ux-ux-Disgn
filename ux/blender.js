/* =========================================
   DONNÉES — NIVEAUX
========================================= */
var NIVEAUX = {
  debutant: {
    label: 'Débutant', pct: 25,
    modules: [
      { id:1, titre:'Interface & Navigation',  desc:'Les 5 zones de Blender et comment naviguer', temps:'30 min', st:'done'   },
      { id:2, titre:'Objet & Transformation',  desc:'G / R / S : déplacer, rotation, scale',      temps:'45 min', st:'actif'  },
      { id:3, titre:'Mode Édition',            desc:'Vertices, Edges, Faces et outils de base',    temps:'1h',     st:'lock'   },
      { id:4, titre:'Modificateurs de base',   desc:'Subdivision, Mirror, Solidify',               temps:'45 min', st:'lock'   },
      { id:5, titre:'Matériaux et Couleurs',   desc:'Créer et appliquer des matériaux simples',    temps:'30 min', st:'lock'   },
      { id:6, titre:'Éclairage simple',        desc:'Point, Sun, Area Light. Rendre proprement',   temps:'45 min', st:'lock'   },
      { id:7, titre:'Ton premier rendu',       desc:'Paramètres Cycles, résolution, exports',      temps:'1h',     st:'lock'   },
      { id:8, titre:'Projet portfolio 1',      desc:'Crée un objet simple de A à Z',               temps:'2h',     st:'lock'   }
    ]
  },
  intermediaire: {
    label: 'Intermédiaire', pct: 0,
    modules: [
      { id:1, titre:'Modélisation organique',  desc:'Sculpting de base avec Dyntopo',              temps:'2h',     st:'lock'   },
      { id:2, titre:'UV Unwrapping',           desc:'Déplier les UV pour texturer proprement',     temps:'1h30',   st:'lock'   },
      { id:3, titre:'Shading avancé',          desc:'Nodes de matériaux, PBR, Normal maps',        temps:'2h',     st:'lock'   },
      { id:4, titre:'Rigging et Armatures',    desc:'Créer un squelette pour animer',              temps:'2h',     st:'lock'   },
      { id:5, titre:'Animation clé en clé',    desc:'Keyframes, courbes, NLA Editor',              temps:'1h30',   st:'lock'   },
      { id:6, titre:'Particules et Cheveux',   desc:'Systèmes de particules et Geometry Nodes',    temps:'2h',     st:'lock'   },
      { id:7, titre:'Compositor',              desc:'Post-traitement directement dans Blender',    temps:'1h',     st:'lock'   },
      { id:8, titre:'Projet portfolio 2',      desc:'Un personnage ou une scène complexe',         temps:'5h',     st:'lock'   }
    ]
  },
  avance: {
    label: 'Avancé', pct: 0,
    modules: [
      { id:1, titre:'Geometry Nodes',          desc:'Modélisation procédurale avancée',            temps:'3h',     st:'lock'   },
      { id:2, titre:'Simulation fluides',      desc:'Eau, fumée, feu avec Mantaflow',              temps:'2h',     st:'lock'   },
      { id:3, titre:'VFX et Compositing',      desc:'Intégration 3D sur footage réel',             temps:'3h',     st:'lock'   },
      { id:4, titre:'Rendu distribué',         desc:'Optimisation Cycles et Optix CUDA',           temps:'1h30',   st:'lock'   },
      { id:5, titre:'Pipeline export',         desc:'FBX, GLTF, Alembic pour Unity ou Unreal',    temps:'1h',     st:'lock'   },
      { id:6, titre:'Shaders custom GLSL',     desc:'Écrire ses propres shaders dans Blender',    temps:'3h',     st:'lock'   },
      { id:7, titre:'Python scripting',        desc:'Automatiser Blender avec Python',             temps:'2h',     st:'lock'   },
      { id:8, titre:'Projet final',            desc:'Scène professionnelle pour ton portfolio',    temps:'10h',    st:'lock'   }
    ]
  }
};

/* =========================================
   DONNÉES — RACCOURCIS
========================================= */
var RACCOURCIS = [
  { nom:'Déplacer',             desc:'Grab / Move',                   keys:['G'],               cat:'modelisation' },
  { nom:'Rotation',             desc:'Pivoter la sélection',          keys:['R'],               cat:'modelisation' },
  { nom:'Scale',                desc:'Changer la taille',             keys:['S'],               cat:'modelisation' },
  { nom:'Extruder',             desc:'Extrusion de la sélection',     keys:['E'],               cat:'modelisation' },
  { nom:'Inset Faces',          desc:'Créer une face intérieure',     keys:['I'],               cat:'modelisation' },
  { nom:'Loop Cut',             desc:"Ajouter une boucle d'arêtes",   keys:['Ctrl','R'],        cat:'modelisation' },
  { nom:'Bevel',                desc:'Biseauter les arêtes',          keys:['Ctrl','B'],        cat:'modelisation' },
  { nom:'Merge vertices',       desc:'Fusionner des vertices',        keys:['M'],               cat:'modelisation' },
  { nom:'Fill face',            desc:'Remplir un trou de face',       keys:['F'],               cat:'modelisation' },
  { nom:'Supprimer',            desc:'Supprimer la sélection',        keys:['X'],               cat:'edition'      },
  { nom:'Dupliquer',            desc:'Copier un objet',               keys:['Shift','D'],       cat:'edition'      },
  { nom:'Dupliquer lié',        desc:"Instance liée à l'original",   keys:['Alt','D'],         cat:'edition'      },
  { nom:'Annuler',              desc:'Revenir en arrière',            keys:['Ctrl','Z'],        cat:'edition'      },
  { nom:'Refaire',              desc:"Refaire l'action annulée",     keys:['Ctrl','Shift','Z'],cat:'edition'      },
  { nom:'Mode Édition',         desc:'Basculer Object / Edit mode',   keys:['Tab'],             cat:'edition'      },
  { nom:'Mode Vertices',        desc:'Passer en mode vertex',         keys:['1'],               cat:'edition'      },
  { nom:'Mode Edges',           desc:"Passer en mode arête",         keys:['2'],               cat:'edition'      },
  { nom:'Mode Faces',           desc:'Passer en mode face',          keys:['3'],               cat:'edition'      },
  { nom:"Ajouter un objet",     desc:"Menu d'ajout d'objets",        keys:['Shift','A'],       cat:'edition'      },
  { nom:'Tout sélectionner',    desc:'Sélectionner tout',             keys:['A'],               cat:'selection'    },
  { nom:'Désélectionner tout',  desc:'Vider la sélection',            keys:['Alt','A'],         cat:'selection'    },
  { nom:'Sélection boîte',      desc:'Rectangle de sélection',       keys:['B'],               cat:'selection'    },
  { nom:'Sélection cercle',     desc:'Peindre la sélection',         keys:['C'],               cat:'selection'    },
  { nom:'Vue de face',          desc:'Caméra axe Y',                  keys:['Numpad 1'],        cat:'navigation'   },
  { nom:'Vue de côté',          desc:'Caméra axe X',                  keys:['Numpad 3'],        cat:'navigation'   },
  { nom:'Vue du dessus',        desc:'Caméra axe Z',                  keys:['Numpad 7'],        cat:'navigation'   },
  { nom:'Vue caméra',           desc:'Voir depuis la caméra scène',   keys:['Numpad 0'],        cat:'navigation'   },
  { nom:'Focuser sélection',    desc:'Centrer sur la sélection',      keys:['Numpad .'],        cat:'navigation'   },
  { nom:'Lancer un rendu',      desc:'Render image',                  keys:['F12'],             cat:'rendu'        },
  { nom:'Voir dernier rendu',   desc:'Afficher le rendu actuel',      keys:['F11'],             cat:'rendu'        },
  { nom:'Sauvegarder',          desc:'Sauvegarder le fichier',        keys:['Ctrl','S'],        cat:'rendu'        }
];

/* =========================================
   DONNÉES — CHECKLIST
========================================= */
var CHECKLIST = [
  'Naviguer dans la scène sans se perdre',
  'Créer et supprimer des objets',
  'Utiliser G, R, S avec les axes X Y Z',
  'Accéder au Mode Édition avec Tab',
  'Sélectionner vertices, arêtes et faces',
  'Faire une extrusion simple avec E',
  'Appliquer un matériau de couleur',
  'Configurer une lumière de base',
  'Lancer son premier rendu avec F12',
  "Exporter l'image rendue en PNG"
];

/* =========================================
   DONNÉES — RESSOURCES
========================================= */
var RESSOURCES = [
  { ic:'🎥', nom:'Blender Guru — Donut Tutorial',          meta:'YouTube · Débutant · 9 parties',            tag:'Incontournable', tbg:'rgba(249,115,22,.15)',  tc:'#fb923c' },
  { ic:'🎬', nom:'Grant Abbitt — Apprendre Blender 4.0',  meta:'YouTube · Débutant à Intermédiaire',         tag:'Recommandé',     tbg:'rgba(52,211,153,.1)',   tc:'#34d399' },
  { ic:'📚', nom:'Documentation officielle Blender',       meta:'docs.blender.org · Référence complète',     tag:'Officiel',       tbg:'rgba(56,189,248,.1)',   tc:'#38bdf8' },
  { ic:'💬', nom:'r/blender — Communauté Reddit',          meta:'Reddit · 700k membres · Bienveillant',      tag:'Communauté',     tbg:'rgba(167,139,250,.1)', tc:'#a78bfa' },
  { ic:'🎓', nom:'Blender Fundamentals (officiel)',         meta:'YouTube Blender · Cours structuré gratuit', tag:'Structuré',      tbg:'rgba(52,211,153,.1)',   tc:'#34d399' }
];

/* =========================================
   DONNÉES — LEÇONS (contenu des modales)
========================================= */
var LECONS = {
  debutant_1: {
    titre: '🖥️ Interface et Navigation',
    steps: [
      { h:'Les 5 zones de Blender',      p:"Vue 3D (centre), Timeline (bas), Properties (droite), Outliner (haut droite), Header (haut). Repère ces 5 zones avant tout le reste." },
      { h:'Naviguer dans la vue 3D',     p:"Clic milieu = orbiter la vue. Molette = zoomer. Shift + clic milieu = se déplacer. Si pas de souris 3 boutons, active Emulate 3 Button Mouse dans Preferences." },
      { h:'Les modes de visualisation',  p:"Appuie sur Z : Solid, Material Preview, Rendered, Wireframe. Commence toujours en Solid, puis passe en Rendered pour voir le résultat." }
    ],
    tip: 'Si tu te perds dans la vue, Numpad . (point) recentre sur ta sélection. Home affiche tout.'
  },
  debutant_2: {
    titre: '🔧 Objet et Transformation',
    steps: [
      { h:'G, R, S — Tes 3 raccourcis vitaux', p:"G = Grab (déplacer). R = Rotate. S = Scale. Après G/R/S, appuie sur X, Y ou Z pour contraindre à un axe. Exemple : G + Z = monter et descendre seulement." },
      { h:'Valeurs précises',                   p:"Après G, R ou S, tape un chiffre. Exemple : S + 2 = doubler. G + Z + 1 = monter de 1 unité. Beaucoup plus précis qu'à la souris." },
      { h:'Confirmer ou annuler',               p:"Clic gauche ou Entrée = confirmer. Clic droit ou Échap = annuler. Ctrl+Z annule la dernière action. Blender garde un historique de 32 actions." }
    ],
    tip: "Ne jamais avoir peur de tester. Ctrl+Z est ton meilleur ami. Sauvegarde souvent avec Ctrl+S."
  }
};

/* =========================================
   DONNÉES — QUESTIONS COMMUNAUTÉ
========================================= */
var questions = [
  { av:'👦', user:'Lucas_D',    tm:'il y a 2h', titre:'Pourquoi mon rendu est tout noir ?',   prev:"J'ai une lumière mais ça reste noir. J'utilise Cycles...", tag:'Rendu',        rep:3  },
  { av:'👧', user:'Marie_3D',   tm:'il y a 5h', titre:'Loop cut ne s\'affiche pas',           prev:'Ctrl+R ne donne pas de preview. Blender 4.1 sur Windows.', tag:'Modélisation', rep:7  },
  { av:'🧑', user:'Theo_blend', tm:'hier',       titre:'Différence Cycles vs EEVEE ?',         prev:"Je ne sais pas quand utiliser l'un ou l'autre.",            tag:'Rendu',        rep:12 },
  { av:'👩', user:'Ana_Design', tm:'il y a 2j',  titre:'Comment fusionner plusieurs objets ?', prev:"J'ai plusieurs mesh séparés à fusionner en un seul.",        tag:'Modélisation', rep:5  }
];

/* =========================================
   ÉTAT
========================================= */
var niv       = 'debutant';
var cat       = 'tous';
var chkState  = CHECKLIST.map(function() { return false; });
var leconNiv  = null;
var leconId   = null;
var tTimer    = null;
var qBg       = ['rgba(249,115,22,.15)','rgba(56,189,248,.15)','rgba(52,211,153,.15)','rgba(167,139,250,.15)'];

/* =========================================
   HELPERS — NAVIGATION & TOAST
========================================= */
function goTo(id) {
  var el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function toast(ico, msg) {
  document.getElementById('tIco').textContent = ico;
  document.getElementById('tMsg').textContent = msg;
  var t = document.getElementById('toast');
  t.classList.add('show');
  clearTimeout(tTimer);
  tTimer = setTimeout(function() { t.classList.remove('show'); }, 3000);
}

/* =========================================
   MODULES — BUILD & TABS
========================================= */
function buildModules(niveau) {
  var data = NIVEAUX[niveau];
  document.getElementById('progLbl').textContent  = 'Ta progression — ' + data.label;
  document.getElementById('progPct').textContent  = data.pct + '%';
  document.getElementById('progFill').style.width = data.pct + '%';

  var grid = document.getElementById('modGrid');
  grid.innerHTML = '';

  data.modules.forEach(function(m) {
    var card = document.createElement('div');
    var mnCls, mbCls, mbTxt, mnTxt;

    if (m.st === 'done') {
      card.className = 'mc done';
      mnCls = 'mn-done'; mbCls = 'mb-done'; mbTxt = '✓ Terminé'; mnTxt = '✓';
    } else if (m.st === 'actif') {
      card.className = 'mc actif';
      mnCls = 'mn-actif'; mbCls = 'mb-actif'; mbTxt = '▶ En cours'; mnTxt = String(m.id);
    } else {
      card.className = 'mc lock';
      mnCls = 'mn-lock'; mbCls = 'mb-lock'; mbTxt = '🔒 Verrouillé'; mnTxt = String(m.id);
    }

    var mn   = document.createElement('div');
    mn.className = 'mn ' + mnCls;
    mn.textContent = mnTxt;

    var h4 = document.createElement('h4');
    h4.textContent = m.titre;

    var p = document.createElement('p');
    p.textContent = m.desc;

    var meta = document.createElement('div');
    meta.className = 'mc-meta';

    var tspan = document.createElement('span');
    tspan.textContent = '⏱ ' + m.temps;

    var badge = document.createElement('span');
    badge.className = 'mbadge ' + mbCls;
    badge.textContent = mbTxt;

    meta.appendChild(tspan);
    meta.appendChild(badge);
    card.appendChild(mn);
    card.appendChild(h4);
    card.appendChild(p);
    card.appendChild(meta);

    (function(modId, modSt, modNiv) {
      card.addEventListener('click', function() { openLecon(modId, modSt, modNiv); });
    })(m.id, m.st, niveau);

    grid.appendChild(card);
  });
}

// Tabs niveau
document.getElementById('parcours').addEventListener('click', function(e) {
  var tab = e.target.closest('.tab');
  if (!tab) return;
  niv = tab.dataset.niv;
  document.querySelectorAll('.tab').forEach(function(t) { t.classList.remove('on'); });
  tab.classList.add('on');
  buildModules(niv);
});

/* =========================================
   MODAL LEÇON
========================================= */
function openLecon(id, st, niveau) {
  if (st === 'lock') {
    toast('🔒', 'Termine les modules précédents pour débloquer');
    return;
  }
  leconId  = id;
  leconNiv = niveau;

  var key      = niveau + '_' + id;
  var data     = LECONS[key];
  var modTitre = NIVEAUX[niveau].modules.find(function(m) { return m.id === id; }).titre;

  if (!data) {
    data = {
      titre: modTitre,
      steps: [{ h:'Contenu bientôt disponible', p:'Ce module arrive très bientôt. Rejoins la communauté pour poser tes questions en attendant !' }],
      tip: 'La pratique est la clé. Essaie dès que possible.'
    };
  }

  document.getElementById('mTitre').textContent = data.titre;

  var html = '';
  data.steps.forEach(function(s, i) {
    html += '<div class="step">';
    html += '<div class="snum">' + (i + 1) + '</div>';
    html += '<div class="sc"><h5>' + s.h + '</h5><p>' + s.p + '</p></div>';
    html += '</div>';
  });
  html += '<div class="tip"><strong>💡 Astuce :</strong> ' + data.tip + '</div>';

  document.getElementById('mContenu').innerHTML = html;
  document.getElementById('modal').classList.add('open');
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  leconId  = null;
  leconNiv = null;
}

document.getElementById('mFermer').addEventListener('click', closeModal);

document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});

document.getElementById('mValider').addEventListener('click', function() {
  if (leconId === null || leconNiv === null) return;
  var mods = NIVEAUX[leconNiv].modules;
  var idx  = mods.findIndex(function(m) { return m.id === leconId; });
  mods[idx].st = 'done';
  if (idx + 1 < mods.length) mods[idx + 1].st = 'actif';
  var done = mods.filter(function(m) { return m.st === 'done'; }).length;
  NIVEAUX[leconNiv].pct = Math.round((done / mods.length) * 100);
  closeModal();
  buildModules(leconNiv);
  toast('🎉', 'Module terminé ! Le suivant est débloqué.');
});

/* =========================================
   RACCOURCIS — BUILD, RECHERCHE & CATÉGORIES
========================================= */
function buildRaccourcis(liste) {
  var grid = document.getElementById('scGrid');
  grid.innerHTML = '';

  liste.forEach(function(r) {
    var card = document.createElement('div');
    card.className = 'sc-card';

    var info = document.createElement('div');
    var nom  = document.createElement('div');
    nom.className = 'sc-nom';
    nom.textContent = r.nom;
    var desc = document.createElement('div');
    desc.className = 'sc-desc';
    desc.textContent = r.desc;
    info.appendChild(nom);
    info.appendChild(desc);

    var keysDiv = document.createElement('div');
    keysDiv.className = 'keys';
    r.keys.forEach(function(k, i) {
      if (i > 0) {
        var plus = document.createElement('span');
        plus.className = 'kplus';
        plus.textContent = '+';
        keysDiv.appendChild(plus);
      }
      var kspan = document.createElement('span');
      kspan.className = 'key';
      kspan.textContent = k;
      keysDiv.appendChild(kspan);
    });

    card.appendChild(info);
    card.appendChild(keysDiv);

    (function(raccourci) {
      card.addEventListener('click', function() {
        var txt = raccourci.keys.join(' + ');
        navigator.clipboard.writeText(txt).catch(function() {});
        card.style.borderColor = 'rgba(52,211,153,.6)';
        setTimeout(function() { card.style.borderColor = ''; }, 700);
        toast('📋', 'Copié : ' + txt);
      });
    })(r);

    grid.appendChild(card);
  });
}

// Recherche
document.getElementById('scInput').addEventListener('input', function() {
  var val = this.value.toLowerCase();
  var res = RACCOURCIS.filter(function(r) {
    return r.nom.toLowerCase().indexOf(val)          !== -1 ||
           r.desc.toLowerCase().indexOf(val)         !== -1 ||
           r.keys.join(' ').toLowerCase().indexOf(val) !== -1;
  });
  buildRaccourcis(res);
});

// Catégories
document.getElementById('catZone').addEventListener('click', function(e) {
  var btn = e.target.closest('.cat');
  if (!btn) return;
  cat = btn.dataset.cat;
  document.querySelectorAll('.cat').forEach(function(b) { b.classList.remove('on'); });
  btn.classList.add('on');
  document.getElementById('scInput').value = '';
  var res = cat === 'tous' ? RACCOURCIS : RACCOURCIS.filter(function(r) { return r.cat === cat; });
  buildRaccourcis(res);
});

/* =========================================
   CHECKLIST
========================================= */
function buildChecklist() {
  var done = chkState.filter(Boolean).length;
  document.getElementById('chkProg').textContent = done + ' / ' + CHECKLIST.length + ' étapes validées';

  var container = document.getElementById('chkList');
  container.innerHTML = '';

  CHECKLIST.forEach(function(txt, i) {
    var div = document.createElement('div');
    div.className = 'chk' + (chkState[i] ? ' done' : '');

    var box = document.createElement('div');
    box.className = 'chk-box';
    box.textContent = chkState[i] ? '✓' : '';

    var label = document.createElement('div');
    label.className = 'chk-txt';
    label.textContent = txt;

    div.appendChild(box);
    div.appendChild(label);

    (function(idx) {
      div.addEventListener('click', function() {
        chkState[idx] = !chkState[idx];
        buildChecklist();
        if (chkState[idx]) toast('✅', 'Validé : ' + CHECKLIST[idx]);
      });
    })(i);

    container.appendChild(div);
  });
}

/* =========================================
   RESSOURCES
========================================= */
function buildRessources() {
  var container = document.getElementById('ressList');
  container.innerHTML = '';

  RESSOURCES.forEach(function(r) {
    var card = document.createElement('div');
    card.className = 'ress-card';

    var ic = document.createElement('div');
    ic.className = 'ress-ic';
    ic.textContent = r.ic;

    var info = document.createElement('div');
    var nm = document.createElement('div');
    nm.className = 'ress-nm';
    nm.textContent = r.nom;
    var mt = document.createElement('div');
    mt.className = 'ress-mt';
    mt.textContent = r.meta;
    info.appendChild(nm);
    info.appendChild(mt);

    var tag = document.createElement('span');
    tag.className = 'rtag';
    tag.style.background = r.tbg;
    tag.style.color = r.tc;
    tag.textContent = r.tag;

    card.appendChild(ic);
    card.appendChild(info);
    card.appendChild(tag);

    card.addEventListener('click', function() { toast('🔗', 'Ouverture : ' + r.nom); });

    container.appendChild(card);
  });
}

/* =========================================
   QUESTIONS COMMUNAUTÉ
========================================= */
function buildQuestions() {
  var grid = document.getElementById('qGrid');
  grid.innerHTML = '';

  questions.slice(0, 4).forEach(function(q, i) {
    var card = document.createElement('div');
    card.className = 'qc';

    var hd = document.createElement('div');
    hd.className = 'qh';

    var av = document.createElement('div');
    av.className = 'qav';
    av.style.background = qBg[i % 4];
    av.textContent = q.av;

    var uinfo = document.createElement('div');
    var uname = document.createElement('div');
    uname.className = 'qu';
    uname.textContent = q.user;
    var utime = document.createElement('div');
    utime.className = 'qt2';
    utime.textContent = q.tm;
    uinfo.appendChild(uname);
    uinfo.appendChild(utime);

    hd.appendChild(av);
    hd.appendChild(uinfo);

    var titre = document.createElement('div');
    titre.className = 'qt';
    titre.textContent = q.titre;

    var prev = document.createElement('div');
    prev.className = 'qp';
    prev.textContent = q.prev;

    var foot = document.createElement('div');
    foot.className = 'qf';
    var rep = document.createElement('span');
    rep.textContent = '💬 ' + q.rep + (q.rep > 1 ? ' réponses' : ' réponse');
    var qtag = document.createElement('span');
    qtag.className = 'qtag';
    qtag.textContent = q.tag;
    foot.appendChild(rep);
    foot.appendChild(qtag);

    card.appendChild(hd);
    card.appendChild(titre);
    card.appendChild(prev);
    card.appendChild(foot);

    grid.appendChild(card);
  });
}

// Poster une question
document.getElementById('btnPost').addEventListener('click', function() {
  var titre = document.getElementById('qTitre').value.trim();
  var desc  = document.getElementById('qDesc').value.trim();
  if (!titre) { toast('⚠️', 'Écris ton problème en une phrase'); return; }
  questions.unshift({ av:'🙋', user:'Toi', tm:"à l'instant", titre:titre, prev:desc||'Pas de description.', tag:'Question', rep:0 });
  document.getElementById('qTitre').value = '';
  document.getElementById('qDesc').value  = '';
  buildQuestions();
  toast('🚀', 'Question postée ! La communauté va répondre.');
});

/* =========================================
   NAVIGATION — BOUTONS
========================================= */
document.getElementById('nav-parc').addEventListener('click', function() { goTo('parcours'); });
document.getElementById('nav-racc').addEventListener('click', function() { goTo('raccourcis'); });
document.getElementById('nav-ress').addEventListener('click', function() { goTo('ressources'); });
document.getElementById('nav-comm').addEventListener('click', function() { goTo('communaute'); });
document.getElementById('nav-cta').addEventListener('click',  function() { goTo('parcours'); });
document.getElementById('hero-btn1').addEventListener('click', function() { goTo('parcours'); });
document.getElementById('hero-btn2').addEventListener('click', function() { goTo('raccourcis'); });

/* =========================================
   INITIALISATION
========================================= */
buildModules('debutant');
buildRaccourcis(RACCOURCIS);
buildChecklist();
buildRessources();
buildQuestions();