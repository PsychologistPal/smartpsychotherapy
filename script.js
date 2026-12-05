(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
    });
  }
  var header = document.querySelector('.site-header');
  var onScroll = function () { header && header.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en, i) {
        if (en.isIntersecting) {
          en.target.style.transitionDelay = (i % 4) * 80 + 'ms';
          en.target.classList.add('in'); io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
})();


/* flip book */
(function(){
  var book=document.getElementById('book'); if(!book) return;
  var leaves=[].slice.call(book.querySelectorAll('.leaf')), n=leaves.length, cur=0;
  var prev=document.getElementById('bk-prev'), next=document.getElementById('bk-next'), st=document.getElementById('bk-status');
  function render(){
    leaves.forEach(function(l,i){
      var f=i<cur; l.classList.toggle('flipped',f);
      l.style.zIndex=f?(i+1):(n-i);
    });
    book.classList.toggle('closed',cur===0);book.classList.toggle('closed-end',cur===n);
    prev.disabled=cur===0; next.disabled=cur===n;
    st.textContent=cur===0?'closed':(cur===n?'the end':('pages '+(cur*2-1)+'–'+(cur*2)));
  }
  function go(d){cur=Math.max(0,Math.min(n,cur+d));render();}
  leaves.forEach(function(l,i){
    l.addEventListener('click',function(e){ if(e.target.closest('a')) return; go(i<cur?-1:1); });
    l.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();go(i<cur?-1:1);} });
  });
  prev.addEventListener('click',function(){go(-1)}); next.addEventListener('click',function(){go(1)});
  book.parentNode.addEventListener('keydown',function(e){ if(e.key==='ArrowRight')go(1); if(e.key==='ArrowLeft')go(-1); });
  render();
})();

/* before / after slider */
(function(){
  var ba=document.getElementById('ba'); if(!ba) return;
  var r=ba.querySelector('input');
  function set(){ba.style.setProperty('--x',r.value+'%');}
  r.addEventListener('input',set); set();
})();

/* CRPO hours calculator */
(function(){
  var cat=document.getElementById('c-cat'); if(!cat) return;
  var $=function(id){return document.getElementById(id)};
  function num(id){var v=parseFloat($(id).value);return isFinite(v)&&v>0?v:0}
  function bar(id,have,need){var p=Math.min(100,Math.round(have/need*100));$(id+'-b').style.width=p+'%';$(id+'-t').textContent=Math.round(have)+' / '+need+' h · '+p+'%'}
  function run(){
    var c=cat.value, rp=c==='r';
    var D=rp?1000:450, S=rp?150:100, I=S/2;
    $('c-goal').textContent=rp?'Goal: independent practice (1,000 DCC + 150 supervision hours)':(c==='s'?'Goal: the hours needed to become a full RP (450 DCC + 100 supervision)':'Goal: transfer to full RP (450 DCC + 100 supervision hours)');
    var d=num('c-dcc'),s=num('c-cs'),ind=Math.min(num('c-ind'),s),wk=Math.max(1,num('c-wk'));
    bar('c-dcc',d,D);bar('c-cs',s,S);bar('c-ind',ind,I);
    var dLeft=Math.max(0,D-d), sLeft=Math.max(0,S-s), iLeft=Math.max(0,I-ind);
    var wD=Math.ceil(dLeft/wk);
    var perWk=rp?0.5:1, wS=Math.ceil(sLeft/perWk);
    var weeks=Math.max(wD,wS), months=Math.max(0,Math.round(weeks/4.33));
    $('c-big').textContent=(dLeft===0&&sLeft===0&&iLeft===0)?'You may have met the hour targets. Time to check your paperwork!':'About '+months+' month'+(months===1?'':'s')+' to go';
    var li=[];
    li.push(dLeft?dLeft+' more client hours (about '+wD+' weeks at '+wk+' sessions a week)':'Client hours: target reached');
    li.push(sLeft?sLeft+' more supervision hours; CRPO recommends meeting about '+(rp?'one hour every two weeks':'one hour a week'):'Supervision hours: target reached');
    if(iLeft) li.push('At least '+iLeft+' of those must be individual or dyadic. Every hour with me is individual, so it counts.');
    if(c==='q') li.push('Remember: Qualifying registrants have up to 5 years from registration to meet all requirements, including the exam.');
    if(c==='s') li.push('Check your program\'s rules before arranging outside supervision. To perform the controlled act as a student, your supervisor must be an RP who meets CRPO\'s criteria.');
    $('c-list').innerHTML=li.map(function(t){return '<li>'+t.replace(/[<>&]/g,'')+'</li>'}).join('');
    var label={q:'RP (Qualifying)',s:'Student',r:'RP (pre-independent practice)'}[c];
    $('c-mail').href='mailto:smartpsychotherapyclinic@gmail.com?subject='+encodeURIComponent('Clinical supervision inquiry')+'&body='+encodeURIComponent('Hi Shahrzad,\n\nI\'m interested in clinical supervision.\nCategory: '+label+'\nDCC hours: '+Math.round(d)+'\nSupervision hours: '+Math.round(s)+' ('+Math.round(ind)+' individual/dyadic)\nWhere I see clients: \n\nThank you!');
  }
  ['c-cat','c-dcc','c-cs','c-ind','c-wk'].forEach(function(id){$(id).addEventListener('input',run);$(id).addEventListener('change',run)});
  run();
})();

/* sticky "book a free call" button on phones */
(function(){
  if (/\/(contact|thank-you)\//.test(location.pathname)) return;
  var home = document.querySelector('.brand'); if (!home) return;
  var base = home.getAttribute('href').replace(/index\.html$/, '');
  var fa = document.documentElement.lang === 'fa';
  var a = document.createElement('a');
  a.className = 'sticky-book';
  a.href = base + 'contact/index.html#book';
  a.textContent = fa ? 'رزرو تماس رایگان ۱۵ دقیقه‌ای' : 'Book a free 15-min call';
  document.body.appendChild(a);
})();
