/**
 * ClarIA Consulting — Google Apps Script Web App
 * ─────────────────────────────────────────────────
 * INSTALLATION :
 *  1. Ouvrez votre Google Sheet (Initial Contact)
 *  2. Extensions > Apps Script
 *  3. Collez ce code
 *  4. Déployer > Nouveau déploiement > Web App
 *     - Exécuter en tant que : Moi
 *     - Qui a accès : Tout le monde
 *  5. Copiez l'URL et collez-la dans sheets.js → SHEETS_URL
 *
 * COLONNES (créées automatiquement si absentes) :
 * A:ID  B:Horodatage  C:Langue  D:Nom  E:Email  F:Tel
 * G:Contact  H:Etape_Projet  I:Besoin  J:Budget
 * K:Description  L:Note  M:Statut  N:Etape_Form
 * O:Source  P:Dernier_Ping
 */

var SHEET_NAME = 'Initial Contact';
var HEADERS = [
  'ID','Horodatage','Langue','Nom complet','Email','Téléphone',
  'Contact préféré','Étape projet','Besoin prioritaire','Budget',
  'Description projet','Note complémentaire','Statut saisie',
  'Étape formulaire','Source page','Dernier ping'
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss    = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);

    // Crée l'onglet s'il n'existe pas
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // Crée les en-têtes si la feuille est vide
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length)
           .setFontWeight('bold')
           .setBackground('#0a1628')
           .setFontColor('#c9a84c');
      sheet.setFrozenRows(1);
    }

    // Cherche si une ligne avec cet ID existe déjà
    var idCol  = 1;
    var lastRow = sheet.getLastRow();
    var existingRow = null;

    if (lastRow > 1) {
      var ids = sheet.getRange(2, idCol, lastRow - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) {
        if (ids[i][0] === data.id) {
          existingRow = i + 2; // +2 : header + 0-index
          break;
        }
      }
    }

    var row = [
      data.id            || '',
      data.horodatage    || '',
      data.langue        || '',
      data.nom           || '',
      data.email         || '',
      data.telephone     || '',
      data.contact       || '',
      data.etape_projet  || '',
      data.besoin        || '',
      data.budget        || '',
      data.description   || '',
      data.note          || '',
      data.statut        || 'in_progress',
      data.etape_form    || 1,
      data.source        || '',
      data.dernier_ping  || ''
    ];

    if (existingRow) {
      // Mise à jour de la ligne existante
      sheet.getRange(existingRow, 1, 1, row.length).setValues([row]);
      // Colore en vert si soumis
      if (data.statut === 'submitted') {
        sheet.getRange(existingRow, 1, 1, row.length).setBackground('#e8f5e9');
      }
    } else {
      // Nouvelle ligne
      sheet.appendRow(row);
      // Colore en jaune pâle si en cours
      var newRow = sheet.getLastRow();
      sheet.getRange(newRow, 1, 1, row.length).setBackground('#fffde7');
    }

    // Auto-resize colonnes clés
    sheet.autoResizeColumns(1, HEADERS.length);

    return ContentService
      .createTextOutput(JSON.stringify({ok: true}))
      .setMimeType(ContentService.MimeType.JSON);

  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ok: false, error: err.message}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test GET (pour vérifier que le script est actif)
function doGet(e) {
  return ContentService
    .createTextOutput('ClarIA Sheets Sync — OK')
    .setMimeType(ContentService.MimeType.TEXT);
}
