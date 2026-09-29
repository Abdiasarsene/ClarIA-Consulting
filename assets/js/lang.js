var currentLang = 'fr';

function setLang(lang) {
    currentLang = lang;
    document.getElementById('btn-fr').classList.toggle('active', lang === 'fr');
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');
    document.documentElement.lang = lang;

    var els = document.querySelectorAll('[data-fr],[data-en]');
    els.forEach(function(el) {
        var text = el.getAttribute('data-' + lang);
        if (!text) return;
        if (el.tagName === 'H1' || el.tagName === 'H2') {
        el.innerHTML = text;
        } else {
        el.textContent = text;
        }
    });
}
