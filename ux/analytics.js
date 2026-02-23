/* ==============================================
   ANALYTICS.JS — BlenderStart
   Auteurs : Tchoffo Martinez · Adjibla Mark Ivan · Yana Gabrielle
   Date    : 05/02/2025
   Rôle    : Double couche analytics :
             1. Google Analytics 4 (GA4) — outil externe
             2. Module de log custom     — outil maison
================================================ */


/* ==============================================
   PARTIE 1 — GOOGLE ANALYTICS 4 (GA4)
   Suivi externe via gtag.js
   → Remplacer G-XXXXXXXXXX par votre vrai ID GA4
   → Créer un compte sur analytics.google.com
================================================ */

var GA_MEASUREMENT_ID = 'G-ZT1909FP21'; // ← Remplacez par votre ID GA4

// Injection dynamique du script GA4 dans le <head>
(function injectGoogleAnalytics() {
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(script);

  // Initialisation de gtag
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, {
    page_title:    'BlenderStart',
    page_location: window.location.href
  });

  customLog('INFO', 'Google Analytics 4 initialisé', { id: GA_MEASUREMENT_ID });
})();


/* ==============================================
   PARTIE 2 — MODULE DE LOG CUSTOM
   Système de journalisation maison
   Stocke tous les événements en mémoire +
   affiche dans la console avec horodatage
================================================ */

// Stockage de tous les logs en mémoire (session)
var LOG_STORE = [];

// Niveaux de log disponibles
var LOG_LEVELS = {
  INFO  : 'INFO',
  ACTION: 'ACTION',
  ERROR : 'ERROR',
  WARN  : 'WARN'
};

/**
 * customLog — Enregistre un événement dans LOG_STORE
 * et l'affiche dans la console navigateur.
 *
 * @param {string} level   — Niveau : INFO | ACTION | ERROR | WARN
 * @param {string} message — Description lisible de l'événement
 * @param {object} data    — Données supplémentaires (optionnel)
 */
function customLog(level, message, data) {
  var entry = {
    timestamp : new Date().toISOString(),
    level     : level   || LOG_LEVELS.INFO,
    message   : message || '',
    data      : data    || {}
  };

  // Ajout dans le store mémoire
  LOG_STORE.push(entry);

  // Affichage console avec couleur selon le niveau
  var styles = {
    INFO  : 'color: #38bdf8; font-weight: bold',
    ACTION: 'color: #34d399; font-weight: bold',
    ERROR : 'color: #f87171; font-weight: bold',
    WARN  : 'color: #fbbf24; font-weight: bold'
  };

  console.log(
    '%c[BlenderStart][' + entry.level + '] ' + entry.timestamp,
    styles[entry.level] || styles.INFO
  );
  console.log('  → ' + entry.message);
  if (Object.keys(entry.data).length > 0) {
    console.log('  → données :', entry.data);
  }
}

/**
 * getLogs — Retourne tous les logs enregistrés.
 * Utile pour debug ou export.
 */
function getLogs() {
  return LOG_STORE;
}

/**
 * clearLogs — Vide le store de logs.
 */
function clearLogs() {
  LOG_STORE = [];
  customLog('INFO', 'Store de logs vidé');
}


/* ==============================================
   PARTIE 3 — FONCTION UNIFIÉE trackEvent()
   Envoie chaque événement à la fois :
     → GA4 via gtag()
     → Log custom via customLog()
   C'est cette fonction que app.js doit appeler.
================================================ */

/**
 * trackEvent — Point d'entrée unique pour tout tracking.
 *
 * @param {string} eventName — Nom de l'événement (snake_case)
 * @param {object} params    — Paramètres de l'événement
 *
 * Exemples d'appel depuis app.js :
 *   trackEvent('module_ouvert',      { niveau: 'debutant', module_id: 2 });
 *   trackEvent('raccourci_copie',    { raccourci: 'G', categorie: 'modelisation' });
 *   trackEvent('question_postee',    { titre: 'Mon rendu est noir' });
 *   trackEvent('checklist_validee',  { etape: 'Faire une extrusion avec E' });
 *   trackEvent('onglet_niveau',      { niveau: 'intermediaire' });
 *   trackEvent('recherche_raccourci',{ query: 'bevel' });
 */
function trackEvent(eventName, params) {
  var safeParams = params || {};

  // Envoi vers Google Analytics 4
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, safeParams);
  }

  // Envoi vers le log custom
  customLog(LOG_LEVELS.ACTION, eventName, safeParams);
}


/* ==============================================
   PARTIE 4 — ÉVÉNEMENTS AUTOMATIQUES
   Tracking passif sans modifier app.js :
   — Chargement de la page
   — Temps passé sur la page (toutes les 30 sec)
   — Scroll (25%, 50%, 75%, 100%)
   — Fermeture / quitter la page
================================================ */

// --- Chargement de page ---
window.addEventListener('load', function () {
  trackEvent('page_chargee', {
    url       : window.location.href,
    user_agent: navigator.userAgent,
    langue    : navigator.language,
    heure     : new Date().toLocaleTimeString('fr-FR')
  });
});

