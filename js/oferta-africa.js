/* Oferta África, com destaque para Angola e Moçambique (só app em português)
   Para quem acessa de qualquer país da África, troca o card do Kit Excel
   (elementos com a classe .kit-excel) pela oferta do ebook a US$ 2,90.
   Detecção sem internet: fuso horário do aparelho (Africa/*, Atlantic/Cape_Verde)
   ou idioma pt-AO / pt-MZ / pt-CV / pt-GW / pt-ST.
   Para testar no navegador: ?pais=AO, ?pais=MZ ou ?pais=AF (outro país africano) */
(function(){
  var LINK = 'https://pay.hotmart.com/K106475041O?off=oiai7go7&checkoutMode=10';
  var PRECO = 'US$ 2,90';

  function pais(){
    try{
      var t = new URLSearchParams(location.search).get('pais') ||
              new URLSearchParams(window.top.location.search).get('pais');
      if(t) return t.toUpperCase();
    }catch(e){}
    try{
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if(tz === 'Africa/Luanda') return 'AO';
      if(tz === 'Africa/Maputo') return 'MZ';
      if(tz.indexOf('Africa/') === 0 || tz === 'Atlantic/Cape_Verde') return 'AF';
    }catch(e){}
    var langs = (navigator.languages || [navigator.language || '']).join(',').toLowerCase();
    if(langs.indexOf('pt-ao') > -1) return 'AO';
    if(langs.indexOf('pt-mz') > -1) return 'MZ';
    if(/pt-(cv|gw|st)/.test(langs)) return 'AF';
    return '';
  }

  function trocar(){
    var p = pais();
    if(p !== 'AO' && p !== 'MZ' && p !== 'AF') return;
    var bandeira = p === 'AO' ? '🇦🇴' : p === 'MZ' ? '🇲🇿' : '🌍';
    document.querySelectorAll('.kit-excel').forEach(function(card){
      var btnClasse = card.getAttribute('data-btn') || 'btn-comprar';
      var comBotoes = card.hasAttribute('data-botoes');
      var botao = '<a href="' + LINK + '" target="_blank" class="' + btnClasse + '">Quero o ebook</a>';
      card.innerHTML =
        '<div class="imagem-produto">' +
          '<span class="badge">' + bandeira + ' Oferta especial</span>' +
          '<div class="capa-produto" style="background:linear-gradient(135deg,#0B1020,#16213E);">' +
            '<div class="ic">💻📘</div>' +
            '<div class="tt">Ebook de Informática<br><span>Completo</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="conteudo-produto">' +
          '<h3>' + bandeira + ' Edição África</h3>' +
          '<p class="desc">O ebook completo de informática, do básico ao avançado, num preço especial para a África. 🇦🇴 Angola · 🇲🇿 Moçambique</p>' +
          '<div class="leitores">💲 Só ' + PRECO + ' · Ebook digital</div>' +
          (comBotoes ? '<div class="botoes">' + botao + '</div>' : botao) +
        '</div>';
      card.setAttribute('data-oferta', p);
    });
    try{
      var g = window.gtag || (window.parent && window.parent.gtag);
      if(g) g('event', 'oferta_africa_exibida', {pais: p});
    }catch(e){}
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', trocar);
  else trocar();
})();
