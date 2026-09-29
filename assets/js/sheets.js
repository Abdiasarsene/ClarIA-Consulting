/**
 * ClarIA Consulting — Google Sheets Live Sync
 * ──────────────────────────────────────────────
 * Envoie les données du formulaire en temps réel
 * vers Google Sheets via Google Apps Script Web App.
 *
 * COLONNES DU SHEET "Initial Contact" :
 * A  | ID              — identifiant unique généré côté client
 * B  | Horodatage      — date/heure de la première saisie
 * C  | Langue          — FR ou EN
 * D  | Nom complet
 * E  | Email
 * F  | Téléphone
 * G  | Contact préféré — WhatsApp ou Email
 * H  | Étape projet    — valeur brute (idea-raw, idea-clear, stalled, ai-support)
 * I  | Besoin prioritaire — clarify, plan, ai, guidance
 * J  | Budget          — low, mid, high, undefined
 * K  | Description projet
 * L  | Note complémentaire
 * M  | Statut saisie   — in_progress / submitted
 * N  | Étape formulaire — 1, 2, 3, 4 (dernière étape atteinte)
 * O  | Source page     — URL de la page d'origine
 * P  | Dernier ping    — date/heure de la dernière mise à jour
 */

// ── CONFIG ── Remplacez par l'URL de votre Web App Apps Script
var SHEETS_URL = 'hhttps://script.google.com/macros/s/AKfycbxtewg2oOieEg2-XHl2oQyCsT1naPEDVIJbQaTYUGhQJUCXu7MQmFAiNIXbkrzQeE073g/exec';

// ID unique par session (persiste pendant le remplissage)
var SESSION_ID = 'claria_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);

// Debounce timer pour éviter trop de requêtes
var _pingTimer = null;

/**
 * Appelle cette fonction à chaque changement de champ ou d'étape.
 * @param {number} currentStep - étape actuelle (0-indexé)
 * @param {string} status      - 'in_progress' ou 'submitted'
 */
function pingSheets(currentStep, status) {
  clearTimeout(_pingTimer);
  _pingTimer = setTimeout(function() {
    _doSend(currentStep, status);
  }, 800); // attend 800ms d'inactivité avant d'envoyer
}

function _doSend(currentStep, status) {
  var payload = {
    id:            SESSION_ID,
    horodatage:    new Date().toLocaleString('fr-FR'),
    langue:        (typeof lang !== 'undefined' ? lang : 'fr').toUpperCase(),
    nom:           _val('inp-name'),
    email:         _val('inp-email'),
    telephone:     _val('inp-phone'),
    contact:       _radio('contact'),
    etape_projet:  _radio('stage'),
    besoin:        _radio('need'),
    budget:        _radio('budget'),
    description:   _val('inp-desc'),
    note:          _val('inp-note'),
    statut:        status || 'in_progress',
    etape_form:    (currentStep || 0) + 1,
    source:        window.location.href,
    dernier_ping:  new Date().toISOString()
  };

  // Envoi en mode no-cors (pas de réponse lisible, mais ça passe)
  fetch(SHEETS_URL, {
    method:  'POST',
    mode:    'no-cors',
    headers: {'Content-Type': 'application/json'},
    body:    JSON.stringify(payload)
  }).catch(function(e) {
    console.warn('[ClarIA Sheets] Erreur ping :', e.message);
  });
}

function _val(id) {
  var el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function _radio(name) {
  var el = document.querySelector('[name=' + name + ']:checked');
  return el ? el.value : '';
}
