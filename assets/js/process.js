var lang='fr';
function setLang(l){
    lang=l;
    document.getElementById('btn-fr').classList.toggle('active',l==='fr');
    document.getElementById('btn-en').classList.toggle('active',l==='en');
    document.documentElement.lang=l;
    document.querySelectorAll('[data-fr],[data-en]').forEach(function(el){
    var t=el.getAttribute('data-'+l);
    if(!t)return;
    if(el.tagName==='H1'||el.tagName==='H2'||el.tagName==='H3') el.innerHTML=t;
    else el.textContent=t;
    });
}
var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}});
},{threshold:0.08});
document.querySelectorAll('.reveal').forEach(function(r){io.observe(r)});