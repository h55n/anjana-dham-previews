(function(){
var STR={"hi":{"copied":"कॉपी हो गया","thanks":"धन्यवाद।","needName":"कृपया नाम लिखें।","badMobile":"10 अंक का सही मोबाइल नंबर लिखें।","needMsg":"कृपया अपना सवाल लिखें।","needOk":"आगे बढ़ने के लिए सहमति दें।","fixFields":"कृपया ऊपर के लाल निशान वाले खाने ठीक करें।","joinIntro":"नमस्ते, मैं ट्रस्ट की सदस्यता में रुचि रखता/रखती हूँ।","lName":"नाम: ","lFather":"पिता/पति: ","lMobile":"मोबाइल: ","lAddr":"पता: ","lNote":"संदेश: ","enqIntro":"नमस्ते, मेरा एक सवाल है।","lTopic":"विषय: ","ready":"आपका संदेश तैयार है। WhatsApp खुलेगा, वहाँ \"भेजें\" दबाएँ। अगर न खुले तो नीचे का बटन दबाएँ।","open":"WhatsApp खोलें"},"en":{"copied":"Copied","thanks":"Thank you.","needName":"Please enter your name.","badMobile":"Enter a valid 10-digit mobile number.","needMsg":"Please write your question.","needOk":"Please tick to continue.","fixFields":"Please fix the fields marked above.","joinIntro":"Hello, I am interested in trust membership.","lName":"Name: ","lFather":"Father/husband: ","lMobile":"Mobile: ","lAddr":"Address: ","lNote":"Note: ","enqIntro":"Hello, I have a question.","lTopic":"Topic: ","ready":"Your message is ready. WhatsApp will open; tap Send there. If it does not open, use the button below.","open":"Open WhatsApp"},"mr":{"copied":"कॉपी झाले","thanks":"धन्यवाद.","needName":"कृपया नाव लिहा.","badMobile":"१० अंकी बरोबर मोबाइल क्रमांक लिहा.","needMsg":"कृपया तुमचा प्रश्न लिहा.","needOk":"पुढे जाण्यासाठी संमती द्या.","fixFields":"कृपया वर लाल रंगात दाखवलेले रकाने दुरुस्त करा.","joinIntro":"नमस्कार, मला ट्रस्टच्या सदस्यत्वात रस आहे.","lName":"नाव: ","lFather":"वडील/पती: ","lMobile":"मोबाइल: ","lAddr":"पत्ता: ","lNote":"संदेश: ","enqIntro":"नमस्कार, मला एक प्रश्न आहे.","lTopic":"विषय: ","ready":"तुमचा संदेश तयार आहे. WhatsApp उघडेल, तिथे \"पाठवा\" दाबा. न उघडल्यास खालील बटण दाबा.","open":"WhatsApp उघडा"},"kn":{"copied":"ನಕಲಿಸಲಾಗಿದೆ","thanks":"ಧನ್ಯವಾದಗಳು.","needName":"ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ.","badMobile":"ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.","needMsg":"ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ.","needOk":"ಮುಂದುವರಿಯಲು ಸಮ್ಮತಿ ನೀಡಿ.","fixFields":"ದಯವಿಟ್ಟು ಮೇಲೆ ಕೆಂಪು ಗುರುತಿಸಿದ ಕ್ಷೇತ್ರಗಳನ್ನು ಸರಿಪಡಿಸಿ.","joinIntro":"ನಮಸ್ಕಾರ, ನನಗೆ ಟ್ರಸ್ಟ್ ಸದಸ್ಯತ್ವದಲ್ಲಿ ಆಸಕ್ತಿ ಇದೆ.","lName":"ಹೆಸರು: ","lFather":"ತಂದೆ/ಪತಿ: ","lMobile":"ಮೊಬೈಲ್: ","lAddr":"ವಿಳಾಸ: ","lNote":"ಸಂದೇಶ: ","enqIntro":"ನಮಸ್ಕಾರ, ನನಗೆ ಒಂದು ಪ್ರಶ್ನೆ ಇದೆ.","lTopic":"ವಿಷಯ: ","ready":"ನಿಮ್ಮ ಸಂದೇಶ ಸಿದ್ಧವಾಗಿದೆ. WhatsApp ತೆರೆಯುತ್ತದೆ, ಅಲ್ಲಿ \"ಕಳುಹಿಸಿ\" ಒತ್ತಿ. ತೆರೆಯದಿದ್ದರೆ ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ.","open":"WhatsApp ತೆರೆಯಿರಿ"}};var d=document,LG=d.documentElement.lang||'hi',H=LG==='hi',S=STR[LG]||STR.hi;
var chips=d.querySelectorAll('.chip'),items=d.querySelectorAll('.gal figure');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;items.forEach(function(i){i.hidden=!(f==='all'||i.dataset.cat===f)})})});
var url=location.href.split('#')[0],title=d.title;
function share(){if(navigator.share){navigator.share({title:title,url:url}).catch(function(){})}else{window.open('https://wa.me/?text='+encodeURIComponent(title+' '+url),'_blank','noopener')}}
['share','share2'].forEach(function(id){var b=d.getElementById(id);if(b)b.addEventListener('click',share)});
var cp=d.getElementById('copy');if(cp)cp.addEventListener('click',function(){var o=function(){cp.textContent=S.copied};if(navigator.clipboard){navigator.clipboard.writeText(url).then(o)}else{o()}});
if('serviceWorker' in navigator&&location.protocol==='https:'&&window.__sw){navigator.serviceWorker.register(window.__sw).catch(function(){})}
/* scroll reveals */
var rv=d.querySelectorAll('section h2,section .lab,.katha-t p,.two>div,.three .card,.step,.fest div,.tl,.tl li,.idol,.cg figure,.band,.vgrid>div,details.q,.gal figure,.fsec');
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
rv.forEach(function(el,i){if(el.closest('.hero'))return;el.classList.add('rv');if(i%3===1)el.classList.add('d1');if(i%3===2)el.classList.add('d2');io.observe(el)})}
else{rv.forEach(function(el){el.classList.add('in')})}
/* language switch fade */
d.querySelectorAll('.langm a,a.lsw').forEach(function(a){a.addEventListener('click',function(e){if(reduce||e.metaKey||e.ctrlKey)return;e.preventDefault();d.body.classList.add('leave');var h=a.href;setTimeout(function(){location.href=h},200)})});
window.addEventListener('pageshow',function(){d.body.classList.remove('leave')});
/* lightbox */
var lb=d.getElementById('lb');
if(lb){var li=lb.querySelector('img'),cap=lb.querySelector('.cap'),links=[].slice.call(d.querySelectorAll('.gal figure a')),cur=0,last=null;
function vis(){return links.filter(function(a){return !a.parentNode.hidden})}
function show(n){var v=vis();if(!v.length)return;cur=(n+v.length)%v.length;var a=v[cur];li.style.opacity=0;li.onload=function(){li.style.opacity=1};li.src=a.getAttribute('href');var im=a.querySelector('img');li.alt=im?im.alt:'';cap.textContent=li.alt}
function open(a){last=a;lb.classList.add('open');d.body.style.overflow='hidden';show(vis().indexOf(a));lb.querySelector('.x').focus()}
function close(){lb.classList.remove('open');d.body.style.overflow='';if(last)last.focus()}
links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(a)})});
lb.querySelector('.x').addEventListener('click',close);lb.querySelector('.pv').addEventListener('click',function(){show(cur-1)});lb.querySelector('.nx').addEventListener('click',function(){show(cur+1)});
lb.addEventListener('click',function(e){if(e.target===lb)close()});
d.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>45)show(cur+(dx<0?1:-1));sx=null},{passive:true})}
/* forms: validate, then prepare a WhatsApp message (nothing is stored) */
var T=window.__T;
d.querySelectorAll('form.form').forEach(function(f){
 var kind=f.dataset.kind,msg=f.querySelector('.fmsg');
 function err(el,t){var e=d.getElementById(el.id+'-e');if(e)e.textContent=t||'';if(t)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid')}
 f.addEventListener('submit',function(ev){ev.preventDefault();msg.className='fmsg';msg.textContent='';
  var v=function(n){var e=f.elements[n];return e?e.value.trim():''};
  if(v('website')){msg.className='fmsg ok';msg.textContent=S.thanks;return}
  var bad=0,first=null;
  function need(n,t){var el=f.elements[n];if(!el)return;if(!el.value.trim()){err(el,t);bad++;first=first||el}else err(el,'')}
  need('name',S.needName);
  var m=f.elements.mobile;if(m){var mv=m.value.replace(/\D/g,'');if(!/^[6-9]\d{9}$/.test(mv)){err(m,S.badMobile);bad++;first=first||m}else err(m,'')}
  if(kind==='enq')need('message',S.needMsg);
  if(kind==='join'&&f.elements.ok&&!f.elements.ok.checked){var oe=d.getElementById('j-ok-e');oe.textContent=S.needOk;bad++;first=first||f.elements.ok}else if(kind==='join'){d.getElementById('j-ok-e').textContent=''}
  if(bad){msg.className='fmsg bad';msg.textContent=S.fixFields;if(first)first.focus();return}
  var L=[];
  if(kind==='join'){L=[S.joinIntro,S.lName+v('name')];if(v('father'))L.push(S.lFather+v('father'));L.push(S.lMobile+m.value.replace(/\D/g,''));if(v('address'))L.push(S.lAddr+v('address'));if(v('note'))L.push(S.lNote+v('note'))}
  else{L=[S.enqIntro,S.lName+v('name'),S.lMobile+m.value.replace(/\D/g,''),S.lTopic+v('topic'),v('message')]}
  var text=L.join('\n'),link='https://wa.me/'+T+'?text='+encodeURIComponent(text);
  msg.className='fmsg ok';msg.innerHTML='';
  var p=d.createElement('span');p.textContent=S.ready;
  var a=d.createElement('a');a.href=link;a.target='_blank';a.rel='noopener';a.className='btn r';a.style.marginTop='10px';a.textContent=S.open;
  msg.appendChild(p);msg.appendChild(d.createElement('br'));msg.appendChild(a);
  window.open(link,'_blank','noopener');f.reset()});
});

/* v10: smooth scroll (Lenis), active nav, hero pan, image fade-in */
var lenis=null;
if(window.Lenis&&!reduce){try{lenis=new Lenis({duration:1.15,smoothWheel:true});var raf=function(t){lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}catch(e){lenis=null}}
d.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(!id||id.length<2)return;var t=d.querySelector(id);if(!t)return;var m=a.closest('details.menu');if(m)m.open=false;e.preventDefault();if(lenis)lenis.scrollTo(t,{offset:-64});else t.scrollIntoView({behavior:reduce?'auto':'smooth'});if(history.replaceState)history.replaceState(null,'',id)})});
if(lb&&lenis){new MutationObserver(function(){if(lb.classList.contains('open'))lenis.stop();else lenis.start()}).observe(lb,{attributes:true,attributeFilter:['class']})}
var navlinks=[].slice.call(d.querySelectorAll('.top nav a[href^="#"]'));
if('IntersectionObserver' in window&&navlinks.length){var nio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)navlinks.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+en.target.id)})})},{rootMargin:'-40% 0px -55% 0px'});navlinks.forEach(function(a){var s2=d.querySelector(a.getAttribute('href'));if(s2)nio.observe(s2)})}
var him=d.querySelector('.hero>img'),wide=matchMedia('(min-width:901px)'),himY=35;
if(him&&!reduce){try{var cs=getComputedStyle(him).objectPosition.split(' ');if(cs[1])himY=parseFloat(cs[1])||himY}catch(e){}
 var pt=false;var pan=function(){pt=false;var y=window.scrollY||0;if(y<innerHeight*1.1&&wide.matches){him.style.objectPosition='50% '+Math.min(100,Math.max(0,himY+y*0.03))+'%'}else if(!wide.matches){him.style.objectPosition=''}};addEventListener('scroll',function(){if(!pt){pt=true;requestAnimationFrame(pan)}},{passive:true})}
})();
