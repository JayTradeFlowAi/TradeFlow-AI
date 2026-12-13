/* TradeFlow AI interactions: booking buttons, menu, dialogs, dashboard sample, animations */
(function(){
  var C = window.TRADEFLOW || {};
  var BOOKING_URL = C.bookingUrl || "";
  var byId = function(i){return document.getElementById(i)};
  if (C.email){ var e = byId('contact-email'); e.hidden = false; e.firstChild.textContent = C.email; e.firstChild.href = 'mailto:' + C.email; }
  if (C.socialUrl){ var s = byId('contact-social'); s.hidden = false; s.firstChild.textContent = C.socialLabel || 'Follow us'; s.firstChild.href = C.socialUrl; }
  if (C.vatNote){ var v = byId('vat-note'); v.hidden = false; v.textContent = ' ' + C.vatNote; }
  var $ = function(s){return document.querySelectorAll(s)};
  var hint = document.getElementById('hint'), timer;
  $('[data-book]').forEach(function(a){
    if (BOOKING_URL){ a.href = BOOKING_URL; a.target = '_blank'; a.rel = 'noopener'; return; }
    a.addEventListener('click', function(){
      hint.hidden = false; clearTimeout(timer);
      timer = setTimeout(function(){hint.hidden = true}, 4500);
    });
  });
  var nav = document.getElementById('nav'), menu = document.getElementById('menu');
  function setMenu(o){nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Close menu':'Open menu')}
  menu.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
  $('[data-open]').forEach(function(b){b.addEventListener('click',function(){document.getElementById(b.dataset.open).showModal()})});
  document.getElementById('year').textContent = new Date().getFullYear();

  var threads = [
    [['e','Missed call, automatic text sent'],['o','Sorry we missed your call. How can we help?'],['i','No hot water since this morning.'],['o',"Sorry to hear that. What's your postcode, and when are you free?"],['i','SK4, tomorrow morning.'],['e','Booked: tomorrow 8:30–10:00']],
    [['e','Website enquiry received'],['o','Thanks for your enquiry. Is this a replacement or a new installation?'],['i','Replacing an old combi.'],['o','Great. Would you like to pick a time for a survey visit?'],['i','Friday afternoon works.'],['e','Survey booked: Friday 2:00']],
    [['e','New text enquiry'],['i','Radiator is leaking at the valve.'],['o','Thanks. Is the water contained, and what is your postcode?'],['i','Yes, towel under it. SK2.'],['o','Would you like a callback to arrange a visit?'],['e','Callback requested']]
  ];
  var box = document.getElementById('thread');
  $('[data-c]').forEach(function(b){b.addEventListener('click',function(){
    $('[data-c]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    box.textContent='';
    threads[+b.dataset.c].forEach(function(m){
      var d=document.createElement('div');
      d.className = m[0]==='e'?'event':m[0]==='o'?'msg out':'msg';
      d.textContent=m[1]; box.appendChild(d);
    });
  })});

  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
    })},{rootMargin:'0px 0px -8% 0px'});
    $('.head,.card,.step,.console,.price,.final h2').forEach(function(el){
      if(el.getBoundingClientRect().top < innerHeight) return;
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      if(el.matches('.card,.step')) el.style.setProperty('--d',(i%4)*0.08+'s');
      el.addEventListener('animationend',function(ev){if(ev.animationName==='rise')el.classList.remove('in')});
      io.observe(el);
    });
  }
})();