// --- Temps passé sur la page (heartbeat toutes les 30 sec) ---
var tempsPasseSecondes = 0;
setInterval(function () {
  tempsPasseSecondes += 30;
  trackEvent('temps_sur_page', { secondes: tempsPasseSecondes });
}, 30000);

// --- Profondeur de scroll (seuils 25 / 50 / 75 / 100%) ---
var seuilsScroll = { 25: false, 50: false, 75: false, 100: false };

window.addEventListener('scroll', function () {
  var scrolled    = window.scrollY + window.innerHeight;
  var totalHeight = document.documentElement.scrollHeight;
  var pct         = Math.round((scrolled / totalHeight) * 100);

  [25, 50, 75, 100].forEach(function (seuil) {
    if (pct >= seuil && !seuilsScroll[seuil]) {
      seuilsScroll[seuil] = true;
      trackEvent('scroll_profondeur', { pourcentage: seuil + '%' });
    }
  });
});

// --- Fermeture / quitter la page ---
window.addEventListener('beforeunload', function () {
  trackEvent('page_quittee', { temps_total_secondes: tempsPasseSecondes });
});


/* ==============================================
   PARTIE 5 — INTÉGRATION AVEC APP.JS
   Ajoutez ces appels trackEvent() aux endroits
   correspondants dans votre app.js existant.

   COPIER-COLLER chaque ligne à l'endroit indiqué :
================================================ */

/*

  — Dans buildModules(), au clic sur une carte module :
  ─────────────────────────────────────────────────────
  card.addEventListener('click', function() {
    trackEvent('module_clique', { niveau: modNiv, module_id: modId, statut: modSt });
    openLecon(modId, modSt, modNiv);
  });


  — Dans openLecon(), quand la modal s'ouvre :
  ────────────────────────────────────────────
  trackEvent('lecon_ouverte', { niveau: niveau, module_id: id });


  — Dans mValider (bouton "Marquer comme terminé") :
  ──────────────────────────────────────────────────
  trackEvent('module_termine', { niveau: leconNiv, module_id: leconId });


  — Dans buildRaccourcis(), au clic sur une carte raccourci :
  ────────────────────────────────────────────────────────────
  card.addEventListener('click', function() {
    trackEvent('raccourci_copie', { nom: raccourci.nom, touches: raccourci.keys.join('+'), categorie: raccourci.cat });
  });


  — Dans scInput (recherche raccourcis) :
  ─────────────────────────────────────────
  document.getElementById('scInput').addEventListener('input', function() {
    if (this.value.length > 2) {
      trackEvent('recherche_raccourci', { query: this.value });
    }
  });


  — Dans catZone (filtre catégorie) :
  ────────────────────────────────────
  trackEvent('filtre_categorie', { categorie: cat });


  — Dans buildChecklist(), au clic sur un item :
  ───────────────────────────────────────────────
  div.addEventListener('click', function() {
    trackEvent('checklist_item', { etape: CHECKLIST[idx], valide: chkState[idx] });
  });


  — Dans btnPost (poster une question) :
  ────────────────────────────────────────
  trackEvent('question_postee', { titre: titre });


  — Dans les boutons de navigation (tabs niveau) :
  ──────────────────────────────────────────────────
  trackEvent('onglet_niveau', { niveau: niv });

*/


/* ==============================================
   PARTIE 6 — UTILITAIRES DE DEBUG
   Fonctions accessibles depuis la console
   du navigateur pour tester et inspecter.

   Utilisation dans la console DevTools :
     BlenderAnalytics.afficherLogs()
     BlenderAnalytics.exporterLogs()
     BlenderAnalytics.viderLogs()
================================================ */

window.BlenderAnalytics = {

  // Affiche tous les logs de manière lisible dans la console
  afficherLogs: function () {
    console.group('%c📊 BlenderStart — Journal complet (' + LOG_STORE.length + ' entrées)', 'color:#f97316;font-size:14px;font-weight:bold');
    LOG_STORE.forEach(function (entry, i) {
      console.log(
        (i + 1) + '. [' + entry.level + '] ' + entry.timestamp + ' — ' + entry.message,
        entry.data
      );
    });
    console.groupEnd();
  },

  // Exporte les logs au format JSON (copier depuis console)
  exporterLogs: function () {
    var json = JSON.stringify(LOG_STORE, null, 2);
    console.log('%c📤 Export JSON des logs :', 'color:#34d399;font-weight:bold');
    console.log(json);
    return json;
  },

  // Vide tous les logs
  viderLogs: function () {
    clearLogs();
    console.log('%c🗑️ Logs vidés.', 'color:#f87171;font-weight:bold');
  },

  // Accès direct au store
  getLogs: getLogs
};


/* ==============================================
   LOG DE DÉMARRAGE
   Confirmé que analytics.js est bien chargé
================================================ */
customLog('INFO', 'analytics.js chargé et prêt', {
  version : '1.0.0',
  projet  : 'BlenderStart',
  date    : '05/02/2025'
});