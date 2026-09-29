# ClarIA Consulting — Guide de déploiement Vercel

## Structure du projet
```
clarIA/
├── home.html                    ← Page principale
├── vercel.json                  ← Config Vercel
├── child/
│   ├── form.html                ← Formulaire (sync Sheets)
│   ├── process.html             ← Comment ça se passe
│   ├── about.html               ← L'équipe
│   └── ia_data.html             ← IA & Data
└── assets/
    ├── css/
    │   ├── home.css
    │   ├── form.css
    │   ├── process.css
    │   ├── about.css
    │   ├── ia_data.css
    │   └── responsive.css       ← NOUVEAU — responsive global
    ├── js/
    │   ├── lang.js
    │   ├── process.js
    │   ├── about.js
    │   ├── sheets.js            ← NOUVEAU — sync Google Sheets
    │   └── sheets_appscript.gs  ← NOUVEAU — à coller dans Apps Script
    └── img/
```

---

## 1. Google Sheets — Setup (à faire en premier)

### Étape 1 : Préparer le Sheet
- Ouvrez votre Sheet : https://docs.google.com/spreadsheets/d/1b2Ipl4NSPsdr5wZw0FSUUxExjk3Ws9ZP-ksj_iGDD7A/
- Renommez l'onglet en "Initial Contact" (exactement)

### Étape 2 : Déployer Apps Script
1. Extensions > Apps Script
2. Collez le contenu de `assets/js/sheets_appscript.gs`
3. Enregistrez
4. Déployer > Nouveau déploiement
   - Type : Application Web
   - Exécuter en tant que : Moi
   - Qui a accès : **Tout le monde**
5. Copiez l'URL (format : https://script.google.com/macros/s/XXXXX/exec)

### Étape 3 : Configurer sheets.js
Ouvrez `assets/js/sheets.js` et remplacez :
```js
var SHEETS_URL = 'https://script.google.com/macros/s/VOTRE_SCRIPT_ID/exec';
```
par votre vraie URL.

### Colonnes créées automatiquement dans "Initial Contact" :
| Colonne | Nom | Description |
|---------|-----|-------------|
| A | ID | Identifiant unique de session |
| B | Horodatage | Date/heure premier contact |
| C | Langue | FR ou EN |
| D | Nom complet | |
| E | Email | |
| F | Téléphone | |
| G | Contact préféré | WhatsApp ou Email |
| H | Étape projet | idea-raw / idea-clear / stalled / ai-support |
| I | Besoin prioritaire | clarify / plan / ai / guidance |
| J | Budget | low / mid / high / undefined |
| K | Description projet | |
| L | Note complémentaire | |
| M | Statut saisie | in_progress → submitted |
| N | Étape formulaire | 1, 2, 3 ou 4 |
| O | Source page | URL d'origine |
| P | Dernier ping | Timestamp dernière mise à jour |

**🟡 Jaune** = en cours de remplissage
**🟢 Vert** = formulaire soumis

---

## 2. Déploiement Vercel

### Option A — Via CLI (recommandé)
```bash
npm i -g vercel
cd clarIA/
vercel login
vercel --prod
```

### Option B — Via l'interface Vercel
1. Allez sur https://vercel.com/new
2. "Import Git Repository" ou "Deploy" > glissez le dossier
3. Framework : **Other** (pas Next.js)
4. Root directory : laisser vide
5. Build command : laisser vide
6. Output directory : laisser vide
7. Déployer

---

## 3. Ce qui a été mis à jour

### responsive.css (NOUVEAU)
- Hamburger menu pour mobile/tablette
- Hero responsive sur toutes les pages
- Grilles qui passent en 1 colonne sur mobile
- Stats en ligne sur mobile
- Packs empilés sur mobile
- Contact grid 1 colonne sur mobile

### home.html
- ✅ Hamburger menu
- ✅ Prix ajoutés : Pack 1 (à partir de 25 000 FCFA), Pack 2 (75 000–200 000), Pack 3 (à partir de 150 000/mois)
- ✅ Typos corrigées dans services
- ✅ responsive.css importé

### process.html
- ✅ Bouton "Remplir le formulaire →" dans Step 1
- ✅ Hamburger menu
- ✅ responsive.css importé

### form.html
- ✅ Ping Google Sheets à chaque saisie (temps réel)
- ✅ Ping final "submitted" à la soumission
- ✅ Hamburger menu
- ✅ responsive.css importé

---

## 4. Prix des packs

| Pack | Prix FR | Prix EUR | Note |
|------|---------|----------|------|
| Pack 1 — Clarté Initiale | À partir de 25 000 FCFA | ≈ 40€ | Prix fixe après diagnostic |
| Pack 2 — Structuration | 75 000 – 200 000 FCFA | 120–320€ | Fourchette selon complexité |
| Pack 3 — Accompagnement | À partir de 150 000 FCFA/mois | ≈ 240€/mois | Mensuel, devis personnalisé |

**Conseil** : Toujours confirmer le prix exact après l'appel de diagnostic.
