(function(){function n(s){return parseFloat(String(s).replace(/[^0-9.\-]/g,''))||0}
function run(){document.querySelectorAll('.att-stm .att-stmsum').forEach(function(bar){var a=bar.children[1];if(a){var v=n((a.querySelector('b')||{}).textContent);a.classList.toggle('has-abs',v>0)}});
document.querySelectorAll('.att-stm .att-table tfoot td:nth-child(8)').forEach(function(td){if(td.querySelector('.t-abs'))return;var m=td.textContent.match(/^(.*?)(\u063a\u064a\u0627\u0628\s*)(\d+(?:\.\d+)?)(.*)$/);if(!m)return;var s=document.createElement('span');s.className='t-abs'+(n(m[3])>0?' has-abs':'');s.textContent=m[2]+m[3];td.textContent='';td.appendChild(document.createTextNode(m[1]));td.appendChild(s);if(m[4])td.appendChild(document.createTextNode(m[4]))})}
var busy=0;new MutationObserver(function(){if(busy)return;busy=1;setTimeout(function(){try{run()}catch(e){}busy=0},50)}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});run()})();
;
/* gen23: return to the same employee row after closing a detail/edit/payslip/statement */
(function(){
var OPEN=/(\u0627\u0644\u0645\u0644\u0641|\u062a\u0639\u062f\u064a\u0644|\u0642\u0633\u064a\u0645\u0629|\u0628\u064a\u0627\u0646|\u0627\u0644\u0643\u0634\u0641|\u0639\u0631\u0636|\u062a\u0641\u0627\u0635\u064a\u0644|\u0641\u062a\u062d)/;
var CLOSE=/^(\u0625\u063a\u0644\u0627\u0642|\u0625\u062e\u0641\u0627\u0621|\u0625\u0644\u063a\u0627\u0621|\u062d\u0641\u0638|\u0631\u062c\u0648\u0639|\u062a\u0645|\u2715|\u00d7|\u2716|\u2715 \u0625\u063a\u0644\u0627\u0642)$/;
var S=null;
function keyOf(c){return (c.innerText||'').split('\n')[0].trim()}
function cards(){return Array.prototype.slice.call(document.querySelectorAll('.att-card'))}
function label(b){return (b.innerText||b.textContent||'').trim()}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('button');if(!b||b.closest('#xm-perf .pf-row'))return;var t=label(b);
 var c=b.closest('.att-card');
 if(CLOSE.test(t)){ if(!S||Date.now()-S.t>1800000){return} var s=S;S=null;restore(s);return }
 if(!S&&OPEN.test(t)){
   var k=c?keyOf(c):'';var nth=0;
   if(c){var all=cards().filter(function(x){return keyOf(x)===k});nth=all.indexOf(c)}
   S={t:Date.now(),y:window.pageYOffset,key:k,nth:nth,top:c?c.getBoundingClientRect().top:null,tab:curTab()};
 }
},true);
function curTab(){var a=document.querySelector('.att-tabs .att-seg.is-on,[aria-current="page"]');return a?label(a):''}
function restore(s){
 var tries=[40,150,350,700,1100],i=0;
 function go(){
  if(document.activeElement&&document.activeElement.closest('.pf-crit-edit input,#xm-perfd .pf-note-in'))return;
  var c=null;
  if(s.key){var all=cards().filter(function(x){return keyOf(x)===s.key});c=all[s.nth]||all[0]||null}
  if(c&&s.top!=null){var d=c.getBoundingClientRect().top-s.top;if(Math.abs(d)>1)window.scrollBy(0,d)}
  else if(!c){window.scrollTo(0,s.y)}
  if(++i<tries.length)setTimeout(go,tries[i]-tries[i-1]);
 }
 setTimeout(go,tries[0]);
}
})();
;
/* gen24: tap the month label to jump to any month */
(function(){
var MN=['\u064a\u0646\u0627\u064a\u0631','\u0641\u0628\u0631\u0627\u064a\u0631','\u0645\u0627\u0631\u0633','\u0623\u0628\u0631\u064a\u0644','\u0645\u0627\u064a\u0648','\u064a\u0648\u0646\u064a\u0648','\u064a\u0648\u0644\u064a\u0648','\u0623\u063a\u0633\u0637\u0633','\u0633\u0628\u062a\u0645\u0628\u0631','\u0623\u0643\u062a\u0648\u0628\u0631','\u0646\u0648\u0641\u0645\u0628\u0631','\u062f\u064a\u0633\u0645\u0628\u0631'];
var RE=/^(\d{4})-(\d{2})$/;
function bars(){return Array.prototype.slice.call(document.querySelectorAll('.att-datebar')).filter(function(b){var s=b.querySelector('.att-date strong');return s&&RE.test(s.textContent.trim())})}
function cur(){var b=bars()[0];if(!b)return null;var m=RE.exec(b.querySelector('.att-date strong').textContent.trim());return {y:+m[1],m:+m[2]}}
function mark(){bars().forEach(function(b){var d=b.querySelector('.att-date');if(d&&!d.classList.contains('mp-tap')){d.classList.add('mp-tap');d.setAttribute('role','button')}})}
new MutationObserver(function(){mark()}).observe(document.documentElement,{childList:true,subtree:true});mark();
var sel=null,viewY=0;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function close(){var o=document.getElementById('mp-back');if(o)o.remove()}
function open(){
 var c=cur();if(!c)return;close();sel=c;viewY=c.y;
 var now=new Date();var nowY=now.getFullYear(),nowM=now.getMonth()+1;
 var back=el('div');back.id='mp-back';var sheet=el('div');sheet.id='mp-sheet';sheet.setAttribute('role','dialog');
 var head=el('div');head.id='mp-head';
 var prev=el('button','mp-nav','\u2192');prev.type='button';prev.setAttribute('aria-label','\u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629');
 var next=el('button','mp-nav','\u2190');next.type='button';next.setAttribute('aria-label','\u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629');
 var yr=el('div',null,String(viewY));yr.id='mp-year';
 head.appendChild(prev);head.appendChild(yr);head.appendChild(next);
 var grid=el('div');grid.id='mp-grid';
 function draw(){yr.textContent=viewY;grid.textContent='';
  for(var i=1;i<=12;i++){(function(i){var b=el('button','mp-m');b.type='button';
   b.appendChild(document.createTextNode(MN[i-1]));var s=el('small',null,(i<10?'0':'')+i+'/'+viewY);b.appendChild(s);
   if(viewY===nowY&&i===nowM)b.classList.add('is-now');
   if(viewY===sel.y&&i===sel.m)b.classList.add('is-sel');
   b.onclick=function(){close();goTo(viewY,i)};grid.appendChild(b)})(i)}}
 prev.onclick=function(){viewY--;draw()};next.onclick=function(){viewY++;draw()};
 var foot=el('div');foot.id='mp-foot';
 var today=el('button',null,'\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631');today.id='mp-today';today.type='button';today.onclick=function(){close();goTo(nowY,nowM)};
 var cl=el('button',null,'\u0625\u063a\u0644\u0627\u0642');cl.id='mp-close';cl.type='button';cl.onclick=close;
 foot.appendChild(today);foot.appendChild(cl);
 sheet.appendChild(head);sheet.appendChild(grid);sheet.appendChild(foot);back.appendChild(sheet);
 back.addEventListener('click',function(e){if(e.target===back)close()});
 document.body.appendChild(back);draw();
}
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
document.addEventListener('click',function(e){var d=e.target.closest&&e.target.closest('.att-date.mp-tap');if(d)open()});
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
async function goTo(y,m){
 var guard=0;
 while(guard++<600){var c=cur();if(!c)return;var diff=(y-c.y)*12+(m-c.m);if(!diff)return;
  var b=bars()[0];var btns=b.querySelectorAll('button');var btn=diff<0?btns[0]:btns[btns.length-1];
  var before=c.y+'-'+c.m;btn.click();
  var t=0;while(t<40){await sleep(15);t++;var n=cur();if(n&&(n.y+'-'+n.m)!==before)break}
 }
}
})();
;
/* gen25: device-local login, roles and permissions (overlay layer; the app code is untouched) */
(function(){
'use strict';
var KEY='attauth:v1',SKEY='attauth:sess',IDLE=60*60*1000;
var PERMS=[['attendance','تسجيل الحضور'],['employees','عرض الموظفين'],['empEdit','إضافة وتعديل الموظفين'],['payroll','الرواتب وملف الموظف المالي'],['finance','المالية'],['advances','السلف'],['reports','التقارير'],['home','الرئيسية'],['settings','الإعدادات'],['myfin','أموالي (عرض)'],['myfinEdit','أموالي (تعديل)']];
var TABS={'الرئيسية':'home','الحضور':'attendance','الرواتب':'payroll','المالية':'finance','السلف':'advances','الموظفون':'employees','التقارير':'reports','الإعدادات':'settings','أموالي':'myfin'};
var DEFP={attendance:true,employees:true,empEdit:false,payroll:false,finance:false,advances:false,reports:false,home:false,settings:false,myfin:false,myfinEdit:false};
var NOTE='هذا قفل محلي على هذا الجهاز فقط، وليس أمانًا على مستوى السيرفر. البيانات نفسها محفوظة في المتصفح بدون تشفير، ومن يملك الجهاز أو كود النسخة الاحتياطية يستطيع الوصول إليها.';
var me=null,idleT=null;
/* ---------- storage ---------- */
function load(){try{var a=JSON.parse(localStorage.getItem(KEY));if(a&&a.users)return a}catch(e){}return {v:1,users:[],rec:null,fail:{n:0,until:0}}}
function save(a){localStorage.setItem(KEY,JSON.stringify(a))}
/* ---------- crypto ---------- */
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
function rnd(n){var a=new Uint8Array(n);(window.crypto||window.msCrypto).getRandomValues(a);return a}
function utf8(s){return new TextEncoder().encode(s)}
function sha256js(bytes){
 var K=[],i,j,p=2;function pr(n){for(var d=2;d*d<=n;d++)if(n%d===0)return 0;return 1}
 var H=[],c=0;for(p=2;c<64;p++)if(pr(p)){if(c<8)H[c]=(Math.pow(p,.5)*4294967296)|0;K[c]=(Math.pow(p,1/3)*4294967296)|0;c++}
 var l=bytes.length,w=[],nb=((l+8)>>6)+1,m=new Uint8Array(nb*64);m.set(bytes);m[l]=128;var bl=l*8;m[nb*64-4]=bl>>>24;m[nb*64-3]=bl>>>16;m[nb*64-2]=bl>>>8;m[nb*64-1]=bl;
 for(i=0;i<nb;i++){for(j=0;j<16;j++)w[j]=(m[i*64+j*4]<<24)|(m[i*64+j*4+1]<<16)|(m[i*64+j*4+2]<<8)|m[i*64+j*4+3];
  for(j=16;j<64;j++){var a0=w[j-15],a1=w[j-2];w[j]=(w[j-16]+(((a0>>>7)|(a0<<25))^((a0>>>18)|(a0<<14))^(a0>>>3))+w[j-7]+(((a1>>>17)|(a1<<15))^((a1>>>19)|(a1<<13))^(a1>>>10)))|0}
  var h=H.slice(),a=h[0],b=h[1],cc=h[2],d=h[3],e=h[4],f=h[5],g=h[6],hh=h[7];
  for(j=0;j<64;j++){var t1=(hh+(((e>>>6)|(e<<26))^((e>>>11)|(e<<21))^((e>>>25)|(e<<7)))+((e&f)^(~e&g))+K[j]+w[j])|0;var t2=((((a>>>2)|(a<<30))^((a>>>13)|(a<<19))^((a>>>22)|(a<<10)))+((a&b)^(a&cc)^(b&cc)))|0;hh=g;g=f;f=e;e=(d+t1)|0;d=cc;cc=b;b=a;a=(t1+t2)|0}
  H[0]=(H[0]+a)|0;H[1]=(H[1]+b)|0;H[2]=(H[2]+cc)|0;H[3]=(H[3]+d)|0;H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+hh)|0}
 var o=new Uint8Array(32);for(i=0;i<8;i++){o[i*4]=H[i]>>>24;o[i*4+1]=H[i]>>>16;o[i*4+2]=H[i]>>>8;o[i*4+3]=H[i]}return o}
async function hashPw(pw,saltHex,algo,iters){
 var salt=new Uint8Array(saltHex.match(/../g).map(function(x){return parseInt(x,16)}));
 if(algo==='pbkdf2'){
  if(!(window.crypto&&crypto.subtle))return null;
  var k=await crypto.subtle.importKey('raw',utf8(pw),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:salt,iterations:iters,hash:'SHA-256'},k,256))}
 var cur=sha256js(new Uint8Array(Array.prototype.slice.call(salt).concat(Array.prototype.slice.call(utf8(pw)))));
 for(var i=0;i<iters;i++)cur=sha256js(cur);return hex(cur)}
async function mkCred(pw){var s=hex(rnd(16)),al=(window.crypto&&crypto.subtle)?'pbkdf2':'sha256js',it=al==='pbkdf2'?150000:3000;return {salt:s,algo:al,iters:it,hash:await hashPw(pw,s,al,it)}}
async function chk(pw,c){if(!c||!c.hash)return false;var T=[[c.algo||'pbkdf2',c.iters||(c.algo==='sha256js'?3000:150000)]];T.push(c.algo==='sha256js'?['pbkdf2',150000]:['sha256js',3000]);for(var t=0;t<T.length;t++){var h=null;try{h=await hashPw(pw,c.salt,T[t][0],T[t][1])}catch(e){h=null}if(!h||h.length!==c.hash.length)continue;var r=0;for(var i=0;i<h.length;i++)r|=h.charCodeAt(i)^c.hash.charCodeAt(i);if(r===0)return true}return false}
function newRecCode(){var al='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',b=rnd(16),s='';for(var i=0;i<16;i++){s+=al[b[i]%al.length];if(i%4===3&&i<15)s+='-'}return s}
function normRec(s){return String(s).toUpperCase().replace(/[^A-Z0-9]/g,'')}
function normU(s){return String(s==null?'':s).replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff\u061c]/g,'').replace(/\u00a0/g,' ').replace(/\u0640/g,'').replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627').replace(/\u0629/g,'\u0647').replace(/\u0649/g,'\u064a').replace(/\s+/g,' ').trim().toLowerCase()}
function findUser(a,val){var q=normU(val);if(!q)return null;var L=(a&&a.users)||[];for(var i=0;i<L.length;i++){var x=L[i];if(!x)continue;if(normU(x.u)===q||normU(x.email)===q||normU(x.e)===q)return x}return null}
function maskHint(x){var out=[];if(!x)return out;var s=String(x.u||''),em=String(x.email||x.e||'');if(s&&s.indexOf('@')>0)em=em||s;if(s&&s.indexOf('@')<0){var hd=s.slice(0,3),n=s.length;out.push('الاسم المحفوظ: '+hd+new Array(Math.max(0,n-hd.length)+1).join('•')+' ('+n+' حرف)')}if(em&&em.indexOf('@')>0){var pp=em.split('@'),l=pp[0];out.push('الإيميل: '+l.slice(0,2)+new Array(Math.max(0,l.length-2)+1).join('•')+'@'+pp[1])}return out}
/* ---------- dom helpers ---------- */
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(txt,cls,fn){var b=h('button','mp-b '+(cls||''),txt);b.type='button';if(fn)b.onclick=fn;return b}
function field(label,type,val,ac){var w=h('label','mp-f');w.appendChild(h('span',null,label));var i=h('input');i.type=type||'text';if(val)i.value=val;i.autocomplete=ac||'off';i.setAttribute('autocapitalize','none');i.spellcheck=false;w.appendChild(i);w.input=i;return w}
function clear(e){while(e.firstChild)e.removeChild(e.firstChild)}
/* ---------- lock screen ---------- */
var lock;
function ensureLock(){if(lock&&document.body.contains(lock))return;lock=h('div');lock.id='mp-lock';document.body.appendChild(lock)}
function lockShell(sub){ensureLock();clear(lock);var card=h('div','mp-card');var top=h('div','mp-top');top.appendChild(h('strong',null,'مساعد الحضور والرواتب'));top.appendChild(h('span',null,sub||''));card.appendChild(top);var body=h('div','mp-body');card.appendChild(body);lock.appendChild(card);return body}
function noteBox(){return h('div','mp-note',NOTE)}
function msg(){var m=h('div','mp-msg');m.setAttribute('role','alert');return m}
function setBusy(b,on){b.disabled=on;b.style.opacity=on?'.6':'1'}
function throttleLeft(a){return Math.max(0,Math.ceil(((a.fail&&a.fail.until)||0)-Date.now())/1000)}
function bumpFail(a){a.fail=a.fail||{n:0,until:0};a.fail.n++;if(a.fail.n>=5){a.fail.until=Date.now()+Math.min(600,30*Math.pow(2,a.fail.n-5))*1000}save(a)}
function okFail(a){a.fail={n:0,until:0};save(a)}
/* v8-5-21: a cleared browser must never trap a returning cloud user in first-run */
function cloudRescue(){
 try{sessionStorage.setItem('attauth:cloud','1')}catch(e){}
 if(lock){try{lock.remove()}catch(e){}lock=null}
 try{document.documentElement.classList.remove('att-locked')}catch(e){}
 var b=document.getElementById('mp-bar');if(b)b.style.display='none';
 var g=document.getElementById('mp-gate');if(g)g.hidden=false;
}
window.__mpCloudRescue=cloudRescue;
window.__mpBootFromCloud=async function(email,pw){
 try{
  if(!email||!pw)return false;
  var a=load();if(a.users&&a.users.length)return false;
  var c=await mkCred(String(pw)),code=newRecCode(),rc=await mkCred(normRec(code));
  a.users=[{id:'u'+Date.now().toString(36),u:String(email),role:'admin',active:true,perms:{},cred:c,created:Date.now()}];
  a.rec=rc;save(a);
  try{sessionStorage.removeItem('attauth:cloud')}catch(e){}
  cloudRescue();
  try{start(a.users[0])}catch(e){}
  window.__mpCloudCode=code;
  return true;
 }catch(e){return false}
};
function showSetup(){
 var b=lockShell('أول تشغيل: أنشئ حساب المدير');
 b.appendChild(h('p','mp-p','لا يوجد حساب بعد. اختر اسم مستخدم وكلمة مرور للمدير. المدير يفتح كل شيء ويضيف المساعدين.'));
 var u=field('اسم المستخدم (المدير)','text','','username'),p1=field('كلمة المرور (6 أحرف على الأقل)','password','','new-password'),p2=field('أعد كتابة كلمة المرور','password','','new-password'),m=msg();
 var go=btn('إنشاء حساب المدير','primary');
 go.onclick=async function(){m.textContent='';var un=u.input.value.trim();if(un.length<3){m.textContent='اسم المستخدم 3 أحرف على الأقل.';return}if(p1.input.value.length<6){m.textContent='كلمة المرور 6 أحرف على الأقل.';return}if(p1.input.value!==p2.input.value){m.textContent='كلمتا المرور غير متطابقتين.';return}
  setBusy(go,true);try{var a=load(),c=await mkCred(p1.input.value),code=newRecCode(),rc=await mkCred(normRec(code));
   a.users=[{id:'u'+Date.now().toString(36),u:un,role:'admin',active:true,perms:{},cred:c,created:Date.now()}];a.rec=rc;save(a);showRecCode(code,a.users[0])}catch(e){m.textContent='تعذّر الإنشاء: '+e.message}setBusy(go,false)};
 [u,p1,p2].forEach(function(f){b.appendChild(f)});b.appendChild(m);b.appendChild(go);b.appendChild(btn('عندي حساب وبيانات سابقة على السيرفر — الدخول بحساب السحابة','',function(){cloudRescue()}));b.appendChild(noteBox());u.input.focus()}
function showRecCode(code,user,afterMsg){
 var b=lockShell('كود الاسترداد');
 b.appendChild(h('p','mp-p',(afterMsg||'تم إنشاء حساب المدير.')+' احفظ كود الاسترداد هذا الآن في مكان آمن (صورة أو ورقة). يُعرض مرة واحدة فقط، وبه تستطيع إعادة ضبط كلمة مرور المدير لو نسيتها دون فقد أي بيانات.'));
 b.appendChild(h('div','mp-code',code));
 var cp=btn('نسخ الكود','',function(){try{navigator.clipboard.writeText(code);cp.textContent='تم النسخ ✓'}catch(e){}});b.appendChild(cp);
 var cb=h('label','mp-chk');var ck=h('input');ck.type='checkbox';cb.appendChild(ck);cb.appendChild(h('span',null,'حفظت الكود'));b.appendChild(cb);
 b.appendChild(h('div','mp-note mp-warn','تنبيه: أي شخص معه هذا الكود أو كود النسخة الاحتياطية يستطيع إعادة ضبط كلمة مرور المدير. لا تشاركه.'));
 var go=btn('متابعة','primary');go.disabled=true;ck.onchange=function(){go.disabled=!ck.checked};go.onclick=function(){start(user)};b.appendChild(go)}
function showLogin(info){
 var a=load();if(!a.users.length){showSetup();return}
 try{document.documentElement.classList.remove('mpg-pending')}catch(e){}
 var b=lockShell('تسجيل الدخول');
 try{var _lk=document.getElementById('mp-lock');if(_lk)_lk.style.zIndex='2147483600'}catch(e){}
 var u=field('اسم المستخدم','text','','username'),p=field('كلمة المرور','password','','current-password'),m=msg();if(info){m.textContent=info;m.className+=' ok'}
 var go=btn('دخول','primary');
 function busyLbl(b,on){if(!b)return;try{if(on){b.setAttribute('data-lb',b.textContent);b.textContent='جارٍ التحقق...'}else{var t=b.getAttribute('data-lb');if(t!=null){b.textContent=t;b.removeAttribute('data-lb')}}}catch(e){}}
 async function doLogin(){
  m.className='mp-msg';m.textContent='';
  try{
   var a=load(),w=throttleLeft(a);if(w>0){m.textContent='محاولات كثيرة خاطئة. انتظر '+Math.ceil(w)+' ثانية.';return}
   var us=findUser(a,u.input.value);
   setBusy(go,true);busyLbl(go,true);
   var ok=false;
   try{var cred=us?us.cred:(a.users&&a.users[0]?a.users[0].cred:null);ok=cred?await chk(p.input.value,cred):false}catch(e1){ok=false}
   setBusy(go,false);busyLbl(go,false);
   if(!ok){m.textContent='اسم المستخدم أو كلمة المرور غير صحيحة. جرّب الاسم كما هو أو الإيميل المسجَّل، وتأكد من المسافات.';try{bumpFail(a)}catch(e2){}return}
   if(!us){m.textContent='مش لاقي الحساب ده على الجهاز. جرّب الإيميل المسجَّل، أو استخدم استرداد كلمة مرور المدير.';return}
   if(!us.active){m.textContent='هذا الحساب موقوف. تواصل مع المدير.';return}
   try{okFail(a)}catch(e3){}
   if(!_roleDayToday()){return vChooseLocal(us)}
   start(us)
  }catch(er){
   try{setBusy(go,false);busyLbl(go,false)}catch(e4){}
   var em2=String((er&&er.message)||'');
   m.textContent=/quota|exceeded/i.test(em2)
    ?'ذاكرة المتصفح مليانة فمش قادر أدخل. افتح التطبيق في نافذة عادية (مش تصفح متخفي) أو امسح بيانات قديمة وجرّب تاني.'
    :'حصل خطأ غير متوقع أثناء الدخول. اعمل تحديث للصفحة (Ctrl+F5) وجرّب تاني.'+(em2?' ('+em2.slice(0,120)+')':'');
  }
 }
 go.onclick=doLogin;p.input.onkeydown=function(e){if(e.key==='Enter')doLogin()};u.input.onkeydown=function(e){if(e.key==='Enter')p.input.focus()};
 b.appendChild(u);try{var a0=load(),lst=null;try{lst=JSON.parse(localStorage.getItem('attauth:last')||'null')}catch(e){}var ad=null;if(lst&&lst.id!=null)ad=(a0.users||[]).filter(function(x){return x.id===lst.id})[0]||null;if(!ad)ad=(a0.users||[]).filter(function(x){return x.role==='admin'})[0];var hl=maskHint(ad);if(hl.length){var hintEl=h('div','mp-sub');hintEl.setAttribute('data-login-hint','1');hl.forEach(function(L){hintEl.appendChild(h('div',null,L))});b.appendChild(hintEl)}}catch(e){}b.appendChild(p);b.appendChild(m);b.appendChild(go);
 var fg=btn('نسيت كلمة مرور المدير؟','link',function(){showRecover()});b.appendChild(fg);
 b.appendChild(noteBox());u.input.focus()}
function _roleDayToday(){try{var v=String(localStorage.getItem('mp.roleDay')||''),q=v.split('|');return q[0]===lkDay()&&(q[1]==='adm'||q[1]==='org')}catch(e){return false}}
function _setRoleLocal(r){try{localStorage.removeItem('mp.needrole')}catch(e){}try{sessionStorage.setItem('mp.role',r)}catch(e){}try{localStorage.setItem('mp.roleDay',lkDay()+'|'+r)}catch(e){}try{if(r==='org')sessionStorage.setItem('mp.noadmin','1');else sessionStorage.removeItem('mp.noadmin')}catch(e){}}
window.__mpGoOrg=function(){try{localStorage.removeItem('mp.needrole')}catch(e){}try{localStorage.setItem('mp.roleDay',lkDay()+'|org')}catch(e){}try{sessionStorage.setItem('mp.role','org');sessionStorage.setItem('mp.noadmin','1')}catch(e){}try{document.documentElement.classList.remove('mp-adm')}catch(e){}try{window.__mpAdmOff=0}catch(e){}var a=load(),us=null;try{var ss=JSON.parse(sessionStorage.getItem('attauth:sess')||'null');if(ss&&ss.id)us=a.users.filter(function(x){return x.id===ss.id&&x.active})[0]}catch(e){}if(!us){try{var dy=String(localStorage.getItem('attauth:day')||'').split('|');if(dy[0]===lkDay())us=a.users.filter(function(x){return x.id===dy[1]&&x.active})[0]}catch(e){}}if(!us)us=(a.users||[]).filter(function(x){return x.active})[0];if(!us){try{showSetup()}catch(e){}return false}try{start(us)}catch(e){}try{var g=document.getElementById('mp-gate');if(g)g.hidden=true}catch(e){}return true};
function vChooseLocal(us){
 try{document.documentElement.classList.add('att-locked')}catch(e){}
 var b=lockShell('رايح فين؟');
 b.appendChild(h('p','mp-p','اختار مرة واحدة. الاختيار بيفضل باقي اليوم، وبيتصفّر عند تسجيل الخروج.'));
 b.appendChild(btn('لوحة تحكم مدير النظام','primary',function(){_setRoleLocal('adm');try{sessionStorage.setItem('attauth:sess',JSON.stringify({id:us.id}))}catch(e){}try{localStorage.setItem('attauth:day',lkDay()+'|'+us.id)}catch(e){}try{document.documentElement.classList.remove('att-locked')}catch(e){}vAdmOfflineLocal(us)}));
 b.appendChild(btn('تطبيق المنشأة','',function(){_setRoleLocal('org');try{start(us)}catch(e){}}));
}
function vAdmOfflineLocal(us){
 try{document.documentElement.classList.remove('mpg-pending')}catch(e){}
 try{window.__mpAdmOff=1}catch(e){}
 try{document.documentElement.classList.add('att-locked')}catch(e){}
 var b=lockShell('لوحة تحكم مدير النظام');
 b.appendChild(h('p','mp-p','لوحة مدير النظام بتقرأ من السحابة. مفيش اتصال بالإنترنت دلوقت، وأول ما النت يرجع هترجع لك زي ما هي.'));
 b.appendChild(btn('تطبيق المنشأة','primary',function(){try{window.__mpGoOrg()}catch(e){}}));
 b.appendChild(btn('إعادة المحاولة','link',function(){try{window.__mpAdmOff=0}catch(e){}try{if(navigator.onLine!==false)location.reload()}catch(e){}}));
}
function _resumeLocal(us){var _r='';try{_r=sessionStorage.getItem('mp.role')||''}catch(e){}if(_r==='adm'){try{sessionStorage.setItem('attauth:sess',JSON.stringify({id:us.id}))}catch(e){}try{localStorage.setItem('attauth:day',lkDay()+'|'+us.id)}catch(e){}try{vAdmOfflineLocal(us)}catch(e){}return}try{start(us)}catch(e){}}
function showRecover(){
 var b=lockShell('استرداد حساب المدير');
 b.appendChild(h('p','mp-p','للمدير فقط. الصق كود الاسترداد الذي حفظته، أو كود النسخة الاحتياطية من الإعدادات. بياناتك لن تتأثر.'));
 b.appendChild(h('div','mp-note mp-warn','تنبيه: أي شخص معه كود الاسترداد أو كود النسخة الاحتياطية يستطيع إعادة ضبط كلمة مرور المدير. المساعد الذي نسي كلمته يطلبها من المدير.'));
 var c=h('label','mp-f');c.appendChild(h('span',null,'كود الاسترداد أو كود النسخة الاحتياطية'));var ta=h('textarea');ta.rows=3;ta.spellcheck=false;ta.setAttribute('dir','ltr');c.appendChild(ta);
 var p1=field('كلمة مرور جديدة','password','','new-password'),p2=field('أعد كتابتها','password','','new-password'),m=msg();
 var go=btn('إعادة ضبط كلمة المرور','primary'),back=btn('رجوع','link',function(){showLogin()});
 go.onclick=async function(){m.className='mp-msg';m.textContent='';var a=load(),w=throttleLeft(a);if(w>0){m.textContent='محاولات كثيرة خاطئة. انتظر '+Math.ceil(w)+' ثانية.';return}
  if(p1.input.value.length<6){m.textContent='كلمة المرور 6 أحرف على الأقل.';return}if(p1.input.value!==p2.input.value){m.textContent='كلمتا المرور غير متطابقتين.';return}
  var raw=ta.value.trim();if(!raw){m.textContent='الصق الكود أولًا.';return}setBusy(go,true);var ok=false,how='';
  try{if(raw.replace(/\s+/g,'').length>60){ok=backupMatches(raw);how='backup'}else{ok=await chk(normRec(raw),a.rec);how='rec'}}catch(e){ok=false}
  if(!ok){setBusy(go,false);bumpFail(a);m.textContent=how==='backup'?'كود النسخة الاحتياطية غير صالح أو لا يطابق بيانات هذا الجهاز.':'الكود غير صحيح.';return}
  var adm=a.users.filter(function(x){return x.role==='admin'})[0];adm.cred=await mkCred(p1.input.value);adm.active=true;var code=newRecCode();a.rec=await mkCred(normRec(code));okFail(a);save(a);setBusy(go,false);
  showRecCode(code,adm,'تمت إعادة ضبط كلمة مرور المدير. بياناتك كما هي.')};
 b.appendChild(c);b.appendChild(p1);b.appendChild(p2);b.appendChild(m);b.appendChild(go);b.appendChild(back)}
function backupMatches(raw){
 var n;try{n=JSON.parse(decodeURIComponent(escape(atob(raw.replace(/\s+/g,'')))))}catch(e){return false}
 if(!(n&&n.v===1&&n.cfg&&n.cfg.clinics&&n.emp&&n.adv&&n.rec&&n.cl&&n.months))return false;
 var cur;try{cur=JSON.parse(localStorage.getItem('attapp:emp.v2'))}catch(e){cur=null}
 var cl=(cur&&cur.list)||[],bl=(n.emp&&n.emp.list)||[];if(!cl.length)return true;
 return cl.some(function(a){return bl.some(function(b){return b.id===a.id&&String(b.name)===String(a.name)})})}
/* ---------- session ---------- */
function lkDay(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function start(user){me=user;try{sessionStorage.setItem(SKEY,JSON.stringify({id:user.id}))}catch(e){}try{localStorage.setItem('attauth:last',JSON.stringify({id:user.id,u:user.u||''}))}catch(e){}try{localStorage.setItem('attauth:day',lkDay()+'|'+user.id)}catch(e){}
 if(lock){lock.remove();lock=null}document.documentElement.classList.remove('att-locked');bar();apply();touch();try{window.dispatchEvent(new Event('att-auth'))}catch(e){}try{if(typeof navigator!=='undefined'&&navigator.onLine===false){var _go=document.getElementById('mp-gate');if(_go)_go.hidden=true}}catch(e){}}
function logout(msg){me=null;try{sessionStorage.removeItem(SKEY)}catch(e){}try{localStorage.removeItem('attauth:day')}catch(e){}clearIdle();closePanel();document.documentElement.classList.add('att-locked');var b=document.getElementById('mp-bar');if(b)b.style.display='none';clearMarks();if(navigator.onLine!==false&&typeof window.__mpCloudDoor==='function'){try{window.__mpCloudDoor()}catch(e){}}else{showLogin(msg)}try{window.dispatchEvent(new Event('att-auth'))}catch(e){}}
window.__attLogout=function(m){logout(m)};
function touch(){if(!me)return;try{sessionStorage.setItem(SKEY,JSON.stringify({id:me.id}))}catch(e){}}
function clearIdle(){if(idleT){clearTimeout(idleT);idleT=null}}
['click','keydown','touchstart'].forEach(function(ev){document.addEventListener(ev,function(){if(me){if(!window.__mpT||Date.now()-window.__mpT>20000){window.__mpT=Date.now();touch()}}},true)});
/* ---------- top bar ---------- */
function bar(){var b=document.getElementById('mp-bar');if(!b){b=h('div');b.id='mp-bar';document.body.insertBefore(b,document.getElementById('root'))}b.style.display='';clear(b);
 var who=h('span','mp-who');who.appendChild(h('b',null,me.u));who.appendChild(h('small',null,me.role==='admin'?'مدير':me.role==='guest'?'زائر (عرض فقط)':'مساعد'));b.appendChild(who);
 var r=h('span','mp-bar-r');if(me.role!=='guest')r.appendChild(btn(me.role==='admin'?'المستخدمون':'حسابي','sm',openPanel));b.appendChild(r)}
/* ---------- permissions ---------- */
window.__attAdmin=function(){return!!me&&me.role==='admin'};window.__attUser=function(){return me?me.u:''};window.__attClinics=function(){if(!me||me.role==='admin')return null;var c=me.perms&&me.perms.clinics;if(!c||!c.length)return null;return c.map(Number).filter(function(x){return x>0})};window.__attLimits=function(){if(!me||me.role==='admin'||!me.perms)return null;var d=me.perms.maxDed,a=me.perms.maxAdv,nd=(d===''||d==null||isNaN(+d))?null:+d,na=(a===''||a==null||isNaN(+a))?null:+a;if(nd===null&&na===null)return null;return{ded:nd,adv:na}};window.__attCan=function(k){return!!me&&(me.role==='admin'||(me.role==='guest'&&k!=='empEdit'&&k!=='myfinEdit')||!!(me.perms&&me.perms[k]))};window.__attGuest=function(){return!!me&&me.role==='guest'};function can(k){return me&&(me.role==='admin'||(me.role==='guest'&&k!=='empEdit'&&k!=='myfinEdit')||(me.perms&&me.perms[k]))}
function clearMarks(){Array.prototype.forEach.call(document.querySelectorAll('[data-mp-hide]'),function(e){e.removeAttribute('data-mp-hide')})}
function hide(e,on){if(!e)return;if(on)e.setAttribute('data-mp-hide','1');else e.removeAttribute('data-mp-hide')}
function apply(){
 if(!me)return;if(me.role==='admin'){clearMarks();return}
 Array.prototype.forEach.call(document.querySelectorAll('.chk-fab'),function(f){hide(f,!can('attendance')||me.role==='guest')});
 var tabs=document.querySelector('.att-tabs8');if(!tabs)return;var first=null,activeHidden=false;
 Array.prototype.forEach.call(tabs.querySelectorAll('button'),function(b){var k=TABS[b.textContent.trim()],ok=k?(can(k)&&!(k==='settings'&&window.__attClinics())):true;hide(b,!ok);if(ok&&!first)first=b;if(!ok&&b.classList.contains('is-on'))activeHidden=true});
 if(activeHidden&&first){first.click();return}
 var root=document.getElementById('root');if(!root)return;
 var secs=root.querySelectorAll('section.att-sec');Array.prototype.forEach.call(secs,function(s){var hd=s.querySelector('.att-h');if(hd&&hd.textContent.trim()==='إضافة موظف')hide(s,!can('empEdit'))});
 Array.prototype.forEach.call(root.querySelectorAll('.att-emp button, .att-card button'),function(b){var t=b.textContent.trim();if(t==='تعديل')hide(b,!can('empEdit'));if(t==='الملف والراتب')hide(b,!can('payroll'))});Array.prototype.forEach.call(root.querySelectorAll('.gc-photo-act'),function(b){hide(b,!can('empEdit'))});
 if(!can('payroll')){Array.prototype.forEach.call(root.querySelectorAll('.att-card .att-sub'),function(e){if(e.children.length===0){var t=e.textContent,n=t.replace(/:\s*(شهري|يومي)\s*[\d.,]+/g,'');if(n!==t)e.textContent=n}})}}
var ob=null,pend=0;function watch(){if(ob)return;ob=new MutationObserver(function(){if(pend)return;pend=setTimeout(function(){pend=0;apply()},40)});ob.observe(document.getElementById('root'),{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']})}
function clinicNames(){try{var c=JSON.parse(localStorage.getItem('attapp:cfg.v2'));return (c&&c.clinics||[]).map(function(x,i){return x.name||('منشأة '+(i+1))})}catch(e){return[]}}
function saveUser(us,fn){var a2=load();var x=a2.users.filter(function(z){return z.id===us.id})[0];if(!x)return;x.perms=x.perms||{};fn(x.perms);save(a2)}
function clinicBox(us){var g=h('div','mp-perms mp-cl');g.appendChild(h('div','mp-sub','المنشآت المسموح بها لهذا المساعد (بدون اختيار = كل المنشآت):'));var cur=(us.perms&&us.perms.clinics)||[];
 clinicNames().forEach(function(nm,i){var row=h('label','mp-sw');var ck=h('input');ck.type='checkbox';ck.checked=cur.indexOf(i+1)>=0;ck.onchange=function(){saveUser(us,function(p){var s=(p.clinics||[]).slice();var k=s.indexOf(i+1);if(ck.checked&&k<0)s.push(i+1);if(!ck.checked&&k>=0)s.splice(k,1);p.clinics=s.sort(function(a,b){return a-b})})};row.appendChild(ck);row.appendChild(h('span',null,nm));g.appendChild(row)});return g}
function limitBox(us){var g=h('div','mp-perms mp-lim');g.appendChild(h('div','mp-sub','أقصى مبلغ بدون اعتماد المدير (اتركه فارغًا لعدم وضع حد). ما فوقه يذهب للمدير للاعتماد:'));
 [['maxDed','أقصى مبلغ خصم (ج.م)'],['maxAdv','أقصى مبلغ سلفة (ج.م)']].forEach(function(f){var fl=field(f[1],'text',us.perms&&us.perms[f[0]]!=null?String(us.perms[f[0]]):'');fl.input.inputMode='decimal';fl.input.setAttribute('dir','ltr');fl.input.oninput=function(){var v=fl.input.value.replace(/[\u0660-\u0669]/g,function(d){return String(d.charCodeAt(0)-1632)}).replace(/[^0-9.]/g,'');saveUser(us,function(p){if(v==='')delete p[f[0]];else p[f[0]]=v})};g.appendChild(fl)});return g}
/* ---------- panel ---------- */
var panel;function closePanel(){if(panel){panel.remove();panel=null}}
function openPanel(){closePanel();panel=h('div');panel.id='mp-pback';panel.addEventListener('click',function(e){if(e.target===panel)closePanel()});var s=h('div');s.id='mp-psheet';panel.appendChild(s);document.body.appendChild(panel);renderPanel()}
function renderPanel(){var s=document.getElementById('mp-psheet');if(!s)return;clear(s);var a=load();
 var hd=h('div','mp-ph');hd.appendChild(h('strong',null,me.role==='admin'?'المستخدمون والصلاحيات':'حسابي'));hd.appendChild(btn('✕','x',closePanel));s.appendChild(hd);
 s.appendChild(noteBox());
 if(me.role==='admin'){
  var add=h('div','mp-sec');add.appendChild(h('h4',null,'إضافة مستخدم (مساعد أو زائر)'));var u=field('اسم المستخدم','text'),p=field('كلمة المرور (6 أحرف على الأقل)','password','','new-password'),m=msg();
  var rl=h('label','mp-f');rl.appendChild(h('span',null,'نوع المستخدم'));var rsel=h('select');[['asst','مساعد (بصلاحيات)'],['guest','زائر (عرض فقط للعرض التجريبي)']].forEach(function(o){var op=h('option',null,o[1]);op.value=o[0];rsel.appendChild(op)});rl.appendChild(rsel);
  var ab=btn('إضافة المساعد','primary',async function(){m.textContent='';var un=u.input.value.trim();if(un.length<3){m.textContent='اسم المستخدم 3 أحرف على الأقل.';return}if(p.input.value.length<6){m.textContent='كلمة المرور 6 أحرف على الأقل.';return}
   var a2=load();if(a2.users.some(function(x){return normU(x.u)===normU(un)})){m.textContent='اسم المستخدم مستخدم بالفعل.';return}setBusy(ab,true);var c=await mkCred(p.input.value);a2.users.push({id:'u'+Date.now().toString(36),u:un,role:rsel.value,active:true,perms:rsel.value==='guest'?{}:Object.assign({},DEFP),cred:c,created:Date.now()});save(a2);renderPanel()});
  rsel.onchange=function(){ab.textContent=rsel.value==='guest'?'إضافة الزائر':'إضافة المساعد'};add.appendChild(u);add.appendChild(p);add.appendChild(rl);add.appendChild(m);add.appendChild(ab);s.appendChild(add);
  var lst=h('div','mp-sec');lst.appendChild(h('h4',null,'المستخدمون'));
  a.users.forEach(function(us){var card=h('div','mp-u');var t=h('div','mp-ut');t.appendChild(h('b',null,us.u));t.appendChild(h('span','chip '+(us.active?'on':'off'),us.role==='admin'?'مدير':(us.role==='guest'?(us.active?'زائر':'موقوف'):(us.active?'نشط':'موقوف'))));card.appendChild(t);
   if(us.role==='admin'){card.appendChild(h('div','mp-sub','كل الصلاحيات. لا يمكن إيقاف المدير.'))}
   else{
    var acts=h('div','mp-acts');
    acts.appendChild(btn(us.active?'إيقاف':'تفعيل','sm',function(){var a2=load();var x=a2.users.filter(function(z){return z.id===us.id})[0];x.active=!x.active;save(a2);renderPanel()}));
    var rs=btn('إعادة تعيين كلمة المرور','sm',function(){rsw.style.display=rsw.style.display==='none'?'':'none'});acts.appendChild(rs);
    acts.appendChild(btn('حذف','sm out',function(){if(!confirm('حذف المستخدم '+us.u+'؟'))return;var a2=load();a2.users=a2.users.filter(function(z){return z.id!==us.id});save(a2);renderPanel()}));card.appendChild(acts);
    var rsw=h('div','mp-rs');rsw.style.display='none';var np=field('كلمة مرور جديدة','password','','new-password'),rm=msg();rsw.appendChild(np);rsw.appendChild(rm);rsw.appendChild(btn('حفظ كلمة المرور','primary',async function(){if(np.input.value.length<6){rm.textContent='6 أحرف على الأقل.';return}var a2=load();var x=a2.users.filter(function(z){return z.id===us.id})[0];x.cred=await mkCred(np.input.value);save(a2);rm.className='mp-msg ok';rm.textContent='تم تغيير كلمة المرور.';np.input.value=''}));card.appendChild(rsw);
    if(us.role==='guest'){card.appendChild(h('div','mp-sub','زائر: يرى كل شيء للعرض فقط. لا يستطيع إضافة أو تعديل أو حذف أو استيراد أو تصدير أو استعادة أو تغيير إعدادات.'));lst.appendChild(card);return}var pg=h('div','mp-perms');pg.appendChild(h('div','mp-sub','الصلاحيات:'));
    PERMS.forEach(function(pp){var row=h('label','mp-sw');var ck=h('input');ck.type='checkbox';ck.checked=!!(us.perms&&us.perms[pp[0]]);ck.onchange=function(){var a2=load();var x=a2.users.filter(function(z){return z.id===us.id})[0];x.perms=x.perms||{};x.perms[pp[0]]=ck.checked;save(a2)};row.appendChild(ck);row.appendChild(h('span',null,pp[1]));pg.appendChild(row)});card.appendChild(pg);card.appendChild(clinicBox(us));card.appendChild(limitBox(us))}
   lst.appendChild(card)});s.appendChild(lst)}
 /* own password */
 var me2=h('div','mp-sec');me2.appendChild(h('h4',null,'تغيير كلمة مروري'));var cp=field('كلمة المرور الحالية','password','','current-password'),np=field('كلمة المرور الجديدة','password','','new-password'),mm=msg();
 me2.appendChild(cp);me2.appendChild(np);me2.appendChild(mm);me2.appendChild(btn('تغيير كلمة المرور','primary',async function(){mm.className='mp-msg';var a2=load();var x=a2.users.filter(function(z){return z.id===me.id})[0];if(!(await chk(cp.input.value,x.cred))){mm.textContent='كلمة المرور الحالية غير صحيحة.';return}if(np.input.value.length<6){mm.textContent='الجديدة 6 أحرف على الأقل.';return}x.cred=await mkCred(np.input.value);save(a2);mm.className='mp-msg ok';mm.textContent='تم تغيير كلمة المرور.';cp.input.value='';np.input.value=''}));s.appendChild(me2);
 if(me.role==='admin'){var rc=h('div','mp-sec');rc.appendChild(h('h4',null,'كود الاسترداد'));rc.appendChild(h('div','mp-sub','ينشئ كودًا جديدًا ويُبطل القديم. أكّد كلمة مرور المدير.'));var pw=field('كلمة مرور المدير','password','','current-password'),rm2=msg(),out=h('div','mp-code');out.style.display='none';
  rc.appendChild(pw);rc.appendChild(rm2);rc.appendChild(btn('إنشاء كود جديد','',async function(){rm2.textContent='';var a2=load();var x=a2.users.filter(function(z){return z.id===me.id})[0];if(!(await chk(pw.input.value,x.cred))){rm2.textContent='كلمة المرور غير صحيحة.';return}var code=newRecCode();a2.rec=await mkCred(normRec(code));save(a2);out.textContent=code;out.style.display='';pw.input.value=''}));rc.appendChild(out);s.appendChild(rc)}}
/* ---------- init ---------- */
function init(){
 watch();var a=load();
 var _on=(typeof navigator==='undefined')||navigator.onLine!==false;
 function _noLock(){try{document.documentElement.classList.remove('att-locked')}catch(e){}try{if(lock){lock.remove();lock=null}}catch(e){}try{var _b=document.getElementById('mp-bar');if(_b)_b.style.display='none'}catch(e){}try{var _g=document.getElementById('mp-gate');if(_g)_g.hidden=false}catch(e){}}
 if(_on){_noLock();try{var _ss2=null;try{_ss2=JSON.parse(sessionStorage.getItem(SKEY)||'null')}catch(e){}
 var _u2=_ss2&&_ss2.id?a.users.filter(function(x){return x.id===_ss2.id&&x.active})[0]:null;
 if(!_u2){var _d2='';try{_d2=localStorage.getItem('attauth:day')||''}catch(e){}var _q2=_d2.split('|');if(_q2[0]===lkDay())_u2=a.users.filter(function(x){return x.id===_q2[1]&&x.active})[0]}
 if(_u2){var _r9='';try{_r9=sessionStorage.getItem('mp.role')||''}catch(e){}if(!_r9){try{var _d9=String(localStorage.getItem('mp.roleDay')||''),q9=_d9.split('|');if(q9[0]===lkDay())_r9=q9[1]||''}catch(e){}}if(_r9!=='adm')start(_u2)}}catch(e){}return}
 if(!a.users.length){
  var cr=false;try{cr=sessionStorage.getItem('attauth:cloud')==='1'}catch(e){}
  if(cr){cloudRescue();return}
  showSetup();return}
 var ss=null;try{ss=JSON.parse(sessionStorage.getItem(SKEY))}catch(e){}
 if(ss&&ss.id){var us=a.users.filter(function(x){return x.id===ss.id&&x.active})[0];if(us){_resumeLocal(us);return}}
 var _dy='';try{_dy=localStorage.getItem('attauth:day')||''}catch(e){}
 if(_dy){var _q=_dy.split('|');if(_q[0]===lkDay()){var _du=a.users.filter(function(x){return x.id===_q[1]&&x.active})[0];if(_du){_resumeLocal(_du);return}}}
 showLogin()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.addEventListener('storage',function(e){if(e.key===KEY&&me){var a=load(),u=a.users.filter(function(x){return x.id===me.id})[0];if(!u||!u.active)logout('تم إيقاف هذا الحساب.');else{me=u;apply()}}});
})();

;
/* gen31: guest (read-only demo) role: hard write block + read-only UI */
(function(){
var G=false,lastT=0;
var SI=Storage.prototype.setItem,RI=Storage.prototype.removeItem,CL=Storage.prototype.clear;
function blocked(){var n=Date.now();if(n-lastT<1500)return;lastT=n;var d=document.createElement('div');d.className='gst-toast';d.setAttribute('role','status');d.textContent='وضع الزائر: عرض فقط. لا يمكن التعديل أو الإضافة أو الحذف.';document.body.appendChild(d);setTimeout(function(){d.remove()},3200)}
function isApp(st,k){try{return st===window.localStorage&&/^attapp:/.test(String(k))}catch(e){return false}}
Storage.prototype.setItem=function(k,v){if(G&&isApp(this,k)){blocked();return}return SI.apply(this,arguments)};
Storage.prototype.removeItem=function(k){if(G&&isApp(this,k)){blocked();return}return RI.apply(this,arguments)};
Storage.prototype.clear=function(){if(G&&this===window.localStorage){blocked();return}return CL.apply(this,arguments)};
function ro(proto,name){try{var f=proto[name];if(!f)return;proto[name]=function(){if(G){blocked();throw new DOMException('Guest is read-only','ReadOnlyError')}return f.apply(this,arguments)}}catch(e){}}
if(window.IDBObjectStore){['put','add','delete','clear'].forEach(function(n){ro(IDBObjectStore.prototype,n)})}
if(window.IDBCursor){['update','delete'].forEach(function(n){ro(IDBCursor.prototype,n)})}
var st=document.createElement('style');
st.textContent='html.att-guest [data-gst]{opacity:.42!important;cursor:not-allowed!important;filter:grayscale(.55)}html.att-guest [data-gst]:hover{transform:none!important;box-shadow:none!important}html.att-guest .chk-fab{display:none!important}'+
'.gst-toast{position:fixed;left:12px;right:12px;bottom:70px;max-width:520px;margin:0 auto;background:#1b4a5c;color:#fff;border-radius:14px;padding:11px 16px;font-size:14px;line-height:1.6;z-index:100000;text-align:center}'+
'.gst-badge{display:none;background:#fdf0d5;color:#8a5a00;border:1.5px solid #e9c46a;border-radius:20px;padding:3px 12px;font-size:12px;font-weight:700;margin:6px 12px;text-align:center}html.att-guest .gst-badge{display:block}';
document.head.appendChild(st);
var ALLOW='.att-tabs8,.att-chips,.att-datebar,#mp-back,#mp-sheet,#mp-bar,#mp-lock,#lg-filter,#rep-top,.yr-nav,.gst-ok';
var VIEW=/^(عرض|رجوع|إغلاق|إخفاء|تفاصيل|فتح|الملف والراتب|إعدادات|الكل|→|←|\u2190|\u2192|السنة|الأشهر|إظهار|تقارير الشهر|مقارنة المنشآت|تقرير سنوي)/;
function txt(e){return (e.textContent||'').replace(/\s+/g,' ').trim()}
function okEl(e){
 if(e.closest(ALLOW))return true;
 var t=e.tagName;
 if(t==='BUTTON'||e.getAttribute('role')==='button'){var x=txt(e);if(/^إغلاق/.test(x))return /^إغلاق( ?[✕×x])?$/.test(x);return VIEW.test(x)}
 return false}
var busy=0;
function sweep(){
 var all=document.querySelectorAll('#root button,#root input,#root select,#root textarea,#root [role=button],#root label.att-upload,body>.chk-m *,#mp-sheet button');
 Array.prototype.forEach.call(all,function(e){
  if(!G){if(e.hasAttribute('data-gst')){e.removeAttribute('data-gst');e.removeAttribute('aria-disabled');if(e.hasAttribute('data-gst-d')){e.disabled=false;e.removeAttribute('data-gst-d')}}return}
  if(okEl(e)){if(e.hasAttribute('data-gst')){e.removeAttribute('data-gst');e.removeAttribute('aria-disabled')}return}
  if(!e.hasAttribute('data-gst')){e.setAttribute('data-gst','1');e.setAttribute('aria-disabled','true')}
  if('disabled' in e&&!e.disabled){e.disabled=true;e.setAttribute('data-gst-d','1')}})}
function badge(){var b=document.getElementById('gst-badge');if(!b){b=document.createElement('div');b.id='gst-badge';b.className='gst-badge';b.textContent='وضع الزائر: عرض فقط. كل أزرار التعديل والإضافة والحذف والاستيراد والتصدير والاستعادة مقفلة.';var bar=document.getElementById('mp-bar');if(bar&&bar.parentNode)bar.parentNode.insertBefore(b,bar.nextSibling);else document.body.insertBefore(b,document.body.firstChild)}}
function guard(ev){if(!G)return;var e=ev.target&&ev.target.closest&&ev.target.closest('[data-gst]');if(e){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation&&ev.stopImmediatePropagation();blocked()}}
['click','change','input','submit','keydown','dblclick','paste','drop'].forEach(function(n){document.addEventListener(n,function(ev){if(n==='keydown'&&ev.key!=='Enter'&&ev.key!==' ')return;guard(ev)},true)});
document.addEventListener('submit',function(ev){if(G){ev.preventDefault();blocked()}},true);
function sync(){var g=!!(window.__attGuest&&window.__attGuest());G=g;document.documentElement.classList.toggle('att-guest',g);if(g)badge();sweep()}
window.addEventListener('att-auth',sync);
new MutationObserver(function(){if(busy)return;busy=setTimeout(function(){busy=0;if(G||document.querySelector('[data-gst]'))sweep()},40)}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','class']});
})();

;

(function(){var M=[[/^المستخدمون$/,'emp'],[/^تسجيل خروج$/,'logout'],[/^حسابي$/,'user'],[/^إضافة المساعد$/,'userplus'],[/^تغيير كلمة المرور/,'key'],[/^إنشاء كود جديد/,'key'],[/^تفعيل$/,'ok'],[/^(إيقاف|تعطيل)$/,'ban'],[/إعادة تعيين/,'key'],[/^حذف/,'trash'],[/^دخول$/,'login'],[/^إنشاء حساب/,'userplus'],[/^متابعة$/,'check'],[/نسيت/,'key']];
function dec(){var G=window.__GI;if(!G)return;var bs=document.querySelectorAll('#mp-bar button,#mp-psheet button,#mp-lock button');for(var j=0;j<bs.length;j++){var b=bs[j];if(b.getAttribute('data-gi'))continue;var t=b.textContent.trim(),k=null;for(var i=0;i<M.length;i++)if(M[i][0].test(t)){k=M[i][1];break}if(t==='المستخدمون'&&b.closest('#mp-bar'))b.classList.add('mp-hide');b.setAttribute('data-gi','1');if(!k||!G[k])continue;var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','gi');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('width','17');s.setAttribute('height','17');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.8');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.setAttribute('aria-hidden','true');s.innerHTML=G[k];b.insertBefore(s,b.firstChild)}}
setInterval(dec,400);dec()})();

;
(function(){
var PH=[["المساعد الشخصي للحضور والرواتب", "Attendance and Salaries Guide"], ["زائر (عرض فقط للعرض التجريبي)", "Guest (view only, demo)"], ["زائر (عرض فقط)", "Guest (view only)"], ["زائر: يرى كل شيء للعرض فقط. لا يستطيع إضافة أو تعديل أو حذف أو استيراد أو تصدير أو استعادة أو تغيير إعدادات.", "Guest: sees everything, view only. Cannot add, edit, delete, import, export, restore or change settings."], ["مساعد (بصلاحيات)", "Assistant (with permissions)"], ["كل الصلاحيات. لا يمكن إيقاف المدير.", "All permissions. The manager cannot be suspended."], ["المستخدمون والصلاحيات", "Users and permissions"], ["إضافة مستخدم (مساعد أو زائر)", "Add user (assistant or guest)"], ["أول تشغيل: أنشئ حساب المدير", "First run: create the manager account"], ["لا يوجد حساب بعد. اختر اسم مستخدم وكلمة مرور للمدير. المدير يفتح كل شيء ويضيف المساعدين.", "No account yet. Choose a username and password for the manager. The manager can open everything and add assistants."], ["إنشاء حساب المدير", "Create manager account"], ["تم إنشاء حساب المدير.", "Manager account created."], ["تسجيل الدخول", "Sign in"], ["تسجيل خروج", "Sign out"], ["اسم المستخدم أو كلمة المرور غير صحيحة.", "Wrong username or password."], ["اسم المستخدم أو كلمة المرور غير صحيحة. جرّب الاسم كما هو أو الإيميل المسجَّل، وتأكد من المسافات.", "Wrong username or password. Try the exact username or the registered email, and check the spacing."], ["اسم المستخدم 3 أحرف على الأقل.", "Username must be at least 3 characters."], ["اسم المستخدم مستخدم بالفعل.", "This username is already taken."], ["اسم المستخدم", "Username"], ["كلمة المرور الحالية غير صحيحة.", "The current password is incorrect."], ["كلمة المرور غير صحيحة.", "Wrong password."], ["كلمة المرور 6 أحرف على الأقل.", "Password must be at least 6 characters."], ["6 أحرف على الأقل.", "At least 6 characters."], ["الجديدة 6 أحرف على الأقل.", "The new one must be at least 6 characters."], ["كلمتا المرور غير متطابقتين.", "The two passwords do not match."], ["كلمة المرور الجديدة", "New password"], ["كلمة المرور الحالية", "Current password"], ["كلمة المرور", "Password"], ["تأكيد كلمة المرور", "Confirm password"], ["تغيير كلمة مروري", "Change my password"], ["تم تغيير كلمة المرور.", "Password changed."], ["حسابي", "My account"], ["المستخدمون", "Users"], ["تم إيقاف هذا الحساب.", "This account has been suspended."], ["هذا الحساب موقوف. تواصل مع المدير.", "This account is suspended. Contact the manager."], ["محاولات كثيرة خاطئة. انتظر", "Too many wrong attempts. Wait"], ["ثانية.", "seconds."], ["تم قفل التطبيق بعد فترة بدون استخدام.", "The app was locked after a period of inactivity."], ["هذا قفل محلي على هذا الجهاز فقط، وليس أمانًا على مستوى السيرفر. البيانات نفسها محفوظة في المتصفح بدون تشفير، ومن يملك الجهاز أو كود النسخة الاحتياطية يستطيع الوصول إليها.", "This is a local lock on this device only, not server-level security. The data itself is stored in the browser without encryption, and anyone with the device or the backup code can access it."], ["استرداد حساب المدير", "Recover the manager account"], ["للمدير فقط. الصق كود الاسترداد الذي حفظته، أو كود النسخة الاحتياطية من الإعدادات. بياناتك لن تتأثر.", "Manager only. Paste the recovery code you saved, or the backup code from Settings. Your data will not be affected."], ["كود الاسترداد أو كود النسخة الاحتياطية", "Recovery code or backup code"], ["كود الاسترداد", "Recovery code"], ["الكود غير صحيح.", "The code is not valid."], ["كود النسخة الاحتياطية غير صالح أو لا يطابق بيانات هذا الجهاز.", "The backup code is not valid or does not match this device's data."], ["الصق الكود أولًا.", "Paste the code first."], ["تمت إعادة ضبط كلمة مرور المدير. بياناتك كما هي.", "The manager password was reset. Your data is unchanged."], ["احفظ كود الاسترداد هذا الآن في مكان آمن (صورة أو ورقة). يُعرض مرة واحدة فقط، وبه تستطيع إعادة ضبط كلمة مرور المدير لو نسيتها دون فقد أي بيانات.", "Save this recovery code now in a safe place (a photo or paper). It is shown only once, and with it you can reset the manager password if you forget it, without losing any data."], ["تنبيه: أي شخص معه كود الاسترداد أو كود النسخة الاحتياطية يستطيع إعادة ضبط كلمة مرور المدير. المساعد الذي نسي كلمته يطلبها من المدير.", "Warning: anyone with the recovery code or the backup code can reset the manager password. An assistant who forgot their password should ask the manager."], ["تنبيه: أي شخص معه هذا الكود أو كود النسخة الاحتياطية يستطيع إعادة ضبط كلمة مرور المدير. لا تشاركه.", "Warning: anyone with this code or the backup code can reset the manager password. Do not share it."], ["حفظت الكود", "I saved the code"], ["نسخ الكود", "Copy code"], ["تم النسخ ✓", "Copied ✓"], ["✓ تم النسخ", "✓ Copied"], ["ينشئ كودًا جديدًا ويُبطل القديم. أكّد كلمة مرور المدير.", "Creates a new code and cancels the old one. Confirm the manager password."], ["إنشاء كود جديد", "Create new code"], ["تعذّر الإنشاء:", "Could not create:"], ["إضافة المساعد", "Add assistant"], ["إضافة الزائر", "Add guest"], ["نوع المستخدم", "User type"], ["مساعد", "Assistant"], ["زائر", "Guest"], ["مدير", "Manager"], ["موقوف", "Suspended"], ["إيقاف", "Suspend"], ["تفعيل", "Activate"], ["حذف المستخدم", "Delete user"], ["الصلاحيات:", "Permissions:"], ["المنشآت المسموح بها لهذا المساعد (بدون اختيار = كل المنشآت):", "Facilities allowed for this assistant (none selected = all facilities):"], ["عرض الموظفين", "View employees"], ["إضافة وتعديل الموظفين", "Add and edit employees"], ["الرواتب وملف الموظف المالي", "Payroll and employee financial file"], ["أموالي (عرض)", "My Money (view)"], ["أموالي (تعديل)", "My Money (edit)"], ["أموالي (أموالي، للمدير فقط)", "My Money (manager only)"], ["(أموالي، للمدير فقط)", "(My Money, manager only)"], ["أقصى مبلغ بدون اعتماد المدير (اتركه فارغًا لعدم وضع حد). ما فوقه يذهب للمدير للاعتماد:", "Maximum amount without manager approval (leave empty for no limit). Anything above goes to the manager for approval:"], ["أقصى مبلغ خصم (ج.م)", "Maximum deduction amount (EGP)"], ["أقصى مبلغ سلفة (ج.م)", "Maximum advance amount (EGP)"], ["وضع الزائر: عرض فقط. كل أزرار التعديل والإضافة والحذف والاستيراد والتصدير والاستعادة مقفلة.", "Guest mode: view only. All edit, add, delete, import, export and restore buttons are locked."], ["وضع الزائر: عرض فقط. لا يمكن التعديل أو الإضافة أو الحذف.", "Guest mode: view only. Editing, adding and deleting are not possible."], ["الرئيسية", "Home"], ["الحضور", "Attendance"], ["الرواتب", "Payroll"], ["المالية", "Finance"], ["السلف", "Advances"], ["الموظفون", "Staff"], ["التقارير", "Reports"], ["الإعدادات", "Settings"], ["أموالي", "My Money"], ["الملف والراتب", "Profile & salary"], ["تسجيل الحضور", "Check-in"], ["تعديل", "Edit"], ["حذف", "Delete"], ["إلغاء", "Cancel"], ["إغلاق", "Close"], ["إضافة", "Add"], ["رجوع إلى أموالي", "Back to My Money"], ["→ رجوع", "← Back"], ["منشأة", "Facility"], ["📍 الحضور بالموقع (GPS)", "📍 Location check-in (GPS)"], ["حضور بالموقع", "Location check-in"], ["1) مواقع المنشآت", "1) Facility locations"], ["لكل منشأة: اضغط «موقعي الحالي» وأنت داخلها (يقرأ GPS حتى 20 ثانية ويأخذ الأدق)، أو الصق رابط خرائط جوجل أو الإحداثيات. لا يُحفظ شيء إلا بعد «حفظ الإعداد».", "For each facility: press \"My current location\" while inside it (reads GPS for up to 20 seconds and keeps the most accurate), or paste a Google Maps link or coordinates. Nothing is saved until you press \"Save setup\"."], ["2) قواعد التسجيل", "2) Check-in rules"], ["أقصى دقة للقبول التلقائي (م)", "Max accuracy for automatic acceptance (m)"], ["أقصى دقة مقبولة للكود (م)", "Max accuracy accepted for a code (m)"], ["صلاحية الكود قبل التنبيه (ساعة)", "Code validity before warning (hours)"], ["3) صفحة تسجيل الموظفين", "3) Employee check-in page"], ["نزّل الملف وأرسله للموظفين أو ارفعه على استضافة https (يلزم https أو localhost ليعمل GPS على الموبايل). الصفحة تحمل إعداد المواقع وقت التنزيل: لو غيّرت الموقع أو القواعد نزّل نسخة جديدة وأرسلها.", "Download the file and send it to employees, or upload it to https hosting (https or localhost is required for GPS on mobile). The page carries the location setup from download time: if you change the location or rules, download a new copy and send it."], ["تنزيل صفحة التسجيل", "Download check-in page"], ["جرّب الصفحة على هذا الجهاز", "Try the page on this device"], ["إخفاء التجربة", "Hide the test"], ["التجربة تستخدم آخر إعداد محفوظ. انسخ الكود الناتج والصقه في الخطوة 4.", "The test uses the last saved setup. Copy the resulting code and paste it in step 4."], ["استيراد أكواد الموظفين", "Import employee codes"], ["الصق الأكواد (رسائل واتساب كاملة تصلح، كود في كل سطر). الأكواد «غير المؤكدة» أو «خارج النطاق» لا تُحدد تلقائيًا: راجعها واعتمدها بنفسك.", "Paste the codes (full WhatsApp messages work, one code per line). \"Unconfirmed\" or \"out of range\" codes are not selected automatically: review and approve them yourself."], ["تحليل الأكواد", "Analyze codes"], ["تحديد السليم فقط", "Select valid only"], ["إلغاء التحديد", "Clear selection"], ["إضافة المحدد للحضور", "Add selected to attendance"], ["تجاهل غير المحدد نهائيًا", "Permanently ignore unselected"], ["لا توجد أكواد غير محددة لتجاهلها", "There are no unselected codes to ignore"], ["لم أجد أكواد صحيحة الشكل.", "No correctly formatted codes found."], ["لم تحدد أي كود", "You did not select any code"], ["حفظ الإعداد", "Save setup"], ["تم حفظ إعداد الموقع", "Location setup saved"], ["لم يتم الحفظ:", "Not saved:"], ["لديك تعديلات لم تُحفظ. هل تريد الإغلاق بدون حفظ؟", "You have unsaved changes. Close without saving?"], ["خط العرض (lat)", "Latitude (lat)"], ["خط الطول (lng)", "Longitude (lng)"], ["خط العرض", "Latitude"], ["خط الطول", "Longitude"], ["الدقة", "Accuracy"], ["النطاق المسموح (متر)", "Allowed range (meters)"], ["الصق رابط خرائط جوجل أو الإحداثيات", "Paste a Google Maps link or coordinates"], ["تحليل", "Analyze"], ["عرض في الخرائط", "View in Maps"], ["عرض في الخرائط للتأكد", "View in Maps to confirm"], ["عرض الموقع المحفوظ في الخرائط", "View the saved location in Maps"], ["استخدم موقعي الحالي", "Use my current location"], ["موقعي الحالي", "My current location"], ["أو أدخل الموقع يدويًا: الصق رابط خرائط جوجل أو الإحداثيات.", "Or enter the location manually: paste a Google Maps link or coordinates."], ["قف داخل المنشأة في مكان مفتوح قدر الإمكان. يقرأ GPS حتى 20 ثانية ويأخذ أدق قراءة. لن يُحفظ شيء قبل تأكيدك.", "Stand inside the facility in an open place if possible. GPS is read for up to 20 seconds and the most accurate reading is kept. Nothing is saved before you confirm."], ["بانتظار GPS …", "Waiting for GPS …"], ["بانتظار GPS ·", "Waiting for GPS ·"], ["هل تؤكد حفظ هذا الموقع كموقع تسجيل الحضور لهذه المنشأة؟", "Do you confirm saving this location as the check-in location for this facility?"], ["تأكيد وحفظ الموقع", "Confirm and save location"], ["تأكيد وحفظ", "Confirm and save"], ["إعادة القراءة", "Read again"], ["إعادة المحاولة", "Try again"], ["تم حفظ الموقع ✔", "Location saved ✔"], ["تم الحفظ ✔", "Saved ✔"], ["تم حفظ موقع المنشأة.", "Facility location saved."], ["تم حفظ موقع «", "Saved location of «"], ["تحديد الموقع للمدير فقط.", "Setting the location is for the manager only."], ["حفظ الموقع للمدير فقط.", "Saving the location is for the manager only."], ["تعذر تحديد الموقع. (على الهاتف يلزم رابط https أو فتح الملف من متصفح يدعم الموقع.)", "Could not determine the location. (On a phone an https link is required, or open the file in a browser that supports location.)"], ["تعذر تحديد الموقع.", "Could not determine the location."], ["تم رفض إذن الموقع. فعّله من إعدادات المتصفح ثم أعد المحاولة.", "Location permission was denied. Enable it in the browser settings and try again."], ["تم رفض إذن الموقع. فعّله من إعدادات المتصفح.", "Location permission was denied. Enable it in the browser settings."], ["انتهت المهلة. جرّب في مكان مفتوح.", "Timed out. Try in an open place."], ["جاري التحديد…", "Locating…"], ["تم أخذ موقعك الحالي بدقة ±", "Your current location was taken with accuracy ±"], ["تم أخذ الموقع من الرابط:", "Location taken from the link:"], ["أدق قراءة: ±", "Best reading: ±"], ["أدق قراءة:", "Best reading:"], ["(الدقة متوسطة، الأفضل إعادة المحاولة في مكان مفتوح أو الصق الرابط)", "(Medium accuracy, better to try again in an open place or paste the link)"], ["(كانت الأرقام معكوسة وتم تصحيحها)", "(The numbers were reversed and have been corrected)"], ["الإحداثيات المقروءة:", "Coordinates read:"], ["لم أجد إحداثيات في هذا النص. الصق رابطًا طويلًا من خرائط جوجل يحتوي على أرقام الموقع، أو اكتب الإحداثيات هكذا: 31.2001, 29.9187", "No coordinates found in this text. Paste a long Google Maps link that contains the location numbers, or type the coordinates like this: 31.2001, 29.9187"], ["هذا رابط مختصر ولا يمكن فتحه بدون إنترنت. افتح الرابط في الخرائط ثم انسخ الرابط الطويل من شريط العنوان، أو اضغط مطولًا على الدبوس وانسخ الإحداثيات والصقها هنا.", "This is a short link and cannot be opened without internet. Open the link in Maps, then copy the long link from the address bar, or long-press the pin and copy the coordinates and paste them here."], ["الصق رابط الخرائط أو الإحداثيات أولًا.", "Paste the Maps link or coordinates first."], ["الإحداثيات خارج المدى الصحيح (خط العرض بين -90 و90، وخط الطول بين -180 و180).", "The coordinates are out of range (latitude between -90 and 90, longitude between -180 and 180)."], ["الإحداثيات خارج المدى الصحيح.", "The coordinates are out of range."], ["أكمل خط العرض وخط الطول معًا أو اتركهما فارغين.", "Fill latitude and longitude together or leave both empty."], ["النطاق لازم يكون بين 20 و2000 متر.", "The range must be between 20 and 2000 meters."], ["«أقصى دقة» لازم تكون أكبر من أو تساوي «دقة القبول».", "\"Max accuracy\" must be greater than or equal to \"Acceptance accuracy\"."], ["الموقع خارج مصر. راجع قبل الحفظ.", "The location is outside Egypt. Review before saving."], ["· تنبيه: الموقع خارج مصر، راجعه قبل الحفظ.", "· Warning: the location is outside Egypt, review it before saving."], ["· تنبيه:", "· Warning:"], ["أقصى دقة", "Max accuracy"], ["دقة القبول", "Acceptance accuracy"], ["السماح بطلب «خارج النطاق بملاحظة»", "Allow requests \"out of range with a note\""], ["داخل النطاق ودقة أفضل من القيمة الأولى: يُقبل تلقائيًا. غير مؤكد (قد يكون داخل النطاق بحسب الدقة): يحتاج اعتمادك عند الاستيراد. خارج النطاق: لا كود، أو كود بملاحظة يحتاج موافقتك لو فعّلت الخيار.", "Inside the range with better accuracy than the first value: accepted automatically. Unconfirmed (may be inside the range depending on accuracy): needs your approval on import. Out of range: no code, or a code with a note that needs your approval if you enabled the option."], ["سليم ✔", "Valid ✔"], ["سليم:", "Valid:"], ["غير مؤكد", "Unconfirmed"], ["خارج النطاق", "Out of range"], ["داخل النطاق", "In range"], ["غير مكتمل", "Incomplete"], ["غير محدد", "Not selected"], ["محدد ✔", "Selected ✔"], ["يحتاج قرارك:", "Needs your decision:"], ["مرفوض:", "Rejected:"], ["حضور", "Check-in"], ["انصراف", "Check-out"], ["انصراف بدون حضور مسجل", "Check-out without a recorded check-in"], ["استيراد حضور بالموقع (GPS):", "Location check-in import (GPS):"], ["تمت إضافة", "Added"], ["تخطي", "Skipped"], ["· تخطي", "· Skipped"], ["(موجود مسبقًا)", "(already exists)"], ["باعتماد المدير", "with manager approval"], ["GPS خارج النطاق (اعتمده المدير)", "GPS out of range (approved by the manager)"], ["GPS غير مؤكد (اعتمده المدير)", "GPS unconfirmed (approved by the manager)"], ["الشهر مقفل", "The month is locked"], ["اليوم مسجل بحالة أخرى في الحضور", "The day is already recorded with another status in attendance"], ["حضور هذا اليوم مسجل بالفعل", "Check-in for this day is already recorded"], ["انصراف هذا اليوم مسجل بالفعل", "Check-out for this day is already recorded"], ["كود آخر لنفس الموظف ونفس اليوم والنوع", "Another code for the same employee, day and type"], ["رقم موظف غير موجود", "Employee number not found"], ["الموظف غير مرتبط بهذه المنشأة", "The employee is not linked to this facility"], ["منشأة غير مسموح لك بها", "A facility you are not allowed to use"], ["توقيع غير صحيح", "Invalid signature"], ["التاريخ المكتوب لا يطابق وقت التسجيل", "The written date does not match the check-in time"], ["وقت الكود في المستقبل (ساعة جهاز الموظف غير مضبوطة؟)", "The code time is in the future (is the employee's device clock wrong?)"], ["جهاز مختلف عن جهاز الموظف المعتاد", "A different device than the employee's usual one"], ["مستورد من قبل", "Imported before"], ["مدة صلاحية الكود", "Code validity period"], ["الكود أقدم من", "The code is older than"], ["الموقع غير مؤكد (دقة", "The location is unconfirmed (accuracy"], ["الدقة متوسطة (±", "Medium accuracy (±"], ["نفس الجهاز سجّل", "The same device recorded"], ["الموظف سجّل من", "The employee checked in from"], ["سيتم تجاهل", "Will be ignored"], ["تم تجاهل", "Ignored"], ["سيستبدل الموقع المحفوظ حاليًا (يبعد", "This will replace the currently saved location (it is"], [" كود نهائيًا ولن تظهر عند الاستيراد مرة أخرى. متابعة؟", "code(s) permanently and they will not appear again on import. Continue?"], [" كود يحتاج اعتمادك (غير مؤكد أو خارج النطاق أو عليه ملاحظات). هل تعتمد إضافتها للحضور؟", "code(s) need your approval (unconfirmed, out of range, or with notes). Do you approve adding them to attendance?"], ["إجمالي رأس المال (صافي الأصول)", "Total capital (net assets)"], ["إضافة الإيجار المحصّل إلى إجمالي رأس المال", "Add collected rent to total capital"], ["إضافة صافي الدخل والمصروفات المؤكدة إلى رأس المال", "Add net income and confirmed expenses to capital"], ["الإيجار المدفوع يُحسب دائمًا ضمن دخل شهر الدفع. إيقاف الخيار أعلاه يمنع إضافته إلى إجمالي رأس المال (مثلًا لو سجلته بنفسك في الخزنة أو البنك).", "Paid rent is always counted in the income of the payment month. Turning off the option above prevents adding it to total capital (for example if you recorded it yourself in the cash box or bank)."], ["إضافة نوع أصل جديد", "Add a new asset type"], ["إضافة النوع", "Add type"], ["اسم النوع", "Type name"], ["حذف النوع", "Delete type"], ["تأكيد الحذف", "Confirm delete"], ["إعدادات وتخزين", "Settings and storage"], ["إغلاق الشهر أو إعادة فتحه للمدير فقط لأن الأرقام تشمل كل المنشآت.", "Closing or reopening the month is for the manager only because the numbers include all facilities."], ["إيجار شهري متوقع", "Expected monthly rent"], ["إيجار غير مدفوع:", "Unpaid rent:"], ["إيجار متأخر", "Late rent"], ["إيجارات غير مدفوعة", "Unpaid rents"], ["إيجارات محصّلة:", "Collected rents:"], ["اختر ملف صورة.", "Choose an image file."], ["اختيار من المعرض", "Choose from gallery"], ["استيراد ملف أموالي", "Import My Money file"], ["اسم المستأجر", "Tenant name"], ["هاتف المستأجر", "Tenant phone"], ["اعتماد خصم مساعد (", "Approve assistant deduction ("], ["اعتماد سلفة مساعد (", "Approve assistant advance ("], ["اعتماد", "Approve"], ["اعتمد أو ارفض من تبويب المالية", "Approve or reject in Finance"], ["اعتمد المدير", "Approved by the manager"], ["اكتب سعر الجرام أعلاه لحساب القيمة.", "Type the gram price above to calculate the value."], ["الأحد", "Sunday"], ["الاثنين", "Monday"], ["الثلاثاء", "Tuesday"], ["الأربعاء", "Wednesday"], ["الخميس", "Thursday"], ["الجمعة", "Friday"], ["السبت", "Saturday"], ["الإجمالي", "Total"], ["إجمالي", "Total"], ["إجمالي الشهر المعروض", "Total of the month in view"], ["إجمالي هذا القسم", "Total of this section"], ["الإحداثيات", "Coordinates"], ["الإيجار الجديد من", "The new rent from"], ["الإيجار الجديد", "The new rent"], ["الإيجار الشهري", "Monthly rent"], ["الاستيراد يستبدل بيانات أموالي الحالية. متابعة؟", "Import replaces the current My Money data. Continue?"], ["الاسم", "Name"], ["البيانات (بدون الملفات) تدخل في كود النسخة الاحتياطية العادي. الملفات الكبيرة لا تدخل الكود، استخدم زر التصدير أعلاه لحفظها خارج الجهاز.", "The data (without files) goes into the normal backup code. Large files do not go into the code, use the export button above to save them off the device."], ["التصفية: بدل رصيد الإجازات = الأيام المتبقية × (الراتب ÷", "Settlement: leave balance allowance = remaining days × (salary ÷"], ["التصنيف (اختياري)", "Category (optional)"], ["التقاط صورة", "Take a photo"], ["تغيير من المعرض", "Change from gallery"], ["تصوير", "Take photo"], ["الزيادات السنوية", "Annual increases"], ["الزيادة القادمة من شهر", "The next increase from month"], ["لا زيادة قادمة قريبًا.", "No upcoming increase soon."], ["زيادة سنوية %", "Annual increase %"], ["زيادة يدوية على الإيجار", "Manual rent increase"], ["الشهر المعروض مقابل الشهر السابق", "The month in view versus the previous month"], ["الشهر المعروض:", "Month in view:"], ["الصورة أكبر من 15 ميجا. اختر صورة أصغر.", "The image is larger than 15 MB. Choose a smaller image."], ["الصورة الشخصية", "Profile photo"], ["إزالة الصورة", "Remove photo"], ["تعذر حذف الصورة.", "Could not delete the photo."], ["تعذر حفظ الصورة. جرّب صورة أخرى.", "Could not save the photo. Try another image."], ["العدد الثابت (فارغ =", "Fixed number (empty ="], ["العربية", "العربية"], ["المنشأة", "Facility"], ["القيمة = الوزن × العدد × (العيار÷24) × السعر. اكتب القيمة اليدوية في السبيكة لتجاوز الحساب.", "Value = weight × count × (karat÷24) × price. Type the manual value in the bar to override the calculation."], ["المبلغ الجديد من الشهر الحالي", "The new amount from the current month"], ["المبلغ يتجاوز حدك (", "The amount exceeds your limit ("], ["المبلغ", "Amount"], ["المتأخر", "Late"], ["المتوقع الآن", "Expected now"], ["المساحة المستخدمة في المتصفح:", "Space used in the browser:"], ["الملفات والعقود", "Files and contracts"], ["الموقع المحفوظ:", "Saved location:"], ["النطاق المحدد:", "Selected range:"], ["بانتظار اعتماد المدير (فوق الحد):", "Waiting for manager approval (above the limit):"], ["بانتظار المدير", "Waiting for the manager"], ["تأجير هذا الأصل", "Rent out this asset"], ["تأكيد إعادة الفتح:", "Confirm reopening:"], ["تأكيد الإغلاق:", "Confirm closing:"], ["تاريخ بداية الإيجار", "Rent start date"], ["تحليل الرابط أو الإحداثيات", "Analyze link or coordinates"], ["تخزين الملفات غير متاح في هذا المتصفح.", "File storage is not available in this browser."], ["تراجع", "Undo"], ["تصدير أموالي (بيانات وملفات)", "Export My Money (data and files)"], ["تعذر الاستيراد:", "Import failed:"], ["تعذر التصدير:", "Export failed:"], ["تعذر حفظ الملف (المساحة ممتلئة أو غير متاحة):", "Could not save the file (storage full or unavailable):"], ["تم الاستلام", "Received"], ["تم الاستيراد.", "Imported."], ["تم الدفع", "Paid"], ["تم تنزيل ملف أموالي (البيانات والملفات). احتفظ به في مكان آمن.", "The My Money file (data and files) was downloaded. Keep it in a safe place."], ["تنزيل", "Download"], ["نسخ", "Copy"], ["تُطبق", "Applies"], ["لا تُطبق", "Does not apply"], ["حدد تاريخ البداية.", "Choose the start date."], ["حذف الفئة لا يحذف الموظفين. يصبح", "Deleting a category does not delete employees. They become"], ["حضور غير مسجل في", "Missing attendance in"], ["حفظ التعديل", "Save changes"], ["خصم أو سلفة فوق حد المساعد", "Deduction or advance above the assistant limit"], ["خصم", "Deduction"], ["سلفة", "Advance"], ["دخل الشهر", "Income of the month"], ["دخل ثابت شهريًا", "Fixed monthly income"], ["دخل ثابت غير مؤكد الاستلام", "Fixed income not confirmed as received"], ["مصروف ثابت غير مؤكد الدفع", "Fixed expense not confirmed as paid"], ["رابط الخرائط أو الإحداثيات", "Maps link or coordinates"], ["راتب جزئي:", "Partial salary:"], ["راجع الرواتب ثم أغلق الشهر", "Review payroll then close the month"], ["رفض طلب مساعد (", "Rejected assistant request ("], ["رفضه المدير", "Rejected by the manager"], ["رفع ملفات / صور", "Upload files / photos"], ["سجل الإيجار الشهري", "Monthly rent record"], ["سعر جرام الذهب عيار 24 اليوم (يدوي)", "Today's 24k gold gram price (manual)"], ["سيتم إعادة فتح:", "Will reopen:"], ["سيتم إغلاق:", "Will close:"], ["صافي الشهر", "Net of the month"], ["طلب:", "Request:"], ["طلبات المساعدين بانتظار اعتمادك", "Assistant requests waiting for your approval"], ["طلباتك التي تتجاوز حدك", "Your requests that exceed your limit"], ["طلب مساعد بانتظار اعتمادك", "Assistant request waiting for your approval"], ["طلبات تتجاوز حدك", "Requests that exceed your limit"], ["عام", "General"], ["عرّفه مرة واحدة ويظهر كل شهر. علّم كل شهر «تم الاستلام» فيُضاف إلى رأس المال. الشهر المعروض:", "Define it once and it appears every month. Mark each month \"Received\" and it is added to capital. Month in view:"], ["عرّفها مرة واحدة وتظهر كل شهر كمتوقعة. علّم كل شهر «تم الدفع» فيُخصم من رأس المال. الشهر المعروض:", "Define it once and it appears every month as expected. Mark each month \"Paid\" and it is deducted from capital. Month in view:"], ["عقار", "Property"], ["مركبة", "Vehicle"], ["نقدي", "Cash"], ["غير مدفوع", "Unpaid"], ["فتح", "Open"], ["قيمة اليوم = الراتب ÷", "Day value = salary ÷"], ["لا توجد عناصر بعد.", "No items yet."], ["لا توجد ملفات بعد.", "No files yet."], ["لا تُسجَّل هذه البنود إلا بعد اعتماد المدير.", "These items are only recorded after manager approval."], ["هذه بنود تجاوزت الحد المسموح للمساعد. لا تُسجَّل في الرواتب إلا بعد اعتمادك.", "These items exceeded the assistant's allowed limit. They are not recorded in payroll until you approve."], ["لم يحن موعده", "Not due yet"], ["مؤجر", "Rented"], ["متأخر", "Late"], ["متوقع", "Expected"], ["محظور (للمدير فقط):", "Blocked (manager only):"], ["مدفوع", "Paid"], ["مرضي", "Sick"], ["مستلم", "Received"], ["مصروفات ثابتة شهريًا", "Fixed monthly expenses"], ["مصروفات", "Expenses"], ["ملف غير صالح", "Invalid file"], ["من شهر (YYYY-MM)", "From month (YYYY-MM)"], ["يوم الاستحقاق (1-28)", "Due day (1-28)"], ["يوم الاستحقاق", "Due day"], ["إضافة بند ثابت", "Add fixed item"], ["إضافة تغيير", "Add change"], ["مصروفات ثابتة", "Fixed expenses"], ["الحد الأدنى", "Minimum"], ["ثورة 23 يوليو", "July 23 Revolution"], ["ثورة 30 يونيو", "June 30 Revolution"], ["ثورة 25 يناير وعيد الشرطة", "January 25 Revolution and Police Day"], ["عيد ثورة 25 يناير وعيد الشرطة", "January 25 Revolution and Police Day"], ["شم النسيم", "Sham El-Nessim"], ["المولد النبوي", "Prophet's Birthday"], ["رأس السنة الهجرية", "Islamic New Year"], ["وقفة عيد الأضحى", "Eid al-Adha Eve"], ["عيد الأضحى", "Eid al-Adha"], ["عيد العمال", "Labour Day"], ["عيد الفطر (متوقع)", "Eid al-Fitr (expected)"], ["عيد الفطر", "Eid al-Fitr"], ["عيد القوات المسلحة", "Armed Forces Day"], ["عيد الميلاد المجيد", "Coptic Christmas"], ["عيد تحرير سيناء", "Sinai Liberation Day"], ["يناير", "January"], ["فبراير", "February"], ["مارس", "March"], ["أبريل", "April"], ["مايو", "May"], ["يونيو", "June"], ["يوليو", "July"], ["أغسطس", "August"], ["سبتمبر", "September"], ["أكتوبر", "October"], ["نوفمبر", "November"], ["ديسمبر", "December"], ["السنة التالية", "Next year"], ["السنة السابقة", "Previous year"], ["هذا الشهر", "This month"], ["متدرب", "Trainee"], ["نشط", "Active"], ["موظف مؤقت", "Temporary employee"], ["موظف دائم", "Permanent employee"], ["الوردية 1", "Shift 1"], ["الوردية 2", "Shift 2"], ["الوردية", "Shift"], ["عيادة العجمي", "Agamy Clinic"], ["عيادة جناكليس", "Gianaclis Clinic"], ["انتهى ولم يُغلق", "Ended and not closed"], ["انصراف غير مسجل", "Check-out not recorded"], ["بدل متكرر بانتظار الموافقة", "recurring allowance(s) pending approval"], ["بند مالي بانتظار الموافقة", "pending financial item"], ["اعتمد أو ارفض", "Approve or reject"], ["عطلة لعام", "Holidays for year"], ["يوم عمل في الشهر", "work days in the month"], ["يوم-موظف بلا تسجيل", "employee-days without a record"], ["أجهزة", "devices"], ["موظفين", "employees"], ["منها", "of which"], ["بينها", "among them"]];
var RXS=[[/(\d)\s*م(?![\u0600-\u06ff])/g,'$1 m'],[/(\d)\s*ساعة(?![\u0600-\u06ff])/g,'$1 h'],[/(\d)\s*يوم(?![\u0600-\u06ff])/g,'$1 d'],[/(\d)\s*سجل(?![\u0600-\u06ff])/g,'$1 record(s)'],[/(\d)\s*كود(?![\u0600-\u06ff])/g,'$1 code(s)'],[/(\d)\s*ثانية/g,'$1 s'],[/\s*،\s*/g,', '],[/؛/g,';'],[/؟/g,'?'],[/ث(?![\u0600-\u06ff])/g,'s']];
var AR=/[\u0600-\u06ff]/;
PH.sort(function(a,b){return b[0].length-a[0].length});
var esc=function(x){return x.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')};
var PR=PH.map(function(p){return [new RegExp('(?<![\\u0600-\\u06ff])'+esc(p[0])+'(?![\\u0600-\\u06ff])','g'),p[1]]});
var cache={};
function lang(){try{var c=JSON.parse(localStorage.getItem('attapp:cfg.v2')||'{}');return c.lang==='en'?'en':'ar'}catch(e){return 'ar'}}
var NAMES=[],nsig='';
var DATA=[];function loadNames(){try{var raw=(localStorage.getItem('attapp:emp.v2')||'')+'|'+(localStorage.getItem('attapp:en.v1')||'');if(raw===nsig)return;nsig=raw;raw=raw.split('|')[0];try{var dm=JSON.parse(localStorage.getItem('attapp:en.v1')||'{}');DATA=Object.keys(dm).filter(function(k){return k&&dm[k]&&String(dm[k]).trim()}).sort(function(a,b){return b.length-a.length}).map(function(k){return [k.trim(),String(dm[k]).trim()]})}catch(e){DATA=[]}var l=(JSON.parse(raw).list)||[];NAMES=l.filter(function(e){return e&&e.name&&e.nameEn&&e.nameEn.trim()}).map(function(e){return [e.name.trim(),e.nameEn.trim()]}).sort(function(a,b){return b[0].length-a[0].length});cache={}}catch(e){}}
function tr(v){
 if(!AR.test(v))return v;
 var hit=cache[v];if(hit!==undefined)return hit;
 var r=v,k;
 for(k=0;k<NAMES.length;k++){if(r.indexOf(NAMES[k][0])>=0)r=r.split(NAMES[k][0]).join(NAMES[k][1])}
 for(k=0;k<DATA.length;k++){var q=DATA[k][0],ix=r.indexOf(q);while(ix>=0){var pre=ix>0?r.charAt(ix-1):'',post=r.charAt(ix+q.length);if(!AR.test(pre)&&!AR.test(post)){r=r.slice(0,ix)+DATA[k][1]+r.slice(ix+q.length);ix=r.indexOf(q,ix+DATA[k][1].length)}else ix=r.indexOf(q,ix+1)}}
 if(AR.test(r)){for(k=0;k<PR.length;k++){if(!AR.test(r))break;r=r.replace(PR[k][0],PR[k][1])}}
 if(AR.test(r)){for(k=0;k<RXS.length;k++)r=r.replace(RXS[k][0],RXS[k][1])}
 cache[v]=r;return r}
var tracked=[],ATTRS=['placeholder','title','aria-label','alt'];
var busy=0,cur='ar';
function doText(n){var v=n.nodeValue;if(n.parentNode&&n.parentNode.closest&&n.parentNode.closest('#mp-dn,.xt-raw,.xt-tk,.mp-tk3d'))return;if(n.__t!==undefined&&v===n.__t)return;if(!AR.test(v))return;var t=tr(v);if(t!==v){n.__o=v;n.__t=t;n.nodeValue=t;tracked.push(n)}}
function doEl(e){for(var i=0;i<ATTRS.length;i++){var a=ATTRS[i],v=e.getAttribute&&e.getAttribute(a);if(v&&AR.test(v)){var t=tr(v);if(t!==v){e.setAttribute(a,t);(e.__oa=e.__oa||{})[a]=[v,t];tracked.push(e)}}}}
function sweep(root){var w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:function(n){if(n.nodeType===1){var t=n.tagName;return(t==='SCRIPT'||t==='STYLE'||t==='TEXTAREA')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}return NodeFilter.FILTER_ACCEPT}});var n;while(n=w.nextNode()){if(n.nodeType===3)doText(n);else doEl(n)}}
function revert(){tracked.forEach(function(n){if(n.nodeType===3){if(n.__o!==undefined&&n.nodeValue===n.__t){n.nodeValue=n.__o}n.__t=undefined}else if(n.__oa){for(var a in n.__oa){var p=n.__oa[a];if(n.getAttribute(a)===p[1])n.setAttribute(a,p[0])}n.__oa=null}});tracked=[]}
function apply(){busy=0;var l=lang();var db=document.getElementById('mp-dnb');if(db)db.textContent=l==='en'?'Data names':'أسماء البيانات';var d=document.documentElement;
 if(l!==cur){cur=l;if(l==='ar')revert();d.classList.toggle('lang-en',l==='en');d.setAttribute('lang',l);d.setAttribute('dir',l==='en'?'ltr':'rtl');cache={};nsig=''}
 if(l==='en'){loadNames();if(document.body)sweep(document.body)}
 bar()}

function terms(){var o={},add=function(v){if(v&&typeof v==='string'&&AR.test(v)){v=v.trim();if(v)o[v]=1}};
 try{var c=JSON.parse(localStorage.getItem('attapp:cfg.v2')||'{}');(c.clinics||[]).forEach(function(k){add(k.name);(k.shifts||[]).forEach(function(h){add(h.n)})});(c.cats||[]).forEach(function(k){add(k.name)})}catch(e){}
 try{(JSON.parse(localStorage.getItem('attapp:emp.v2')||'{}').list||[]).forEach(function(e){add(e.job)})}catch(e){}
 try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^attapp:f\./.test(k)){((JSON.parse(localStorage.getItem(k))||{}).list||[]).forEach(function(x){add(x.sub)})}}}catch(e){}
 try{var r=JSON.parse(localStorage.getItem('attapp:rec.v2')||'{}');(r.list||[]).forEach(function(x){add(x.sub);add(x.name)})}catch(e){}
 return Object.keys(o)}
function openData(){var old=document.getElementById('mp-dn');if(old){old.remove();return}var en=lang()==='en',m={};try{m=JSON.parse(localStorage.getItem('attapp:en.v1')||'{}')}catch(e){}
 var w=document.createElement('div');w.id='mp-dn';w.className='mp-dn';w.dir=en?'ltr':'rtl';
 var h=document.createElement('div');h.className='mp-dn-h';h.textContent=en?'English names for your data':'الأسماء الإنجليزية للبيانات';w.appendChild(h);
 var p=document.createElement('div');p.className='mp-dn-p';p.textContent=en?'Facility names, job titles, categories and finance items. They show in English when the app language is English.':'أسماء المنشآت والمسميات الوظيفية والفئات وبنود المالية. تظهر بالإنجليزية عندما تكون لغة التطبيق إنجليزية.';w.appendChild(p);
 var ts=terms(),ins=[];if(!ts.length){var z=document.createElement('div');z.className='mp-dn-p';z.textContent=en?'Nothing to translate yet.':'لا توجد بيانات بعد.';w.appendChild(z)}
 ts.forEach(function(t){var r=document.createElement('label');r.className='mp-dn-r';var a=document.createElement('span');a.textContent=t;var i=document.createElement('input');i.type='text';i.dir='ltr';i.value=m[t]||'';i.placeholder='English';i.setAttribute('data-k',t);r.appendChild(a);r.appendChild(i);w.appendChild(r);ins.push(i)});
 var bt=document.createElement('div');bt.className='mp-dn-b';
 var sv=document.createElement('button');sv.type='button';sv.className='mp-langbtn';sv.textContent=en?'Save':'حفظ';sv.onclick=function(){var n={};ins.forEach(function(i){var v=i.value.trim();if(v)n[i.getAttribute('data-k')]=v});try{localStorage.setItem('attapp:en.v1',JSON.stringify(n))}catch(e){}cache={};w.remove();setTimeout(apply,30)};
 var cb=document.createElement('button');cb.type='button';cb.className='mp-langbtn';cb.textContent=en?'Close':'إغلاق';cb.onclick=function(){w.remove()};bt.appendChild(sv);bt.appendChild(cb);w.appendChild(bt);document.body.appendChild(w)}
function bar(){var b=document.getElementById('mp-bar');if(!b)return;var r=b.querySelector('.mp-bar-r');if(!r||b.querySelector('#mp-lang'))return;var x=document.createElement('button');x.id='mp-lang';x.type='button';x.className='mp-langbtn';x.setAttribute('data-lang',lang());x.textContent=lang()==='en'?'ع':'EN';x.onclick=function(){window.__langSwitch(lang()==='en'?'ar':'en')};r.insertBefore(x,r.firstChild);}
function dnCard(){return;var g=document.getElementById('set-cards');if(!g)return;var l=lang(),x=document.getElementById('mp-dncard');if(x&&x.getAttribute('data-l')===l)return;if(x)x.remove();x=document.createElement('button');x.id='mp-dncard';x.type='button';x.className='att-btn set-card';x.setAttribute('data-l',l);x.onclick=openData;var ic={innerHTML:'<svg viewBox="0 0 24 24" class=\"gi\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d="M4 6h9M8.5 4v2M6 6c.6 3 2.6 5.4 5.5 7M12 6c-.6 3-3 5.8-7 7.5M13 20l4-9 4 9M14.5 17h5"/></svg>'};x.innerHTML='<span class="set-ic">'+(ic?ic.innerHTML:'')+'</span><span class="set-tx"><b>'+(l==='en'?'Data names':'أسماء البيانات')+'</b><small>'+(l==='en'?'English names for facilities, job titles, categories and finance items':'الأسماء الإنجليزية للمنشآت والمسميات والفئات وبنود المالية')+'</small></span>';g.appendChild(x)}
window.__xmOpenData=openData;
window.__langSwitch=function(l){
 if(window.__setLang){window.__setLang(l)}else{try{var c=JSON.parse(localStorage.getItem('attapp:cfg.v2')||'{}');c.lang=l;localStorage.setItem('attapp:cfg.v2',JSON.stringify(c))}catch(e){}}
 var x=document.getElementById('mp-lang');if(x){x.setAttribute('data-lang',l);x.textContent=l==='en'?'ع':'EN'}
 setTimeout(apply,60);setTimeout(apply,400)};
function sched(){if(busy)return;busy=setTimeout(apply,40)}
var mo=new MutationObserver(function(){sched()});
function start(){mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});setInterval(function(){var l=lang();if(l!==cur||(l==='en'&&nsig!==(localStorage.getItem('attapp:emp.v2')||'')))sched()},500);apply()}
['alert','confirm','prompt'].forEach(function(k){var o=window[k];window[k]=function(m,d){if(lang()==='en'&&typeof m==='string'){loadNames();m=tr(m)}return o.call(window,m,d)}});
window.__langTr=tr;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

;
/* gen43: one page. Supabase login gate + cloud sync + employee check-in + attendance import. */
(function(){
var SB_URL='https://lvchyqtlxffoupvwnpuv.supabase.co',SB_KEY='sb_publishable_AAnr22BhFeJChGjmzUfQHQ_ZR21f8oq';
var LS=window.localStorage,H=document.documentElement,sb=null,ORG=null,USER=null,PULLING=false;
function release(){H.classList.remove('mpg-pending')}
function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function lang(){try{var c=LS.getItem('attapp:cfg.v2');if(c===null)return LS.getItem('mpcloud:lang')==='en'?'en':'ar';return JSON.parse(c).lang==='en'?'en':'ar'}catch(e){return 'ar'}}
var D={ar:{short:'مساعد الحضور والرواتب',title:'مساعد الحضور والرواتب',sub:'نظام واحد: الرواتب وتسجيل الحضور',login:'دخول',signup:'حساب جديد',email:'البريد الإلكتروني',pass:'كلمة المرور (6 أحرف على الأقل)',
 es:'التسجيل بالبريد غير مفعّل في Supabase (Email provider).',confirm:'افتح بريدك لتأكيد الحساب ثم سجل الدخول.',loading:'جاري التحميل...',
 nolib:'تعذر الاتصال بخدمة النسخ الاحتياطي. تأكد من الإنترنت.',offline:'فتح النظام بدون اتصال',
 empv:'تسجيل الحضور',checkin:'تسجيل حضور',checkout:'تسجيل انصراف',loc:'جاري تحديد موقعك...',nolocperm:'لم يتم السماح بالموقع. فعّل الموقع في المتصفح ثم أعد المحاولة.',
 done:'تم التسجيل',inside:'داخل نطاق المنشأة',outside:'خارج نطاق المنشأة (سيراجعه المدير)',late:'التأخير (دقيقة)',early:'الانصراف المبكر (دقيقة)',
 mgn:'اسم المدير (اختياري)',mgp:'رقم الهاتف (اختياري)',mgg:'المحافظة (اختياري)',mga:'المنطقة (اختياري)',mgad:'العنوان (اختياري)',mgsel:'اختر المحافظة',susp:'هذا الحساب موقوف مؤقتًا من إدارة المنصة. تواصل مع الإدارة لإعادة التفعيل.',dis:'هذا الحساب معطّل من إدارة المنصة.',govs:['القاهرة','الجيزة','الإسكندرية','الدقهلية','البحر الأحمر','البحيرة','الفيوم','الغربية','الإسماعيلية','المنوفية','المنيا','القليوبية','الوادي الجديد','السويس','الشرقية','أسوان','أسيوط','بني سويف','بورسعيد','دمياط','جنوب سيناء','كفر الشيخ','مطروح','الأقصر','قنا','شمال سيناء','سوهاج'],noemp:'حسابك غير مربوط بموظف. اطلب من المدير إضافة بريدك ثم ادخل مجددًا.',inn:'حضور',outt:'انصراف',late2:'تأخير',my:'سجلي',days:'الأيام',
 newmgr:'هل أنت مدير؟ أنشئ مساحة عمل جديدة',orgname:'اسم الجهة/المنشأة',create:'إنشاء',logout:'خروج',
 cloud:'النسخة الاحتياطية لملفاتي',ctitle:'النسخة الاحتياطية لملفاتي',close:'إغلاق',
 s1:'1) مزامنة البيانات',who:'الحساب',org:'مساحة العمل',role:'الدور',last:'آخر مزامنة',never:'لم تتم بعد',
 push:'رفع بيانات هذا الجهاز للسحابة',pull:'تنزيل بيانات النسخة الاحتياطية لهذا الجهاز',auto:'رفع تلقائي بعد كل تعديل',
 hint1:'الصور والملفات المرفقة تبقى على الجهاز ولا تُرفع. باقي البيانات (الموظفون، الحضور، المالية، الإعدادات) ترفع كاملة.',
 pushq:'سيتم استبدال بيانات النسخة الاحتياطية ببيانات هذا الجهاز. متابعة؟',pullq:'سيتم استبدال بيانات هذا الجهاز ببيانات النسخة الاحتياطية، وتُحفظ نسخة احتياطية قبلها. متابعة؟',
 conflict:'النسخة الاحتياطية تغيّرت من جهاز آخر بعد آخر مزامنة لك. لن يتم الرفع التلقائي. اختر رفع أو تنزيل.',
 pushed:'تم الرفع',pulled:'تم التنزيل',readonly:'دورك لا يسمح بالتعديل في النسخة الاحتياطية.',
 s2:'2) المنشآت',nolat:'بدون موقع',setloc:'استخدم موقعي الحالي',rad:'النطاق (متر)',syncc:'مزامنة المنشآت',
 s3:'3) الموظفون',empmail:'البريد الإلكتروني للموظف',canview:'يرى سجله',syncE:'حفظ ومزامنة الموظفين',
 hint3:'الموظف يفتح نفس الرابط ويسجل حساب جديد بنفس البريد، فيظهر له زر الحضور والانصراف. الرواتب لا تُنقل لحسابه.',
 claimed:'مفعّل',waiting:'بانتظار تسجيله',nocl:'بدون منشأة',noemails:'لا يوجد موظفون.',
 s4:'4) استيراد الحضور من تسجيل الحضور',month:'الشهر',preview:'معاينة',impclean:'استيراد السليم فقط',impall:'استيراد الكل (بما فيه ما يحتاج مراجعة)',
 pv:function(a){return 'جاهز: '+a.ok+' · يحتاج مراجعة: '+a.rev+' · موجود مسبقًا (تخطي): '+a.skip+' · شهر مقفل: '+a.closed+' · غير مربوط: '+a.unk},
 imported:function(n){return 'تمت إضافة '+n+' سجل حضور'},aion:'الاستيراد التلقائي: مفعّل',aioff:'الاستيراد التلقائي: متوقف',aihint:'يضيف تسجيلات الحضور السليمة تلقائيًا إلى الشهر الحالي المفتوح. ما يحتاج مراجعة والأشهر المقفلة تبقى في المعاينة.',aitoast:function(n){return 'تم استيراد حضور '+n+' تلقائيًا'},aireload:'تحديث الآن',bkt:'5) نسخة احتياطية كاملة',bkh:'ملف واحد على جهازك فيه كل بياناتك: الموظفون والحضور والرواتب والمالية والإعدادات وسجل تسجيل الحضور. صور ومستندات الموظفين لها كود ملفات منفصل في الإعدادات العامة.',bkdl:'تنزيل كل بياناتي',bkcsv:'تنزيل سجل تسجيل الحضور (Excel)',bkrs:'استعادة من ملف',bklast:function(x){return x?'آخر نسخة: '+x:'لم تؤخذ نسخة بعد'},bkbusy:'جارٍ تجهيز الملف…',bkok:'تم تنزيل الملف',bkblock:'تنزيل البيانات متوقف لهذا الحساب من إدارة المنصة.',bkbad:'هذا ليس ملف نسخة احتياطية صالحًا',bkcf:'سيتم استبدال بيانات هذا الجهاز بمحتوى الملف، وتُحفظ نسخة أمان قبل ذلك. المتابعة؟',bkdone:'تمت الاستعادة. جارٍ إعادة التحميل…',cpa:'العنوان',cpna:'لم يُسجَّل عنوان. أضفه من الإعدادات > إعدادات المنشآت.',cpd:'تفاصيل المنشأة',cpdays:'أيام العمل',cphours:'ساعات العمل اليومية',cpsh:'الورديات',cphol:'الإجازات الرسمية',cpgps:'موقع الحضور (GPS)',cpnogps:'غير محدد',cprad:'النطاق',cpm:'متر',cpst:'الحالة',cpact:'نشطة',cpina:'متوقفة',cpemp:'الموظفون المسجلون في المنشأة',cpnoe:'لا يوجد موظفون مسجلون',cpmore:function(n){return '+'+n},cpall:'كل المنشآت',cpopen:'مفتوحة الآن',cpclosed:'مغلقة الآن',cpclose:'إغلاق',cpmap:'فتح الموقع على الخريطة',cptoday:'اليوم',cpnone:'لم يسجل',cpdn:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],cpcnt:function(n){return n+' موظف'},cpin:'حاضر',cplate:'متأخر',cardt:'النسخة الاحتياطية لملفاتي',cardd:'الحساب، المزامنة، المنشآت، الموظفون، الاستيراد التلقائي وطلبات الحضور',pqt:'طلبات الحضور المعلقة',pqe:'لا توجد طلبات معلقة',pqh:'عند إيقاف الاستيراد التلقائي يظهر كل تسجيل حضور هنا: اعتماد يضيفه حاضرًا، ورفض يحسبه غياب. الإشعار داخل التطبيق فقط (شارة حمراء على الإعدادات)، وليس إشعار هاتف.',ap:'اعتماد',rj:'رفض (غياب)',apall:'اعتماد الكل',pqrev:'يحتاج مراجعة',pqlate:function(n){return 'متأخر '+n+' د'},pqlog:function(a,r){return 'اعتماد حضور من النسخة الاحتياطية: '+a+' ، رفض (غياب): '+r},nodata:'لا توجد بيانات',saved:'تم الحفظ',
 cnt:function(n){return n+' موظف'},stp:'حاضر',stl:'متأخر',stn:'لم يسجل بعد',stu:'غير مربوط',stlate:function(n){return 'متأخر '+n+' د'},stout:'انصرف',today2:'اليوم',addt:'إضافة موظف',fname:'الاسم بالعربية',fnameen:'الاسم بالإنجليزية (اختياري)',fjob:'المسمى الوظيفي',fclinic:'المنشأة',fshift:'الوردية',fstart:'تاريخ بداية العمل',fsal:'الراتب الشهري',flate:'خصم التأخير لهذا الموظف',addb:'إضافة الموظف',needname:'اكتب اسم الموظف.',needclinic:'أضف منشأة أولًا من الإعدادات.',added:'تمت إضافة الموظف',emplist:'الموظفون'},
en:{short:'Mosaed Payroll & Attendance',title:'Mosaed Payroll & Attendance',sub:'One system: payroll and attendance check-in',login:'Sign in',signup:'New account',email:'Email',pass:'Password (min 6 characters)',
 es:'Email sign-up is disabled in Supabase (Email provider).',confirm:'Check your email to confirm, then sign in.',loading:'Loading...',
 nolib:'Could not reach the backup service. Check your internet.',offline:'Open the system offline',
 empv:'Attendance check-in',checkin:'Check in',checkout:'Check out',loc:'Getting your location...',nolocperm:'Location was not allowed. Enable location in the browser and retry.',
 done:'Recorded',inside:'Inside the facility area',outside:'Outside the facility area (manager will review)',late:'Late (min)',early:'Early leave (min)',
 mgn:'Manager name (optional)',mgp:'Phone (optional)',mgg:'Governorate (optional)',mga:'Area (optional)',mgad:'Address (optional)',mgsel:'Select governorate',susp:'This account is temporarily suspended by the platform owner. Contact them to reactivate.',dis:'This account is disabled by the platform owner.',govs:['Cairo','Giza','Alexandria','Dakahlia','Red Sea','Beheira','Fayoum','Gharbia','Ismailia','Menoufia','Minya','Qalyubia','New Valley','Suez','Sharqia','Aswan','Assiut','Beni Suef','Port Said','Damietta','South Sinai','Kafr El Sheikh','Matrouh','Luxor','Qena','North Sinai','Sohag'],noemp:'Your account is not linked to an employee. Ask the manager to add your email, then sign in again.',inn:'In',outt:'Out',late2:'Late',my:'My records',days:'Days',
 newmgr:'Are you a manager? Create a new workspace',orgname:'Organization name',create:'Create',logout:'Sign out',
 cloud:'Backup',ctitle:'Backup and check-in',close:'Close',
 s1:'1) Data sync',who:'Account',org:'Workspace',role:'Role',last:'Last sync',never:'Not yet',
 push:'Upload this device data to the backup',pull:'Download cloud data to this device',auto:'Upload automatically after each change',
 hint1:'Photos and attached files stay on the device and are not uploaded. Everything else (employees, attendance, finance, settings) is uploaded.',
 pushq:'Backup data will be replaced by this device data. Continue?',pullq:'This device data will be replaced by the backup data. A backup copy is kept first. Continue?',
 conflict:'The cloud changed from another device after your last sync. Auto upload is paused. Choose upload or download.',
 pushed:'Uploaded',pulled:'Downloaded',readonly:'Your role cannot edit the backup.',
 s2:'2) Facilities',nolat:'No location',setloc:'Use my current location',rad:'Radius (m)',syncc:'Sync facilities',
 s3:'3) Employees',empmail:'Employee email',canview:'Can see own records',syncE:'Save and sync employees',
 hint3:'The employee opens the same link and signs up with the same email, then sees the check-in and check-out buttons. Salaries are not sent to their account.',
 claimed:'Active',waiting:'Waiting for sign-up',nocl:'No facility',noemails:'No employees.',
 s4:'4) Import attendance from check-in',month:'Month',preview:'Preview',impclean:'Import clean only',impall:'Import all (including needs review)',
 pv:function(a){return 'Ready: '+a.ok+' · Needs review: '+a.rev+' · Already there (skipped): '+a.skip+' · Closed month: '+a.closed+' · Not linked: '+a.unk},
 imported:function(n){return n+' attendance record(s) added'},aion:'Auto-import: ON',aioff:'Auto-import: OFF',aihint:'Adds clean check-ins to the open current month automatically. Records needing review and closed months stay in the preview.',aitoast:function(n){return n+' check-in(s) imported automatically'},aireload:'Refresh now',bkt:'5) Full backup',bkh:'One file on your device with all your data: employees, attendance, payroll, finance, settings and the check-in log. Employee photos and documents have a separate files code in General settings.',bkdl:'Download all my data',bkcsv:'Download check-in log (Excel)',bkrs:'Restore from file',bklast:function(x){return x?'Last backup: '+x:'No backup yet'},bkbusy:'Preparing the file…',bkok:'File downloaded',bkblock:'Data download is turned off for this account by the platform owner.',bkbad:'Not a valid backup file',bkcf:'This replaces this device\'s data with the file contents. A safety copy is kept first. Continue?',bkdone:'Restored. Reloading…',cpa:'Address',cpna:'No address saved. Add it in Settings > Facilities settings.',cpd:'Facility details',cpdays:'Working days',cphours:'Daily hours',cpsh:'Shifts',cphol:'Public holidays',cpgps:'Check-in location (GPS)',cpnogps:'Not set',cprad:'Radius',cpm:'m',cpst:'Status',cpact:'Active',cpina:'Inactive',cpemp:'Employees registered here',cpnoe:'No employees registered',cpmore:function(n){return '+'+n},cpall:'All facilities',cpopen:'Open now',cpclosed:'Closed now',cpclose:'Close',cpmap:'Open location on map',cptoday:'Today',cpnone:'Not in yet',cpdn:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],cpcnt:function(n){return n+' employee(s)'},cpin:'Present',cplate:'Late',cardt:'Backup',cardd:'Account, sync, facilities, employees, auto-import and check-in approvals',pqt:'Pending check-ins',pqe:'No pending requests',pqh:'With auto-import off, every check-in appears here: Approve adds it as present, Reject counts it as absent. Notification is in-app only (a red badge on Settings), not a phone push.',ap:'Approve',rj:'Reject (absent)',apall:'Approve all',pqrev:'Needs review',pqlate:function(n){return 'Late '+n+' min'},pqlog:function(a,r){return 'Backup check-ins approved: '+a+', rejected (absent): '+r},nodata:'No data',saved:'Saved',
 cnt:function(n){return n+' employee(s)'},stp:'Present',stl:'Late',stn:'Not in yet',stu:'Not linked',stlate:function(n){return 'Late '+n+' min'},stout:'Left',today2:'Today',addt:'Add employee',fname:'Name in Arabic',fnameen:'Name in English (optional)',fjob:'Job title',fclinic:'Facility',fshift:'Shift',fstart:'Start date',fsal:'Monthly salary',flate:'Lateness deduction for this employee',addb:'Add employee',needname:'Enter the employee name.',needclinic:'Add a facility first in Settings.',added:'Employee added',emplist:'Employees'}};
function t(k,a,b){var v=D[lang()][k];if(v===undefined)v=D.ar[k]||k;return typeof v==='function'?v(a,b):v}
var IC={pin:'<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 out:'<svg viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/></svg>',
 plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
 cloud:'<svg viewBox="0 0 24 24"><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5H7z"/></svg>',
 up:'<svg viewBox="0 0 24 24"><path d="M12 16V5M7 10l5-5 5 5M5 20h14"/></svg>',
 down:'<svg viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',
 ok:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'};
function msg(c,tx){return '<div class="gt-m gt-'+c+'">'+esc(tx)+'</div>'}
var css=document.createElement('style');css.textContent='\
html.mpg-pending body>*:not(#mp-gate){visibility:hidden!important} .mp-spin{width:34px;height:34px;border-radius:50%;border:3px solid #cfe8f0;border-top-color:#1c7f96;animation:mp-spin .8s linear infinite;pointer-events:none}@keyframes mp-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.mp-spin{animation:none}}\
#mp-gate,#mp-cl,#mp-cp{position:fixed;inset:0;z-index:2147483000;overflow:auto;background:#f4fafc;font-family:Alexandria,Tahoma,sans-serif;color:#17323b;-webkit-text-size-adjust:100%}\
#mp-cl{z-index:2147482000}#mp-cp{z-index:2147482500}\
#mp-gate[hidden],#mp-cl[hidden],#mp-cp[hidden]{display:none!important}\
.gt-top{position:sticky;top:0;z-index:5;background:#31accc;color:#fff;padding:10px 14px;padding-top:max(10px,env(safe-area-inset-top));display:flex;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 2px 8px rgba(30,86,104,.18)}\
.gt-brand{display:flex;align-items:center;gap:10px;min-width:0;font-weight:700;font-size:15px}.gt-brand span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\
.gt-logo{flex:none;width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.2);display:grid;place-items:center}.gt-logo svg{width:22px;height:22px}\
.gt-tools{display:flex;gap:8px;flex:none}\
#mp-gate svg,#mp-cl svg,#mp-cp svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\
#mp-gate button,#mp-cl button,#mp-cp button{font:inherit;border:0;border-radius:12px;min-height:44px;padding:10px 14px;background:#31accc;color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background .15s}\
#mp-gate button:hover,#mp-cl button:hover,#mp-cp button:hover{background:#2597b5}#mp-gate button:active,#mp-cl button:active{filter:brightness(.95)}\
#mp-gate button.alt,#mp-cl button.alt,#mp-cp button.alt{background:#e8f6fa;color:#1e5668}#mp-gate button.alt:hover,#mp-cl button.alt:hover{background:#d3edf5}\
.gt-tools button{background:rgba(255,255,255,.95)!important;color:#1e5668!important;min-height:38px!important;min-width:38px;padding:0 12px!important;font-size:13px;font-weight:600}\
button.gt-ai{width:100%;min-height:46px!important;border-radius:14px;background:#e4e8ea!important;color:#567!important;font-weight:700}button.gt-ai.on{background:#1b8a4b!important;color:#fff!important}.gt-hint{font-size:12px;color:#4f6672;margin:6px 0 10px}\
#mp-cloudcard[data-n]:after,.att-tabs8 .att-seg[data-n]:after{content:attr(data-n);position:absolute;top:-6px;inset-inline-end:-6px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:#d93b3b;color:#fff;font:700 11px/18px Alexandria,sans-serif;text-align:center}.gt-pq{border:1px solid #d6e6ec;border-radius:14px;padding:10px 12px;margin:8px 0}button.gt-yes{background:#1b8a4b!important;color:#fff!important}button.gt-no{background:#fff!important;color:#c0392b!important;border:1px solid #e3b3ad!important}\
#mp-cp .gt-w{max-width:620px;margin:0 auto;padding:14px 14px 40px}#mp-cp .cp-c{background:#fff;border:1px solid #d6e6ec;border-radius:18px;padding:14px;margin:12px 0}#mp-cp h2{font-size:17px;margin:0 0 8px}#mp-cp .cp-kv{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid #eef4f6;font-size:14px}#mp-cp .cp-kv:last-child{border:0}#mp-cp .cp-kv span:first-child{color:#4f6672;flex:none}#mp-cp .cp-kv span:last-child{text-align:end;min-width:0;overflow-wrap:anywhere}#mp-cp .cp-e{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #eef4f6}#mp-cp .cp-e:last-child{border:0}#mp-cp .cp-av{width:36px;height:36px;border-radius:50%;background:#e8f6fa;color:#1e5668;display:grid;place-items:center;font-weight:700;flex:none}#mp-cp .cp-e b{display:block;font-size:14px}#mp-cp .cp-e small{color:#4f6672;font-size:12px}#mp-cp .cp-t{margin-inline-start:auto;font-size:12px;padding:2px 9px;border-radius:99px;background:#eef2f4;color:#567;white-space:nowrap}#mp-cp .cp-t.p{background:#e4f6ec;color:#146c3b}#mp-cp .cp-t.l{background:#fff1d6;color:#7a4b00}#mp-cp button.cp-l{background:#e8f6fa;color:#1e5668;width:100%;margin-top:8px}.mp-cls{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}.mp-cls button{border:0;border-radius:99px;background:rgba(255,255,255,.22);color:#fff;font:600 13px Alexandria,sans-serif;padding:6px 14px;min-height:32px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}.mp-cls button.op{background:#fff;color:#146c3b;box-shadow:0 0 0 3px rgba(27,138,75,.45)}.mp-cls button.op:before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#1b8a4b;margin-inline-end:6px}.mp-cls button.cl{opacity:.5;background:rgba(255,255,255,.12);filter:grayscale(.6)}.mp-cls button:active{background:rgba(255,255,255,.4)}button.gt-big{width:100%;font-size:17px;font-weight:600;min-height:54px!important;margin:14px 0 4px}\
button.gt-in{background:#1b8a4b!important}button.gt-out{background:#d9822b!important}button:disabled{opacity:.55;cursor:default}\
.gt-w{max-width:560px;margin:0 auto;padding:16px 14px 40px}\
.gt-hero{text-align:center;margin:6px 0 16px}.gt-ic{width:60px;height:60px;border-radius:20px;background:#e8f6fa;color:#31accc;display:grid;place-items:center;margin:0 auto 10px}.gt-ic svg{width:30px!important;height:30px!important}\
.gt-hero h1{margin:0 0 4px;font-size:20px;color:#1e5668}.gt-hero p{margin:0;font-size:13px;color:#4f6672}\
.gt-c{background:#fff;border:1px solid #cfe9f1;border-radius:18px;padding:18px 16px;margin:0 0 14px;box-shadow:0 2px 10px rgba(49,172,204,.08)}\
.gt-c h2{margin:0 0 12px;font-size:17px;color:#1e5668}\
.gt-c label{display:block;font-size:13px;font-weight:600;margin:12px 0 5px;color:#456}\
.gt-c input,.gt-c select{width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;border:1.5px solid #b9dbe6;border-radius:12px;font:inherit;font-size:16px;background:#fff;color:#17323b}\
.gt-c input:focus{outline:0;border-color:#31accc;box-shadow:0 0 0 3px rgba(49,172,204,.2)}\
.gt-tabs{display:flex;gap:4px;margin-bottom:6px;background:#e8f6fa;padding:4px;border-radius:14px}.gt-tabs button{flex:1;background:transparent!important;color:#1e5668!important;min-height:42px!important;font-weight:600}.gt-tabs button.on{background:#31accc!important;color:#fff!important;box-shadow:0 2px 6px rgba(49,172,204,.35)}\
.gt-m{padding:10px;border-radius:12px;margin:8px 0;font-size:14px;line-height:1.6}.gt-ok{background:#e4f6ec;color:#146c3b}.gt-er{background:#fdeaea;color:#9b2c2c}.gt-nt{background:#e8f6fa;color:#1e5668}.gt-wn{background:#fff1d6;color:#7a4b00}\
.gt-s{font-size:12px;color:#4f6672;line-height:1.6}.gt-tw{overflow-x:auto}.gt-c table{width:100%;border-collapse:collapse;font-size:13px}.gt-c th,.gt-c td{padding:9px 6px;border-bottom:1px solid #e1f0f5;text-align:start}\
.gt-row{display:flex;flex-direction:column;gap:8px;border-bottom:1px solid #e1f0f5;padding:12px 0}.gt-row:last-child{border:0}.gt-row b{font-size:15px}\
.gt-kv{display:flex;justify-content:space-between;gap:10px;font-size:14px;padding:5px 0}.gt-kv span:first-child{color:#4f6672}\
.gt-chk{display:flex;align-items:center;gap:8px;font-size:14px;margin:6px 0}.gt-chk input{width:22px;height:22px;min-height:0;flex:none}\
.gt-tag{display:inline-block;padding:1px 9px;border-radius:99px;font-size:12px;background:#e8f6fa;color:#1e5668}.gt-tag.w{background:#fff1d6;color:#7a4b00}.gt-tag.g{background:#e4f6ec;color:#146c3b}\
.gt-g2{display:grid;grid-template-columns:1fr;gap:8px;margin-top:10px}\
@media(min-width:900px){#cp.gt-w{max-width:1000px}}\
.gt-split{display:grid;grid-template-columns:1fr;gap:14px}\
@media(min-width:760px){.gt-split{grid-template-columns:minmax(0,1fr) 270px;align-items:start}}\
.gt-main{background:#fff;border:1px solid #cfe9f1;border-radius:18px;padding:18px 16px;box-shadow:0 2px 10px rgba(49,172,204,.08)}\
.gt-main h2{margin:0 0 4px;font-size:18px;color:#1e5668}\
.gt-main label{display:block;font-size:13px;font-weight:600;margin:12px 0 5px;color:#456}\
.gt-main input,.gt-main select{width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;border:1.5px solid #b9dbe6;border-radius:12px;font:inherit;font-size:16px;background:#fff;color:#17323b}\
.gt-main .gt-chk input{width:22px;height:22px;min-height:0}\
.gt-f2{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.gt-side h3{margin:0 0 8px;font-size:15px;color:#1e5668}\
.gt-cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
@media(min-width:760px){.gt-cards{grid-template-columns:1fr}}\
.gt-card{background:#fff;border:1px solid #cfe9f1;border-radius:14px;padding:10px;font-size:13px;box-shadow:0 1px 6px rgba(49,172,204,.08);min-width:0}\
.gt-card summary{list-style:none;cursor:pointer;display:flex;gap:8px;align-items:center}.gt-card summary::-webkit-details-marker{display:none}\
.gt-av{flex:none;width:34px;height:34px;border-radius:50%;background:#e8f6fa;color:#1d6f86;display:grid;place-items:center;font-weight:700;font-size:14px}\
.gt-card .nm{min-width:0}.gt-card .nm b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gt-card .nm span{display:block;font-size:12px;color:#4f6672;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\
.gt-card .tg{margin-top:6px}.gt-card input[type=email]{width:100%;box-sizing:border-box;min-height:40px;padding:6px 8px;border:1.5px solid #b9dbe6;border-radius:10px;font:inherit;font-size:14px;margin-top:8px}\
.gt-card.st-p{border-color:#8fd3ac;background:#f0faf4}.gt-card.st-p .gt-av{background:#1b8a4b;color:#fff}\
.gt-card.st-l{border-color:#f0c27a;background:#fff8ea}.gt-card.st-l .gt-av{background:#d9822b;color:#fff}\
.gt-card.st-n{opacity:.55;filter:grayscale(.9)}\
.gt-card .nm span.sl{white-space:normal;overflow:visible;line-height:1.5;display:block;margin-top:5px;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:600;color:inherit}\
.st-p .sl{background:#d6f0e0;color:#146c3b}.st-l .sl{background:#ffe6b8;color:#7a4b00}.st-n .sl{background:#e3e9ec;color:#4a5a62}\
.gt-leg{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px;font-size:12px}.gt-leg i{font-style:normal;padding:1px 8px;border-radius:99px;font-weight:600}\
.gt-leg .p{background:#d6f0e0;color:#146c3b}.gt-leg .l{background:#ffe6b8;color:#7a4b00}.gt-leg .n{background:#e3e9ec;color:#4a5a62}\
#mp-cloudbtn{font-family:inherit;font-size:13px;font-weight:700;border:1px solid #31accc;background:#fff;color:#1d6f86;border-radius:999px;padding:4px 12px;min-height:32px;cursor:pointer;display:inline-flex;align-items:center;gap:5px;position:relative}\
#mp-cloudbtn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\
#mp-cloudcard.dot:not([data-n])::after{content:"";position:absolute;top:-2px;inset-inline-end:-2px;width:10px;height:10px;border-radius:50%;background:#d9822b}';
document.head.appendChild(css);
var gate=document.createElement('div');gate.id='mp-gate';gate.hidden=true;
var cl=document.createElement('div');cl.id='mp-cl';cl.hidden=true;
function mount(){if(!document.body){return setTimeout(mount,30)}document.body.appendChild(gate);document.body.appendChild(cl);document.body.appendChild(ov);start()}
function dirOf(){return lang()==='en'?'ltr':'rtl'}
function topbar(withOut){return '<div class="gt-top"><div class="gt-brand"><span>'+esc(t('short'))+'</span></div><div class="gt-tools"><button type="button" id="gt-lng">'+(lang()==='en'?'ع':'EN')+'</button>'+''+'</div></div>'}
function setLang(l){if(LS.getItem('attapp:cfg.v2')===null)LS.setItem('mpcloud:lang',l);else if(window.__langSwitch)window.__langSwitch(l);
 H.setAttribute('lang',l);H.setAttribute('dir',l==='en'?'ltr':'rtl');setTimeout(function(){if(!gate.hidden)view()},120)}
function wireTop(){var a=$('#gt-lng',gate);if(a)a.onclick=function(){setLang(lang()==='en'?'ar':'en')};var o=$('#gt-out',gate);if(o)o.onclick=function(){fullOut()}}
function frame(inner,withOut){gate.hidden=false;gate.dir=dirOf();gate.innerHTML=topbar(withOut)+'<div class="gt-w">'+inner+'</div>';wireTop()}
var CUR=null;function view(){if(CUR)CUR()}
function show(f){CUR=f;f()}
/* ---------- screens ---------- */
/* v9-0-28: the floating-tile logo (same asset, same look), centred on the loading screen, breathing + brand colour shift */
/* v9-0-55: the logo state is swapped by JavaScript, not CSS animation, so it changes even with reduce-motion on.
   One state per load (the index advances on every open) and one step every 2.8s while the loading screen is up.
   The fade comes from a CSS transition; with reduce-motion the transition is off, so the swap is instant. */
function FLC_DRV(){try{if(window.__xmFLC)return window.__xmFLC}catch(e){}
 var K='xm-flc-i',cur=0,timer=null,roots=[];
 try{cur=(parseInt(LS.getItem(K)||'0',10)||0)%4}catch(e){}
 try{LS.setItem(K,String((cur+1)%4))}catch(e){}
 function paint(root,idx){try{var im=root.querySelectorAll('.xm-flt img');for(var i=0;i<im.length;i++){im[i].style.opacity=(i===idx)?'1':'0'}}catch(e){}}
 function tick(){cur=(cur+1)%4;var live=[],i;for(i=0;i<roots.length;i++){if(roots[i]&&roots[i].isConnected)live.push(roots[i])}
  roots=live;for(i=0;i<live.length;i++)paint(live[i],cur);if(!roots.length&&timer){clearInterval(timer);timer=null}}
 window.__xmFLC={add:function(root){if(!root)return;paint(root,cur);if(roots.indexOf(root)<0)roots.push(root);if(!timer)timer=setInterval(tick,2800)},
  tick:tick,cur:function(){return cur}};
 return window.__xmFLC}
function FLC_CSS(){try{if(document.getElementById('xm-flc-css'))return;var st=document.createElement('style');st.id='xm-flc-css';
 st.textContent='.xm-flc{display:flex;justify-content:center;align-items:center;margin:0 auto;animation:xm-breathe 2.8s ease-in-out infinite}'+
 '.xm-flt{position:relative;width:76px;height:76px;border-radius:26px;overflow:hidden;background:#fff;box-shadow:0 10px 16px rgba(30,86,104,.32)}'+
 '.xm-flt img{position:absolute;left:0;top:0;width:100%;height:100%;display:block;object-fit:cover;opacity:0;transition:opacity .3s linear}'+
 '@keyframes xm-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}'+
 '@media (max-width:600px){.xm-flt{width:52px;height:52px;border-radius:17px}}'+
 '#mp-loading .xm-flt{width:140px;height:140px;border-radius:48px}'+
 '@media (max-width:600px){#mp-loading .xm-flt{width:104px;height:104px;border-radius:36px}}'+
 '#xm-splash .xm-flt{width:140px;height:140px;border-radius:48px}'+
 '@media (max-width:600px){#xm-splash .xm-flt{width:104px;height:104px;border-radius:36px}}'+
 '@media (prefers-reduced-motion:reduce){.xm-flc,.xm-flt img{animation:none!important;transition:none!important}}';

 document.head.appendChild(st)}catch(e){}}
function FLC_MARK(){FLC_CSS();return '<div class="xm-flc"><div class="xm-flt"><img class="xm-s1" src="data:image/png;base64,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" alt="Mosaed"><img class="xm-s2" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAGACAIAAAArpSLoAAAqwElEQVR42u3dd5RkV30n8N+996Wqeh2qc+6ZURqQhCSQkGSChUg2Nhgss9gsHBuDCYaDtTjsrtfG8bA+DtgsZ23C2mBsjLDhmGDARAmZYIGEEAoTO8z0dJrO3a9evvfuHz2hNZrQ0/2qu17V93M4Oj1Nn6pXL3zr5svcb44TAMBu4DgFAIAAAgAEEAAAAggAEEAAAAggAEAAAQAggAAAAQQAgAACAAQQAAACCAAQQAAACCAAQAABACCAAAABBAAIIAAABBAAIIAAABBAAIAAAgBAAAEAAggAAAEEAAggAAAEEAAggAAAEEAAgAACAEAAAQACCAAAAQQACCAAQAABACCAAAABBACAAAIABBAAAAIIABBAAAAIIABAAAEAIIAAAAEEAIAAAgAEEAAAAggAEEAAgAACAEAAAQACCAAAAQQACCAAAAQQACCAAAAQQACAAAIAQAABAAIIAAABBAAIIAAABBAAIIAAABBAAIAAAgAEEAAAAggAEEAAAAggAEAAAQAggAAAAQQAgAACAAQQAAACCAAQQAAACCAAQAABACCAAAABBAAIIAAABBAAIIAAABBAAIAAAgBAAAEAAggAAAEEAAggAAAEEAAggAAAEEAAgAACAEAAAQACCAAAAQQACCAAQAABACCAAKBBGDgFO6/C7JKOcB5yzUskccm0Lhk2EfVy1mzqAmcm1zZpi3FNOtIqJhYq5qdqJWULmhGRl6REzDUFzmGOA6hVL3XoWGqDkcrRYWuimFu2CrQyJTcYSSJ23j8TWqXMYDxelcVlUcKdWhuho4mlrmFea7Pry/YVRfsK1xxwjE7TaDZFl3nBp2lNKi/Vi0lyMonHA3V0NT4Uxo8GyVTCvVi6VuOGEXO/OZ7H436TevC96tOLzOVM5+l0a9Kcs7gi+++whl9BWhFj5/9LUkozU+tpVlrUdjXuUE3EiBSpXz4wNRpm81V0V4f560PtgSaLaLcujCZSJG3O/mZi9YNTa0XD3G7upNI1RL9Qzy/bd5QLNzUVnuY62z/O5VQeqsQPLgdfXQy+vpZ6SeKaZqMFUC5LQJ6yLRYRUZv2SOft6CUx5WmDs1LXZv58H9G+Kh/RPsf5USVyxXZTzovTm0ut17t2jZzpYdtXelutnJ6MXGG/vqPw6t7S7S1Oh2VlWYo3xK0thVtbCm8fpqNB8LVF/1PT/gO+8mTqikZpG8nr59R5PunadFNNtfNlN2wK0hmcUYPpfofVznmOt/GZvJgNWumvDbb+196mp5UK1T7UKwuFK/sLb+1v//ri2kcnVj+zknoycUX9F4jQCL1LdbFaOph9BYdobfuv45jmcMGsj5N896Dz9qHWKwvWDh/zC9uaXtjWdO9S5S9Hl76wHBXNOn9C0Q0PNFA0eEZ3QoeV7wfGS+Qtjv7KMzr/8pqunU+fM15QLn3uWQMf2t/Wlqs+FgQQbEWvzYtGBsFxpcWGnBzXGhLp//4e9xvP3nN7a7EWjueN/eWv39L3fFd4SYIAgrrVb5ttlGbxOjm+nVpU8tFr+37viq6aOqorC/YXnjnwrsFmBBDUrSHHbN921clL5EBuiz89KvrnG/t/vqulNg/vL67u+uNhK0jS+rv3EEBARNSbwcBcPVzI5e3UyZNPPGvox1oLtXyQvzbc+/5rWhFAUKeFoAL3YrnNW2nIsfL42f/pGX03Nzm1f5xvG2h/96DrxXXVHoQAAiKiwdJ2q2CuMIad/HWBfeRp5duai3k52t/c2/7OPtdL6mciIQIIiIiGbZO2PamlN1cB5MXpb/QVf64zZ+2773t6zx0lu25uPAQQEBEN2La7vTFvfRZ15mrU3EvLxu9d2ZnHi/Xn13WVVJ0UghBAQETU55jNaluNCwM2NYs8zep+z1U9Ob1Yz3IL7xpuq4T10BiEAAIiok6LlbexKISXyMH8jIH2kvStvcYzm3NckXnbYMstzfWwiAcCCIiIWoXRZW1nFI8ecAp5+bB7bbp7uCvX16vJMN+1ty1MYgQQ1IlhR3jpFnvimdZ7C/n4QvYS+fq+pn4r9xPNX9PdcnuTlfdPgQCC0+UCR2x5lZOSZQ7b+QigASd9Y1+5Pi7Zm4fcIOfDghBAcMpgwdzOChY9Tg7uJS+Jf7rs5nrG7Eav6Gy5upjvQhACCM4EkO2aW7wf+oRst3PwVLum9eqe1rq5ZM3C+JkOy4tzvDwfAghOh8g2esF6DN5r5CCArnP4nW3Ferpqr+h1XYvl9/gRQHBKhyV6+FaWv/Kk7M1DpcaL1Qva7Dq7arc3uc+wczxLHgEEp3RZRpe1tftBDhdy0BLhWvyOtjrc4Oi29qb81sIQQHDWFhf0UbSnkINRiAOGvrmlDpd5f3FrMb+1MAQQnLWnoCvxZdfCXNMaykMX2LUlq01Y9XfVnuaaZZI5PfgG2hVDCpe4YMzQJE7v67P+vXHOz+f8cvN/eeaXp//LFUlJKhXS23gkOlxmqhaHbww5jqatzHLsd2q9bcVL5Q3Nxbq8sYcde1/BfChQCKAaklod1LSXtQwwZ4CcdmY3CW5qzokJtkOb4jBNmmlJWkmVssSjeFEFy9ybSlYf5WZTDY7bGyg4gi0RXd6htTPZadf6jeQa4samHZoscjAIV6KUGGs12DWlnUi9a5utb676Wx5FgQDKNHq6n8s6b+XlK4TZem4k7GJF1+kmumL9ya7ZIcODNi9c/u7AvQbvz8NM1KuqP1nkI5Pzf38iOBzEa/zUCbmxkL5lsON1PdVdbfr6okmUEuWvgllXAZT03MmHf9Is9RNsSa9llHm6pC7jrvCk7HZz0Lfdb1BPlTfteMujJz50MnZNQfzsCfxhYLz+0dnRSvLuKzqq99Z7CpZJqILtqCf1OyZOJ7/mDVb7jQiRbQWQbXZa1lKoLus69Jdq+C7Smog8lfTZTqtRxaD87cMzH5r1XOs8tTzXtv9ssvLj7YUfb63WIIAhR9imk8dbLr+9YGerU8rdK575bgPpk4UBk13uE77HqeFpqIwRESk2XM3iz8Nr3vtnovOmz5ly4t+fWKveAXQ5Vh/PZQko993wsrRX3/hbwmlHdmRi2DK95DL6dF3TGK79YdCad1czgP5u0vOSiz3/rhDfWQrmqrZ8T4ch3HxWZnIaQIxpTkSB0cSvv9uwWhAcWRksmXSZg0oGC7UcQOtVdd1qVauYtiKTe5fiS/ZATWr+WKWKo3Wa8jkWMZ8BxEhQQkT8qtfxYidSI8vWhOJlL+zcXfsrAWndXrUF80cq8bHk0jMhvCQ+suJX7yN2cuPipTAEUIYBpFWasNarnN7nITIyDiBTFMzL6M290tSdRi2X/hkRuZbRWrXJ+iOBqqSbmQ7KRuMqzhotGwZR/maE5TKAXIqILBp+MfIic92XWZ/qtI2mWt4M4/QjafFqPZzHKpHWm3lxMZNUsZZkCbb9nd0QQJu+r5oGqf25yIvMdVhi36Y7wrxE1fzqgqeeSbtqz/6i1KQ39epBWsU2IIsR6fztk5HLAPLixG2/BmFRDc3c6DM33ZSg9V4nH7eQyaqVQJFSxC59ElyTx6qKJRQTJaCdq4JZ5k2tRYRFlQwUTS/dXAYx2lvjC3Gcjh2jagGUSL2ZST6elEk15wIZ/NSoSwRQ1bWSurHJRlJUyaDjbHJYv2uKAae2B+CerhyxqjXQys09Q64QVe0nZ4zt3mTHBgugAZMP2AigahlyBN/041rzffBnnslqlg50LXzOXI4DyuXwyd7LnNYsvVG1cogq8yxZ1Vrt1HR0vb4wEOMGGUXtlKk0LFr2csOt8dO7t2AUNzdsb8igbgtr2kEjBZCXqPLlrD4THv2kffyzNfKUJE43v+Z1RvuzavkM92369HZYZqth4CmChqqCKZdt9rDTpQP28c/WzqGb4ax+/GMyWc38lVdkOhNmM9C2bIm+TaSKl6qB7Np/pio+nkYEUB5ossVmD1sGx2uuzJnOUWU685eNUnk0o5H+HYbZu5mKlVbD2fXBH17x8DQigPKAXcbKS8ysyXmqVZgWkGp2yM9sKtCAIzbRE6+z6oNflHI0SPE0IoDykUAVudknjbU+LXFqaLaqjlbjpv3C3Zf9SeE04mf2DA84gvQlTrJrmkN2NmuAriZqEvmDAMpLAPlys92eptnCrv9vUfPVtXDcMS+lvXcY172pGi9uCj4aRssym8H+ewsmbWLkXp+TTQBNh/FcHOFpbED568JwTT59OTuQmE17zJt/P1keJX+M4mUmU7ZDwzaYJkaMMya0KJHTLtwBo9hdpTczGZuI5VSUthYzGGSwz7Zc4xKv081VVpthjAZqVWo8jQigfJgJ0xWZtojLOHizdR+17qvjC9nCxVpK40Hy9GIGQzR7NjHFtMsSPWZWAZTGDN35qILlxJhi44HExTtHpOmIl82in10277zUrdGX3SKnhz1fKAxoRADlRCVRDy0HuHjnSBk76mcTQN2m2XHRBSy8JB12MiuzjIexQP4ggPJCM3V0aRYX7xyC8UPZFQwHL76CjlZ7M9rnz5PyWJRwjgRCAOWEaxjByuMUncD128jkNJbdaJphy/aSC74a4yyr/eBnk3RJ29VbLgMQQBnzdMkMF2j6P3D9NjI4m5E0EiTZlICK1kWGApUMs7+QTQAdD2MviATyBwGUnzqYMrilRz8fx4u4hBuqYMyPktFKNs1A+wrCtS44zKeNVE9G+8AcraSkiSOAEEC5qYLxIDEslqypo/fgEm68lkrz0Yw2n+q/6HSwDstoz2g+yYiviDGWz63NoSGrYMpmWmuzyZ75Vjr5VVzFdYyImD4UZNM/2O5YZXbBUOi2eYlnMwx6NIiJ8zxuKQONWgUjOnO/ikMfSU9+FxeSiLTWJDLrid9rm10X2B7DS+VwdvvBn/AT4lojfxBAufu+P5VBj70/mfwSriURuYYYi0RWM8IuONBZ670Zbcd8LEomY01M5/lWhEYMoCcxDv1D/PgHdHCysUtARETjSTIVZjOxc7Boeefbyso1jcGMBgGdCMJFIiKGEhACKN/M2fvT7/1ONPbPadCg44PO7I43HmYzGmi4IC6000t/RsOgR9YHLmEQUKOqqxmAhvRo7DM09pm442bWcRNr3me4w7V2kCpaUN4YI1O031CN168k6cFK/LL2DF5qj8PFBQomAxmtBHTYl5UkRfULAVRXzPkHaf5BIpJOjyp2Mbud2S3MKChuETeIrW9Xcbohe+MPtLlfbvz9OX9AZ/7JiIi0JJWSjChaZdFCGi8a/pyuTNHwT1HmAaQZEWnGj/rZjEUccMyCdZ47ZK+hu8xsqmBHg6RkGl6K5cgQQHVZwwxneDhz5p+7voXVerGB264U1drXzDX4SCWbBpW+C0y26LJtV2RzLsd9RE9DQ9l316pimb+iPr01+IkgWsyiI6zNFHuMc4/TS9RgRuE5HSezcYJbAQEE9eFUAB1XfCrMIOBaBe89X1Vrj5NNm/GJKJ1XApcNAZS7B41xyne/CddVPPNBEk/4YSYv1V8wn7I9hh4uFDOqfyWVRG6MTkAA5QFTsYxZupLX2le4oFX2VY8zkSw1P1jJZijQkGOcU1l0TTGY0SjEUT/G8J8Gl8tGaJfHnU29WtwekmlofZ4Oqaf2TF3ol1SFXrCnvsKpTjdGLGG6qOWKdgerUPc4HUGMPxZktj0GY+qcL6r+jObBH65ExJFACKAcunXfc1n5JQVcwCfVjU7nj5BjGc0IGypYpSdPyOgxWKeTTQloLNIutpZHFSyXtRiFRekvWAAqcXMylCeTDGphPU9ZmLXXFO1GBqW3xSSZCuVTqo+AAMrHw4Zb9mKmJJvJoiOswzL6xNnX8dJkIKNlgKaiZBJfIgggnIJ6dTiLtVm7TLPL2lDe0Xw4oxbo8UCfp/YICCCoA14iRzKakNFvmxvnxA8Ws5kFNuLHXoIiEAII6vTCjq5l0xM/XDDOFFAMrQczWorsqB+enb8PCCCoJ64QhzLaomevI85MHHEsYyijLrCRQLpnl51GEiGAoL5MRDSbZFALG3ZMfrrJv12oHjuDjvM1KY9HaPcBBFD9Oqn1ZBajgfocq3h6tE6nMLqtDALoZCSPJRs76RBGCCCoL34Sj0YZ1MK6bNHJFBFVUjngZHPDjEUxLhAggOqZYuyQl0EVrNcyOi2biEqGyGop6BE/9jaOk0RrNAII6oxrmAcz2iW112JEVEnUsJ3RUtBegloXIIDq3HiU0T7xDnmpKpl8TyGrzQgTEhvuPYY0alCNOxUwjma5v6KTClM+qZQRY5wT44ybxLg+M9Xj1IIR2TwhTGvFGClJhQ7RdEW1P+NkICfjpN/absf5voJJOiCiwUI231jHIumKjUeFKhgCqMFYdneqiPGU/EXyT8pgjvwZFs4ZspLGIdcxkWYkmO1mXuaU4Wqy7xWF/VUPoDktJrIIoKGCQaTKjHfZGbQBjYbhwQiPHjR2ABGRUeimQje1PP3Mb5RcU+ESC+bIn1b+rA7mWDhnBNPZvq9wmnVGG6tf0lgluW3bEdpnG4J0u8HKRgajECdDzMAABNB5iyeiiUpNVBqiDVtoKH9GRwsqmObeBPPnZbCk40VTrm6vLqZ24ON4UXrYC6m7ZZuvM+jYBdNqc4wWkcENMxbEQZwWLNx7gADaTCoVe6jYI8rXbqhDzehwWQXTVJlh/pQOFihcEXKp9g5dHQwyaL0acMxuTUNZLYTopxKrqQACaBt1qB5yenjr/jO/0fGSihYomNf+tPZneGWahYssWbxgCWhHjtM1reN+kMlLdVi638yoD74SYTknQABliVllYZWp6cozv0mTFRYva3+W/Bntz+hgngUnjegkEUl/Rcl0Z/ajmYjVdJT2bnv8zhUlsz+jPvgTYeIaGP8BCKCqnlmzhcwWKj1pc/o0mGHRrFo9pgoDO3MYS8o4HsbbD6CnFXgm8zBOJMlkLDEADfIdQDvTiJv96S70UKFHtN6wY+8YxsmBIL61Zbs7eV1bNIasDApt00E0p0w8eLAut4vSC5TdNiVl7Gglg/HQN7YUB7JYCWg8VH6MbnjIeQno+0e//cKmA7E9YDrt5HQzu5WZJWY04Yo+pazIR7OYEbbXLWVyOKN+rDDuGXIdQJ6yl1em+MKXhTa5dapyIe0O5bQzpyzsDl3o1IUuctqF2czM5ka+wK7Bj4Q1VF097MXIH8h7CUhr09CsZePRi2heRPO0QrShk1uZZWW3caesnE5W7CCnm9tlbjeT1d441/hgqCbCeNCxauFgxkLtmmiBhnwHEGObW0GGJ0s8WSKPKKlw81QlQokWZZaZU2bFZuV0MaePFdq04wq7t14v87HaCKDlJJ6OEkw9hbwH0GU7kz5ExOSKkCsUjtPy2fkWjCgp9JDdop12KnRxp5sKHcxqYVYLz3nTkh8nhyryua27fyTHY3VCIn2g8QJoU+cimKFg5pxfpnanspu0080LndrpIrvMCm3MauVmS14+lyJx2E9r4UiO+wq3GSCALucERXMUzbG5h7XWipTklmm5ienK4rBoGqDm/Ubbfm7VdhgxNlIJa+FAxvzIS6RrCtxXgADarNRq0e4gtzvI7uSFsi50GFa7sIpkFIXVUfvH75rseFATJaAjFawDBAigi9RWjFZtt5LToYrd5HRwp4PsMrdbhd2W6891IKHRINxXcHY5gKIUxR/IfwAxYnq7q0xIp1vbLeS0c7uDip3a6WJ2mdut9Tqa8USQ7ivs5gGsSjkZxhvWWQLIaQBxTXKzY0lS3iTMZl0sK7udFbpYoU0XysxqNwr9jXOZvSQeqaTP39Vi3GycjiVIH6iDAFKa64DpZc1aN/46scpkNTGzTMVOKnQxu5M7bcJu5U4nNfg3r+ZPBLvc/nI8SPC8QT0EkMsSYbaTc2NkdwunnRU6qNDBrbJht/JGGuJ8GWfMMg6Fu9wOfThI/TgpWpgKD3kvARE9Z/8d1PEzDi7gph3zd3kO+qifKCyECE+W11k5FpbjuNznP9ZHdrUWNl6JXBNXDeqiBKR1zvbSlOkaixdlMMv9ObV8TLfssYZetsPHMBakVxXs3ToDYxGGQUO9BFDtU8GMCk+SN6X9GfInKVgwwpn10839hXTfXTt8PF6SjldCaivtytmYCOJD0W5+Z9TG5s/YgRoBVKUCTjCrgxntT3NvVgUzLJwSwZwg0skaM58ysKjYzowdb4vV7GAWK5NtMYDCFDdJ9QMof01sCKAtlW7CGR0u6Mqcqkxx/wQFs2LD7qkb29XOkz6n65A7fMyuJQ4Gu9YOfThMvSTdxTag6k3C17WRD6leP5acZRACaBNxE59U/oL2Z5k/qSvTLJijaElIj7Y1tmgXSuMTYbok0/JutN+PBAnp3Xw26n4Z6jSn2zQgX54SN4s6mmf+tK7MyMosBTMimheJl3WTxC6c+fGEzUVpubgLb33Ui3apx/VU0MdpteLPYnwzxQ4vVU41IziS6zGbs37thg4glVR0skLhIvkzsjJDwTRVZs1oihHJaFlryUlwxolxstwsnwl/XundmZUw7sdXF3dh+NRElLjGro1FD5MkqtrDbzMiUpsoDWu7mkXAnPYxNm4ARf4UVWZ0tGTEy0yGjBErdZPbnYqbGQmmOTHSTCstiBjTUm+70sSINFOaLFI+a7pm5z+yl6SHAvmSHX/fqSiZjOQuToZRxAJVrQe0yBXpTQSQJsuoaglIEsvfdKPGDSC72EfFvjP/bIyZYvxIZRcaQyajeF7t1glmRKS0WE2rNROt3TA21cmvWWs1z8Fqkuaxlx/7EzQQ1+Qju7Ek2LEwDZPdnYnKF9JqJW+vY2/qMWI0YFdx7MWiVHncbgQB1FiOhfGC3OnWgqOVKN21LjBNRMTkfNXaSIYKwhWX3nGEUTpUrGIRaCXNZSMQAqjBAkjykzs+I2zET4nv6p3G9UJSrfrJUMHoYpd++EumdWWxWvNg5lO5KnM5zBoB1FiCNBkLd7o2NBIo19ilO41pInKFmAyrFbvdlrW/6dLJMmyoK6oWQHNRfFLmshkTAdRYpNaH/R2dkLGYpNPh7jUAnW4ePh6r5aRa00Fe3Gp7lzqptzUXm0S1MuJEIAMZ5/GGRAA1GCYOeTsaB1OROqF27zbTp956OuVTVWsIf3mP229e4vm/q7uKK3IfCxOZz3FACKDG4hriaLCjt+qJ3Z2GqjcWE6r1wa9w7Lv3dHjh+TPIi/UdrvjJzubqfcojfprTZxkB1HAmgnQ53rlC0BE/qOziKF12JgXU42tV3J3xN4bL/3O4lYi8J7d2e1HyPJf+en93VT/lY15eF3vDXLCGM6noeKxarR16u0N+omuheZTrB73qbg/7nms6X9S18k/T3uNrcjVNDeI9BXrJcMuv9Lc1V3MaynySHs7tfkcIoIZTSdPxQD7D3aG3G/PTXesCe3Ld84BX9VHgd5Zb7iy3ENFimhpEzcZOPF8Hg3gmzetI/txWwTQWl9vqmSN9xNuhreKXpZyMamUpsiOxfnjV35n3ajOMnUkfInpoqeJFeV3vLbcBJCyCLSYQO7hTYxHno2QkqZUlsrwk/o9Vr/6u533LsWvntSqT1+N+eOQbd9oPJ9LIXdFTc0ZJpLpusAdevjuVEdM46u/QF+Z4LX0zu6Z1/0LyzoG6Sp+pKP7hSo6Xu81lAHnamV2eY+yxnJaCVLCoit27eADTQTyXpp3VryMc9mMvVq5VKwXtB5bj8dDf4xTrJoDuXw7m83z8+ayCaS3MHG+wyQttBtvN6J/UxuSObJQ87tXWdswnpP73haCeSkCfO5nvSmVe24B0zhuh9W6v3TIa7MTI/VE/rp3iDxG5hvjidET1YjSKP7+U7+1GMBCxEXlJcsDfiedwPK6574l7/eQ/1+qkEPSvM54X53u5fQRQQ2L8qF/1aJiIdnkzwvOHbyo/enyxDq7hqlSfmFpzrXyv5YkAakSuIcarPxRoIohq87N/fCE9HOS+EPTZuZVH/CTvnwIB1KCORWoqqW4z0EigvaQWnxAv0e8bW837Ffy/x1adPHfFIIAa2pzmk1Vepme0khCrxY06XZN9bD58dDXM7+X7wMTSA6v1MBkAAdSggjgZrfLKZKNeULM7BVfS9PdGTub02k1G8Z+PL7k2q4P7EAHUoCSxw1VuQRiNU7dWR6qXDOOz88mHJ3PZGv37RxdGojqZC4kAalCuZRxdq2IAzUTx8bimH5Kibfzh0YXHAj9fF+7Ts6v3LMSuVSfrWCCAGtdIWMUhJJOxXFS1fnctM+vuR/NUETtQid916GQ93YQIoMY1HaYnomo1Ax0LkiDJwSDdr6/oXz00k4vrtSLVGw9MLZJZTzchAqhxnSRxLKxWAB2tJJJy0Erq2vwDx/0/Gput/UN906Oz311J6uwmRAA1rkoix4Nq1cIO+7Fr5mOQbskWfzC68v7xhVo+yDc8OvWpBd81620ZLARQ49JMHlmrVgloPMjTNlUF0/71kfk/Gq3F5pW1VP2XH01+9GSY02XnEUBwfkyLA9WZLbEg5WSYs32qbNN596j3toPTNXVU40H8ikdO/MvJ3BQnEUCw6aqHKUaqs2HOTJicUPm7tVxLfGAifsH3xh9eq4m++U/NLdz50OSDFV1TS5oggCAzs1E6VYUJGceCOKcnxLXpwZD91EPT79vVGfMn4vidB2becMCbU3X+hCKAGtqyEuNx9p3lR/3YS3K8UNYaN+4+vPT8741/Zb6y8+/+wYmFO/9z6v2TQSPcgXkNIEX5ngiTeRf1mky3MO64EqWHKtnf6AcDebmzwKoxaFpt40Vdy3g4ZHc9Mf/TD5347OzaTpRG4+QDEws3P3D8rUcWp4nVcbVro3y2qzNd1HF+TzpLlm2ecf93kzAM0pf/2LNjVZgRdjyILq/RVHOHZR9BBUNvf/+4b1bkl5+YvuXY4k91Oq/saLm2ycn8OO9d8j43u/rFxeiwr11LuEYDbTmVywByWfwdte+v2PNCsvJVEGKaSaGEiozKVS1Ta1qlRIzYhgLAmZ/ZhoLBU3959gdNWmimpVLLl1/pcW3x9cVwT2ElVpo99QAuciRP/UtGkjGhSWp92Lu8x941+Q/D+O8mF1PN2UU+7DkHQBuOZEMhSjNSmkqa/edKksmcKUfYj4b03aP+n0yEtxXVjzW7t7UXr3fNAXvrSXHIjx5eC787H317zT8UMy/WrsXdxtvsjrnfHM/poXvadFnOBoZ6ynR54pFNMiXlk+bZVD6YJmJbHqV2etmwDFbKZ9rURuJuadtIL4lJswxOCCMiTlq7VlVmLXipdA3RxpJ+27ymZF9VNAdN1l0w2y3T5cLizBLaYETEIq1jxWKpVtJ0PpQzUTKWqCOVaKwSHUoEEXmJrNf+9foPIIDd/0ZJFUnFiZjQBcMkomadCkYmkSaKiVY2VDL8KFVMk9Au9vXNdxsQQI20BhicjCe1Fq9eeMe3oo3H7VzohgcABBAAIIAAABBAAIAAAgBAAAEAAgiqy9N2HXyKCp07X6GiLSLytYNLDBthYEJN6JYrw2y1W68qUidZ03HdNiuaq/d2z9FjTOlviX3VePH9eqZZeQlbnyVzduKG1pqTXtbFEd61zbfo04t9ukJKpYJxTVwzn7Nl7UzxDk87LgtxRyGAYFN+XB58I3v4mfzEkDy9AI2mCdH8IA1/XN7wFXFtxiUssl6dPPJJ9jEierV83Zezfv3/Ib/82/q+JyXPU7xGv/5L4ulbfotb1dg/0j90q4CI6MyUXkmToumQ7Py4fva/GDfgvkIVDC7tN+U3Pq///pXqR2fTh4iIBuXqq9JHP6X/8XfVV7J9R5fid5rfXv/5v9MDmX+in2DHLv4Ha9yOmK7owpbf4vk0dip9nqxfrt2pR/+W7vlbdY+jAtxdKAHBxfx0+sTv0leJKGTFf2d7vqGunKLWlIl2Wnk2Td/FHu1Q3m+qe0d02z+Jm7N601eljz2HRtZ/vlkfebV86CP8ORnWWSLSRDRCHW9idyVkclKKsdOlIUY8XtKtE7xcoi0GhEeOOv1y72A/+x020ERxypir0hv0yV8R918ll16tHknJfAu/C/cYAggu6JXi0fUaxO+yOz/In+OTVeSxxywzMT7Ck8+q/f/MP+Gq8DY28WF1e4lnM+//rca3KCWPWa6Oiegd9P3Pq+tCkVnL9/rCGAGzHxJ7PG666uxhV8gpUbj9hdjY6Zc4qjt/aOxxdeQx22XRV9U1X5DXfJz/441q6hfowc/Iqz/NbilytAehCgbn08ZW13/4qt7n6WKRx0Tk6tg2fJcn3zKu/mX9mvfwF/6ZuiOr9Pn59Pu3p8eI6KN0y3v184joJn3slezhzLveGFOu8jamDxGVKOMsEEbg6oiITv2XJxNG+d3qJ9b/39fxh5E+CCC4oMOqd/2H99DXXpI+3ibPLj/saccj61P8hj/hL5owypm8nSMrb+WPENEa2R/Wz/kbcesSKxLRr9LDLst4cx5JwuPu+etQGYadOs9yP/cZV32fDxHRDXKxTa3hNkMVDM7vo/rmnxVP9Mill+knXsaeOM7KS7IwR00zrGmammdk4ft87w9Zfybv5WnrtfSDZ6oRIrrHvH5Ml4noE+nNv0r336iOv54e+Bv+fJcyiKH19p4BtfAhukcrW4tYkcHWVzXUmpG8T199j7ipqif2gO67hY6X+XI3+YvUhDsNAQTncVD0/Kx87W/r+28VxzrV6pBaGqIlorMd2IEufE3t+Q39imnRus33cln8dvoWEc2KlvfJ51WYo5l6r3j2q9SPevXyW/UP/lVe54lSFgFERNRGwc+rR4iIpUvESetThTimFl9kjX1eXlcRZvVO7CozSVOTihyW4DZDAMEFPSYGXiteuy+dvUbMDerlAb3Sx9c6ZdjPlq7WJws6eLk+4HB9F/3itoo/ZL1df+N6PU1E96n+UBauF8c1kxXlfI2GXk/L1+vjr6EfvU+/YPvdYevhuciK9+orI8ENRcTOrJSvOddfk/urmj5EVGYeEa1yt8JwiyGA4ML65eqkaB41ukepu6KtkojXr4krK8+jY3/GvjikF16sDt5AE4/wwS2/S2+68nb2g/WfX8zGXyjeyxWX3GIsNdSp/YHeIh74pLrJE862A4gR0SRreYP4BU87rgg9/aTlR11e3e1MSjK8gc0S0bwuzFArIYNqGxqhd82fqn/7Dnvve9TnTj05G55MT5T+Rdx0rx5e/2cb2/qwOk/br2EP7tentjxvU36HDtuY36mXO7TXevqV98vZX9QPeBnN1RKkWqS/Xp5yWbzxf5neu+eOtva4+TJ94Do1RUTf4X2rF2gIB5SAgO5g42UZvYO++z019BnjRk8XGKn1jXZKPLpZjd5qTFBKAXdmVZG2unVCn1p6B32fiE6ylv+lXzrDS4ylXBmMuCaZMt6uKv9bfKFPer8kfvAP+uZVlkFLUEpiRRQ9KhA9eYdCzYjUNmPozMutke0pl3hMxEhr0vpl8vE/Fl9aH131d/pWFH8QQHBBH9DP/CuaJKK/5v/2k+rgd9SVs6wUM9Wh42fIyZ/TB/rSRSL6Erv6CT6w5dafN4v79qVzRPRJce3fqttdHnra4pwppl2Kicij4jPU/K/T16+RJ18nHvpT/VJ3GwUuxVIiatbJm9Nvh2y9x12t54Zm2iB9kkpfYNdt47QpfTpXXq4f30sLtpKS81YZXi+mX0WPNMmEiP6E3/Eg34t7rPZhW57d9Dvyy7+1PnXzAr7Nrvwlumt2q71gbWnwVf7Bq9Tsoii+SL75qNF93j8bUDP364916KVx0fIC9c4FUdzyJ/qa+utnq4mL/83b2Gs+Lm7c8lvcrf7jD9UXL/IHfyBe+BfsRbi7UAKCS/hj8dL7kqt+wfje7Xq2R6+5+tRYxBO8ZUSXP8Vu+gS7Nt5GnSjlfJkJIvqweu6F0oeIDtHg/6Hn/iF9PmCORdvquv5/dHuriBwtFRNMa6Y1nZkLxphi2ic6porbeYt/o6t+gu8bZksxWUKnRKQ1j7iY4/YP9OCn02t/wPbg1kIJCDarosw+vTpMcy5LOGmfzFldnBSdmbx4l1y9gi08rPsuOeHrNjU2o9xxY7vv2yT9AiWKKaaJiBOxUzsnMy2UrjBrTRSz+FyLjEiRYJoprlMtlgWanBFAsD0eWetNMwCNAN3wtQXpAwggAAAEEAAggAAAEEAAgAACAEAAAQACCAAAAQQACCAAAAQQACCAAAAQQACAAAIAQAABAAIIABBAAAAIIABAAAEAIIAAAAEEAIAAAgAEEAAAAggAEEAAAAggAEAAAQAggAAAAQQAgAACAAQQACCAAAAQQACAAAIAQAABAAIIAAABBAAIIAAABBAAIIAAABBAAIAAAgBAAAEAAggAAAEEAAggAAAEEAAggAAAAQQAgAACAAQQAAACCAAQQAAACCAAQAABACCAAAABBACAAAIABBAAAAIIABBAAAAIIABAAAEAAginAAAQQACAAAIAQAABAAIIAAABBAAIIAAABBAAIIAAABBAAIAAAgBAAAEAAggAAAEEAAggAAAEEAAggAAAAQQAgAACAAQQAAACCAAQQAAACCAAQAABACCAAAABBACAAAIABBAAAAIIABBAAAAIIABAAAEAIIAAAAEEAAggAAAEEAAggAAAquf/A8PPfiUmpjDVAAAAAElFTkSuQmCC" alt=""><img class="xm-s3" src="data:image/png;base64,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ERdFT1thFLCulD3E07byQdxzuT/+Duexv8JrqkkNKxZAi9rXVfbkpQWixyZMFFFoBJhD6y4zeP5HTS2OTzl/pR5x1I+LXxFpt6UrzZH/jPsH/UUAn3Ve/oDs4DUWCpwVo27+2P/uB/W+E39cNPESImm7eOI3M9LxXtz00yq6jH7P/8KrdS+At+KWeyNnvie3+eN3y9932sU9Jn29fjhbRSHobvvZq+3oCzx7ys23ORefZ6RK9FP+93/L/vgcn/lb55qPyS/x6goLVtPVzcedX3ifffddzgULkgTQZvMn0ueItH3BvOyN8t6fVtdhPS0LAL4tV50tfQAMO4NfsC8XZ6HX5HtlvprVfRc7PRMDUHBaC+a5bQ4LpnXRiaKKSYddLd+tF0w67QDyp8z+nDXxg5HUd50XvUfexfRhCYhWZ5uduVQnUpKLqS5J7Ajc3TowE0Tzn0sqEy91Rn/oXzgRSZ37k+/Wh8f8jnuqbni9w0646lvxjeJE1y0AKtZRXUDrfqevylUM+tkBzFg4KkZUrKCsZhbJKYfNDhlAdJ71NbETUw4H0ij55JK1ZSUNfDxt5Zx5tPZYCd0Qgg2d05a8suaFTB+qC9YBEREDiIgYQEREDCAiYgARETGAiIgBRETEACIiBhAREQOIiBhAREQMICJiABERMYCIiAFERMQAIiIGEBExgIiIGEBExAAiImIAEREDiIiIAUREDCAiIgYQETGAiIgYQETEACIiYgAREQOIiIgBREQMICIiBhARMYCIiAFERMQAIiIGEBERA4iIGEBERAwgImIAERExgIiIAURExAAiIgYQEREDiIgYQEREDCAiYgAREQOIiIgBREQMICIiBhARMYCIiBhARMQAIiJiABERA4iIiAFERAwgIiIGEBExgIiIGEBExAAiImIAEREDiIgYQEREDCAiYgARETGAiIgBRETEACIiBhAREQOIiBhAREQMICJiABERMYCIiAFERMQAIiIGEBExgIiIGEBExAAiImIAEREDiIiIAUREDCAiIgYQETGAiIgYQETEACIiYgAREQOIiIgBREQMICIiBhARMYCIiAFERLTG/j8m8PfZLKSnvQAAAABJRU5ErkJggg==" alt=""><img class="xm-s4" src="data:image/png;base64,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" alt=""></div></div>'}
function vLoading(){gate.dir=dirOf();gate.innerHTML='<div id="mp-loading" style="box-sizing:border-box;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:transparent;border:0;box-shadow:none">'+FLC_MARK()+'</div>';try{var r=document.querySelector('#mp-loading .xm-flc');if(r)FLC_DRV().add(r)}catch(e){}}
/* v9-0-01b: offline = a thin bar under the header; the blocking gate only when there is no local data at all */
function hasLocalData(){try{
  var a=null;try{a=JSON.parse(LS.getItem('attauth:v1')||'null')}catch(e){}
  if(a&&a.users&&a.users.length)return true;
  var em=null;try{em=JSON.parse(LS.getItem('attapp:emp.v2')||'null')}catch(e){}
  if(em&&em.list&&em.list.length)return true;
  return false
 }catch(e){return false}}
function offBar(){
 try{
  var b=document.getElementById('mp-offbar');
  if(!b){
   b=document.createElement('div');b.id='mp-offbar';b.setAttribute('role','status');
   var s2=document.createElement('span');s2.className='mp-ob-t';b.appendChild(s2);
   var r2=document.createElement('button');r2.type='button';r2.className='mp-ob-r';
   r2.textContent=(lang()==='en'?'Retry':'\u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629');
   r2.onclick=function(){try{r2.disabled=true;b.remove()}catch(e){}try{location.reload()}catch(e){}};
   b.appendChild(r2);
   var hb=document.getElementById('mp-bar');
   if(hb&&hb.parentNode)hb.parentNode.insertBefore(b,hb.nextSibling);
   else document.body.insertBefore(b,document.body.firstChild)
  }
  var tt=b.querySelector('.mp-ob-t');
  if(tt)tt.textContent=(lang()==='en'?'Offline \u2014 running on data saved on this device':'\u0628\u062f\u0648\u0646 \u0627\u062a\u0635\u0627\u0644 \u2014 \u0634\u063a\u0651\u0627\u0644 \u0645\u0646 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0645\u062d\u0641\u0648\u0638\u0629 \u0639\u0644\u0649 \u0627\u0644\u062c\u0647\u0627\u0632');
 }catch(e){}
}
function admCtx(){try{return sessionStorage.getItem('mp.role')==='adm'}catch(e){return false}}
function vError(text){
 try{text=errText(String(text||''))}catch(e0){}
 if(admCtx()){try{show(function(){admRender(String(text||''))});gate.hidden=false;return}catch(e){}}
 if(hasLocalData()){if(gate.querySelector('#ad-b,.xt-tabs,#rc-adm'))return;try{gate.hidden=true;release()}catch(e){}offBar();return}
 frame(msg('er',text)+'<button class="gt-big" id="gt-off">'+esc(t('offline'))+'</button>');$('#gt-off',gate).onclick=function(){gate.hidden=true;release()}
}
setTimeout(function(){try{if(!gate.hidden&&hasLocalData()&&!admCtx()&&!gate.querySelector('#ad-b,.xt-tabs,#rc-adm')&&String(localStorage.getItem('mp.needrole')||'')!=='1'){var tx=document.getElementById('mp-loading-tx');var sp=document.querySelector('.mp-spin');if(tx)tx.textContent='بنتحمّل من البيانات المحفوظة…';if(sp)sp.style.display='none';setTimeout(function(){try{gate.hidden=true;release();offBar()}catch(e){}},900)}}catch(e){}},12000);
function roleReset(){try{localStorage.setItem('mp.needrole','1')}catch(e){}try{document.documentElement.classList.remove('mp-adm')}catch(e){}try{sessionStorage.removeItem('mp.role');sessionStorage.removeItem('mp.noadmin')}catch(e){}try{clearRoleIntent()}catch(e){}try{clearRoleDay()}catch(e){}}
function fullOut(){try{roleReset()}catch(e){}try{if(typeof window.__attLogout==='function')window.__attLogout()}catch(e){}try{Promise.resolve(sb.auth.signOut()).then(function(){location.reload()},function(){location.reload()})}catch(e){try{location.reload()}catch(e2){}}}
function vRoleErr(err){
 frame('<div class="gt-c"><h2 style="margin:0 0 8px">'+esc(x('role_err'))+'</h2>'+msg('er',errText(err))+'<button type="button" class="gt-big" id="re-try">'+esc(x('retry'))+'</button></div>',true);
 var b=$('#re-try',gate);if(b)b.onclick=function(){b.disabled=true;route()}}
function vChoose(){
 frame('<div class="gt-hero"><h1>'+esc(x('role_h'))+'</h1></div><div class="gt-c"><button type="button" class="gt-big" id="rc-adm">'+esc(x('role_adm'))+'</button><button type="button" class="gt-big alt" id="rc-org">'+esc(x('role_org'))+'</button></div>');
 var a=$('#rc-adm',gate),o=$('#rc-org',gate);
 if(a)a.onclick=function(){a.disabled=true;try{document.documentElement.classList.add('mp-adm')}catch(e){}try{sessionStorage.removeItem('mp.noadmin');setRoleDay('adm');setRoleIntent()}catch(e){}route()};
 if(o)o.onclick=function(){o.disabled=true;try{clearRoleIntent();setRoleDay('org');sessionStorage.setItem('mp.noadmin','1')}catch(e){}route()}}
window.__mpCloudDoor=function(){try{roleReset()}catch(e){}try{if(sb&&sb.auth){try{sb.auth.signOut()}catch(e){}}}catch(e){}
 try{gate.hidden=false;release();vLogin2();return true}catch(e){return false}};
function vLogin_old(note){frame('<div class="gt-hero"><div class="gt-ic"><img src="'+LOGO_B+'" alt="Mosaed" width="92" height="65"></div><h1>'+esc(t('title'))+'</h1><p>'+esc(t('sub'))+'</p></div><div class="gt-c"><div class="gt-tabs"><button type="button" class="on" id="tl">'+esc(t('login'))+'</button><button type="button" id="ts">'+esc(t('signup'))+'</button></div>'+
 '<label>'+esc(t('email'))+'</label><input id="em" type="email" autocomplete="email" dir="ltr"><label>'+esc(t('pass'))+'</label><input id="pw" type="password" autocomplete="current-password" dir="ltr"><div id="lm">'+(note||'')+'</div><button class="gt-big" id="go">'+esc(t('login'))+'</button></div>');
 var mode='in';$('#tl',gate).onclick=function(){mode='in';$('#tl',gate).className='on';$('#ts',gate).className='';$('#go',gate).textContent=t('login')};
 $('#ts',gate).onclick=function(){mode='up';$('#ts',gate).className='on';$('#tl',gate).className='';$('#go',gate).textContent=t('signup')};
 $('#go',gate).onclick=function(){var e=$('#em',gate).value.trim(),p=$('#pw',gate).value,b=$('#go',gate);b.disabled=true;
  var q=mode==='in'?sb.auth.signInWithPassword({email:e,password:p}):sb.auth.signUp({email:e,password:p});
  Promise.resolve(q).then(function(r){b.disabled=false;if(r.error){$('#lm',gate).innerHTML=msg('er',/signups? (are )?disabled/i.test(r.error.message)?t('es'):r.error.message);return}
   if(!r.data.session){$('#lm',gate).innerHTML=msg('nt',t('confirm'));return}route()})}}
function getPos(){return new Promise(function(res,rej){if(!navigator.geolocation)return rej(new Error('no geolocation'));navigator.geolocation.getCurrentPosition(function(p){res(p.coords)},function(){rej(new Error(t('nolocperm')))},{enableHighAccuracy:true,timeout:20000,maximumAge:0})})}
function vEmployee_old(){
 frame('<div class="gt-c"><h2>'+esc(t('empv'))+'</h2><div id="st"></div><button class="gt-big gt-in" id="bi">'+IC.pin+esc(t('checkin'))+'</button><button class="gt-big gt-out" id="bo">'+IC.out+esc(t('checkout'))+'</button></div><div id="mine"></div><div class="gt-c"><h2>'+esc(t('newmgr'))+'</h2><label>'+esc(t('orgname'))+'</label><input id="on"><label>'+esc(t('mgn'))+'</label><input id="on-m"><label>'+esc(t('mgp'))+'</label><input id="on-p" type="tel" dir="ltr"><label>'+esc(t('mgg'))+'</label><select id="on-g"><option value="">'+esc(t('mgsel'))+'</option>'+(D[lang()].govs||[]).map(function(g,i){return '<option value="'+(D.ar.govs[i]||g)+'">'+esc(g)+'</option>'}).join('')+'</select><label>'+esc(t('mga'))+'</label><input id="on-a"><label>'+esc(t('mgad'))+'</label><input id="on-d"><button class="gt-big alt" id="mk">'+IC.plus+esc(t('create'))+'</button><div id="mm"></div></div>',true);
 function act(kind){return async function(){$('#bi',gate).disabled=$('#bo',gate).disabled=true;$('#st',gate).innerHTML=msg('nt',t('loc'));
  try{var p=await getPos();var r=await sb.rpc('check_in',{p_kind:kind,p_lat:p.latitude,p_lon:p.longitude,p_acc:p.accuracy});
   if(r.error){$('#st',gate).innerHTML=msg('er',r.error.message.indexOf('no employee')>=0?t('noemp'):/suspended/i.test(r.error.message)?t('susp'):r.error.message)}
   else{var d=r.data||{};$('#st',gate).innerHTML=msg('ok',t('done')+' ('+(kind==='in'?t('inn'):t('outt'))+') '+String(d.at||'').slice(0,5))+(d.inside===false?msg('er',t('outside')):d.inside?msg('nt',t('inside')):'')+
    (kind==='in'&&d.late_min!=null&&d.late_min>0?msg('nt',t('late')+': '+d.late_min):'')+(kind==='out'&&d.early_min?msg('nt',t('early')+': '+d.early_min):'');mine()}
  }catch(e){$('#st',gate).innerHTML=msg('er',e.message)}
  $('#bi',gate).disabled=$('#bo',gate).disabled=false}}
 $('#bi',gate).onclick=act('in');$('#bo',gate).onclick=act('out');
 $('#mk',gate).onclick=async function(){var n=$('#on',gate).value.trim();if(!n)return;var g=function(i){var e=$(i,gate);return e&&e.value.trim()||null},r=await sb.rpc('create_org',{p_name:n,p_manager:g('#on-m'),p_gov:g('#on-g'),p_area:g('#on-a'),p_addr:g('#on-d'),p_phone:g('#on-p')});if(r.error&&/function|schema cache|could not find/i.test(r.error.message))r=await sb.rpc('create_org',{p_name:n});if(r.error)$('#mm',gate).innerHTML=msg('er',r.error.message);else location.reload()};
 async function mine(){var r=await sb.from('attendance_days').select('day,first_in,last_out,late_min,early_min').order('day',{ascending:false}).limit(14);
  if(r.error||!r.data||!r.data.length){$('#mine',gate).innerHTML='';return}
  $('#mine',gate).innerHTML='<div class="gt-c"><h2>'+esc(t('my'))+'</h2><div class="gt-tw"><table><tr><th>'+esc(t('days'))+'</th><th>'+esc(t('inn'))+'</th><th>'+esc(t('outt'))+'</th><th>'+esc(t('late2'))+'</th></tr>'+r.data.map(function(x){return '<tr><td>'+esc(x.day)+'</td><td>'+esc(String(x.first_in||'').slice(0,5))+'</td><td>'+esc(String(x.last_out||'').slice(0,5))+'</td><td>'+esc(x.late_min)+'</td></tr>'}).join('')+'</table></div></div>'}
 mine()}
/* ---------- routing ---------- */
/* v9-0-91-base: the explicit admin choice is navigation intent only. Authority stays is_platform_admin(). */
function intentKey(){try{return 'adm:'+((USER&&USER.id)||'')}catch(e){return 'adm:'}}
function setRoleIntent(){try{sessionStorage.setItem('mp.roleIntent',intentKey())}catch(e){}}
function clearRoleIntent(){try{sessionStorage.removeItem('mp.roleIntent')}catch(e){}}
function dayKey(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function setRoleDay(r){try{localStorage.removeItem('mp.needrole')}catch(e){}try{sessionStorage.setItem('mp.role',r);localStorage.setItem('mp.roleDay',dayKey()+'|'+r)}catch(e){}}
function roleDay(){try{var v=String(localStorage.getItem('mp.roleDay')||''),q=v.split('|');if(q[0]!==dayKey())return '';return (q[1]==='adm'||q[1]==='org')?q[1]:''}catch(e){return ''}}
function clearRoleDay(){try{localStorage.removeItem('mp.roleDay')}catch(e){}}
function roleIntent(){try{return !!sessionStorage.getItem('mp.roleIntent')&&sessionStorage.getItem('mp.roleIntent')===intentKey()&&!!(USER&&USER.id)}catch(e){return false}}
function vNoAdmin(detail){
 frame('<div class="gt-c"><h2 style="margin:0 0 8px">'+esc(x('role_err'))+'</h2>'+msg('er','اختيارك محفوظ، لكن السيرفر مش معتبر الحساب ده مدير نظام. سجّل الدخول بحساب مدير النظام.')+
  (detail?'<div class="gt-hint" style="font-size:11.5px;opacity:.8;margin-top:6px">'+esc(String(detail).slice(0,140))+'</div>':'')+
  '<button type="button" class="gt-big alt" id="na-org">'+esc(x('role_org'))+'</button></div>',true);
 var b=$('#na-org',gate);if(b)b.onclick=function(){clearRoleIntent();try{setRoleDay('org')}catch(e){}route()}}
function showAdminSafe(detail){try{show(vAdmin);return true}catch(e){show(function(){vNoAdmin(detail||(e&&e.message))});return false}}
function vAdmOfflineGate(){
 try{document.documentElement.classList.add('mp-adm')}catch(e){}
 frame('<div class="xt-adh"><span>'+IC2.shield+'</span><div><h1>'+esc(x('ad_t'))+'</h1></div></div><div class="gt-c">'+msg('nt',LL('مفيش اتصال بالإنترنت. لوحة مدير النظام بتقرأ من السحابة، فأول ما النت يرجع هترجع لك زي ما هي.','No internet connection. The system admin dashboard reads from the cloud; it will be back as soon as the connection is.'))+'<button type="button" class="gt-big" id="ao-retry">'+esc(x('retry'))+'</button><button type="button" class="gt-big alt" id="ao-org">'+esc(x('role_org'))+'</button></div>',true);
 gate.hidden=false;
 var _ar2=$('#ao-retry',gate);if(_ar2)_ar2.onclick=function(){_ar2.disabled=true;try{if(navigator.onLine!==false)location.reload();else _ar2.disabled=false}catch(e){}};
 var _ao2=$('#ao-org',gate);if(_ao2)_ao2.onclick=function(){try{window.__mpGoOrg()}catch(e){}};
}
async function route(){
 if(typeof navigator!=='undefined'&&navigator.onLine===false){var _or2='';try{_or2=sessionStorage.getItem('mp.role')||''}catch(e){}if(_or2==='adm'){try{vAdmOfflineGate();return}catch(e){}}try{if(gate)gate.hidden=true}catch(e){}return}
 show(vLoading);gate.hidden=false;
 var s;try{s=(await sb.auth.getSession()).data.session}catch(e){return show(function(){vError(t('nolib'))})}
 if(!s){USER=null;return show(function(){vLogin()})}
 USER=s.user||{};
 var ep;try{ep=await sb.rpc('ensure_profile');if(ep.error)throw ep.error}catch(ee){return show(function(){vError(errText(ee));var b=$('#gt-out',gate);if(b)b.onclick=function(){sb.auth.signOut().then(function(){location.reload()})}})}
 var adm;try{adm=await sb.rpc('is_platform_admin')}catch(e2){adm={error:e2}}
 if(adm&&adm.error)return show(function(){vRoleErr(adm.error)});
 IS_ADMIN=!!(adm&&adm.data===true);
 var _needrole=false;try{_needrole=localStorage.getItem('mp.needrole')==='1'}catch(e){}
 if(_needrole){return show(vChoose)}
 if(roleIntent()&&!IS_ADMIN){return show(function(){vNoAdmin('')})}
 if(IS_ADMIN){
  var rl=null;try{rl=sessionStorage.getItem('mp.role')}catch(e){}
  if(!rl){try{var _rd=(typeof roleDay==='function')?roleDay():null;if(_rd){rl=_rd;sessionStorage.setItem('mp.role',_rd)}}catch(e){}}
  if(rl==='adm'){return showAdminSafe()}
  if(roleIntent()){return showAdminSafe()}
  if(rl!=='org'){return show(vChoose)}
  try{sessionStorage.setItem('mp.noadmin','1')}catch(e){}
 }
 var uid=USER.id,m=await sb.from('org_members').select('org_id,role,perms,suspended').eq('user_id',uid).limit(1);
 if(m.error){return show(function(){vError(m.error.message)})}
 try{var ms=await sb.rpc('my_org_status');var sx=(ms.data||[]).filter(function(x){return x.org_id===(m.data&&m.data[0]&&m.data[0].org_id)})[0];if(sx&&sx.status&&sx.status!=='active')return show(function(){frame(msg('er',t(sx.status==='disabled'?'dis':'susp')),true)})}catch(e){}
 if(m.data&&m.data.length){ORG={id:m.data[0].org_id,role:m.data[0].role,perms:m.data[0].perms||{},suspended:!!m.data[0].suspended,name:''};
  try{LS.setItem('mpcloud:org',String(ORG.id))}catch(e){}
  try{window.__mpRole=String(ORG.role||'')}catch(e){}
  try{sb.rpc('touch_member',{p_org:ORG.id});setInterval(function(){try{sb.rpc('touch_member',{p_org:ORG.id})}catch(e){}},300000)}catch(e){}
  var o=await sb.from('orgs').select('name').eq('id',ORG.id).limit(1);if(o.data&&o.data[0])ORG.name=o.data[0].name;
  await loadPlan();
  return managerEnter()}
 await sb.rpc('claim_employee');
 show(vEmployee)}
async function managerEnter(){
 if(IS_ADMIN&&roleIntent()){return showAdminSafe()}
 var meta=getMeta();
 /* fresh device and the cloud has data: pull before the app opens */
 if(!LS.getItem('attapp:emp.v2')&&!LS.getItem('mpcloud:pulled')){
  var r=null;try{r=await sb.from('app_data').select('k').eq('org_id',ORG.id).limit(1)}catch(e){try{window.__mpRestoreErr&&window.__mpRestoreErr(e)}catch(e2){}}
  if(r&&r.error){try{window.__mpRestoreErr&&window.__mpRestoreErr(r.error)}catch(e){}}
  else if(r&&r.data&&r.data.length){show(vLoading);try{await doPull(true);return}catch(e){try{window.__mpRestoreErr&&window.__mpRestoreErr(e)}catch(e2){}}}}
 try{document.documentElement.classList.remove('mp-adm')}catch(e){} gate.hidden=true;release();try{if(loadPending()){schedule();setTimeout(function(){try{autoPush()}catch(e){}},1200)}}catch(e){}try{syncChip()}catch(e){}installBtn();var pl=LS.getItem('mpcloud:lang');if(pl){LS.removeItem('mpcloud:lang');if(pl!==lang())setTimeout(function(){if(window.__langSwitch)window.__langSwitch(pl)},1500)}try{autoPush(true)}catch(e){}startAuto();startClinics();startHome();loadNotif();setInterval(payrollEntry,1500);payrollEntry();if(sessionStorage.getItem('mp.reopen')){sessionStorage.removeItem('mp.reopen');setTimeout(function(){openPanel().then(function(){var x=document.getElementById('emp-sec');if(x)x.scrollIntoView()})},900)}}
/* ---------- cloud sync ---------- */
(function(){try{var st=document.createElement('style');st.id='mp-syncst-css';
 st.textContent='#mp-syncst{position:fixed;bottom:10px;inset-inline-start:10px;max-width:min(92vw,420px);box-sizing:border-box;z-index:999;pointer-events:none;font-family:Alexandria,Tahoma,sans-serif;font-size:12px;line-height:1.6;padding:8px 12px;border-radius:12px;box-shadow:0 4px 12px rgba(63,78,90,.14);text-align:start;direction:rtl}'+
 '#mp-syncst.pend{background:#fff6e3;color:#7a5410;border:1px solid #fdbb5a}'+
 '#mp-syncst.bad{background:#fdecea;color:#a3221a;border:1px solid #e3b3ad}';
 document.head.appendChild(st)}catch(e){}})();
function getMeta(){try{return JSON.parse(LS.getItem('mpcloud:meta')||'{}')}catch(e){return{}}}
function setMeta(m){try{LS.setItem('mpcloud:meta',JSON.stringify(m))}catch(e){}}
var dirty={},delk={},timer=null,BUSY=false,rawSet=Storage.prototype.setItem,rawRem=Storage.prototype.removeItem;
var PENDK='mpcloud:pending';
/* v8.5-53: while a pulled key's reload is still pending, the open screen still holds the OLD value
   in memory. Any write it makes is replayed as a delta (base -> stale write) on top of the fresh
   pulled value, so the pulled change can never be lost. Base stays the pre-pull value across
   repeated pulls, so a second pull landing before the reload keeps both sides. */
var PULLP={};
function jv(a,b){try{return JSON.stringify(a)===JSON.stringify(b)}catch(e){return a===b}}
function mpSetMerge(B,F,L){
 var k=function(x){try{return JSON.stringify(x)}catch(e){return String(x)}},sB={},sL={},out=[],seen={},i,j;
 for(i=0;i<B.length;i++)sB[k(B[i])]=1;for(i=0;i<L.length;i++)sL[k(L[i])]=1;
 for(i=0;i<F.length;i++){j=k(F[i]);if(sB[j]&&!sL[j])continue;if(seen[j])continue;seen[j]=1;out.push(F[i])}
 for(i=0;i<L.length;i++){j=k(L[i]);if(sB[j]||seen[j])continue;seen[j]=1;out.push(L[i])}
 return out}
function mpMergeV(B,F,L){
 if(Array.isArray(B)&&Array.isArray(F)&&Array.isArray(L)){
  var byId=function(arr){var m={};for(var i=0;i<arr.length;i++){var x=arr[i];if(x&&typeof x==='object'&&x.id!=null)m[x.id]=x}return m};
  var bm=byId(B),fm=byId(F),lm=byId(L);
  if(Object.keys(bm).length===B.length&&Object.keys(fm).length===F.length&&Object.keys(lm).length===L.length){
   var out=[],seen={},i,f,o,k;
   for(i=0;i<F.length;i++){f=F[i];
    if(!f||typeof f!=='object'||f.id==null){out.push(f);continue}
    if(!lm.hasOwnProperty(f.id)){var b0=bm[f.id];if(!b0||!jv(b0,f))out.push(f);continue}
    o={};for(k in f)o[k]=f[k];
    var b1=bm[f.id]||{},l1=lm[f.id];
    for(k in l1){if(!jv(l1[k],b1[k]))o[k]=l1[k]}
    out.push(o);seen[f.id]=1}
   for(i=0;i<L.length;i++){var l=L[i];if(l&&typeof l==='object'&&l.id!=null&&!bm.hasOwnProperty(l.id)&&!seen[l.id]){out.push(l);seen[l.id]=1}}
   return out}
  return mpSetMerge(B,F,L)}
 if(B&&F&&L&&typeof B==='object'&&typeof F==='object'&&typeof L==='object'&&!Array.isArray(B)&&!Array.isArray(F)&&!Array.isArray(L)){
  var o2={},k2;for(k2 in F)o2[k2]=F[k2];
  for(k2 in L){if(jv(L[k2],B[k2]))continue;var bv=B[k2],fv=F[k2],lv=L[k2];
   if(bv&&fv&&lv&&typeof bv==='object'&&typeof fv==='object'&&typeof lv==='object')o2[k2]=mpMergeV(bv,fv,lv);else o2[k2]=lv}
  return o2}
 return jv(L,B)?F:L}
function mpMergeKey(base,fresh,loc){
 if(fresh==null)return loc;
 if(loc==null||loc===base)return fresh;
 try{return JSON.stringify(mpMergeV(JSON.parse(base),JSON.parse(fresh),JSON.parse(loc)))}catch(e){return fresh}}
function pullHold(k,base,fresh){var e=PULLP[k];if(e){e.fresh=fresh}else{PULLP[k]={base:base,fresh:fresh}}}
function pendN(){return Object.keys(dirty).length+Object.keys(delk).length}
function savePending(){try{var o={d:Object.keys(dirty),x:Object.keys(delk)};if(!o.d.length&&!o.x.length)rawRem.call(LS,PENDK);else rawSet.call(LS,PENDK,JSON.stringify(o))}catch(e){}try{syncChip()}catch(e){}}
function loadPending(){try{var o=JSON.parse(LS.getItem(PENDK)||'null');if(!o)return 0;var n=0;(o.d||[]).forEach(function(k){if(syncable(k)){dirty[k]=1;n++}});(o.x||[]).forEach(function(k){if(syncable(k)){delk[k]=1;n++}});return n}catch(e){return 0}}
/* سجل تدقيق للتعديلات على الشهور المقفولة: مين، أي بند، أي شهر، قديم→جديد، إمتى. */
window.__mpAudit=function(e){try{var K='attapp:audit.v1',a=[];try{a=JSON.parse(LS.getItem(K)||'[]')||[]}catch(x){a=[]}
 var u=null;try{u=USER&&(USER.email||USER.id)}catch(x){}
 var _r={at:new Date().toISOString(),by:String(u||''),role:String(window.__mpRole||''),ym:String((e&&e.ym)||''),item:String((e&&e.item)||''),field:String((e&&e.field)||''),from:(e&&e.from===undefined?null:e.from),to:(e&&e.to===undefined?null:e.to),why:String((e&&e.why)||'')};
 ['emp','empId','day','req','amt'].forEach(function(k){if(e&&e[k]!==undefined&&e[k]!==null)_r[k]=String(e[k])});
 a.push(_r);
 if(a.length>500)a=a.slice(a.length-500);
 LS.setItem(K,JSON.stringify(a));return true}catch(x){return false}};
window.__mpIsOwner=function(){try{return String(window.__mpRole||'')==='owner'}catch(e){return false}};
function syncable(k){return typeof k==='string'&&k.indexOf('attapp:')===0}
function getKT(){try{return JSON.parse(LS.getItem('mpcloud:kt')||'{}')||{}}catch(e){return{}}}
function touchKT(k){try{var o=getKT();o[k]=new Date().toISOString();rawSet.call(LS,'mpcloud:kt',JSON.stringify(o))}catch(e){}}
function getKB(){var m=getMeta();return m.kb||{}}
Storage.prototype.setItem=function(k,v){if(this===LS&&!PULLING&&syncable(k)&&PULLP[k]){try{v=mpMergeKey(PULLP[k].base,PULLP[k].fresh,v)}catch(e){v=PULLP[k].fresh}}rawSet.call(this,k,v);if(this===LS&&!PULLING&&syncable(k)){dirty[k]=1;delete delk[k];touchKT(k);schedule();savePending()}};
Storage.prototype.removeItem=function(k){if(this===LS&&!PULLING&&syncable(k)&&PULLP[k]){dirty[k]=1;delete delk[k];touchKT(k);schedule();savePending();return}rawRem.call(this,k);if(this===LS&&!PULLING&&syncable(k)){delk[k]=1;delete dirty[k];touchKT(k);schedule();savePending()}};
var retryT=null,retryN=0; function rearm(ms){try{clearTimeout(retryT)}catch(e){}retryT=setTimeout(function(){retryT=null;try{autoPush()}catch(e){}},ms)} function schedule(){var m=getMeta();if(!ORG||m.auto===false||!m.synced||!canWrite()||!LS.getItem('attapp:emp.v2'))return;clearTimeout(timer);timer=setTimeout(autoPush,4000)}
function canWrite(){return ORG&&!ORG.expired&&(ORG.role==='owner'||ORG.role==='manager'||(ORG.role==='assistant'&&!ORG.suspended&&anyPerm()))}
function localKeys(){var o=[];for(var i=0;i<LS.length;i++){var k=LS.key(i);if(syncable(k))o.push(k)}return o}
async function cloudMax(){var r=await sb.from('app_data').select('updated_at').eq('org_id',ORG.id).order('updated_at',{ascending:false}).limit(1);return(r.data&&r.data[0])?r.data[0].updated_at:null}

function markDot(on){var b=document.getElementById('mp-cloudcard');if(b)b.classList.toggle('dot',!!on);try{syncChip()}catch(e){}}
function syncChip(){try{
 var el=document.getElementById('mp-syncst');var n=pendN();
 if(!el){el=document.createElement('div');el.id='mp-syncst';document.body.appendChild(el)}
 var m=getMeta();var last=m.at?' · آخر رفع: '+new Date(m.at).toLocaleString(lang()==='en'?'en-GB':'ar-EG',{dateStyle:'short',timeStyle:'short'}):'';
 var txt='',kind='';
 if(BUSY){kind='pend';txt=(lang()==='en'?'Uploading…':'بترفع…')+last}
 else if(n>0&&m.err&&m.err.msg){kind='bad';txt=(lang()==='en'?'Upload failed: ':'الرفع فشل: ')+m.err.msg+(lang()==='en'?' · retrying':' · بيحاول تاني')+last}
 else if(n>0){kind='pend';txt=(lang()==='en'?'There are changes not uploaded yet: ':'فيه تغييرات لسه ما اترفعتش: ')+n+last}
 if(!txt){el.style.display='none';return}
 el.style.display='';el.className=kind;el.textContent=txt;
}catch(e){}}
try{addEventListener('online',function(){try{if(window.__mpAdmOff){window.__mpAdmOff=0;try{location.reload()}catch(e){}return}}catch(e){}try{var m=getMeta();if(!ORG||m.auto===false||!m.synced||!canWrite()){syncChip();return}try{autoPush(true)}catch(e){}}catch(e){}});
 addEventListener('offline',function(){try{syncChip()}catch(e){}})}catch(e){}
function NOPAY(){return !!(ORG&&ORG.role==='assistant'&&!(ORG.perms&&ORG.perms.pay))}
async function teamSplit(rows){if(!NOPAY())return rows;var out=[];for(var i=0;i<rows.length;i++){var x=rows[i];if(x.k==='attapp:emp.v2'){var q=await sb.rpc('team_save_emp',{p_org:ORG.id,p_v:x.v});if(q.error)throw q.error}else out.push(x)}return out}
async function reconcile(){var m=getMeta();if(!m.synced)return{landed:0};var kb=getKB(),kt=getKT(),base=m.last||'';
 var r=await sb.from('app_data').select('k,updated_at').eq('org_id',ORG.id);if(r.error)throw r.error;
 var land=[];(r.data||[]).forEach(function(x){if(!syncable(x.k)||!x.updated_at)return;if(NOPAY()&&x.k==='attapp:emp.v2')return;
  var b0=kb[x.k]||base;if(!(x.updated_at>b0))return;
  if(dirty[x.k]||delk[x.k]){var t0=kt[x.k]||'9999';if(!(x.updated_at>t0))return}
  land.push(x)});
 var n=0;
 if(land.length){var ks=land.map(function(x){return x.k});var g=await sb.from('app_data').select('k,v,updated_at').eq('org_id',ORG.id).in('k',ks);if(g.error)throw g.error;
  var m2=getMeta();m2.kb=m2.kb||{};PULLING=true;try{(g.data||[]).forEach(function(x){if(x.v&&typeof x.v.s==='string'){m2.kb[x.k]=x.updated_at;if(LS.getItem(x.k)===x.v.s){delete dirty[x.k];delete delk[x.k];return}var _pb=LS.getItem(x.k);rawSet.call(LS,x.k,x.v.s);pullHold(x.k,_pb,x.v.s);delete dirty[x.k];delete delk[x.k];n++}})}finally{PULLING=false}
  setMeta(m2);savePending()}
 return{landed:n}}
var NEEDRL=false;
function uiTyping(){try{var el=document.activeElement;if(!el)return false;var tg=(el.tagName||"").toUpperCase();return tg==="INPUT"||tg==="TEXTAREA"||tg==="SELECT"||!!el.isContentEditable}catch(e){return false}}
function uiBusy(){try{if(document.body&&document.body.classList.contains("pg-open"))return true;if(uiTyping())return true;if(Date.now()-(window.__uiIn||0)<2500)return true}catch(e){}return false}
function tryReload(){if(!NEEDRL)return;if(uiBusy())return;NEEDRL=false;try{location.reload()}catch(e){}}
try{document.addEventListener("input",function(){window.__uiIn=Date.now()},true);document.addEventListener("change",function(){window.__uiIn=Date.now()},true);document.addEventListener("focusout",function(){if(NEEDRL)setTimeout(tryReload,600)},true);document.addEventListener("visibilitychange",function(){if(NEEDRL&&document.visibilityState==="visible")setTimeout(tryReload,600)});setInterval(tryReload,2000)}catch(e){}
async function autoPush(force){if(BUSY){rearm(3000);return}var m0=getMeta();if(!ORG||!m0.synced||m0.auto===false||!canWrite()){if(Object.keys(dirty).length||Object.keys(delk).length)rearm(30000);return}if(!force&&!Object.keys(dirty).length&&!Object.keys(delk).length)return;
 BUSY=true;var landed=0;try{syncChip()}catch(e){}
 try{var rc=await reconcile();landed=rc.landed;var keys=Object.keys(dirty),dels=Object.keys(delk);var snap={};keys.forEach(function(k){snap[k]=LS.getItem(k)});
  var now=new Date().toISOString();
  var rows=keys.map(function(k){return{org_id:ORG.id,k:k,v:{s:LS.getItem(k)},updated_at:now}}).filter(function(r){return r.v.s!=null});
  rows=await teamSplit(rows);if(rows.length){var r=await sb.from('app_data').upsert(rows,{onConflict:'org_id,k'});if(r.error)throw r.error}
  for(var i=0;i<dels.length;i++){var d=await sb.from('app_data').delete().eq('org_id',ORG.id).eq('k',dels[i]);if(d.error)throw d.error}
  if(keys.length||dels.length){var m=getMeta();m.kb=m.kb||{};keys.forEach(function(k){m.kb[k]=now});dels.forEach(function(k){delete m.kb[k]});m.at=now;try{delete m.err}catch(e){}setMeta(m);keys.forEach(function(k){if(LS.getItem(k)===snap[k]){delete dirty[k];if(landed===0&&!NEEDRL)delete PULLP[k]}});dels.forEach(function(k){if(LS.getItem(k)==null)delete delk[k]})}  retryN=0;
  savePending();try{syncChip()}catch(e){}}catch(e){retryN=Math.min(retryN+1,6);var mm=getMeta();mm.err={at:new Date().toISOString(),msg:String((e&&e.message)||e||'?').slice(0,140)};try{setMeta(mm)}catch(e3){}try{savePending()}catch(e2){}}
 BUSY=false;try{syncChip()}catch(e){}
 if(Object.keys(dirty).length||Object.keys(delk).length){rearm(retryN?Math.min(60000,5000*Math.pow(2,retryN-1)):1500)}
 if(landed>0){NEEDRL=true;tryReload()}}
async function doPush(){if(!LS.getItem('attapp:emp.v2')){var _cm=await cloudMax();if(_cm)throw new Error('هذا الجهاز لا يحتوي على بيانات. اضغط «تنزيل بيانات النسخة الاحتياطية لهذا الجهاز» أولًا، ولا ترفع من جهاز فاضي.');}
var now=new Date().toISOString(),keys=localKeys(),rows=keys.map(function(k){return{org_id:ORG.id,k:k,v:{s:LS.getItem(k)},updated_at:now}});
 rows=await teamSplit(rows);
 for(var i=0;i<rows.length;i+=40){var r=await sb.from('app_data').upsert(rows.slice(i,i+40),{onConflict:'org_id,k'});if(r.error)throw r.error}
 var ex=await sb.from('app_data').select('k').eq('org_id',ORG.id);var have={};keys.forEach(function(k){have[k]=1});
 var gone=(ex.data||[]).map(function(x){return x.k}).filter(function(k){return !have[k]});
 /* v8.5-57: a full push never deletes cloud keys; cloud-only keys stay and can be pulled back */try{window.__cloudOnlyKeys=gone}catch(e){}
 var m=getMeta();m.synced=true;m.last=now;m.at=now;m.kb={};keys.forEach(function(k){m.kb[k]=now});setMeta(m);dirty={};delk={};markDot(false);try{savePending();syncChip()}catch(e){}}
async function doPull(silent){var r=await sb.from('app_data').select('k,v,updated_at').eq('org_id',ORG.id);if(r.error)throw r.error;
 var rows=r.data||[];if(NOPAY()){var te=await sb.rpc('team_emp',{p_org:ORG.id});if(te.error)throw te.error;rows=rows.filter(function(x){return x.k!=='attapp:emp.v2'});if(te.data)rows.push({k:'attapp:emp.v2',v:te.data,updated_at:new Date().toISOString()})}if(!rows.length)throw new Error(t('nodata'));
 try{var bk={};localKeys().forEach(function(k){if(k!=='attapp:chk.cfg')bk[k]=LS.getItem(k)});rawSet.call(LS,'mpcloud:prepull',JSON.stringify(bk))}catch(e){}
 PULLING=true;try{localKeys().forEach(function(k){rawRem.call(LS,k)});var mx='';
  rows.forEach(function(x){if(syncable(x.k)&&x.v&&typeof x.v.s==='string')rawSet.call(LS,x.k,x.v.s);if(x.updated_at>mx)mx=x.updated_at});
  var m=getMeta();m.kb={};rows.forEach(function(x){if(x.updated_at)m.kb[x.k]=x.updated_at});m.synced=true;m.last=mx;m.at=new Date().toISOString();rawSet.call(LS,'mpcloud:meta',JSON.stringify(m));rawSet.call(LS,'mpcloud:pulled','1')}finally{PULLING=false}
 location.reload()}
/* ---------- panel ---------- */
function installBtn(){if(!ORG)return;var f=function(){var old=document.getElementById('mp-cloudbtn');if(old)old.remove();
  var slot=document.getElementById('xm-ss-slot');var g=slot?slot.parentNode:null;if(!g){var hc=document.getElementById('mp-cloudcard');if(hc&&hc.parentNode&&hc.parentNode.id==='set-cards')hc.remove();return badge();}
  var x=document.getElementById('mp-cloudcard');
  if(!x||x.getAttribute('data-l')!==lang()){if(x)x.remove();x=document.createElement('button');x.id='mp-cloudcard';x.type='button';x.className='att-btn set-card';x.setAttribute('data-l',lang());x.onclick=openPanel;
   x.innerHTML='<span class="set-ic"><svg viewBox="0 0 24 24" class=\"gi\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5H7z"/></svg></span><span class="set-tx"><b>'+esc(t('cardt'))+'</b><small>'+esc(t('cardd'))+'</small><small class="mp-cpst" style="opacity:.72;font-size:11px;line-height:1.5;margin-top:2px">'+esc(bkLine())+'</small></span>';g.insertBefore(x,slot);}
  var _c=document.getElementById('mp-cloudcard');if(_c){var _s=_c.querySelector('.mp-cpst');if(_s){var _v=bkLine();if(_s.textContent!==_v)_s.textContent=_v}}
  badge()};
 f();setInterval(f,700)}
function __bkPub(CF){try{var b=LAW(CF).bk||{};window.__bkState={on:!!b.on,days:String(b.days||"")}}catch(x){}}
function __bk(){try{if(window.__bkState)return window.__bkState}catch(x){}var lb=0,bk={};try{lb=+localStorage.getItem("attapp:lastbk")||0}catch(x){}
 try{var c=JSON.parse(localStorage.getItem("attapp:cfg.v2")||"{}");bk=(c&&c.law&&c.law.bk)||{}}catch(x){}
 return {on:!!bk.on,days:String(bk.days||""),lb:lb}}
function bkLine(){var lb=0;try{lb=+localStorage.getItem('attapp:lastbk')||0}catch(e){}
 var B=__bk(),on=!!B.on,d=String(B.days||'').trim();
 var a=(lb?new Date(lb).toLocaleDateString(lang()==='en'?'en-GB':'ar-EG'):(lang()==='en'?'none':'لا يوجد'));
 var du=on&&(+d>0)&&(!lb||Math.floor((Date.now()-lb)/864e5)>=+d);
 var base=lang()==='en'?('Last backup: '+a+' · Reminder: '+(on?('on, every '+(d||'—')+' day'):'off')):(('آخر نسخة: '+a+' · التذكير: '+(on?('مفعّل كل '+(d||'—')+' يوم'):'متوقف')));
 return base+(du?(lang()==='en'?' · overdue':' · متأخرة'):'')}
var PV=null;
function lastTxt(){var m=getMeta();return m.at?new Date(m.at).toLocaleString(lang()==='en'?'en-GB':'ar-EG',{dateStyle:'short',timeStyle:'short'}):t('never')}
async function openPanel(){cl.hidden=false;cl.dir=dirOf();cl.innerHTML=topbarP()+'<div class="gt-w" id="cp">'+msg('nt',t('loading'))+'</div>';wireP();await renderPanel()}
function topbarP(){return '<div class="gt-top"><div class="gt-brand"><span>'+esc(t('ctitle'))+'</span></div><div class="gt-tools"><button type="button" id="cp-x">'+esc(t('close'))+'</button></div></div>'}
function wireP(){$('#cp-x',cl).onclick=function(){cl.hidden=true}}
function cfg(){try{return JSON.parse(LS.getItem('attapp:cfg.v2')||'{}')}catch(e){return{}}}
function emps(){try{return(JSON.parse(LS.getItem('attapp:emp.v2')||'{}').list)||[]}catch(e){return[]}}
function chkCfg(){try{return JSON.parse(LS.getItem('attapp:chk.cfg')||'{}')}catch(e){return{}}}
function enMap(){try{return JSON.parse(LS.getItem('attapp:en.v1')||'{}')}catch(e){return{}}}
function emails(){try{return JSON.parse(LS.getItem('attapp:mp.emails')||'{}')}catch(e){return{}}}
function viewMap(){try{return JSON.parse(LS.getItem('attapp:mp.view')||'{}')}catch(e){return{}}}
function saveEmails(o){LS.setItem('attapp:mp.emails',JSON.stringify(o))}
function toTime(v,d){v=String(v||'');var m=v.match(/^(\d{1,2}):(\d{2})/);return m?(m[1].length<2?'0'+m[1]:m[1])+':'+m[2]:d}
async function renderPanel(){try{await computePQ()}catch(e){}
 var box=$('#cp',cl),m=getMeta(),w=canWrite(),C=cfg().clinics||[],E=emps(),cc=(chkCfg().clinics)||{},en=enMap();
 var cr=await sb.from('clinics').select('*').eq('org_id',ORG.id),CL=cr.data||[];
 var er=await sb.from('employees').select('*').eq('org_id',ORG.id),EL=er.data||[];
 var td=new Date().toLocaleDateString('en-CA'),tr=await sb.from('attendance_days').select('*').eq('org_id',ORG.id).eq('day',td),TD={};(tr.data||[]).forEach(function(x){TD[x.employee_id]=x});
 var h=panelTop()+'<div class="gt-c"><h2>'+esc(t('s1'))+'</h2>'+
  '<div class="gt-kv"><span>'+esc(t('who'))+'</span><span dir="ltr">'+esc(USER.email||'')+'</span></div><div class="gt-kv"><span>'+esc(t('org'))+'</span><span>'+esc(ORG.name)+'</span></div><div class="gt-kv"><span>'+esc(t('role'))+'</span><span>'+esc(ORG.role)+'</span></div><div class="gt-kv"><span>'+esc(t('last'))+'</span><span id="lt">'+esc(lastTxt())+'</span></div>'+
  (w?'':msg('wn',t('readonly')))+
  '<div class="gt-g2"><button type="button" id="pp"'+(w?'':' disabled')+'>'+IC.up+esc(t('push'))+'</button><button type="button" class="alt" id="pl">'+IC.down+esc(t('pull'))+'</button></div>'+
  '<label class="gt-chk"><input type="checkbox" id="au"'+(m.auto!==false?' checked':'')+(w?'':' disabled')+'>'+esc(t('auto'))+'</label><div class="gt-s">'+esc(t('hint1'))+'</div><div id="sm"></div></div>';
 h+='<div class="gt-c"><h2>'+esc(t('s2'))+'</h2>'+C.map(function(c){var cl2=CL.filter(function(x){return x.name===c.name})[0],loc=cc[c.id]||{};
   var has=cl2&&cl2.lat!=null;return '<div class="gt-row"><b>'+esc(lang()==='en'&&en[c.name]?en[c.name]:c.name)+'</b><div>'+(cl2?'<span class="gt-tag g">'+esc(t('saved'))+'</span> ':'')+(has?'<span class="gt-tag" dir="ltr">'+esc(cl2.lat.toFixed(5)+', '+cl2.lon.toFixed(5)+' · '+cl2.radius_m+'m')+'</span>':'<span class="gt-tag w">'+esc(t('nolat'))+'</span>')+'</div>'+
   '<label>'+esc(t('rad'))+'</label><input type="number" data-rad="'+c.id+'" value="'+((cl2&&cl2.radius_m)||loc.r||150)+'"><button type="button" class="alt" data-loc="'+c.id+'"'+(w?'':' disabled')+'>'+IC.pin+esc(t('setloc'))+'</button></div>'}).join('')+
  '<button type="button" class="gt-big" id="sc"'+(w?'':' disabled')+'>'+IC.ok+esc(t('syncc'))+'</button><div id="cm"></div></div>';
 var em=emails();
 var shopts=function(c){return((c&&c.shifts)||[{n:'',s:'09:00',e:'18:00'}]).map(function(x,i){return '<option value="'+i+'">'+esc((x.n||'')+' '+(x.s||'')+'-'+(x.e||''))+'</option>'}).join('')};
 var late0=!!((cfg().late||{}).on);
 var form='<div class="gt-main"><h2>'+esc(t('addt'))+'</h2><div class="gt-s">'+esc(t('hint3'))+'</div>'+
  '<label>'+esc(t('fname'))+'</label><input id="nf-n"><label>'+esc(t('fnameen'))+'</label><input id="nf-e" dir="ltr"><div class="gt-f2"><div><label>'+esc(t('fjob'))+'</label><input id="nf-j"></div><div><label>'+esc(t('fsal'))+'</label><input id="nf-s" type="number" inputmode="decimal" value="0"></div></div>'+
  '<label>'+esc(t('empmail'))+'</label><input id="nf-m" type="email" dir="ltr"><div class="gt-f2"><div><label>'+esc(t('fclinic'))+'</label><select id="nf-c">'+C.map(function(c){return '<option value="'+c.id+'">'+esc(lang()==='en'&&en[c.name]?en[c.name]:c.name)+'</option>'}).join('')+'</select></div><div><label>'+esc(t('fshift'))+'</label><select id="nf-h">'+shopts(C[0])+'</select></div></div>'+
  '<label>'+esc(t('fstart'))+'</label><input id="nf-d" type="date" value="'+new Date().toISOString().slice(0,10)+'"><label class="gt-chk"><input type="checkbox" id="nf-l"'+(late0?' checked':'')+'>'+esc(t('flate'))+'</label><label class="gt-chk"><input type="checkbox" id="nf-v">'+esc(t('canview'))+'</label>'+
  '<button type="button" class="gt-big" id="nf-b"'+(w?'':' disabled')+'>'+IC.plus+esc(t('addb'))+'</button><div id="nf-m2"></div></div>';
 var side='<div class="gt-side"><h3>'+esc(t('emplist'))+' <span class="gt-s">('+esc(t('cnt',E.length))+')</span></h3><div class="gt-leg"><i class="p">'+esc(t('stp'))+'</i><i class="l">'+esc(t('stl'))+'</i><i class="n">'+esc(t('stn'))+'</i></div>'+(E.length?'<div class="gt-cards">'+E.map(function(e){var ce=EL.filter(function(x){return x.data&&String(x.data.pid)===String(e.id)})[0],nm=lang()==='en'&&e.nameEn?e.nameEn:e.name,cn=(C.filter(function(c){return c.id===((e.links||[])[0]||{}).c})[0]||{}).name||'';
   var ad=ce?TD[ce.id]:null,sc='st-n',sl=ce?t('stn'):t('stu');if(ad&&ad.first_in){if((ad.late_min||0)>0){sc='st-l';sl=t('stlate',ad.late_min)}else{sc='st-p';sl=t('stp')}sl+=' · '+String(ad.first_in).slice(0,5)+(ad.last_out?' → '+String(ad.last_out).slice(0,5):'')}
   return '<details class="gt-card '+sc+'"><summary><span class="gt-av">'+esc(String(nm).trim().charAt(0))+'</span><span class="nm"><b>'+esc(nm)+'</b><span>'+esc(e.job||cn||'')+'</span><span class="sl">'+esc(sl)+'</span></span></summary><div class="tg">'+(ce?(ce.user_id?'<span class="gt-tag g">'+esc(t('claimed'))+'</span>':'<span class="gt-tag w">'+esc(t('waiting'))+'</span>'):'')+'</div>'+
   '<input type="email" dir="ltr" placeholder="'+esc(t('empmail'))+'" data-em="'+e.id+'" value="'+esc(em[e.id]!=null?em[e.id]:(ce&&ce.email)||'')+'"><label class="gt-chk"><input type="checkbox" data-vw="'+e.id+'"'+((ce?ce.view_enabled:false)?' checked':'')+'>'+esc(t('canview'))+'</label></details>'}).join('')+'</div><button type="button" class="alt gt-big" id="se"'+(w?'':' disabled')+'>'+IC.ok+esc(t('syncE'))+'</button><div id="em2"></div>':'<div class="gt-s">'+esc(t('noemails'))+'</div>')+'</div>';
 h+='<div class="gt-split" id="emp-sec" style="margin-bottom:14px">'+form+side+'</div>';
 var d=new Date(),ym=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
 h+=pqHtml();
 h+='<div class="gt-c"><h2>'+esc(t('s4'))+'</h2><label>'+esc(t('month'))+'</label><input type="month" id="mo" value="'+ym+'"><div class="gt-g2"><button type="button" class="alt" id="pv">'+esc(t('preview'))+'</button></div><div id="pr"></div></div>';
 h=h.replace('<div class="gt-c"><h2>'+esc(t('s4'))+'</h2>','<div class="gt-c"><h2>'+esc(t('s4'))+'</h2><button type="button" id="ai" class="gt-ai'+(aiOn()?' on':'')+'">'+esc(t(aiOn()?'aion':'aioff'))+'</button><p class="gt-hint">'+esc(t('aihint'))+'</p>');
 h+=bkHtml();
 h+='<div class="gt-c"><button type="button" class="alt gt-big" id="lo" style="margin:0">'+IC.out+esc(t('logout'))+'</button></div>';
 box.innerHTML=h;wirePanel();wirePQ();wireBk()}
function status(id,c,tx){var e=$(id,cl);if(e)e.innerHTML=msg(c,tx)}
function wirePanel(){
 $('#pp',cl).onclick=async function(){if(!confirm(t('pushq')))return;try{await doPush();$('#lt',cl).textContent=lastTxt();status('#sm','ok',t('pushed'))}catch(e){status('#sm','er',e.message||String(e))}};
 $('#pl',cl).onclick=async function(){if(!confirm(t('pullq')))return;try{await doPull()}catch(e){status('#sm','er',e.message||String(e))}};
 $('#au',cl).onchange=function(){var m=getMeta();m.auto=this.checked;setMeta(m);if(this.checked&&!m.synced)status('#sm','nt',t('pushq'))};
 cl.querySelectorAll('button[data-loc]').forEach(function(b){b.onclick=async function(){var id=+b.getAttribute('data-loc'),c=(cfg().clinics||[]).filter(function(x){return x.id===id})[0];if(!c)return;
  try{var p=await getPos(),rad=+($('input[data-rad="'+id+'"]',cl).value)||150;await ensureClinic(c);
   var r=await sb.from('clinics').update({lat:p.latitude,lon:p.longitude,radius_m:rad}).eq('org_id',ORG.id).eq('name',c.name);if(r.error)throw r.error;
   try{var cc=chkCfg();if(cc&&cc.clinics){cc.clinics[id]=Object.assign(cc.clinics[id]||{},{lat:p.latitude,lng:p.longitude,r:rad});LS.setItem('attapp:chk.cfg',JSON.stringify(cc))}}catch(e){}
   status('#cm','ok',t('saved'));renderPanel()}catch(e){status('#cm','er',e.message||String(e))}}});
 $('#sc',cl).onclick=async function(){try{var C=cfg().clinics||[];for(var i=0;i<C.length;i++)await ensureClinic(C[i]);status('#cm','ok',t('saved'));renderPanel()}catch(e){status('#cm','er',e.message||String(e))}};
 var nfc=$('#nf-c',cl);if(nfc)nfc.onchange=function(){var c=(cfg().clinics||[]).filter(function(x){return String(x.id)===nfc.value})[0];$('#nf-h',cl).innerHTML=((c&&c.shifts)||[{n:'',s:'09:00',e:'18:00'}]).map(function(x,i){return '<option value="'+i+'">'+esc((x.n||'')+' '+(x.s||'')+'-'+(x.e||''))+'</option>'}).join('')};
 $('#nf-b',cl).onclick=addEmployee;
 var seb=$('#se',cl);if(seb)seb.onclick=async function(){try{await syncEmployees();status('#em2','ok',t('saved'));renderPanel()}catch(e){status('#em2','er',e.message||String(e))}};
 $('#pv',cl).onclick=function(){previewImport()};
 var ab=$('#ai',cl);if(ab)ab.onclick=function(){var m=getMeta();m.ai=aiOn()?0:1;setMeta(m);ab.classList.toggle('on',aiOn());ab.textContent=t(aiOn()?'aion':'aioff');refreshAuto().then(function(){if(!cl.hidden)renderPanel()})};
 $('#lo',cl).onclick=function(){fullOut()};
}
async function ensureClinic(c){var r=await sb.from('clinics').select('*').eq('org_id',ORG.id).eq('name',c.name).limit(1);if(r.error)throw r.error;var en=enMap(),loc=(chkCfg().clinics||{})[c.id]||{},row=(r.data||[])[0];
 var nameEn=en[c.name]||null,NC=!!window.__clinicNoContact,NX=!!window.__clinicNoExtra;
 if(!row){var rec={org_id:ORG.id,name:c.name,name_en:nameEn,lat:loc.lat==null?null:loc.lat,lon:loc.lng==null?null:loc.lng,radius_m:loc.r||150};if(!NC){rec.address=c.address||null;rec.phone=c.phone||null;rec.notes=c.notes||null}if(!NX){rec.landline=c.landline||null;rec.manager=c.manager||null;rec.manager_phone=c.managerPhone||null;rec.manager_land=c.managerLand||null}var i=await sb.from('clinics').insert(rec);if(i.error&&/column|does not exist|schema/i.test(String(i.error.message||i.error))){if(!NX){window.__clinicNoExtra=NX=true;delete rec.landline;delete rec.manager;delete rec.manager_phone;delete rec.manager_land;i=await sb.from('clinics').insert(rec)}if(i.error&&!NC){window.__clinicNoContact=NC=true;delete rec.address;delete rec.phone;delete rec.notes;i=await sb.from('clinics').insert(rec)}}if(i.error)throw i.error}
 else{var up={};if(nameEn&&row.name_en!==nameEn)up.name_en=nameEn;if(row.lat==null&&loc.lat!=null){up.lat=loc.lat;up.lon=loc.lng;up.radius_m=loc.r||row.radius_m}
  if(!NC){if((c.address||'')!==(row.address||''))up.address=c.address||null;if((c.phone||'')!==(row.phone||''))up.phone=c.phone||null;if((c.notes||'')!==(row.notes||''))up.notes=c.notes||null}if(!NX){if((c.landline||'')!==(row.landline||''))up.landline=c.landline||null;if((c.manager||'')!==(row.manager||''))up.manager=c.manager||null;if((c.managerPhone||'')!==(row.manager_phone||''))up.manager_phone=c.managerPhone||null;if((c.managerLand||'')!==(row.manager_land||''))up.manager_land=c.managerLand||null}if(Object.keys(up).length){var u=await sb.from('clinics').update(up).eq('id',row.id);if(u.error&&/column|does not exist|schema/i.test(String(u.error.message||u.error))){if(!NX){window.__clinicNoExtra=NX=true;delete up.landline;delete up.manager;delete up.manager_phone;delete up.manager_land;if(Object.keys(up).length)u=await sb.from('clinics').update(up).eq('id',row.id)}if(u.error&&!NC){window.__clinicNoContact=NC=true;delete up.address;delete up.phone;delete up.notes;if(Object.keys(up).length)u=await sb.from('clinics').update(up).eq('id',row.id)}}if(u.error)throw u.error}}}
async function syncEmployees(){window.__clinicNoContact=!1;window.__clinicNoExtra=!1;var C=cfg().clinics||[],E=emps(),en=enMap(),em=emails(),VM=viewMap();
 for(var i=0;i<C.length;i++)await ensureClinic(C[i]);
 var cr=await sb.from('clinics').select('id,name').eq('org_id',ORG.id),CL=cr.data||[],er=await sb.from('employees').select('*').eq('org_id',ORG.id),EL=er.data||[];
 for(var k=0;k<E.length;k++){var e=E[k],link=(e.links||[])[0]||{},c=C.filter(function(x){return x.id===link.c})[0]||{},cloud=CL.filter(function(x){return x.name===c.name})[0],sh=(c.shifts||[])[+(link.shift||0)]||{};
  var inp=$('input[data-em="'+e.id+'"]',cl),mail=(inp?inp.value:(em[e.id]||'')).trim().toLowerCase();em[e.id]=mail;
  var vw=$('input[data-vw="'+e.id+'"]',cl),late=e.lateOn!=null?!!e.lateOn:!!((cfg().late||{}).on);
  var days=(link.days&&link.days.length?link.days:(c.days||[6,0,1,2,3,4])).map(Number).filter(function(x){return x>=0&&x<=6});
  var row={org_id:ORG.id,clinic_id:cloud?cloud.id:null,name:e.name,name_en:e.nameEn||null,job:e.job||null,job_en:(en[e.job]||null),email:mail||null,status:e.status||'A',
   shift_start:toTime(sh.s,'09:00'),shift_end:toTime(sh.e,'17:00'),grace_min:0,late_deduction:late,days:days,data:{pid:e.id,c:link.c||null}};
  if(vw)row.view_enabled=vw.checked;else if(VM[e.id]!=null)row.view_enabled=!!VM[e.id];
  var ex=EL.filter(function(x){return x.data&&String(x.data.pid)===String(e.id)})[0];
  if(ex){if(ex.email&&row.email&&ex.email.toLowerCase()!==row.email&&ex.user_id)row.user_id=null;var u=await sb.from('employees').update(row).eq('id',ex.id);if(u.error)throw u.error}
  else{var n=await sb.from('employees').insert(row);if(n.error)throw n.error}}
 saveEmails(em);
 try{await sb.rpc('claim_employee')}catch(e){}}

async function addEmployee(){var g=function(i){return $(i,cl)},nm=g('#nf-n').value.trim(),C=cfg().clinics||[],box='#nf-m2';
 if(!nm)return status(box,'er',t('needname'));if(!C.length)return status(box,'er',t('needclinic'));
 var cid=+g('#nf-c').value,c=C.filter(function(x){return x.id===cid})[0]||C[0],sh=+g('#nf-h').value||0,start=g('#nf-d').value||new Date().toISOString().slice(0,10),sal=String(+g('#nf-s').value||0);
 var raw;try{raw=JSON.parse(LS.getItem('attapp:emp.v2')||'null')}catch(e){raw=null}raw=raw&&Array.isArray(raw.list)?raw:{next:1,list:[]};
 var id=raw.next||(raw.list.reduce(function(m,x){return Math.max(m,x.id)},0)+1);
 var e={id:id,no:String(id),name:nm,nameEn:g('#nf-e').value.trim(),phone:'',job:g('#nf-j').value.trim(),start:start,end:'',status:'A',lateOn:g('#nf-l').checked,links:[{c:c.id,type:'M',shift:sh,days:(c.days||[6,0,1,2,3,4]).slice(),hist:[{from:start,amt:sal,why:'بداية'}]}]};
 var em=emails(),vm=viewMap();em[id]=g('#nf-m').value.trim().toLowerCase();vm[id]=g('#nf-v').checked;
 raw.list.push(e);raw.next=id+1;
 try{LS.setItem('attapp:emp.v2',JSON.stringify(raw));saveEmails(em);LS.setItem('attapp:mp.view',JSON.stringify(vm));
  try{await syncEmployees()}catch(x){status(box,'er',x.message||String(x));setTimeout(function(){sessionStorage.setItem('mp.reopen','1');location.reload()},1500);return}
  status(box,'ok',t('added'));sessionStorage.setItem('mp.reopen','1');setTimeout(function(){location.reload()},700)}catch(x){status(box,'er',x.message||String(x))}}
/* ---------- import attendance ---------- */
async function loadImport(ym){var y=+ym.slice(0,4),mo=+ym.slice(5,7),last=new Date(y,mo,0).getDate();
 var er=await sb.from('employees').select('id,name,data').eq('org_id',ORG.id),EL=er.data||[],byId={};EL.forEach(function(x){byId[x.id]=x});
 var ar=await sb.from('attendance_days').select('*').eq('org_id',ORG.id).gte('day',ym+'-01').lte('day',ym+'-'+String(last).padStart(2,'0'));if(ar.error)throw ar.error;
 var closed=((function(){try{return JSON.parse(LS.getItem('attapp:cl.v2')||'{}').m||{}}catch(e){return{}}})())[ym];
 var buckets={},res={ok:0,rev:0,skip:0,closed:0,unk:0,items:[]},E=emps();
 (ar.data||[]).forEach(function(r){if(!r.first_in&&!r.last_out)return;var ce=byId[r.employee_id],pid=ce&&ce.data?ce.data.pid:null,pe=E.filter(function(x){return String(x.id)===String(pid)})[0];
  if(!pe){res.unk++;return}if(closed){res.closed++;return}
  var link=(pe.links||[])[0]||{},c=(ce.data&&ce.data.c)||link.c;if(!c){res.unk++;return}
  var key='attapp:a.'+ym+'.'+c,a=buckets[key]||(buckets[key]=(function(){try{return JSON.parse(LS.getItem(key)||'{}')}catch(e){return{}}})()),
   day=+String(r.day).slice(8,10),k=pe.id+'.'+day+'.'+(link.shift||0),cur=a[k];
  if(cur){var p=cur.split(',');if(!(p[0]==='P'&&cur.indexOf('تسجيل الحضور')>=0)){res.skip++;return}}
  var note='تسجيل الحضور (سحابي)'+(r.needs_review?' ؛ مراجعة':'');
  var rec=['P',String(r.first_in||'').slice(0,5),String(r.last_out||'').slice(0,5),r.late_min||'',r.early_min||'',note].join(',').replace(/,+$/,'');
  res.items.push({key:key,k:k,rec:rec,rev:!!r.needs_review,name:pe.name||'',day:String(r.day),tin:String(r.first_in||'').slice(0,5),tout:String(r.last_out||'').slice(0,5),late:r.late_min||0,upd:!!cur});if(r.needs_review)res.rev++;else res.ok++});
 res.buckets=buckets;return res}
async function previewImport(){var ym=$('#mo',cl).value;if(!/^\d{4}-\d{2}$/.test(ym))return;var pr=$('#pr',cl);
 try{PV=await loadImport(ym);pr.innerHTML=msg('nt',t('pv',PV))+(PV.ok+PV.rev?'<div class="gt-g2"><button type="button" id="i1">'+esc(t('impclean'))+'</button><button type="button" class="alt" id="i2">'+esc(t('impall'))+'</button></div>':'');
  var b1=$('#i1',cl),b2=$('#i2',cl);if(b1)b1.onclick=function(){applyImport(false,ym)};if(b2)b2.onclick=function(){applyImport(true,ym)}}catch(e){pr.innerHTML=msg('er',e.message||String(e))}}
function applyImport(all,ym){var n=0,B=PV.buckets;PV.items.forEach(function(it){if(it.rev&&!all)return;B[it.key][it.k]=it.rec;n++});
 Object.keys(B).forEach(function(key){LS.setItem(key,JSON.stringify(B[key]))});
 try{var lg=JSON.parse(LS.getItem('attapp:log.v2')||'[]'),d=new Date(),p=function(x){return String(x).padStart(2,'0')};lg.push({t:d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes()),a:'استيراد حضور من النسخة الاحتياطية: '+n+' سجل ('+ym+')',r:''});LS.setItem('attapp:log.v2',JSON.stringify(lg.slice(-400)))}catch(e){}
 $('#pr',cl).innerHTML=msg('ok',t('imported',n));if(n)setTimeout(function(){location.reload()},900)}

/* ---------- auto import ---------- */
function aiOn(){var m=getMeta();return m.ai===undefined?true:!!m.ai}
var AIBUSY=false;
function ymNow(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
async function autoImport(){if(AIBUSY||!ORG||!canWrite()||!aiOn())return;AIBUSY=true;
 try{var ym=ymNow(),n=0,L=yms();for(var qi=0;qi<L.length;qi++){var P=await loadImport(L[qi]),B=P.buckets,c=0;
  P.items.forEach(function(it){if(it.rev||B[it.key][it.k]===it.rec)return;B[it.key][it.k]=it.rec;c++});
  if(c)Object.keys(B).forEach(function(key){LS.setItem(key,JSON.stringify(B[key]))});n+=c}
  if(!n)return;
  try{var lg=JSON.parse(LS.getItem('attapp:log.v2')||'[]'),d=new Date(),p=function(x){return String(x).padStart(2,'0')};lg.push({t:d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes()),a:'استيراد تلقائي لحضور من النسخة الاحتياطية: '+n+' سجل ('+ym+')',r:''});LS.setItem('attapp:log.v2',JSON.stringify(lg.slice(-400)))}catch(e){}
  var ae=document.activeElement,busy=ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)&&!(cl.contains(ae));
  if(cl.hidden&&!busy&&bgIdle()){location.reload();return}
  toast(t('aitoast',n))}
 catch(e){}finally{AIBUSY=false}}
function toast(tx){var o=document.getElementById('mp-toast');if(o)o.remove();var d=document.createElement('div');d.id='mp-toast';d.dir=dirOf();d.style.cssText='position:fixed;z-index:2147483000;bottom:16px;left:12px;right:12px;margin:auto;max-width:420px;background:#1e5668;color:#fff;padding:12px 14px;border-radius:14px;display:flex;gap:10px;align-items:center;justify-content:space-between;font:600 14px Alexandria,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25)';d.innerHTML='<span>'+esc(tx)+'</span><button type="button" style="background:#31accc;color:#fff;border:0;border-radius:10px;padding:8px 12px;font:inherit">'+esc(t('aireload'))+'</button>';d.querySelector('button').onclick=function(){location.reload()};document.body.appendChild(d)}
function startAuto(){setTimeout(refreshAuto,2500);document.addEventListener('visibilitychange',function(){if(!document.hidden)refreshAuto()})}

/* ---------- approval queue ---------- */
var PQ=[];
function yms(){var d=new Date(),a=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');d.setDate(1);d.setMonth(d.getMonth()-1);return[a,d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')]}
async function computePQ(){var out=[];if(!ORG||!canWrite())return PQ=[];
 var L=yms();for(var i=0;i<L.length;i++){try{var P=await loadImport(L[i]);P.items.forEach(function(it){if(it.upd&&!it.rev)return;if(it.upd&&it.rev&&P.buckets[it.key][it.k]===it.rec)return;if(aiOn()&&!it.rev)return;out.push({P:P,it:it})})}catch(e){}}
 PQ=out;badge();return out}
function badge(){var n=PQ.length+(window.__jrN||0),c=document.getElementById('mp-cloudcard');if(c){c.style.position='relative';if(n)c.setAttribute('data-n',n);else c.removeAttribute('data-n')}
 [].forEach.call(document.querySelectorAll('.att-tabs8 .att-seg'),function(b){var x=b.textContent.trim();if(x==='الإعدادات'||x==='Settings'){b.style.position='relative';if(n)b.setAttribute('data-n',n);else b.removeAttribute('data-n')}})}
function decide(list,ok){var n=0,A=0,R=0,seen={};
 list.forEach(function(q){var it=q.it,B=q.P.buckets;if(ok){B[it.key][it.k]=it.rec;A++}else{B[it.key][it.k]='A,,,,,رفض تسجيل الحضور (سحابي)';R++}seen[it.key]=B[it.key]});
 Object.keys(seen).forEach(function(key){LS.setItem(key,JSON.stringify(seen[key]))});
 try{var lg=JSON.parse(LS.getItem('attapp:log.v2')||'[]'),d=new Date(),p=function(x){return String(x).padStart(2,'0')};lg.push({t:d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes()),a:t('pqlog',A,R).replace(/^/,''),r:''});LS.setItem('attapp:log.v2',JSON.stringify(lg.slice(-400)))}catch(e){}
 try{sessionStorage.setItem('mp.reopen','1')}catch(e){}location.reload()}
function pqHtml(){var h='<div class="gt-c" id="pq"><h2>'+esc(t('pqt'))+(PQ.length?' ('+PQ.length+')':'')+'</h2><p class="gt-hint">'+esc(t('pqh'))+'</p>';
 if(!PQ.length)return h+msg('nt',t('pqe'))+'</div>';
 PQ.forEach(function(q,i){var it=q.it;h+='<div class="gt-pq"><div><b>'+esc(it.name)+'</b> <span class="gt-s">'+esc(it.day)+'</span></div><div class="gt-s">'+esc(it.tin+(it.tout?' → '+it.tout:'')+(it.late?' · '+t('pqlate',it.late):'')+(it.rev?' · '+t('pqrev'):''))+'</div><div class="gt-g2"><button type="button" class="gt-yes" data-ap="'+i+'">'+esc(t('ap'))+'</button><button type="button" class="gt-no" data-rj="'+i+'">'+esc(t('rj'))+'</button></div></div>'});
 return h+'<button type="button" class="gt-big" id="ap-all">'+esc(t('apall'))+'</button></div>'}
function wirePQ(){var a=$('#ap-all',cl);if(a)a.onclick=function(){decide(PQ,true)};
 [].forEach.call(cl.querySelectorAll('[data-ap]'),function(b){b.onclick=function(){decide([PQ[+b.getAttribute('data-ap')]],true)}});
 [].forEach.call(cl.querySelectorAll('[data-rj]'),function(b){b.onclick=function(){decide([PQ[+b.getAttribute('data-rj')]],false)}})}
async function refreshAuto(){if(aiOn())await autoImport();await computePQ()}

/* ---------- clinic links + profile ---------- */
var cp=document.createElement('div');cp.id='mp-cp';cp.hidden=true;
function cname(c){var en=enMap();return lang()==='en'&&en[c.name]?en[c.name]:c.name}
function clinicList(){return(cfg().clinics||[]).filter(function(c){return c&&c.active!==false})}
function lineOf(a){return String(a||'').split(',')}
function todayRec(e,c){var d=new Date(),ym=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),day=d.getDate(),A={};try{A=JSON.parse(LS.getItem('attapp:a.'+ym+'.'+c.id)||'{}')}catch(x){}
 var link=(e.links||[]).filter(function(l){return l.c===c.id})[0]||{},p=lineOf(A[e.id+'.'+day+'.'+(link.shift||0)]);return p[0]==='P'?p:null}
function openClinic(id){var C=clinicList().concat((cfg().clinics||[]).filter(function(c){return c&&c.active===false})).filter(function(c){return c.id===id})[0];if(!C)return;
 var k=t,dn=D[lang()].cpdn||D.ar.cpdn,loc=((chkCfg().clinics||{})[C.id])||{},E=emps().filter(function(e){return e.status==='A'&&(e.links||[]).some(function(l){return l.c===C.id})});
 var kv=function(a,b){return '<div class="cp-kv"><span>'+esc(a)+'</span><span>'+b+'</span></div>'};
 var days=(C.days||[]).slice().sort(function(a,b){return a-b}).map(function(x){return dn[x]}).join(' · ')||'-';
 var sh=(C.shifts||[]).map(function(x){return esc(x.n||'')+' <bdi dir="ltr">'+esc((x.s||'')+'-'+(x.e||''))+'</bdi>'}).join('<br>')||'-';
 var gps=loc.lat!=null?'<span dir="ltr">'+esc(Number(loc.lat).toFixed(5)+', '+Number(loc.lng).toFixed(5))+'</span><br>'+esc(k('cprad'))+' '+esc(loc.r||150)+' '+esc(k('cpm'))+'<br><a href="https://www.google.com/maps?q='+encodeURIComponent(loc.lat+','+loc.lng)+'" target="_blank" rel="noopener" style="color:#1e5668">'+esc(k('cpmap'))+'</a>':esc(k('cpnogps'));
 var h='<div class="gt-top"><div class="gt-brand"><span>'+esc(cname(C))+'</span></div><div class="gt-tools"><button type="button" id="cp-x">'+esc(k('cpclose'))+'</button></div></div><div class="gt-w">'+
 '<div class="cp-c"><h2>'+esc(k('cpa'))+'</h2>'+(C.address?'<div style="font-size:15px;line-height:1.6">'+esc(C.address)+'</div>':'<div class="gt-s">'+esc(k('cpna'))+'</div>')+'</div>'+
 '<div class="cp-c"><h2>'+esc(k('cpd'))+'</h2>'+kv(k('cpst'),esc(C.active===false?k('cpina'):k('cpact')))+kv(k('cpdays'),esc(days))+kv(k('cphours'),esc(C.hours||'-'))+kv(k('cpsh'),sh)+kv(k('cphol'),esc((C.hol||[]).length))+kv(k('cpgps'),gps)+'</div>'+
 '<div class="cp-c"><h2>'+esc(k('cpemp'))+' <span class="gt-s">('+esc(k('cpcnt',E.length))+')</span></h2>'+(E.length?E.map(function(e){var r=todayRec(e,C),tg='<span class="cp-t">'+esc(k('cpnone'))+'</span>';if(r){var lt=+r[3]>0;tg='<span class="cp-t '+(lt?'l':'p')+'">'+esc(lt?k('cplate')+' '+r[3]:k('cpin'))+(r[1]?' · '+esc(r[1]):'')+'</span>'}
  return '<div class="cp-e"><span class="cp-av">'+esc(String(e.name||'').trim().charAt(0))+'</span><span><b>'+esc(lang()==='en'&&e.nameEn?e.nameEn:e.name)+'</b><small>'+esc(e.job||'')+'</small></span>'+tg+'</div>'}).join(''):'<div class="gt-s">'+esc(k('cpnoe'))+'</div>')+'<div class="cp-c" id="cl-exp"><h2>'+esc(lang()==='en'?'Branch expenses':'مصروفات الفرع')+'</h2><div class="gt-s">'+esc(lang()==='en'?'All branch expenses are recorded from the Expenses screen in Finance, for every facility in one place.':'مصروفات الفرع كلها بتتسجل من شاشة «المصروفات» في المالية، لكل المنشآت في مكان واحد.')+'</div><button type="button" id="cl-exp-btn" class="att-btn" style="width:100%;min-height:44px;margin-top:10px">'+esc(lang()==='en'?'Open Expenses':'افتح المصروفات')+'</button></div>'+'</div></div>';
 cp.dir=dirOf();cp.innerHTML=h;cp.hidden=false;$('#cp-x',cp).onclick=function(){cp.hidden=true};var xb=$('#cl-exp-btn',cp);if(xb)xb.onclick=function(){try{window.__finGo='exp'}catch(e){}cp.hidden=true;var bt=[].slice.call(document.querySelectorAll('#mp-bar button,nav button,.att-nav button,.att-segs button')).filter(function(x){return /^(المالية|Finance)$/.test((x.textContent||'').trim())});if(!bt.length)bt=[].slice.call(document.querySelectorAll('button')).filter(function(x){return /^(المالية|Finance)$/.test((x.textContent||'').trim())});if(bt[0])bt[0].click();setTimeout(function(){var h=document.getElementById('fin-hub');if(!h)return;var tg=[].slice.call(h.querySelectorAll('.att-seg,.att-chip')).filter(function(x){return /^(المصروفات|Expenses)$/.test((x.textContent||'').trim())});if(tg[0]&&!tg[0].classList.contains('is-on'))tg[0].click();setTimeout(function(){var H2=document.getElementById('fin-hub');if(H2)try{H2.scrollIntoView({block:'start'})}catch(e){}},250)},400)}}
function openClinicList(){var L=clinicList(),h='<div class="gt-top"><div class="gt-brand"><span>'+esc(t('cpall'))+'</span></div><div class="gt-tools"><button type="button" id="cp-x">'+esc(t('cpclose'))+'</button></div></div><div class="gt-w"><div class="cp-c">'+L.map(function(c){return '<button type="button" class="alt cp-l" data-cid="'+c.id+'">'+esc(cname(c))+'</button>'}).join('')+'</div></div>';
 cp.dir=dirOf();cp.innerHTML=h;cp.hidden=false;$('#cp-x',cp).onclick=function(){cp.hidden=true};[].forEach.call(cp.querySelectorAll('[data-cid]'),function(b){b.onclick=function(){openClinic(+b.getAttribute('data-cid'))}})}
function mins(v){var m=String(v||'').match(/^(\d{1,2}):(\d{2})/);return m?(+m[1])*60+(+m[2]):null}
function isOpen(c){var d=new Date(),wd=d.getDay(),nm=d.getHours()*60+d.getMinutes(),days=c.days||[];
 return (c.shifts||[]).some(function(x){var a=mins(x.s),b=mins(x.e);if(a==null||b==null)return false;
  if(b>a)return days.indexOf(wd)>=0&&nm>=a&&nm<b;
  return (days.indexOf(wd)>=0&&nm>=a)||(days.indexOf((wd+6)%7)>=0&&nm<b)})}
function bannerLinks(){var bn=document.querySelector('.att-banner');if(!bn)return;var sp=bn.querySelector('span');if(!sp)return;var par=sp.parentNode,L=clinicList(),sig=lang()+'|'+L.map(function(c){return c.id+':'+cname(c)+':'+(isOpen(c)?1:0)}).join(',')+'|'+L.length;var x=bn.querySelector('.mp-cls');
 sp.style.display='none';if(x&&x.getAttribute('data-s')===sig)return;if(x)x.remove();x=document.createElement('div');x.className='mp-cls';x.setAttribute('data-s',sig);
 for(var _i=0;_i<L.length;_i+=5){var _r=document.createElement('div');_r.className='mp-cls-r';L.slice(_i,_i+5).forEach(function(c){var b=document.createElement('button');b.type='button';var op=isOpen(c);b.className=op?'op':'cl';b.title=t(op?'cpopen':'cpclosed');b.textContent=cname(c);b.onclick=function(){openClinic(c.id)};_r.appendChild(b)});x.appendChild(_r)}
 bn.appendChild(x)}
function startClinics(){if(!cp.parentNode)document.body.appendChild(cp);setInterval(bannerLinks,700);bannerLinks()}

/* ---------- full export / restore ---------- */
function saveFile(name,text,mime){var b=new Blob([text],{type:mime||'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}
function stamp(){var d=new Date(),p=function(x){return String(x).padStart(2,'0')};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'_'+p(d.getHours())+p(d.getMinutes())}
async function exportAllowed(){try{var r=await sb.from('orgs').select('*').eq('id',ORG.id).limit(1);var o=(r.data||[])[0];return !(o&&o.export_allowed===false)}catch(e){return true}}
async function pageAll(tb,order){var out=[],from=0,step=1000;for(;;){var q=sb.from(tb).select('*').eq('org_id',ORG.id);if(order)q=q.order(order,{ascending:true});var r=await q.range(from,from+step-1);if(r.error)throw r.error;var d=r.data||[];out=out.concat(d);if(d.length<step)break;from+=step;if(from>200000)break}return out}
async function gatherAll(){var loc={};localKeys().forEach(function(k){loc[k]=LS.getItem(k)});var cloud={};
 cloud.clinics=await pageAll('clinics');cloud.employees=await pageAll('employees');cloud.attendance_days=await pageAll('attendance_days');cloud.checkins=await pageAll('checkins','id');
 return{kind:'mosaed-full-backup',v:1,at:new Date().toISOString(),org:{id:ORG.id,name:ORG.name},local:loc,cloud:cloud}}
function csvq(v){v=v==null?'':String(v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
async function doExport(csv){var st=$('#bk-m',cl),setS=function(c,x){if(st)st.innerHTML=msg(c,x)};
 setS('nt',t('bkbusy'));
 try{if(!(await exportAllowed())){setS('wn',t('bkblock'));return}
  var all=await gatherAll();
  if(csv){var nm={};all.cloud.employees.forEach(function(e){nm[e.id]=e.name});var rows=[['employee','kind','time','lat','lon','distance_m','inside_area']].concat(all.cloud.checkins.map(function(c){return[nm[c.employee_id]||c.employee_id,c.kind,c.at,c.lat,c.lon,c.dist_m,c.inside]}));
   saveFile('checkins-'+stamp()+'.csv','\ufeff'+rows.map(function(r){return r.map(csvq).join(',')}).join('\r\n'),'text/csv;charset=utf-8')}
  else{saveFile('mosaed-backup-'+stamp()+'.json',JSON.stringify(all),'application/json');var m=getMeta();m.bk=new Date().toISOString();setMeta(m);var l=$('#bk-l',cl);if(l)l.textContent=t('bklast',bkTxt())}
  setS('ok',t('bkok'))}catch(e){setS('er',e.message||String(e))}}
function bkTxt(){var m=getMeta();return m.bk?new Date(m.bk).toLocaleString(lang()==='en'?'en-GB':'ar-EG',{dateStyle:'short',timeStyle:'short'}):''}
function doRestore(file){var st=$('#bk-m',cl);var rd=new FileReader();rd.onload=function(){var o;try{o=JSON.parse(rd.result)}catch(e){o=null}
 if(!o||o.kind!=='mosaed-full-backup'||!o.local||typeof o.local!=='object'){if(st)st.innerHTML=msg('er',t('bkbad'));return}
 if(!confirm(t('bkcf')))return;
 try{var bk={};localKeys().forEach(function(k){bk[k]=LS.getItem(k)});rawSet.call(LS,'mpcloud:prerestore',JSON.stringify({at:new Date().toISOString(),data:bk}))}catch(e){}
 PULLING=true;try{localKeys().forEach(function(k){rawRem.call(LS,k)});Object.keys(o.local).forEach(function(k){if(syncable(k)&&typeof o.local[k]==='string')rawSet.call(LS,k,o.local[k])})}finally{PULLING=false}
 if(st)st.innerHTML=msg('ok',t('bkdone'));setTimeout(function(){location.reload()},900)};rd.readAsText(file)}
function bkHtml(){return '<div class="gt-c"><h2>'+esc(t('bkt'))+'</h2><p class="gt-hint">'+esc(t('bkh'))+'</p><div class="gt-s" id="bk-l">'+esc(t('bklast',bkTxt()))+'</div><button type="button" class="gt-big" id="bk-dl" style="margin-top:10px">'+esc(t('bkdl'))+'</button><div class="gt-g2"><button type="button" class="alt" id="bk-csv">'+esc(t('bkcsv'))+'</button><button type="button" class="alt" id="bk-rs">'+esc(t('bkrs'))+'</button></div><input type="file" id="bk-f" accept=".json,application/json" style="display:none"><div id="bk-m"></div></div>'}
function wireBk(){var a=$('#bk-dl',cl),c=$('#bk-csv',cl),r=$('#bk-rs',cl),f=$('#bk-f',cl);if(a)a.onclick=function(){doExport(false)};if(c)c.onclick=function(){doExport(true)};if(r)r.onclick=function(){f.click()};if(f)f.onchange=function(){if(f.files&&f.files[0])doRestore(f.files[0]);f.value=''}}
/* ---------- start ---------- */
function start(){
 try{sessionStorage.removeItem('mp.noadmin');sessionStorage.removeItem('mp.roleIntent');var _rd=(typeof roleDay==='function')?roleDay():'';if(_rd){sessionStorage.setItem('mp.role',_rd)}else{sessionStorage.removeItem('mp.role')}}catch(e){}
 var lib=window.__SB_MOCK||window.supabase;
 if(!lib||!lib.createClient){gate.hidden=false;vError(t('nolib'));return}
 try{sb=lib.createClient(SB_URL,SB_KEY)}catch(e){gate.hidden=false;vError(t('nolib'));return}
 if(typeof navigator!=='undefined'&&navigator.onLine===false)return;
 gate.hidden=false;if(typeof recInit==='function'&&recInit())return;route()}
var L3D_M="icons/l3d-mark-92.png";
var LOGO_A="icons/logo-a.png",LOGO_B="icons/logo-b.png",LOGO_SS_Y="icons/ss-y.png",LOGO_SS_W="icons/ss-w.png",LOGO_SS_T="icons/ss-t.png";
/* ================= gen44: plans, people, payments, admin, polish ================= */
var IS_ADMIN=false,PLAN=null,JR=[],ANN=[],ME=null;
var X={
 sgn_type:['نوع الحساب','Account type'],
 t_emp:['موظف','Employee'],t_emp_d:['أعمل في منشأة مسجلة','I work at a registered facility'],
 t_own:['صاحب منشأة','Facility owner'],t_own_d:['أدير منشأة','I run a facility'],
 f_name:['الاسم رباعي (إجباري)','Full name, four parts (required)'],
 f_name_h:['اكتب اسمك الرباعي كما في البطاقة. مثال: أحمد محمد علي حسن','Write your full four-part name, for example: Ahmed Mohamed Ali Hassan'],
 f_wa:['رقم الواتساب (إجباري)','WhatsApp number (required)'],f_em:['البريد الإلكتروني (إجباري)','Email (required)'],
 f_gov:['المحافظة (إجباري)','Governorate (required)'],f_area:['المنطقة السكنية (إجباري)','Residential area (required)'],f_addr:['العنوان (إجباري)','Address (required)'],
 f_pw:['كلمة المرور (8 أحرف على الأقل)','Password (at least 8 characters)'],
 f_fac:['اسم المنشأة (إجباري)','Facility name (required)'],f_fac_e:['اسم المنشأة المسجلة مسبقا (إجباري)','Name of the registered facility (required)'],
 f_hq:['المقر الرئيسي','Main headquarters'],f_hgov:['محافظة المقر الرئيسي (إجباري)','HQ governorate (required)'],f_harea:['منطقة المقر الرئيسي (إجباري)','HQ area (required)'],f_haddr:['العنوان التفصيلي للمقر الرئيسي (إجباري)','Detailed HQ address (required)'],f_haddr_h:['اكتب العنوان بالتفصيل: المحافظة والمركز واسم الشارع ورقم العقار والدور وأقرب علامة مميزة','Enter the address in detail: governorate, district, street name, building no., floor, nearest landmark'],a_other:['أخرى (اكتبها بنفسك)','Other (type it)'],f_area_t:['اكتب اسم المنطقة بالتفصيل','Type the area name in detail'],
 f_br:['هل للمنشأة فروع؟ (إجباري)','Does the facility have branches? (required)'],yes:['نعم','Yes'],no:['لا','No'],
 consent:['أوافق على سياسة الخصوصية وعلى حفظ بياناتي لأجل تشغيل النظام','I agree to the privacy policy and to storing my data to run the system'],
 priv_t:['سياسة الخصوصية باختصار','Privacy in short'],
 priv_b:['نجمع الاسم ورقم الواتساب والبريد والعنوان فقط لتشغيل الحضور والرواتب. يراها صاحب المنشأة التي تنضم إليها ومدير النظام فقط، ولا تظهر لموظفين آخرين. الصورة اختيارية وتظهر لك فقط. يمكنك حذف حسابك وصورتك في أي وقت من ملفك.','We collect your name, WhatsApp, email and address only to run attendance and payroll. Only the owner of the facility you join and the system admin see them, never other employees. The photo is optional and only you see it. You can delete your account and photo any time from your profile.'],
 e_sel:['اختر','Select'],e_fill:['أكمل كل الحقول الإجبارية','Fill in all required fields'],
 e_name4:['اكتب الاسم رباعي على الأقل (4 كلمات)','Write at least four name parts'],
 e_dupname:['الاسم موجود مسبقا برجاء اضافة الاسم الخماسي','This name already exists. Please add the fifth name'],
 e_wa:['رقم الواتساب غير صحيح (أرقام فقط، من 8 إلى 15 رقم)','WhatsApp number is not valid (digits only, 8 to 15)'],
 e_mail:['البريد الإلكتروني غير صحيح','Email is not valid'],e_pw:['كلمة المرور أقل من 8 أحرف','Password is shorter than 8 characters'],
 e_nofac:['المنشأة غير مسجلة مسبقا. تأكد من الاسم مع صاحب المنشأة','This facility is not registered. Check the name with the owner'],
 e_facused:['اسم المنشأة مستخدم من قبل. اختر اسما مختلفا','This facility name is already used. Choose a different name'],
 e_consent:['يجب الموافقة على سياسة الخصوصية','You must accept the privacy policy'],
 e_sql:['ملف SQL الجديد لم يُشغَّل بعد على Supabase. شغّله ثم أعد المحاولة.','The new SQL file has not been run on Supabase yet. Run it, then try again.'],
 e_already:['طلبك لهذه المنشأة موجود بالفعل','You already asked to join this facility'],e_net:['حدث خطأ. حاول مرة أخرى','Something went wrong. Try again'],
 conf2:['تم إنشاء الحساب. افتح بريدك واضغط على رابط التأكيد ثم سجل الدخول.','Account created. Open your email, tap the confirm link, then sign in.'],
 hi:['أهلا','Hello'],prof:['ملفي الشخصي','My profile'],photo:['الصورة الشخصية (اختيارية)','Profile photo (optional)'],chph:['تغيير الصورة','Change photo'],addph:['إضافة صورة','Add photo'],
 myfac:['منشآتي','My facilities'],st_pending:['بانتظار موافقة صاحب المنشأة','Waiting for the owner'],st_approved:['مقبول','Approved'],st_rejected:['مرفوض','Rejected'],st_notlinked:['مقبول وبانتظار ربط سجلك','Approved, record being linked'],
 addfac:['إضافة منشأة أخرى','Join another facility'],addfac_h:['اكتب اسم المنشأة المسجلة مسبقا. سيصل طلب لصاحبها.','Write the name of a registered facility. Its owner gets a request.'],sendreq:['إرسال الطلب','Send request'],reqsent:['تم إرسال الطلب لصاحب المنشأة','Request sent to the owner'],
 nofacy:['لا توجد منشأة مقبولة بعد. عند موافقة صاحب المنشأة سيظهر زر الحضور هنا.','No approved facility yet. The check-in button appears once an owner approves you.'],
 chfac:['المنشأة','Facility'],delacc:['حذف حسابي','Delete my account'],delq:['سيتم حذف حسابك وبياناتك الشخصية نهائيا. متابعة؟','Your account and personal data will be deleted permanently. Continue?'],
 expd:['اشتراك هذه المنشأة منتهٍ، لا يمكن تسجيل الحضور الآن. تواصل مع صاحب المنشأة.','This facility plan has expired, check-in is not available. Contact the owner.'],
 whatsapp:['واتساب','WhatsApp'],mail:['البريد','Email'],place:['المكان','Location'],
 jr_t:['طلبات الانضمام','Join requests'],jr_none:['لا توجد طلبات انضمام جديدة','No new join requests'],ok_b:['قبول','Approve'],no_b:['رفض','Reject'],
 jr_done:['تم قبول الموظف وإضافته لقائمتك','Employee approved and added'],jr_rej:['تم رفض الطلب','Request rejected'],jr_needclinic:['أضف منشأة واحدة على الأقل من الإعدادات قبل قبول الموظفين','Add at least one facility in Settings before approving employees'],
 jr_wait:['جار المعالجة...','Working...'],
 plan_t:['الباقة والاشتراك','Plan and subscription'],plan_free:['الباقة المجانية','Free plan'],plan_cur:['باقتك الحالية','Your current plan'],
 plan_exp:['تنتهي في','Ends on'],plan_left:function(n){return 'متبقي '+n+' يوم'},plan_left_en:function(n){return n+' day(s) left'},
 plan_expired:['انتهت مدة الاشتراك. النظام للقراءة والتصدير فقط حتى التجديد.','Your plan has expired. The system is read-only (export still works) until you renew.'],
 plan_soon:function(n){return 'ينتهي اشتراكك خلال '+n+' يوم'},plan_soon_en:function(n){return 'Your plan ends in '+n+' day(s)'},
 plan_renew:['اختر باقة / تجديد','Choose a plan / renew'],plan_pick:['اختر الباقة','Choose a plan'],plan_rec:['الأفضل قيمة','Best value'],plan_noprice:['السعر غير محدد بعد','Price not set yet'],
 plan_save:function(n){return 'توفير '+n+'%'},plan_save_en:function(n){return 'Save '+n+'%'},egp:['جنيه','EGP'],
 pay_how:['طريقة الدفع','How to pay'],pay_h:['حوّل المبلغ بإحدى الطرق، ثم أرسل إثبات التحويل. يتم تفعيل الباقة بعد مراجعة مدير النظام.','Transfer the amount with one of the options, then send the proof. The plan is activated after the system admin reviews it.'],
 pay_noopt:['لا توجد طرق دفع متاحة حاليا. تواصل مع مدير النظام.','No payment options are available right now. Contact the system admin.'],
 pay_to:['حوّل إلى','Transfer to'],pay_holder:['اسم صاحب الحساب','Account holder'],pay_num:['رقم الاستلام','Receiving number'],copy:['نسخ','Copy'],copied:['تم النسخ','Copied'],
 w_wallet:['محفظة','Wallet'],w_insta:['إنستا باي','InstaPay'],
 pf_t:['إثبات التحويل','Proof of transfer'],pf_from:['الرقم المحول منه (أرقام فقط)','Number transferred from (digits only)'],pf_amt:['المبلغ المحول','Amount sent'],pf_file:['صورة أو مستند التحويل','Transfer image or document'],pf_pick:['اختر صورة أو ملف PDF','Choose an image or PDF'],
 pf_send:['إرسال الإثبات','Send proof'],pf_sent:['تم إرسال الإثبات. حالته: قيد المراجعة.','Proof sent. Status: under review.'],
 pf_need:['اختر الباقة وطريقة الدفع وأدخل الرقم وارفق الصورة','Choose a plan and payment option, enter the number and attach the file'],
 pf_big:['الملف أكبر من 5 ميجا','File is larger than 5 MB'],pf_type:['الملف لازم يكون صورة أو PDF','File must be an image or a PDF'],
 pf_pend:['لديك طلب قيد المراجعة. انتظر القرار قبل إرسال طلب جديد.','You have a request under review. Wait for the decision before sending another.'],
 pf_hist:['طلبات الدفع السابقة','Previous payment requests'],s_pending:['قيد المراجعة','Under review'],s_approved:['تم التفعيل','Activated'],s_rejected:['مرفوض','Rejected'],reason:['السبب','Reason'],
 e_unavail:['الباقة أو طريقة الدفع لم تعد متاحة','The plan or payment option is no longer available'],e_badnum:['رقم التحويل لازم يكون أرقام فقط','The number must be digits only'],
 bn_t:['مكافآت وعمولات','Bonuses and commissions'],bn_h:['مكافآت شهرية تُصرف في منتصف الشهر، بقفل مستقل عن قفل الرواتب.','Monthly bonuses paid mid-month, with their own closing separate from payroll.'],
 bn_day:['يوم صرف المكافآت في الشهر','Payment day of the month'],bn_month:['الشهر','Month'],bn_emp:['الموظف','Employee'],bn_item:['اسم البند','Item name'],bn_amt:['المبلغ','Amount'],bn_add:['إضافة بند','Add item'],
 bn_items:['البنود','Items'],bn_none:['لا توجد بنود في هذا الشهر','No items this month'],bn_total:['إجمالي المكافآت','Total bonuses'],bn_by:['حسب الموظف','By employee'],
 bn_close:['قفل مكافآت الشهر','Close this month bonuses'],bn_reopen:['فتح الشهر مرة أخرى','Reopen month'],bn_closed:['الشهر مقفل. لا يمكن التعديل.','Month is closed. No changes.'],
 bn_closeq:['بعد القفل لا يمكن إضافة أو حذف بنود حتى تفتح الشهر. قفل؟','After closing, items cannot be added or deleted until you reopen. Close?'],
 bn_paydate:['موعد الصرف','Payment date'],bn_need:['اختر الموظف واكتب اسم البند والمبلغ','Choose an employee and enter the item name and amount'],bn_noemp:['لا يوجد موظفون. أضف موظفين أولا.','No employees yet. Add employees first.'],
 bn_del:['حذف','Delete'],bn_ro:['الاشتراك منتهٍ: العرض فقط','Plan expired: view only'],
 ad_t:['لوحة تحكم مدير النظام','System Admin Panel'],ad_ov:['نظرة عامة','Overview'],ad_cl:['العملاء','Clients'],ad_pl:['الباقات','Plans'],ad_py:['طرق الدفع','Payment options'],ad_rq:['طلبات الدفع','Payment requests'],ad_an:['إعلانات','Announcements'],
 ad_openapp:['فتح النظام','Open the app'],ad_search:['بحث بالاسم أو البريد','Search name or email'],ad_none:['لا توجد نتائج','No results'],
 ad_free_days:['مدة الباقة المجانية (بالأيام)','Free plan length (days)'],ad_free_h:['تسري على المنشآت الجديدة فقط. المنشآت القائمة تحتفظ بتاريخها.','Applies to new facilities only. Existing ones keep their end date.'],
 ad_price:['السعر (جنيه)','Price (EGP)'],ad_active:['متاحة للشراء','Available'],ad_months:function(n){return n+' شهر'},ad_months_en:function(n){return n+' month(s)'},save:['حفظ','Save'],saved:['تم الحفظ','Saved'],
 ad_addopt:['إضافة طريقة دفع','Add payment option'],ad_kind:['النوع','Type'],ad_holder:['اسم صاحب المحفظة/الحساب','Wallet / account holder name'],ad_recv:['رقم الاستلام (أرقام فقط)','Receiving number (digits only)'],ad_ofile:['صورة أو مستند (اختياري)','Image or document (optional)'],
 ad_suspend:['تعليق','Suspend'],ad_activate:['تنشيط','Activate'],ad_delete:['حذف','Delete'],ad_delq:['حذف هذا الخيار نهائيا؟','Delete this option permanently?'],ad_noopt:['لم تضف أي طريقة دفع بعد','No payment options yet'],
 ad_suspended:['معلّق','Suspended'],
 rq_all:['الكل','All'],rq_none:['لا توجد طلبات','No requests'],rq_approve:['تفعيل الباقة','Approve and activate'],rq_reject:['رفض','Reject'],rq_reason:['سبب الرفض (إجباري)','Rejection reason (required)'],rq_dup:function(n){return 'تنبيه: نفس رقم التحويل مستخدم في '+n+' طلب آخر'},rq_dup_en:function(n){return 'Warning: same number used in '+n+' other request(s)'},
 rq_approved:function(d){return 'تم تفعيل الباقة حتى '+d},rq_approved_en:function(d){return 'Plan activated until '+d},rq_receipt:['الإيصال','Receipt'],rq_conf:['تأكد من وصول المبلغ في محفظتك أو حسابك قبل التفعيل','Confirm the money reached your wallet or account before approving'],
 an_text:['نص الإعلان بالعربية (إجباري)','Announcement text, Arabic (required)'],an_text_en:['النص بالإنجليزية (اختياري)','English text (optional)'],an_add:['إضافة إعلان','Add announcement'],an_hint:['تظهر الإعلانات المفعلة كشريط متحرك في الصفحة الرئيسية لكل المستخدمين.','Active announcements scroll as a ticker on every user\'s home page.'],an_none:['لا توجد إعلانات','No announcements'],an_edit:['تعديل','Edit'],
 ad_setplan:['تغيير الباقة يدويا','Set plan manually'],ad_plan_to:['الباقة','Plan'],ad_end:['تاريخ الانتهاء','End date'],ad_status:['الحالة','Status'],
 st_active:['نشط','Active'],st_susp:['موقوف مؤقتا','Suspended'],st_dis:['معطّل','Disabled'],
 k_orgs:['المنشآت','Facilities'],k_paid:['باقات مدفوعة','Paid plans'],k_exp:['منتهية','Expired'],k_people:['أشخاص مسجلون','Registered people'],k_pend:['طلبات دفع جديدة','New payment requests'],k_emp:['الموظفون','Employees'],k_today:['تسجيلات اليوم','Check-ins today'],
 not_admin:['هذا الحساب ليس مدير النظام.','This account is not a system admin.'],
 role_h:['إنت داخل كمدير نظام','You are signed in as a system admin'],
 ad_ss:['شاشة التوقف','Screensaver'],
 role_adm:['لوحة تحكم مدير النظام','System admin dashboard'],
 role_org:['تطبيق المنشأة','Facility app'],
 role_switch:['التحويل لتطبيق المنشأة','Switch to the facility app'],
 role_err:['مش قادر أتأكد من صلاحيتك دلوقتي','Could not verify your role right now'],loading2:['جاري التحميل...','Loading...'],retry:['إعادة المحاولة','Retry']
};
function x(k,a,b){var v=X[k];if(v===undefined)return k;var en=lang()==='en';if(typeof v==='function'){var f=en&&X[k+'_en']?X[k+'_en']:v;return f(a,b)}return en?v[1]:v[0]}
var IC2={
 wallet:'<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h12v4"/><path d="M3 7v10a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-3"/><path d="M21 9H7a2 2 0 0 0 0 4h14z"/></svg>',
 bank:'<svg viewBox="0 0 24 24"><path d="M3 10l9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>',
 upload:'<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>',
 bell:'<svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
 users:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5a3 3 0 0 1 0 6M18 14.4c1.8.8 3 2.6 3 5.6"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
 file:'<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
 copy:'<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
 trash:'<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12M9 7V4h6v3"/></svg>',
 edit:'<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
 clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/></svg>',
 mega:'<svg viewBox="0 0 24 24"><path d="M3 11v2a1 1 0 0 0 1 1h3l8 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M18.5 9a4 4 0 0 1 0 6"/></svg>',
 gift:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8"/><path d="M12 8C10 3 6 4.5 7.5 7c.5.8 2.5 1 4.5 1zM12 8c2-5 6-3.5 4.5-1-.5.8-2.5 1-4.5 1z"/></svg>',
 crown:'<svg viewBox="0 0 24 24"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>',
 shield:'<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
 user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg>',
 building:'<svg viewBox="0 0 24 24"><path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16"/><path d="M15 10h4a1 1 0 0 1 1 1v10M3 21h18M8 8h3M8 12h3M8 16h3"/></svg>',
 check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 xx:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
 chart:'<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>',
 card:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></svg>'
};
var GOV_AR=['القاهرة','الجيزة','الإسكندرية','القليوبية','الشرقية','الدقهلية','البحيرة','المنوفية','الغربية','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','شمال سيناء','جنوب سيناء','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح'];
function govOpts(sel){var L=(D[lang()].govs&&D[lang()].govs.length===GOV_AR.length)?D[lang()].govs:GOV_AR;return '<option value="">'+esc(x('e_sel'))+'</option>'+L.map(function(g,i){return '<option value="'+esc(GOV_AR[i])+'"'+(sel===GOV_AR[i]?' selected':'')+'>'+esc(g)+'</option>'}).join('')}
function digits(v){return String(v==null?'':v).replace(/[٠-٩]/g,function(c){return String(c.charCodeAt(0)-1632)}).replace(/[۰-۹]/g,function(c){return String(c.charCodeAt(0)-1776)})}
function numField(el,plus){if(!el)return;el.setAttribute('inputmode','numeric');el.setAttribute('autocomplete','off');var f=function(){var v=digits(el.value),p=plus&&v.charAt(0)==='+'?'+':'';var n=p+v.replace(/[^0-9]/g,'');if(n!==el.value)el.value=n};el.addEventListener('input',f);el.addEventListener('paste',function(){setTimeout(f,0)})}
function fmtDate(d){try{return new Date(d).toLocaleDateString(lang()==='en'?'en-GB':'ar-EG',{year:'numeric',month:'long',day:'numeric'})}catch(e){return String(d)}}
function fmtMoney(n){try{return Number(n).toLocaleString(lang()==='en'?'en-US':'ar-EG')}catch(e){return String(n)}}
function errText(e){var m=String((e&&e.message)||e||'');
 if(/name_taken|profiles_name_norm_uq/.test(m))return x('e_dupname');
 if(/name_short/.test(m))return x('e_name4');if(/bad_whatsapp/.test(m))return x('e_wa');if(/missing_fields/.test(m))return x('e_fill');
 if(/facility_taken|orgs_name_norm_uq/.test(m))return x('e_facused');if(/facility_not_found/.test(m))return x('e_nofac');if(/already_requested/.test(m))return x('e_already');
 if(/already_pending|payment_one_pending/.test(m))return x('pf_pend');if(/plan_unavailable|option_unavailable/.test(m))return x('e_unavail');if(/bad_number/.test(m))return x('e_badnum');
 if(/plan expired/.test(m))return x('expd');
 if(/function|schema cache|could not find|does not exist/i.test(m))return x('e_sql');
 if(/failed to fetch|networkerror|network error|load failed|network request failed|fetch failed|__timeout__|timed out|timeout/i.test(m)){var _off=false;try{_off=(typeof navigator!=='undefined'&&navigator.onLine===false)}catch(e2){}return _off?LL('مفيش اتصال بالإنترنت. أول ما النت يرجع جرّب تاني.','No internet connection. Try again when the connection is back.'):LL('السيرفر مش بيرد دلوقتي. جرّب تاني بعد لحظة.','The server is not responding right now. Try again in a moment.')}
 return m||x('e_net')}
function prepFile(file,maxPx,q){return new Promise(function(res,rej){
 if(!file)return rej(new Error(x('pf_pick')));
 var type=file.type||'';
 if(type==='application/pdf'){if(file.size>5242880)return rej(new Error(x('pf_big')));return res({blob:file,ext:'pdf',type:type})}
 if(!/^image\/(jpeg|png|webp|heic|heif)$/.test(type)&&!/\.(jpe?g|png|webp|heic|heif)$/i.test(file.name||''))return rej(new Error(x('pf_type')));
 var url=URL.createObjectURL(file),im=new Image();
 im.onload=function(){try{var w=im.naturalWidth,h=im.naturalHeight,s=Math.min(1,maxPx/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);
   c.toBlob(function(b){URL.revokeObjectURL(url);if(!b)return rej(new Error(x('pf_type')));if(b.size>5242880)return rej(new Error(x('pf_big')));res({blob:b,ext:'jpg',type:'image/jpeg'})},'image/jpeg',q||0.82)}catch(e){URL.revokeObjectURL(url);rej(e)}};
 im.onerror=function(){URL.revokeObjectURL(url);if(/^image\/(jpeg|png|webp)$/.test(type)&&file.size<=5242880)res({blob:file,ext:type.split('/')[1].replace('jpeg','jpg'),type:type});else rej(new Error(x('pf_type')))};
 im.src=url})}
function rid(){return (window.crypto&&crypto.randomUUID)?crypto.randomUUID():'id'+Date.now().toString(36)+Math.random().toString(36).slice(2,10)}
var URLC={};
async function signed(path){if(!path)return null;var c=URLC[path];if(c&&c.t>Date.now())return c.u;try{var r=await sb.storage.from('private-files').createSignedUrl(path,3600);if(r.data&&r.data.signedUrl){URLC[path]={u:r.data.signedUrl,t:Date.now()+3000000};return r.data.signedUrl}}catch(e){}return null}
function isPdf(p){return /\.pdf$/i.test(p||'')}
async function thumbHtml(path,cls){var u=await signed(path);if(!u)return '';return isPdf(path)?'<a class="xt-file" href="'+esc(u)+'" target="_blank" rel="noopener">'+IC2.file+'<span>PDF</span></a>':'<a href="'+esc(u)+'" target="_blank" rel="noopener"><img class="'+(cls||'xt-img')+'" src="'+esc(u)+'" alt=""></a>'}
function skel(n){var h='';for(var i=0;i<(n||3);i++)h+='<div class="xt-sk"></div>';return h}
function emptyState(ic,tx){return '<div class="xt-empty"><div>'+(IC2[ic]||IC2.file)+'</div><p>'+esc(tx)+'</p></div>'}
var ov=document.createElement('div');ov.id='mp-ov';ov.hidden=true;
function ovTop(title){return '<div class="gt-top"><div class="gt-brand"><button type="button" id="ov-x" class="xt-ib" aria-label="'+esc(t('close'))+'"><span style="display:inline-block;transform:'+(lang()==='en'?'rotate(180deg)':'none')+'">'+IC2.back+'</span></button><span>'+esc(title)+'</span></div></div>'}
function ovOpen(title,html){ov.hidden=false;ov.dir=dirOf();ov.innerHTML=ovTop(title)+'<div class="gt-w xt-w" id="ov-b">'+html+'</div>';$('#ov-x',ov).onclick=ovClose;try{document.body.style.setProperty('overflow','hidden','important');document.documentElement.style.setProperty('overflow','hidden','important')}catch(x){document.body.style.overflow='hidden'}}
function ovClose(){ov.hidden=true;ov.innerHTML='';try{document.body.style.removeProperty('overflow');document.body.style.setProperty('overflow-x','hidden','important');document.body.style.setProperty('overflow-y','auto','important');document.documentElement.style.removeProperty('overflow')}catch(x){document.body.style.overflow=''}}

/* ---------------- sign in / sign up (employee or facility owner) ---------------- */
function vLogin2(note){
 var fix=!!vLogin2.fix;
 var mode=(fix?'up':(vLogin2.mode||'in')),kind=(vLogin2.kind||'employee'),S=vLogin2.S||(vLogin2.S={});
 function F(id,label,o){o=o||{};var v=S[id]==null?'':S[id];
  return '<label for="'+id+'">'+esc(label)+'</label>'+(o.sel?'<select id="'+id+'">'+govOpts(v)+'</select>':'<input id="'+id+'" type="'+(o.type||'text')+'" value="'+esc(v)+'"'+(o.dir?' dir="'+o.dir+'"':'')+(o.ac?' autocomplete="'+o.ac+'"':'')+'>')+(o.hint?'<div class="gt-hint">'+esc(o.hint)+'</div>':'')}
 function AF(id,gid,label){var v=S[id]==null?'':S[id];
  var h='<label for="'+id+'">'+esc(label)+'</label><select id="'+id+'">'+areaOpts(S[gid]||'',v)+'</select>';
  if(v==='أخرى')h+='<label for="'+id+'_t">'+esc(x('f_area_t'))+'</label><input id="'+id+'_t" type="text" value="'+esc(S[id+'_t']==null?'':S[id+'_t'])+'">';
  return h}
 var VE={r:['هذا الحقل مطلوب','Required'],name4:['اكتب الاسم رباعيًا كما في البطاقة','Enter your full four-part name'],wa:['اكتب رقم واتساب صحيح بالأرقام فقط (8 إلى 15 رقم)، مثال: 01012345678','Enter a valid WhatsApp number, digits only (8-15)'],mail:['صيغة البريد الإلكتروني غير صحيحة، مثال: name@example.com','Invalid email format, e.g. name@example.com'],pw:['كلمة المرور قصيرة: 8 أحرف على الأقل','Password too short: 8 characters or more'],gov:['اختر المحافظة من القائمة','Pick a governorate from the list'],area:['اختر المنطقة من القائمة، أو «أخرى» واكتبها بنفسك','Pick an area, or Other and type it'],areat:['اكتب اسم المنطقة','Type the area name'],addr:['اكتب عنوانك بالتفصيل','Enter your detailed address'],fac:['اكتب اسم منشأتك','Enter your facility name'],fac_e:['اكتب اسم المنشأة كما سجّله صاحبها بالضبط','Enter the facility name exactly as its owner registered it'],haddr:['اكتب العنوان التفصيلي للمقر الرئيسي','Enter the detailed HQ address'],br:['حدد الإجابة: هل لديك فروع؟','Select an answer: do you have branches?'],cons:['لازم توافق على الشروط وسياسة الخصوصية','You must agree to the terms and privacy policy']};
 function ve(k){var v=VE[k];return v?(lang()==='en'?v[1]:v[0]):k}
 VE.dup=['هذا البريد مسجل بالفعل: سجّل الدخول أو استخدم بريدًا آخر','This email is already registered: sign in or use another email'];
 VE.gologin=['← سجّل الدخول','← Sign in'];
 VE.cred=['البريد الإلكتروني أو كلمة المرور غير صحيحة. جرّب تاني أو اضغط «نسيت كلمة المرور؟»','Wrong email or password. Try again or tap "Forgot password?"'];
 VE.noconf=['البريد غير مؤكد بعد: افتح بريدك واضغط رابط التأكيد أولًا ثم ادخل','Email not confirmed yet: open your email, tap the confirm link, then sign in'];
 VE.weak=['كلمة المرور ضعيفة: اجعلها 8 أحرف على الأقل وخلّيها حروف وأرقام','Weak password: use 8+ characters mixing letters and numbers'];
 VE.rate=['محاولات كثيرة متتالية: انتظر دقيقة ثم حاول مرة أخرى','Too many attempts: wait a minute then try again'];
 VE.net=['مشكلة في الاتصال بالإنترنت: تحقق من الشبكة وحاول مرة أخرى','Connection problem: check your network and try again'];
 function mapAuthErr(m){m=String(m||'');
  if(m==='__timeout__')return{t:VE.slow[lang()==='en'?1:0]};
  if(/already (been )?registered|user already exists/i.test(m))return{f:'s_em',t:VE.dup[lang()==='en'?1:0],act:'login'};
  if(/invalid (login )?credentials/i.test(m))return{f:'pw',t:VE.cred[lang()==='en'?1:0]};
  if(/email not confirmed/i.test(m))return{f:'em',t:VE.noconf[lang()==='en'?1:0]};
  if(/password should be at least|weak password|at least 6 characters/i.test(m))return{f:'s_pw',t:VE.weak[lang()==='en'?1:0]};
  if(/unable to validate email|invalid email|email address .* invalid/i.test(m))return{f:'s_em',t:VE.mail[lang()==='en'?1:0]};
  if(/rate limit|too many requests|only request this after|429/i.test(m))return{t:VE.rate[lang()==='en'?1:0]};
  if(/failed to fetch|network ?error|fetch failed|ERR_INTERNET|Load failed/i.test(m))return{t:VE.net[lang()==='en'?1:0]};
  return null}
 VE.nametaken=['هذا الاسم مسجّل لحساب آخر: عدّله قليلًا (مثلًا أضف اسم العائلة كاملًا) أو تواصل مع الدعم','This name is used by another account: adjust it slightly or contact support'];
 VE.factaken=['اسم المنشأة مسجّل بالفعل: لو كانت منشأتك تواصل مع الدعم، أو استخدم اسمًا مختلفًا','This facility name is taken: if it is yours contact support, or use a different name'];
 function mapProfErr(m){m=String(m||'');
  if(/name_taken/i.test(m))return{f:'s_name',t:VE.nametaken[lang()==='en'?1:0]};
  if(/facility_taken/i.test(m))return{f:'s_fac',t:VE.factaken[lang()==='en'?1:0]};
  if(/name_short/i.test(m))return{f:'s_name',t:ve('name4')};
  if(/bad_whatsapp/i.test(m))return{f:'s_wa',t:ve('wa')};
  if(/missing_fields/i.test(m))return{t:ve('r')};
  return{t:m}}
 VE.resume=['تم إنشاء حسابك لكن فتح التطبيق تأخر. سجّل الدخول بنفس البريد وكلمة المرور وسيُكمل تجهيز حسابك تلقائيًا','Your account was created but opening the app stalled. Sign in with the same email and password and setup will finish automatically'];
 VE.slow=['الخادم بطيء الآن: حاول مرة أخرى بعد قليل','The server is slow right now: try again shortly'];
 function TMO(pr,ms){return Promise.race([Promise.resolve(pr),new Promise(function(_,rj){setTimeout(function(){rj(new Error('__timeout__'))},ms)})])}
 var body='';
 if(mode==='in'){
  body=F('em',t('email'),{type:'email',dir:'ltr',ac:'email'})+F('pw',t('pass'),{type:'password',dir:'ltr',ac:'current-password'});
 }else{
  body='<div class="xt-kind"><button type="button" data-k="employee" class="'+(kind==='employee'?'on':'')+'"><span>'+IC2.user+'</span><b>'+esc(x('t_emp'))+'</b><i>'+esc(x('t_emp_d'))+'</i></button><button type="button" data-k="owner" class="'+(kind==='owner'?'on':'')+'"><span>'+IC2.building+'</span><b>'+esc(x('t_own'))+'</b><i>'+esc(x('t_own_d'))+'</i></button></div>'+
   F('s_name',x('f_name'),{hint:x('f_name_h'),ac:'name'})+F('s_wa',x('f_wa'),{type:'tel',dir:'ltr',ac:'tel'})+F('s_em',x('f_em'),{type:'email',dir:'ltr',ac:'email'})+F('s_pw',x('f_pw'),{type:'password',dir:'ltr',ac:'new-password'})+
   F('s_gov',x('f_gov'),{sel:1})+AF('s_area','s_gov',x('f_area'))+F('s_addr',x('f_addr'))+
   (kind==='employee'?'<div class="xt-sep"></div>'+F('s_fac',x('f_fac_e')):
    '<div class="xt-sep"></div><h3 class="xt-h3">'+esc(x('f_hq'))+'</h3>'+F('s_fac',x('f_fac'))+F('s_hgov',x('f_hgov'),{sel:1})+AF('s_harea','s_hgov',x('f_harea'))+F('s_haddr',x('f_haddr'),{hint:x('f_haddr_h')})+
    '<label>'+esc(x('f_br'))+'</label><div class="xt-seg"><button type="button" data-b="yes" class="'+(S.s_br==='yes'?'on':'')+'">'+esc(x('yes'))+'</button><button type="button" data-b="no" class="'+(S.s_br==='no'?'on':'')+'">'+esc(x('no'))+'</button></div>')+
   '<label class="gt-chk xt-cons"><input type="checkbox" id="s_cons"'+(S.s_cons?' checked':'')+'><span>'+esc(x('consent'))+'</span></label><details class="xt-priv"><summary>'+esc(x('priv_t'))+'</summary><p>'+esc(x('priv_b'))+'</p></details>';
 }
 frame('<div class="gt-hero"><div class="gt-ic"><img src="'+LOGO_B+'" alt="Mosaed" width="92" height="65"></div><h1>'+esc(t('title'))+'</h1><p>'+esc(t('sub'))+'</p></div><div class="gt-c">'+(fix?'<h3 class="xt-h3">'+esc(x('fix_t'))+'</h3><p class="gt-hint">'+esc(x('fix_d'))+'</p>':'<div class="gt-tabs"><button type="button" class="'+(mode==='in'?'on':'')+'" id="tl">'+esc(t('login'))+'</button><button type="button" class="'+(mode==='up'?'on':'')+'" id="ts">'+esc(x('t_new')||t('signup'))+'</button></div>')+body+'<div id="lm">'+(note||'')+'</div><button class="gt-big" id="go">'+esc(fix?x('fix_go'):(mode==='in'?t('login'):t('signup')))+'</button>'+(fix?'<button class="gt-big gt-alt" id="fix-x" type="button" style="margin-top:8px;background:#e4f3f8;color:#1e5668">'+esc(x('fix_back'))+'</button>':'')+'</div>');
 gate.oninput=function(e){var el=e.target;if(el&&el.id)S[el.id]=el.type==='checkbox'?el.checked:el.value};
 gate.onchange=gate.oninput;
 numField($('#s_wa',gate),true);
 var tl2=$('#tl',gate),ts2=$('#ts',gate);if(tl2)tl2.onclick=function(){vLogin2.mode='in';vLogin2()};if(ts2)ts2.onclick=function(){vLogin2.mode='up';vLogin2()};
 var fxx=$('#fix-x',gate);if(fxx)fxx.onclick=function(){vLogin2.fix=false;vEmployee2()};
 [].forEach.call(gate.querySelectorAll('.xt-kind button'),function(b){b.onclick=function(){vLogin2.kind=b.getAttribute('data-k');vLogin2()}});
 [].forEach.call(gate.querySelectorAll('.xt-seg button'),function(b){b.onclick=function(){S.s_br=b.getAttribute('data-b');vLogin2()}});
 ['s_gov','s_hgov','s_area','s_harea'].forEach(function(id){var el=$('#'+id,gate);if(el)el.addEventListener('change',function(){setTimeout(vLogin2,0)})});
 var lm=function(c,tx){$('#lm',gate).innerHTML=msg(c,tx)};
 $('#go',gate).onclick=async function(){var b=this;
  [].forEach.call(gate.querySelectorAll('.xt-err'),function(x2){x2.classList.remove('xt-err')});
  [].forEach.call(gate.querySelectorAll('.xt-errm'),function(x2){x2.remove()});
  var errs=[],firstBad=null;
  var bad=function(id,tx,link){var el=$('#'+id,gate);if(el){el.classList.add('xt-err');var d=document.createElement('div');d.className='xt-errm';d.textContent=tx;var host=el.parentElement&&el.parentElement.classList.contains('xt-pw')?el.parentElement:el;host.parentNode.insertBefore(d,host.nextSibling);if(!firstBad)firstBad=el;if(link){var a=document.createElement('button');a.type='button';a.className='xt-errl';a.textContent=link.t;a.onclick=link.fn;d.appendChild(a)}}errs.push(id)};
  var scrollBad=function(){if(firstBad){try{firstBad.scrollIntoView({block:'center'})}catch(e0){}if(firstBad.focus)try{firstBad.focus({preventScroll:true})}catch(e1){}}};
  if(mode==='in'){var e=($('#em',gate).value||'').trim(),p=$('#pw',gate).value;
   if(!e)bad('em',ve('r'));if(!p)bad('pw',ve('r'));if(errs.length){scrollBad();return}
   b.disabled=true;
   try{var r=await TMO(sb.auth.signInWithPassword({email:e,password:p}),25000);b.disabled=false;
    if(r.error){var me=mapAuthErr(r.error.message);if(me&&me.f){bad(me.f,me.t);scrollBad()}else lm('er',me?me.t:r.error.message);return}
    try{await (window.__mpBootFromCloud&&window.__mpBootFromCloud(e,p))}catch(eb){}
    roleReset();
    var done2=await TMO(route(),35000).then(function(){return true},function(){return false});
    if(!done2){vLogin2(msg('er',ve('slow')));return}}catch(er){b.disabled=false;var me3=mapAuthErr(er&&er.message);lm('er',me3?me3.t:errText(er))}return}
  var g=function(k){return String(S[k]==null?'':S[k]).trim()};
  var nm=g('s_name').replace(/\s+/g,' ');
  if(!nm)bad('s_name',ve('r'));else if(nm.split(' ').length<4)bad('s_name',ve('name4'));
  var wa=digits(g('s_wa')).replace(/[\s\-]/g,'');
  if(!wa)bad('s_wa',ve('r'));else if(!/^\+?[0-9]{8,15}$/.test(wa))bad('s_wa',ve('wa'));
  if(!g('s_em'))bad('s_em',ve('r'));else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g('s_em')))bad('s_em',ve('mail'));
  if(!S.s_pw)bad('s_pw',ve('r'));else if(S.s_pw.length<8)bad('s_pw',ve('pw'));
  if(!g('s_gov'))bad('s_gov',ve('gov'));
  if(!g('s_area'))bad('s_area',ve('area'));else if(S.s_area==='أخرى'&&!g('s_area_t'))bad('s_area_t',ve('areat'));
  if(!g('s_addr'))bad('s_addr',ve('addr'));
  if(!g('s_fac'))bad('s_fac',kind==='owner'?ve('fac'):ve('fac_e'));
  if(kind==='owner'){
   if(!g('s_hgov'))bad('s_hgov',ve('gov'));
   if(!g('s_harea'))bad('s_harea',ve('area'));else if(S.s_harea==='أخرى'&&!g('s_harea_t'))bad('s_harea_t',ve('areat'));
   if(!g('s_haddr'))bad('s_haddr',ve('haddr'));
   if(!S.s_br){var sg=gate.querySelector('.xt-seg');if(sg){sg.classList.add('xt-err');var dd=document.createElement('div');dd.className='xt-errm';dd.textContent=ve('br');sg.parentNode.insertBefore(dd,sg.nextSibling);if(!firstBad)firstBad=sg}errs.push('s_br')}}
  if(!S.s_cons){var cnl=gate.querySelector('.xt-cons');if(cnl){var dd2=document.createElement('div');dd2.className='xt-errm';dd2.textContent=ve('cons');cnl.parentNode.insertBefore(dd2,cnl.nextSibling);if(!firstBad)firstBad=cnl}errs.push('s_cons')}
  if(errs.length){lm('er',x('e_fill'));scrollBad();return}
  b.disabled=true;lm('nt',t('loading'));
  try{
   var a=await TMO(sb.rpc('name_exists',{p_name:nm}),20000);if(a.error)throw a.error;if(a.data===true){b.disabled=false;return lm('er',x('e_dupname'))}
   var f=await TMO(sb.rpc('org_name_exists',{p_name:g('s_fac')}),20000);if(f.error)throw f.error;
   if(kind==='employee'&&f.data!==true){b.disabled=false;return lm('er',x('e_nofac'))}
   if(kind==='owner'&&f.data===true){b.disabled=false;return lm('er',x('e_facused'))}
   var md={kind:kind,full_name:nm,whatsapp:wa,governorate:g('s_gov'),area:S.s_area==='أخرى'?g('s_area_t'):g('s_area'),address:g('s_addr'),facility_name:g('s_fac')};
   if(kind==='owner'){md.hq_gov=g('s_hgov');md.hq_area=S.s_harea==='أخرى'?g('s_harea_t'):g('s_harea');md.hq_addr=g('s_haddr');md.has_branches=S.s_br}
   if(fix){b.disabled=true;
    try{var up=await TMO(sb.auth.updateUser({data:md}),20000);if(up.error)throw up.error;
     var ep2=await TMO(sb.rpc('ensure_profile'),25000);b.disabled=false;
     if(ep2.error){var pm=mapProfErr(ep2.error.message);if(pm.f){bad(pm.f,pm.t);scrollBad()}else lm('er',pm.t);return}
     roleReset();vLogin2.fix=false;var done3=await TMO(route(),35000).then(function(){return true},function(){return false});
     if(!done3){vLogin2(msg('er',ve('resume')));return}}catch(er2){b.disabled=false;var me7=mapAuthErr(er2&&er2.message);lm('er',me7?me7.t:errText(er2))}return}
   var r2=await TMO(sb.auth.signUp({email:g('s_em'),password:S.s_pw,options:{data:md}}),30000);b.disabled=false;
   if(r2.error){var me2=mapAuthErr(r2.error.message);
    if(me2){if(me2.f){bad(me2.f,me2.t,me2.act==='login'?{t:ve('gologin'),fn:function(){vLogin2.mode='in';S.em=g('s_em');vLogin2()}}:null);scrollBad()}else lm('er',me2.t);return}
    return lm('er',/signups? (are )?disabled/i.test(r2.error.message)?t('es'):r2.error.message)}
   if(!r2.data.session){S.s_pw='';vLogin2.mode='in';S.em=g('s_em');vLogin2(msg('ok',x('conf2')));return}
   roleReset();
   var done=await TMO(route(),35000).then(function(){return true},function(){return false});
   if(!done){vLogin2(msg('er',ve('resume')));return}
  }catch(er){b.disabled=false;var me4=mapAuthErr(er&&er.message);lm('er',me4?me4.t:errText(er))}}}
X.t_new=['حساب جديد','New account'];
/* ---------------- ticker (announcements) ---------------- */
async function loadAnn(){try{var r=await sb.from('announcements').select('*').eq('active',true).order('sort',{ascending:true});ANN=(r.data||[]).slice().sort(function(a,b){return (a.sort-b.sort)||(String(b.created_at)>String(a.created_at)?1:-1)})}catch(e){ANN=[]}}
function tickerHtml(){if(!ANN.length)return '';var en=lang()==='en',tx=ANN.map(function(a){return(en&&a.text_en)?a.text_en:a.text_ar}).join('   \u2022   '),sec=Math.max(16,Math.round(tx.length*0.28));
 return '<div class="xt-tk" role="marquee" aria-label="'+esc(x('ad_an'))+'"><span class="xt-tk-i">'+IC2.mega+'</span><div class="xt-tk-m"><div class="xt-tk-t" style="animation-duration:'+sec+'s"><span>'+esc(tx)+'</span><span aria-hidden="true">'+esc(tx)+'</span></div></div></div>'}
/* v9-0-91-o: 3D news shelf mounted on the pinned banner (design 1) */
function tk3dCss(){if(document.getElementById('mp-tk3d-css'))return;try{var s=document.createElement('style');s.id='mp-tk3d-css';s.textContent='.mp-tk3d{position:absolute;left:2px;right:2px;bottom:-10px;height:30px;box-sizing:border-box;display:flex;align-items:center;padding:0 12px;background:linear-gradient(180deg,#2a95ae 0%,#23819a 55%,#1d7289 100%);color:#fff;border-top:1px solid #fdbb5a;border-radius:14px;box-shadow:0 16px 30px -14px rgba(12,60,78,.6),0 4px 14px rgba(12,60,78,.16);overflow:hidden;z-index:3;font-family:Alexandria,Tahoma,sans-serif}.mp-tk3d-m{flex:1;min-width:0;overflow:hidden;direction:ltr}.mp-tk3d-t{display:inline-flex;white-space:nowrap;animation:xt-tk linear infinite;will-change:transform}#mp-tk3d .mp-tk3d-t span{padding-inline:2.2em;font-size:14px!important;font-weight:600;color:#fff}.mp-tk3d:hover .mp-tk3d-t,.mp-tk3d:active .mp-tk3d-t{animation-play-state:paused}@media (prefers-reduced-motion:reduce){.mp-tk3d-t{animation:none}.mp-tk3d-m{overflow-x:auto}}#mp-tk3d,#mp-tk3d:hover,#mp-tk3d:active,#mp-tk3d:focus,#mp-tk3d:focus-within{transform:none!important;translate:none!important;scale:none!important;rotate:none!important;bottom:-10px!important}.att-banner,.att-banner:hover,.att-banner:focus-within{transform:none!important;translate:none!important;scale:none!important;rotate:none!important;margin:0!important}#root .mp-nohov.mp-nohov:hover,#root .mp-nohov.mp-nohov:active,#root .mp-nohov.mp-nohov:focus-within,html .mp-nohov.mp-nohov:hover{transform:none!important;translate:none!important;scale:none!important;rotate:none!important}';document.head.appendChild(s)}catch(e){}}
function mountTicker(){var bn=document.querySelector('.att-banner');if(!bn)return;tk3dCss();var en=lang()==='en',tx=ANN.map(function(a){return(en&&a.text_en)?a.text_en:a.text_ar}).join('   \u2022   ');var sig=lang()+'|'+ANN.map(function(a){return a.id+':'+a.text_ar+':'+a.text_en}).join('|');var el=document.getElementById('mp-tk3d');if(!tx){if(el&&el.parentNode)el.parentNode.removeChild(el);return}if(el&&el.parentNode===bn&&el.getAttribute('data-s')===sig)return;if(!el){el=document.createElement('div');el.id='mp-tk3d';el.className='mp-tk3d'}if(el.parentNode!==bn)bn.appendChild(el);el.setAttribute('data-s',sig);el.setAttribute('role','marquee');el.setAttribute('aria-label',x('ad_an'));var sec=Math.max(16,Math.round(tx.length*0.28));el.innerHTML='<div class="mp-tk3d-m"><div class="mp-tk3d-t" style="animation-duration:'+sec+'s"><span>'+esc(tx)+'</span><span aria-hidden="true">'+esc(tx)+'</span></div></div>'}
/* ---------------- plan state ---------------- */
async function loadPlan(){try{var r=await sb.rpc('my_plan');if(r.error)throw r.error;PLAN=(r.data||[]).filter(function(o){return o.org_id===ORG.id})[0]||null;ORG.expired=!!(PLAN&&PLAN.expired)}catch(e){PLAN=null;ORG.expired=false}}
function planName(p){var m={free:x('plan_free'),monthly:lang()==='en'?'Monthly':'شهري',yearly:lang()==='en'?'Yearly':'سنوي','3years':lang()==='en'?'3 years':'3 سنوات'};return m[p]||p}
function planStrip(){if(!PLAN||ORG.role!=='owner')return '';
 if(PLAN.expired)return '<div class="xt-ps bad"><span>'+IC2.clock+'</span><b>'+esc(x('plan_expired'))+'</b><button type="button" data-act="plans">'+esc(x('plan_renew'))+'</button></div>';
 if(PLAN.days_left<=30)return '';
 return ''}
X.plan_info=function(n,d){return n+' · متبقي '+d+' يوم'};X.plan_info_en=function(n,d){return n+' · '+d+' days left'};
X.plan_view=['الباقات','Plans'];
/* ---------------- join requests (owner home) ---------------- */
async function loadJR(){if(!ORG||!myPerm('join'))return;try{var r=await sb.rpc('org_join_requests',{p_org:ORG.id});JR=r.error?[]:(r.data||[])}catch(e){JR=[]}window.__jrN=JR.length;badge()}
function jrHtml(){if(!JR.length)return '';
 return '<div class="xt-jr"><div class="xt-jr-h"><span>'+IC2.users+'</span><b>'+esc(x('jr_t'))+'</b><i>'+JR.length+'</i></div>'+JR.map(function(j,i){
  var wa=String(j.whatsapp||'').replace(/^\+/,''),ini=String(j.name||'').trim().charAt(0);
  return '<div class="xt-jr-r"><span class="gt-av">'+esc(ini)+'</span><div class="xt-jr-n"><b>'+esc(j.name)+'</b><span>'+esc([j.governorate,j.area].filter(Boolean).join(' / '))+'</span><a href="https://wa.me/'+esc(wa)+'" target="_blank" rel="noopener" dir="ltr">'+esc(j.whatsapp)+'</a></div><div class="xt-jr-b"><button type="button" class="yes" data-jr="'+i+'" data-ok="1">'+esc(x('ok_b'))+'</button><button type="button" class="no" data-jr="'+i+'" data-ok="0">'+esc(x('no_b'))+'</button></div></div>'}).join('')+'</div>'}
function addLocalEmployee(j){var C=(cfg().clinics||[]).filter(function(c){return c&&c.active!==false}),c=C[0];if(!c)return false;
 var raw;try{raw=JSON.parse(LS.getItem('attapp:emp.v2')||'null')}catch(e){raw=null}raw=raw&&Array.isArray(raw.list)?raw:{next:1,list:[]};
 var id=raw.next||(raw.list.reduce(function(m,y){return Math.max(m,y.id)},0)+1),start=new Date().toISOString().slice(0,10);
 var e={id:id,no:String(id),name:j.name,nameEn:'',phone:String(j.whatsapp||''),job:'',start:start,end:'',status:'A',lateOn:!!((cfg().late||{}).on),links:[{c:c.id,type:'M',shift:0,days:(c.days||[6,0,1,2,3,4]).slice(),hist:[{from:start,amt:'0',why:'بداية'}]}]};
 var em=emails(),vm=viewMap();em[id]=String(j.email||'').toLowerCase();vm[id]=true;raw.list.push(e);raw.next=id+1;
 LS.setItem('attapp:emp.v2',JSON.stringify(raw));saveEmails(em);LS.setItem('attapp:mp.view',JSON.stringify(vm));return true}
async function decideJoin(j,ok,btns){
 var C=(cfg().clinics||[]);
 btns.forEach(function(b){b.disabled=true});
 try{
  if(ok){
   if(ORG.expired){toast(x('plan_expired'));btns.forEach(function(b){b.disabled=false});return}
   var em=emails(),E=emps(),have=E.filter(function(e){return String(em[e.id]||'').toLowerCase()===String(j.email||'').toLowerCase()})[0];
   if(!have){if(!C.length){toast(x('jr_needclinic'));btns.forEach(function(b){b.disabled=false});return}
    addLocalEmployee(j);await syncEmployees()}
  }
  var r=await sb.rpc('decide_join',{p_id:j.id,p_ok:ok});if(r.error)throw r.error;
  toast(ok?x('jr_done'):x('jr_rej'));
  if(ok){setTimeout(function(){location.reload()},900)}else{await loadJR();homeX(true)}
 }catch(e){toast(errText(e));btns.forEach(function(b){b.disabled=false})}}
/* ---------------- extras injected under the home banner ---------------- */
var HXSIG='';
function homeX(force){var bn=document.querySelector('.att-banner');if(!bn)return;if(!bn.querySelector('.xt-bl')){var _fl=document.createElement('img');_fl.className='xt-bl';_fl.src=LOGO_A;_fl.alt='Mosaed';_fl.width=46;_fl.height=46;bn.insertBefore(_fl,bn.firstChild)}if(!ORG)return;var h=document.getElementById('mp-hx');
 var sig=lang()+'|'+(PLAN?PLAN.expired+':'+PLAN.days_left:'')+'|'+JR.map(function(j){return j.id}).join(',')+'|'+ANN.map(function(a){return a.id+a.text_ar+a.text_en}).join('|');
 if(h&&h.previousElementSibling===bn&&sig===HXSIG&&!force){mountTicker();return}
 if(!h){h=document.createElement('div');h.id='mp-hx'}
 if(h.previousElementSibling!==bn)bn.insertAdjacentElement('afterend',h);
 if(!bn.querySelector('.xt-bl')){var li=document.createElement('img');li.className='xt-bl';li.src=LOGO_A;li.alt='Mosaed';li.width=46;li.height=46;bn.insertBefore(li,bn.firstChild)}
 xmExp(bn);
 HXSIG=sig;h.dir=dirOf();h.innerHTML=planStrip()+jrHtml()+bonusCard();mountTicker();
 [].forEach.call(h.querySelectorAll('[data-act="plans"]'),function(b){b.onclick=openPlans});
 [].forEach.call(h.querySelectorAll('[data-jr]'),function(b){b.onclick=function(){var i=+b.getAttribute('data-jr'),row=b.parentNode;decideJoin(JR[i],b.getAttribute('data-ok')==='1',[].slice.call(row.querySelectorAll('button')))}});
 var bc=h.querySelector('[data-act="bonus"]');if(bc)bc.onclick=openBonus}
function startHome(){loadAnn().then(function(){homeX(true)});loadJR().then(function(){homeX(true)});setInterval(homeX,1200);0}
/* ---------------- plans screen (owner) ---------------- */
var PS=null;
async function openPlans(){
 ovOpen(x('plan_t'),skel(3));
 try{
  await loadPlan();
  var pr=await sb.from('plans').select('*').eq('active',true).order('sort',{ascending:true});if(pr.error)throw pr.error;
  var po=await sb.from('payment_options').select('*').eq('active',true).order('created_at',{ascending:true});if(po.error)throw po.error;
  var rq=await sb.from('payment_requests').select('*').eq('org_id',ORG.id).order('created_at',{ascending:false}).limit(6);
  var th={};for(var i=0;i<(po.data||[]).length;i++){var o=po.data[i];if(o.file_path)th[o.id]=await thumbHtml(o.file_path)}
  PS={plans:(pr.data||[]).slice().sort(function(a,b){return a.sort-b.sort}),opts:po.data||[],reqs:rq.data||[],th:th,plan:null,opt:null,from:'',amt:'',file:null};
  drawPlans()
 }catch(e){$('#ov-b',ov).innerHTML=msg('er',errText(e))+'<button class="gt-big" id="pl-r">'+esc(x('retry'))+'</button>';$('#pl-r',ov).onclick=openPlans}}
function drawPlans(){
 var b=$('#ov-b',ov),P=PS,pend=P.reqs.filter(function(r){return r.status==='pending'})[0],mo=P.plans.filter(function(p){return p.code==='monthly'})[0];
 var cur='<div class="xt-cur'+(PLAN&&PLAN.expired?' bad':'')+'"><div class="xt-cur-i">'+IC2.crown+'</div><div><small>'+esc(x('plan_cur'))+'</small><b>'+esc(planName(PLAN?PLAN.plan:'free'))+'</b>'+(PLAN?'<span>'+esc(x('plan_exp'))+' '+esc(fmtDate(PLAN.expires))+' · '+esc(PLAN.expired?x('s_rejected')&&(lang()==='en'?'Expired':'منتهية'):x('plan_left',PLAN.days_left))+'</span>':'')+'</div></div>';
 var h=cur+(PLAN&&PLAN.expired?msg('wn',x('plan_expired')):'');
 h+='<h2 class="xt-h2">'+esc(x('plan_pick'))+'</h2><div class="xt-plans">'+P.plans.map(function(p){
  var pr=p.price==null?null:Number(p.price),sv='';
  if(pr!=null&&mo&&mo.price!=null&&p.months>1){var full=Number(mo.price)*p.months;if(full>pr)sv=Math.round((1-pr/full)*100)}
  return '<button type="button" class="xt-pl'+(P.plan===p.code?' on':'')+(p.recommended?' rec':'')+'" data-pl="'+p.code+'"'+(pr==null?' disabled':'')+'>'+(p.recommended?'<em>'+IC2.star+esc(x('plan_rec'))+'</em>':'')+'<b>'+esc(lang()==='en'?p.name_en:p.name_ar)+'</b><span class="pr">'+(pr==null?esc(x('plan_noprice')):esc(fmtMoney(pr))+' <small>'+esc(x('egp'))+'</small>')+'</span><small>'+esc(x('ad_months',p.months))+(sv?' · '+esc(x('plan_save',sv)):'')+'</small></button>'}).join('')+'</div>';
 if(pend)h+=msg('wn',x('pf_pend'));
 h+='<h2 class="xt-h2">'+esc(x('pay_how'))+'</h2><p class="gt-hint">'+esc(x('pay_h'))+'</p>';
 if(!P.opts.length)h+=emptyState('wallet',x('pay_noopt'));
 else h+='<div class="xt-opts">'+P.opts.map(function(o){var on=P.opt===o.id;
  return '<div class="xt-op'+(on?' on':'')+'" data-op="'+o.id+'" role="button" tabindex="0"><div class="xt-op-h"><span class="xt-op-i">'+(o.kind==='wallet'?IC2.wallet:IC2.card)+'</span><div><b>'+esc(o.kind==='wallet'?x('w_wallet'):x('w_insta'))+'</b><small>'+esc(x('pay_holder'))+': '+esc(o.holder_name)+'</small></div></div>'+
  '<div class="xt-op-n"><small>'+esc(x('pay_num'))+'</small><b dir="ltr">'+esc(o.receive_number)+'</b><button type="button" class="alt" data-cp="'+esc(o.receive_number)+'">'+IC2.copy+esc(x('copy'))+'</button></div>'+(P.th[o.id]?'<div class="xt-op-f">'+P.th[o.id]+'</div>':'')+'</div>'}).join('')+'</div>';
 if(!pend&&P.opts.length){
  h+='<div class="gt-c xt-form"><h2>'+IC2.upload+esc(x('pf_t'))+'</h2>'+
   '<label for="pf-n">'+esc(x('pf_from'))+'</label><input id="pf-n" dir="ltr" value="'+esc(P.from)+'" maxlength="30"><label for="pf-a">'+esc(x('pf_amt'))+'</label><input id="pf-a" dir="ltr" value="'+esc(P.amt)+'">'+
   '<label>'+esc(x('pf_file'))+'</label><label class="xt-file-pick" for="pf-f"><span>'+IC2.upload+'</span><b id="pf-fn">'+esc(P.file?P.file.name:x('pf_pick'))+'</b></label><input id="pf-f" type="file" accept="image/*,application/pdf" style="display:none"><div id="pf-pv"></div>'+
   '<div id="pf-m"></div><button class="gt-big" id="pf-s">'+esc(x('pf_send'))+'</button></div>'}
 if(P.reqs.length)h+='<h2 class="xt-h2">'+esc(x('pf_hist'))+'</h2>'+P.reqs.map(function(r){var st={pending:'s_pending',approved:'s_approved',rejected:'s_rejected'}[r.status];
  return '<div class="xt-rq"><div><b>'+esc(planName(r.plan_code))+'</b><small>'+esc(fmtDate(r.created_at))+' · '+esc(fmtMoney(r.price))+' '+esc(x('egp'))+'</small>'+(r.status==='rejected'&&r.reject_reason?'<small class="bad">'+esc(x('reason'))+': '+esc(r.reject_reason)+'</small>':'')+'</div><span class="xt-st '+r.status+'">'+esc(x(st))+'</span></div>'}).join('');
 b.innerHTML=h;
 [].forEach.call(b.querySelectorAll('[data-pl]'),function(e){e.onclick=function(){keepForm();P.plan=e.getAttribute('data-pl');var a=P.plans.filter(function(p){return p.code===P.plan})[0];if(a&&!P.amt)P.amt=String(a.price);drawPlans()}});
 [].forEach.call(b.querySelectorAll('[data-op]'),function(e){e.onclick=function(ev){if(ev.target.closest&&ev.target.closest('[data-cp]'))return;keepForm();P.opt=e.getAttribute('data-op');drawPlans()}});
 [].forEach.call(b.querySelectorAll('[data-cp]'),function(e){e.onclick=function(){var v=e.getAttribute('data-cp');try{navigator.clipboard.writeText(v)}catch(x2){}toast(x('copied'))}});
 var n=$('#pf-n',b),f=$('#pf-f',b);if(n)numField(n);if($('#pf-a',b))numField($('#pf-a',b));
 if(f){f.onchange=function(){var fl=f.files&&f.files[0];if(!fl)return;P.file=fl;$('#pf-fn',b).textContent=fl.name;var pv=$('#pf-pv',b);pv.innerHTML='';if(/^image\//.test(fl.type)){var im=document.createElement('img');im.className='xt-pv';im.src=URL.createObjectURL(fl);pv.appendChild(im)}}}
 if(P.file&&f&&/^image\//.test(P.file.type||'')){var im2=document.createElement('img');im2.className='xt-pv';im2.src=URL.createObjectURL(P.file);$('#pf-pv',b).appendChild(im2)}
 var sb2=$('#pf-s',b);if(sb2)sb2.onclick=submitProof}
function keepForm(){var b=$('#ov-b',ov),n=$('#pf-n',b),a=$('#pf-a',b);if(n)PS.from=n.value;if(a)PS.amt=a.value}
async function submitProof(){
 keepForm();var P=PS,m=$('#pf-m',ov),bt=$('#pf-s',ov),say=function(c,tx){m.innerHTML=msg(c,tx)},from=digits(P.from).replace(/[^0-9]/g,'');
 if(!P.plan||!P.opt||from.length<3||!P.file)return say('er',x('pf_need'));
 bt.disabled=true;say('nt',t('loading'));
 try{
  var pf=await prepFile(P.file,1600,0.8),path='proofs/'+ORG.id+'/'+rid()+'.'+pf.ext;
  var up=await sb.storage.from('private-files').upload(path,pf.blob,{contentType:pf.type,upsert:false});if(up.error)throw up.error;
  var amt=parseFloat(digits(P.amt));
  var r=await sb.rpc('submit_payment',{p_plan:P.plan,p_option:P.opt,p_from:from,p_amount:isNaN(amt)?null:amt,p_proof:path});if(r.error){try{await sb.storage.from('private-files').remove([path])}catch(e){}throw r.error}
  toast(x('pf_sent'));P.from='';P.amt='';P.file=null;P.plan=null;P.opt=null;
  var rq=await sb.from('payment_requests').select('*').eq('org_id',ORG.id).order('created_at',{ascending:false}).limit(6);P.reqs=rq.data||[];drawPlans();
 }catch(e){bt.disabled=false;say('er',errText(e))}}
/* ---------------- bonuses and commissions ---------------- */
function bonData(){try{var o=JSON.parse(LS.getItem('attapp:bon.v1')||'null');if(o&&o.m)return o}catch(e){}return{day:15,m:{}}}
function bonSave(o){LS.setItem('attapp:bon.v1',JSON.stringify(o))}
function bonusCard(){var pg=document.querySelector('.att-tabs8 .att-seg.on,.att-tabs .att-seg.on');return ''}
var BM=null;
function openBonus(){BM=BM||ymNow();ovOpen(x('bn_t'),'');drawBonus()}
function drawBonus(){
 var b=$('#ov-b',ov),d=bonData(),ym=BM,mo=d.m[ym]||{closed:false,items:[]},E=emps(),ro=!!ORG.expired,lock=mo.closed||ro,day=Math.min(28,Math.max(1,+d.day||15)),tot=0,by={};
 mo.items.forEach(function(it){tot+=+it.a||0;by[it.e]=(by[it.e]||{n:it.en,v:0});by[it.e].v+=+it.a||0});
 var pay=ym+'-'+String(day).padStart(2,'0'),h='<p class="gt-hint">'+esc(x('bn_h'))+'</p><div class="gt-c"><div class="gt-f2"><div><label for="bn-m">'+esc(x('bn_month'))+'</label><input type="month" id="bn-m" value="'+ym+'"></div><div><label for="bn-d">'+esc(x('bn_day'))+'</label><input id="bn-d" dir="ltr" value="'+day+'"'+(ro?' disabled':'')+'></div></div><div class="gt-s">'+esc(x('bn_paydate'))+': <b>'+esc(fmtDate(pay+'T12:00:00'))+'</b></div></div>';
 if(ro)h+=msg('wn',x('bn_ro'));
 if(mo.closed)h+=msg('nt',x('bn_closed'));
 if(!lock){h+='<div class="gt-c"><h2>'+IC2.gift+esc(x('bn_add'))+'</h2>'+(E.length?'<label for="bn-e">'+esc(x('bn_emp'))+'</label><select id="bn-e">'+E.map(function(e){return '<option value="'+e.id+'">'+esc(e.name)+'</option>'}).join('')+'</select><label for="bn-n">'+esc(x('bn_item'))+'</label><input id="bn-n"><label for="bn-a">'+esc(x('bn_amt'))+'</label><input id="bn-a" dir="ltr" inputmode="decimal"><div id="bn-x"></div><button class="gt-big" id="bn-add">'+IC.plus+esc(x('bn_add'))+'</button>':msg('nt',x('bn_noemp')))+'</div>'}
 h+='<div class="gt-c"><h2>'+esc(x('bn_items'))+'</h2>'+(mo.items.length?mo.items.map(function(it,i){return '<div class="xt-bi"><div><b>'+esc(it.n)+'</b><small>'+esc(it.en)+'</small></div><span class="v">'+esc(fmtMoney(it.a))+'</span>'+(lock?'':'<button type="button" class="xt-ib bad" data-del="'+i+'" aria-label="'+esc(x('bn_del'))+'">'+IC2.trash+'</button>')+'</div>'}).join(''):emptyState('gift',x('bn_none')))+'</div>';
 if(mo.items.length){h+='<div class="gt-c"><h2>'+esc(x('bn_by'))+'</h2>'+Object.keys(by).map(function(k){return '<div class="gt-kv"><span>'+esc(by[k].n)+'</span><b>'+esc(fmtMoney(by[k].v))+'</b></div>'}).join('')+'<div class="xt-tot"><span>'+esc(x('bn_total'))+'</span><b>'+esc(fmtMoney(tot))+' '+esc(x('egp'))+'</b></div></div>'}
 if(!ro)h+='<button class="gt-big '+(mo.closed?'alt':'')+'" id="bn-cl">'+esc(mo.closed?x('bn_reopen'):x('bn_close'))+'</button>';
 b.innerHTML=h;
 $('#bn-m',b).onchange=function(){if(/^\d{4}-\d{2}$/.test(this.value)){BM=this.value;drawBonus()}};
 var dd=$('#bn-d',b);if(dd){numField(dd);dd.onchange=function(){var v=Math.min(28,Math.max(1,parseInt(digits(dd.value),10)||15)),o=bonData();o.day=v;bonSave(o);drawBonus()}}
 var ba=$('#bn-a',b);if(ba)ba.addEventListener('input',function(){var v=digits(ba.value).replace(/[^0-9.]/g,'');if(v!==ba.value)ba.value=v});
 var ad=$('#bn-add',b);if(ad)ad.onclick=function(){var e=E.filter(function(y){return String(y.id)===$('#bn-e',b).value})[0],n=$('#bn-n',b).value.trim(),a=parseFloat(digits($('#bn-a',b).value));
  if(!e||!n||isNaN(a)||a<=0){$('#bn-x',b).innerHTML=msg('er',x('bn_need'));return}
  var o=bonData();(o.m[ym]=o.m[ym]||{closed:false,items:[]}).items.push({id:rid(),e:e.id,en:e.name,n:n,a:a});bonSave(o);drawBonus()};
 [].forEach.call(b.querySelectorAll('[data-del]'),function(e){e.onclick=function(){var o=bonData(),ix=+e.getAttribute('data-del'),bi=o.m[ym].items[ix];if(!bi)return;if(!window.__trashPut||!window.__trashPut({kind:'bonus',label:(bi.en||'')+' · '+(bi.n||'')+' · '+(bi.a==null?'':bi.a),key:'attapp:bon.v1',path:['m',ym,'items'],idx:ix,item:bi}))return;o.m[ym].items.splice(ix,1);bonSave(o);drawBonus()}});
 var cb=$('#bn-cl',b);if(cb)cb.onclick=function(){var o=bonData(),m2=o.m[ym]=o.m[ym]||{closed:false,items:[]};if(!m2.closed&&!confirm(x('bn_closeq')))return;m2.closed=!m2.closed;m2.at=new Date().toISOString();bonSave(o);drawBonus()}}
/* the bonuses entry sits inside the payroll page */
function payrollEntry(){
 var on=[].filter.call(document.querySelectorAll('.att-seg.is-on,.att-seg[aria-pressed=true]'),function(e){return e.offsetParent!==null})[0];
 var isPay=on&&/(الرواتب|Payroll)/.test(on.textContent||'');
 var old=document.getElementById('mp-bnentry');
 if(!isPay||!ORG||!(ORG.role==='owner'||ORG.role==='manager'||(typeof myPerm==='function'&&(myPerm('bon')||myPerm('pay'))))){if(old)old.remove();return}
 if(old&&old.isConnected)return;
 var host=document.querySelector('.att-banner')||document.querySelector('main')||document.body;
 var el=document.createElement('button');el.type='button';el.id='mp-bnentry';el.className='xt-bn';el.dir=dirOf();el.innerHTML='<span>'+IC2.gift+'</span><b>'+esc(x('bn_t'))+'</b><i>'+esc(x('bn_h'))+'</i>';el.onclick=openBonus;
 var tabs=on.closest('.att-tabs8')||on.parentNode;(tabs.parentNode||host).insertBefore(el,tabs.nextSibling)}

/* ---------------- employee profile + check-in ---------------- */
function vEmployee(){vEmployee2()}
function vLogin(n){vLogin2(n)}
async function vEmployee2(){
 show(vLoading);
 var r=await sb.rpc('my_status');if(r.error)return show(function(){vError(errText(r.error))});
 ME=r.data||{};await loadAnn();
 var P=ME.profile,photo=P&&P.photo_path?await signed(P.photo_path):null;
 show(function(){rendEmp(P,photo)})}
function rendEmp(P,photo){
 var F=(ME&&ME.facilities)||[],linked=F.filter(function(f){return f.status==='approved'&&f.linked}),legacy=!P,en=lang()==='en';
 var stTxt=function(f){return f.status==='pending'?x('st_pending'):f.status==='rejected'?x('st_rejected'):(f.linked?x('st_approved'):x('st_notlinked'))},stCls=function(f){return f.status==='rejected'?'bad':f.status==='pending'?'wait':'ok'};
 var h=tickerHtml();
 h+='<div class="xt-me"><div class="xt-ph">'+(photo?'<img src="'+esc(photo)+'" alt="">':'<span>'+esc(String(P&&P.full_name||USER.email||'?').trim().charAt(0))+'</span>')+'</div><div><small>'+esc(x('hi'))+'</small><b>'+esc(P?P.full_name:(USER.email||''))+'</b></div></div>';
 if(linked.length||legacy){
  h+='<div class="gt-c"><h2>'+IC.pin+esc(t('empv'))+'</h2>'+(linked.length>1?'<label for="ck-f">'+esc(x('chfac'))+'</label><select id="ck-f">'+linked.map(function(f){return '<option value="'+f.org_id+'">'+esc(f.name)+'</option>'}).join('')+'</select>':'')+'<div id="pwa-slot"></div><div id="st"></div><button class="gt-big gt-in" id="bi">'+IC.pin+esc(t('checkin'))+'</button><button class="gt-big gt-out" id="bo">'+IC.out+esc(t('checkout'))+'</button></div><div id="mine"></div>'}
 else h+='<div class="gt-c">'+emptyState('clock',x('nofacy'))+'</div>';
 if(!legacy){
  h+='<div class="gt-c"><h2>'+IC2.building+esc(x('myfac'))+'</h2>'+(F.length?F.map(function(f){return '<div class="xt-fr"><b>'+esc(f.name)+'</b><span class="xt-st '+stCls(f)+'">'+esc(stTxt(f))+'</span></div>'}).join(''):'')+
   '<label for="af-n">'+esc(x('addfac'))+'</label><input id="af-n"><div class="gt-hint">'+esc(x('addfac_h'))+'</div><div id="af-m"></div><button class="gt-big alt" id="af-b">'+IC.plus+esc(x('sendreq'))+'</button></div>';
  h+='<div class="gt-c"><h2>'+IC2.user+esc(x('prof'))+'</h2><div class="xt-pr"><div class="xt-ph sm">'+(photo?'<img src="'+esc(photo)+'" alt="">':'<span>'+esc(String(P.full_name).trim().charAt(0))+'</span>')+'</div><div><b>'+esc(x('photo'))+'</b><label class="xt-btn alt" for="ph-f">'+IC2.upload+esc(photo?x('chph'):x('addph'))+'</label><input id="ph-f" type="file" accept="image/*" style="display:none"></div></div><div id="ph-m"></div>'+
   '<div class="gt-kv"><span>'+esc(x('whatsapp'))+'</span><span dir="ltr">'+esc(P.whatsapp)+'</span></div><div class="gt-kv"><span>'+esc(x('mail'))+'</span><span dir="ltr">'+esc(P.email)+'</span></div><div class="gt-kv"><span>'+esc(x('place'))+'</span><span>'+esc([P.governorate,P.area,P.address].filter(Boolean).join(' / '))+'</span></div>'+
   '<button class="gt-big alt xt-danger" id="del-b">'+IC2.trash+esc(x('delacc'))+'</button></div>'}
 frame(h,true);
 var fs=function(){var s=$('#ck-f',gate);return s?s.value:(linked[0]?linked[0].org_id:null)};
 function act(kind){return async function(){$('#bi',gate).disabled=$('#bo',gate).disabled=true;$('#st',gate).innerHTML=msg('nt',t('loc'));
  try{var p=await getPos(),args={p_kind:kind,p_lat:p.latitude,p_lon:p.longitude,p_acc:p.accuracy},o=fs();if(o)args.p_org=o;var r=await sb.rpc('check_in',args);
   if(r.error){$('#st',gate).innerHTML=msg('er',r.error.message.indexOf('no employee')>=0?t('noemp'):/suspended/i.test(r.error.message)?t('susp'):/plan expired/i.test(r.error.message)?x('expd'):r.error.message)}
   else{var d=r.data||{};$('#st',gate).innerHTML=msg('ok',t('done')+' ('+(kind==='in'?t('inn'):t('outt'))+') '+String(d.at||'').slice(0,5))+(d.inside===false?msg('er',t('outside')):d.inside?msg('nt',t('inside')):'')+
    (kind==='in'&&d.late_min!=null&&d.late_min>0?msg('nt',t('late')+': '+d.late_min):'')+(kind==='out'&&d.early_min?msg('nt',t('early')+': '+d.early_min):'');mine()}
  }catch(e){$('#st',gate).innerHTML=msg('er',e.message)}
  $('#bi',gate).disabled=$('#bo',gate).disabled=false}}
 if($('#bi',gate)){$('#bi',gate).onclick=act('in');$('#bo',gate).onclick=act('out');mine()}
 async function mine(){var r=await sb.from('attendance_days').select('day,first_in,last_out,late_min,early_min').order('day',{ascending:false}).limit(14);
  if(r.error||!r.data||!r.data.length){$('#mine',gate).innerHTML='';return}
  var adj=[],rq=false;
  try{var er2=await sb.from('employees').select('data').eq('user_id',USER.id);(er2.data||[]).forEach(function(row){var d2=row&&row.data;if(d2&&typeof d2==='object'){if(d2.reqout)rq=true;[].forEach.call(d2.portal_adj||[],function(x2){adj.push(x2)})}})}catch(e){}
  var byD={},noDed=0,noBon=0;
  adj.forEach(function(x2){if(!x2||!x2.k)return;var av=+x2.a||0;if(!av)return;if(x2.d){var o=byD[x2.d]=byD[x2.d]||{ded:0,bon:0};if(x2.k==='ded')o.ded+=av;else o.bon+=av}else{if(x2.k==='ded')noDed+=av;else noBon+=av}});
  var dc=r.data.some(function(y){return byD[y.day]&&byD[y.day].ded>0}),bc=r.data.some(function(y){return byD[y.day]&&byD[y.day].bon>0});
  var icD='<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:-1px"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>',icB='<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:-1px"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>';
  $('#mine',gate).innerHTML='<div class="gt-c"><h2>'+esc(t('my'))+'</h2><div class="gt-tw"><table class="xt-myt"><tr><th>'+esc(t('days'))+'</th><th>'+esc(t('inn'))+'</th><th>'+esc(t('outt'))+'</th><th>'+esc(t('late2'))+'</th>'+(dc?'<th class="xt-thd" title="'+esc(x('ded_c'))+'">'+icD+'</th>':'')+(bc?'<th class="xt-thb" title="'+esc(x('bon_c'))+'">'+icB+'</th>':'')+'</tr>'+r.data.map(function(y){var o=byD[y.day]||{ded:0,bon:0};return '<tr><td>'+esc(y.day)+'</td><td>'+esc(String(y.first_in||'').slice(0,5))+'</td><td>'+(y.last_out?esc(String(y.last_out).slice(0,5)):(rq&&y.first_in?'<span class="xt-inc">'+esc(x('inc_d'))+'</span>':''))+'</td><td>'+esc(y.late_min)+'</td>'+(dc?'<td class="xt-ded">'+(o.ded?esc(fmtMoney(o.ded)):'')+'</td>':'')+(bc?'<td class="xt-bon">'+(o.bon?esc(fmtMoney(o.bon)):'')+'</td>':'')+'</tr>'}).join('')+'</table>'+((noDed||noBon)?'<div class="gt-hint" style="margin-top:6px">'+esc(x('noday'))+': '+(noDed?esc(x('ded_c'))+' '+esc(fmtMoney(noDed))+' ':'')+(noBon?esc(x('bon_c'))+' '+esc(fmtMoney(noBon)):'')+'</div>':'')+'</div></div>'}
 var ab=$('#af-b',gate);if(ab)ab.onclick=async function(){var n=$('#af-n',gate).value.trim(),m=$('#af-m',gate);if(!n)return;ab.disabled=true;
  var r=await sb.rpc('request_join',{p_name:n});ab.disabled=false;if(r.error){m.innerHTML=msg('er',errText(r.error));return}
  m.innerHTML=msg('ok',x('reqsent'));vEmployee2()};
 var pf=$('#ph-f',gate);if(pf)pf.onchange=async function(){var fl=pf.files&&pf.files[0];if(!fl)return;var m=$('#ph-m',gate);m.innerHTML=msg('nt',t('loading'));
  try{var pr=await prepFile(fl,480,0.8);if(pr.ext==='pdf')throw new Error(x('pf_type'));var path='avatars/'+USER.id+'/p.jpg';delete URLC[path];
   var up=await sb.storage.from('private-files').upload(path,pr.blob,{contentType:'image/jpeg',upsert:true});if(up.error)throw up.error;
   var s=await sb.rpc('set_photo',{p_path:path});if(s.error)throw s.error;vEmployee2()}catch(e){m.innerHTML=msg('er',errText(e))}};
 var db=$('#del-b',gate);if(db)db.onclick=async function(){if(!confirm(x('delq')))return;db.disabled=true;
  try{if(P&&P.photo_path)await sb.storage.from('private-files').remove([P.photo_path])}catch(e){}
  var r=await sb.rpc('delete_my_account');if(r.error){db.disabled=false;toast(errText(r.error));return}
  await sb.auth.signOut();location.reload()}}
/* ---------------- system admin panel ---------------- */
var ADM={tab:'ov',q:'',rqf:'pending',st:null,ok:false,hasOrg:false};
async function vAdmin(){
 show(vLoading);
 try{var m=await sb.from('org_members').select('org_id').eq('user_id',USER.id).limit(1);ADM.hasOrg=!!(m.data&&m.data.length)}catch(e){}
 var r=null;try{r=await Promise.race([Promise.resolve(sb.rpc('admin_stats')),new Promise(function(_,rj){setTimeout(function(){rj(new Error('__timeout__'))},8000)})])}catch(e){r={error:e}}
 if(!r||r.error){var _em=String((r&&r.error&&r.error.message)||'');var _et=(_em==='__timeout__')?LL('الخادم مش بيرد دلوقتي — جرّب تاني بعد لحظة','The server is not responding right now - try again in a moment'):errText(_em||'__timeout__');var _has=!!ADM.ok;return show(function(){admRender(_has?'':_et)})}
 ADM.st=r.data||{};ADM.ok=true;show(admRender)}
async function ssScrCss(){if(document.getElementById('xm-ssb-css'))return;var st=document.createElement('style');st.id='xm-ssb-css';
 st.textContent='body:has(#xm-ss-g)>#root{display:none!important}'+
 '#xm-ss-g{overflow-y:auto;overscroll-behavior:contain;direction:ltr;scrollbar-gutter:stable}'+
 '#xm-ss-g>*{direction:rtl}';
 document.head.appendChild(st);
 if(!window.__ssRes){window.__ssRes=1;addEventListener('resize',function(){try{var g=document.getElementById('xm-ss-g');if(g)ssScrFit(g)}catch(e){}})}}
function ssScrFit(g){try{var gt=document.getElementById('mp-gate');var r=g.getBoundingClientRect();var h=Math.max(220,Math.round(innerHeight-r.top-18));g.style.maxHeight=h+'px';
  for(var i=0;i<8&&gt;i++){var ov=gt.scrollHeight-gt.clientHeight;if(ov<=0)break;h=Math.max(200,h-ov-2);g.style.maxHeight=Math.round(h)+'px'}}catch(e){}}
function aSS(){var b=$('#ad-b',gate);if(!b)return;
 ssScrCss();
 b.innerHTML='<div id="xm-ss-g" class="gt-c" dir="rtl"></div>';
 var g=document.getElementById('xm-ss-g');ssGWire(g);ssGlobFetch();ssGPaint();requestAnimationFrame(function(){ssScrFit(g)})}
function admTabs(){var T=[['ov','ad_ov','chart'],['cl','ad_cl','building'],['pl','ad_pl','crown'],['py','ad_py','wallet'],['rq','ad_rq','file'],['an','ad_an','mega'],['nt','ad_nt','bell'],['ss','ad_ss','clock']];
 return '<div class="xt-tabs" role="tablist">'+T.map(function(a){var n=a[0]==='rq'?(ADM.st&&ADM.st.pending_payments)||0:0;return '<button type="button" role="tab" data-t="'+a[0]+'" class="'+(ADM.tab===a[0]?'on':'')+'"'+(ADM.tab===a[0]?' aria-selected="true"':'')+'><span>'+IC2[a[2]]+'</span>'+esc(x(a[1]))+(n?'<i>'+n+'</i>':'')+'</button>'}).join('')+'</div>'}
function admErrText(e){var m=String((e&&(e.message||e.error_description))||e||'');var _off2=false;try{_off2=(typeof navigator!=='undefined'&&navigator.onLine===false)}catch(x2){}if(_off2)return LL('مفيش اتصال بالإنترنت. لوحة مدير النظام بتقرأ من السحابة، فأول ما النت يرجع اضغط «إعادة المحاولة».','No internet connection. The system admin dashboard reads from the cloud, so press Retry when the connection is back.');if(/failed to fetch|networkerror|load failed|network request failed|__timeout__|timeout|timed out/i.test(m))return LL('السيرفر مش بيرد دلوقتي. جرّب «إعادة المحاولة» بعد لحظة.','The server is not responding right now. Press Retry in a moment.');return errText(e)}
function admRender(errTxt){
 try{document.documentElement.classList.add('mp-adm')}catch(e){}
 frame('<div class="xt-adh"><span>'+IC2.shield+'</span><div><h1>'+esc(x('ad_t'))+'</h1></div>'+'<button type="button" class="alt" id="ad-app">'+esc(x('role_switch'))+'</button>'+'</div>'+admTabs()+'<div id="ad-b">'+skel(3)+'</div>',true);
 $('.gt-w',gate).classList.add('xt-wide');
 [].forEach.call(gate.querySelectorAll('.xt-tabs button'),function(b){b.onclick=function(){ADM.cf='';ADM.tab=b.getAttribute('data-t');admRender()}});
 var oa=$('#ad-app',gate);if(oa)oa.onclick=function(){try{setRoleDay('org');sessionStorage.setItem('mp.noadmin','1')}catch(e){}route()};
 if(errTxt){errTxt=admErrText(errTxt);var _eb=$('#ad-b',gate);if(_eb){_eb.innerHTML=msg('er',errTxt)+'<button type="button" class="gt-big" id="ad-retry">'+esc(x('retry'))+'</button>';var _rb=$('#ad-retry',gate);if(_rb)_rb.onclick=function(){_rb.disabled=true;vAdmin()}}return}
 var f={ov:aOv,cl:aCl,pl:aPl,py:aPy,rq:aRq,an:aAn,nt:aNt,ss:aSS}[ADM.tab];
 var _h=function(e){var b=$('#ad-b',gate);if(b){b.innerHTML=msg('er',admErrText(e))+'<button type="button" class="gt-big" id="ad-retry2">'+esc(x('retry'))+'</button>';var _r2=$('#ad-retry2',gate);if(_r2)_r2.onclick=function(){_r2.disabled=true;vAdmin()}}};
 try{Promise.resolve(f()).catch(_h)}catch(e){_h(e)}}
async function aRefreshStats(){var r=await sb.rpc('admin_stats');if(!r.error)ADM.st=r.data||{}}
function tag(c,tx){return '<span class="xt-st '+c+'">'+esc(tx)+'</span>'}
var USAGE_MIN=10; /* رقم واحد: تعريف «شغالة الآن» بالدقايق */
var ADK_CSS='<style>.adk-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:10px}.adk{background:#fff;border:1px solid #d3e8ef;border-radius:16px;padding:12px;box-shadow:0 4px 14px rgba(30,86,104,.06);display:flex;flex-direction:column;justify-content:space-between;min-height:104px}.adk .hd{display:flex;align-items:center;gap:8px;margin-bottom:4px}.adk .ic{flex:0 0 auto;width:30px;height:30px;border-radius:9px;background:#e3f3f8;color:#1c7f96;display:grid;place-items:center}.adk .ic svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.adk .n{flex:1 1 auto;font-size:12.5px;font-weight:700;color:#48626f;text-align:left;line-height:1.45}.adk .sub{font-size:11px;color:#5a7380;text-align:start;line-height:1.55}.adk.t-ok{border-inline-start:3px solid #1b8a4b}.adk.t-ok .ic{background:#e8f7ee;color:#146c3b}.adk.t-warn{border-inline-start:3px solid #fdbb5a}.adk.t-warn .ic{background:#fff6e3;color:#7a4b00}.adk.t-mute{border-inline-start:3px solid #4f6672}.adk.t-mute .ic{background:#eef4f6;color:#4f6672}.adk.t-slate{border-inline-start:3px solid #1e5668}.adk.t-slate .ic{background:#e8eef1;color:#1e5668}.adk.t-brand{border-inline-start:3px solid #31accc}.adk.t-brand .ic{background:#e4f5fa;color:#1d6f86}.adk b{display:block;text-align:center;font-size:26px;color:#1e5668;line-height:1.2;margin:8px 0 2px;word-break:break-word;text-shadow:0 1px 0 #a9d6e4,0 2px 0 #86c6d9,0 3px 0 #62b4cb,0 4px 6px rgba(15,90,109,.22)}.adk b.sm{font-size:16px}.adk .s{font-size:11.5px;color:#5a7380;text-align:start;line-height:1.6}.adk .s.z{color:#8aa2ad}.adk2 .adk{min-height:76px;padding:10px}.adk2 .adk b{font-size:20px;margin:4px 0 0}.adk2 .adk .n{font-size:11.5px}</style>';
var PLAN_SOON=14; /* نافذة «اشتراك قرب ينتهي» بالأيام — رقم واحد */
function adkLocalDays(){/* الحضور اليدوي على الجهاز: attapp:a.<ym>.<clinicId> — المفتاح هو رقم الفرع، مش اسمه */
 var out={total:0,by:{}};try{var d=new Date(),ym=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),pf='attapp:a.'+ym+'.';
  for(var i=0;i<LS.length;i++){var k=LS.key(i)||'';if(k.indexOf(pf)!==0)continue;var cid=String(k.slice(pf.length)).trim(),b={};if(!/^\d+$/.test(cid))continue;
   try{b=JSON.parse(LS.getItem(k)||'{}')}catch(e){b={}}
   var st={};for(var p in b){var a=String(p).split('.');if(a.length<2)continue;st[a[0]+'.'+a[1]]=1}
   var n=Object.keys(st).length;if(n>0){out.by[cid]=n;out.total+=n}}
 }catch(e){}
 return out}
function adkRel(t,en,now){if(!t)return en?'never':'ولا مرة';var m=Math.floor((now-t)/60000);if(m<1)return en?'now':'دلوقتي';if(m<60)return en?(m+'m ago'):('قبل '+m+' دقيقة');var h=Math.floor(m/60);if(h<24)return en?(h+'h ago'):('قبل '+h+' ساعة');var dd=Math.floor(h/24);return en?(dd+'d ago'):('قبل '+dd+' يوم')}
async function aOv(){await aRefreshStats();var U=null;
 var _ymNow=(function(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')})();
 try{var _ur=await sb.rpc('admin_usage',{p_minutes:USAGE_MIN,p_month:_ymNow});if(_ur&&!_ur.error)U=_ur.data||null;
  else{var _u2=await sb.rpc('admin_usage',{p_minutes:USAGE_MIN});if(_u2&&!_u2.error)U=_u2.data||null}}catch(e){U=null}
 var d=ADM.st||{},en=lang()==='en',UM=(U&&U.minutes)||USAGE_MIN,now=Date.now();
 var OR=(U&&U.orgs)||[],MD=(U&&U.month_days)||{},hasOR=!!(U&&U.orgs);
 var t0=new Date();t0.setHours(0,0,0,0);t0=t0.getTime();
 var T=function(v){return v?new Date(v).getTime():0};
 var nOn=hasOR?OR.filter(function(o){return o.active}).length:(U?U.active_orgs:null);
 var nOff=hasOR?OR.filter(function(o){return !o.active&&T(o.last_seen)>0}).length:(U?U.idle_orgs:null);
 var nNew=hasOR?OR.filter(function(o){return !T(o.last_seen)}).length:null;
 var nToday=hasOR?OR.filter(function(o){return T(o.last_seen)>=t0}).length:null;
 var lastO=null;if(hasOR){OR.forEach(function(o){if(T(o.last_seen)>T(lastO&&lastO.last_seen))lastO=o})}
 var CL=(d.clients||[]),nSoon=0;CL.forEach(function(c){var e=c.plan_expires_at?new Date(c.plan_expires_at).getTime():0;if(e&&e>now&&e-now<=PLAN_SOON*864e5)nSoon++});
 var LD=adkLocalDays(),localOrg='';try{localOrg=String(LS.getItem('mpcloud:org')||'')}catch(e){localOrg=''}
 var topO=null,topN=0,topS=0,topL=0;
 if(hasOR){OR.forEach(function(o){var sv=(+MD[o.id]||0),lv=(localOrg&&String(o.id)===localOrg)?(+LD.total||0):0,s=sv+lv;if(s>topN){topN=s;topS=sv;topL=lv;topO=o}})}
 var C=function(ic,v,n,s,z,tn){return '<div class="adk'+(tn?' t-'+tn:'')+'"><div class="hd"><span class="ic">'+(IC2[ic]||IC2.file)+'</span><div class="n">'+esc(n)+'</div></div><b'+(String(v).length>7?' class="sm"':'')+'>'+esc(v==null?'—':v)+'</b><div class="s'+(z?' z':'')+'">'+esc(s||'')+'</div></div>'};
 var g1=C('check',nOn,en?'Active now':'شغالة دلوقتي',nOn===0?(en?'No activity in the last '+UM+' min':'مفيش نشاط في آخر '+UM+' دقايق'):(en?'A member was active in the last '+UM+' min':'فيه عضو ظهر خلال آخر '+UM+' دقايق'),nOn===0,'ok');
 var g2=C('clock',nOff,en?'Not connected':'مش متصلة',en?'Used before, idle now':'فتحت قبل كده ومش شغالة دلوقتي',false,'warn');
 var g3=C('users',U?U.managers:null,en?'Managers':'مديرين',en?'Using it now':'بيستخدموا النظام دلوقتي');
 var g4=C('user',U?U.assistants:null,en?'Assistants':'مساعدين',en?'Using it now':'بيستخدموا النظام دلوقتي');
 var g5=C('xx',nNew,en?'Never opened':'لسه ما فتحتش',en?'No activity ever':'مفيش آخر ظهور خالص',false,'mute');
 var g6=C('bell',lastO?adkRel(T(lastO.last_seen),en,now):(hasOR?'—':null),en?'Last activity per facility':'آخر نشاط لكل منشأة',lastO?lastO.name:(en?'No activity yet':'مفيش نشاط لسه'),!lastO,'slate');
 var g7=C('chart',nToday,en?'Opened today':'فتحت النهارده',en?'Since midnight':'من أول النهارده',false,'brand');
 var g8=C('crown',nSoon,en?'Plan ending soon':'اشتراك قرب ينتهي',(en?'Less than ':'أقل من ')+PLAN_SOON+(en?' days':' يوم'),nSoon===0);
 var g9=C('star',topO?topO.name:null,en?'Most used facility':'أكتر منشأة استخدامًا',topO?(topN+(en?' attendance records = ':' تسجيل حضور = ')+topS+(en?' from records + ':' من السجلات + ')+topL+(en?' manual on this device':' يدوي على الجهاز')):(en?'No usage yet':'مفيش استخدام لسه'));
 var note='<div class="xt-hint" style="margin:12px 2px 0;font-size:11.5px;line-height:1.8;color:#5a7380">'+
  esc((en?'Active = last activity within ':'شغالة = آخر نشاط خلال ')+UM+(en?' minutes.':' دقيقة.'))+
  ' · '+esc(en?'Most used = attendance records this month in attendance_days + manual attendance saved on this device (attapp:a.<ym>.<clinicId>); the manual part counts from this device only.':'أكتر منشأة = تسجيلات الحضور في attendance_days + الحضور اليدوي المحفوظ على الجهاز (attapp:a.<ym>.<clinicId>) للشهر الحالي — اليدوي بيتحسب من الجهاز ده بس.')+
  (U?'':' · '+esc(en?'Needs activation (admin_usage not installed)':'محتاج تفعيل — دالة admin_usage لسه ما اتركبتش'))+
  (hasOR?'':' · '+esc(en?'Needs the updated admin_usage (per-facility rows)':'محتاج تحديث دالة admin_usage (صفوف لكل منشأة)'))+'</div>';
 var k=[['k_orgs',d.orgs,'building','cl',''],['k_paid',d.paid,'crown','cl','paid'],['k_exp',d.expired,'clock','cl','exp'],['k_pend',d.pending_payments,'file','rq','pending'],['k_people',d.people,'users','cl',''],['k_emp',d.employees,'user','cl',''],['k_today',d.checkins_today,'check','cl','']];
 var old='<div class="adk-g adk2" style="margin-top:12px">'+k.map(function(a){return '<div class="adk"><div class="hd"><span class="ic">'+(IC2[a[2]]||IC2.file)+'</span><div class="n">'+esc(x(a[0]))+'</div></div><b>'+esc(a[1]==null?0:a[1])+'</b><div class="s"><button type="button" class="alt xt-go" data-go="'+a[3]+'" data-f="'+a[4]+'" style="font:inherit;font-size:11px;padding:2px 8px;border-radius:8px;border:1px solid #d3e8ef;background:#f4fbfd;color:#1c7f96;cursor:pointer">'+esc(en?'Open':'افتح')+'</button></div></div>'}).join('')+'</div>';
 $('#ad-b',gate).innerHTML=ADK_CSS+'<div class="adk-g">'+g1+g2+g3+g4+g5+g6+g7+g8+g9+'</div>'+note+old;
 [].forEach.call($('#ad-b',gate).querySelectorAll('.xt-go'),function(e){e.onclick=function(){var g=e.getAttribute('data-go'),f=e.getAttribute('data-f');ADM.cf=g==='cl'?f:'';if(g==='rq')ADM.rqf=f||'pending';ADM.tab=g;admRender()}})}
async function aCl(){await aRefreshStats();var C=ADM.st.clients||[],q=ADM.q.toLowerCase(),b=$('#ad-b',gate);
 var cf=ADM.cf||'',isE=function(c){return !!(c.plan_expires_at&&new Date(c.plan_expires_at)<=new Date())};var L=C.filter(function(c){if(cf==='paid'&&(c.plan==='free'||isE(c)))return false;if(cf==='exp'&&!isE(c))return false;return !q||[c.name,c.manager_name,c.owner_email,c.phone].join(' ').toLowerCase().indexOf(q)>=0});
 var STX={active:x('st_active'),suspended:x('st_susp'),disabled:x('st_dis')};
 b.innerHTML='<div class="xt-sr"><span>'+IC2.search+'</span><input id="ad-q" placeholder="'+esc(x('ad_search'))+'" value="'+esc(ADM.q)+'"></div>'+(cf?'<div class="xt-chips"><button type="button" class="on" id="ad-cf">'+esc(x(cf==='paid'?'k_paid':'k_exp'))+' \u00d7</button></div>':'')+'<div class="xt-cards">'+(L.length?L.map(function(c){var i=C.indexOf(c),exp=c.plan_expires_at&&new Date(c.plan_expires_at)<=new Date(),loc=[c.governorate,c.area,c.address].filter(Boolean).join(' · ');
  return '<div class="xt-card"><div class="xt-ct"><div><h3>'+esc(c.name)+'</h3><small>'+esc(c.manager_name||'')+'</small><small dir="ltr">'+esc(c.owner_email||'')+'</small></div>'+tag(c.status==='active'?'ok':c.status==='suspended'?'wait':'bad',STX[c.status]||c.status)+'</div>'+
  '<div class="gt-kv"><span>'+esc(x('ad_plan_to'))+'</span><span>'+tag(exp?'bad':(c.plan==='free'?'wait':'ok'),planName(c.plan))+' <small>'+esc(c.plan_expires_at?fmtDate(c.plan_expires_at):'')+'</small></span></div>'+
  '<div class="gt-kv"><span>'+esc(x('place'))+'</span><span>'+esc(loc||'-')+'</span></div><div class="gt-kv"><span>'+esc(x('k_emp'))+'</span><span>'+esc(c.employees)+'</span></div>'+
  '<div class="xt-ac"><button type="button" class="alt" data-d="'+i+'">'+esc(t('close')&&(lang()==='en'?'Details':'التفاصيل'))+'</button><button type="button" class="alt" data-p="'+i+'">'+esc(x('ad_setplan'))+'</button>'+
  (c.status!=='active'?'<button type="button" class="ok" data-s="'+i+'|active">'+esc(x('ad_activate'))+'</button>':'')+(c.status!=='suspended'?'<button type="button" class="warn" data-s="'+i+'|suspended">'+esc(x('ad_suspend'))+'</button>':'')+(c.status!=='disabled'?'<button type="button" class="bad" data-s="'+i+'|disabled">'+esc(lang()==='en'?'Disable':'تعطيل')+'</button>':'')+
  '<button type="button" class="alt" data-x="'+i+'">'+esc(c.export_allowed?(lang()==='en'?'Block download':'منع التنزيل'):(lang()==='en'?'Allow download':'السماح بالتنزيل'))+'</button></div></div>'}).join(''):emptyState('building',x('ad_none')))+'</div>';
 var cfb=$('#ad-cf',b);if(cfb)cfb.onclick=function(){ADM.cf='';aCl()};
 $('#ad-q',b).oninput=function(){ADM.q=this.value;var p=this.selectionStart;aCl().then(function(){var e=$('#ad-q',gate);if(e){e.focus();try{e.setSelectionRange(p,p)}catch(x2){}}})};
 [].forEach.call(b.querySelectorAll('[data-s]'),function(e){e.onclick=async function(){var p=e.getAttribute('data-s').split('|'),c=C[+p[0]];if(!confirm(c.name+': '+STX[p[1]]+'؟'))return;e.disabled=true;var r=await sb.rpc('admin_set_status',{p_org:c.id,p_status:p[1]});if(r.error)toast(errText(r.error));aCl()}});
 [].forEach.call(b.querySelectorAll('[data-x]'),function(e){e.onclick=async function(){var c=C[+e.getAttribute('data-x')];e.disabled=true;var r=await sb.rpc('admin_set_export',{p_org:c.id,p_allow:!c.export_allowed});if(r.error)toast(errText(r.error));aCl()}});
 [].forEach.call(b.querySelectorAll('[data-d]'),function(e){e.onclick=function(){aDetail(C[+e.getAttribute('data-d')])}});
 [].forEach.call(b.querySelectorAll('[data-p]'),function(e){e.onclick=function(){aSetPlan(C[+e.getAttribute('data-p')])}})}
async function aDetail(c){ovOpen(c.name,skel(3));try{var r=await sb.rpc('admin_org_detail',{p_org:c.id});if(r.error){$('#ov-b',ov).innerHTML=msg('er',errText(r.error));return}}catch(e){var bb=$('#ov-b',ov);if(bb)bb.innerHTML=msg('er',errText(e));return}
 try{var d=r.data||{},o=d.org||{};
 $('#ov-b',ov).innerHTML='<div class="gt-c"><div class="gt-kv"><span>'+esc(x('ad_plan_to'))+'</span><span>'+esc(planName(o.plan))+' · '+esc(o.plan_expires_at?fmtDate(o.plan_expires_at):'')+'</span></div><div class="gt-kv"><span>'+esc(x('place'))+'</span><span>'+esc([o.governorate,o.area,o.address].filter(Boolean).join(' / ')||'-')+'</span></div><div class="gt-kv"><span>'+esc(lang()==='en'?'Branches':'الفروع')+'</span><span>'+esc(o.has_branches==null?'-':o.has_branches?x('yes'):x('no'))+'</span></div><div class="gt-kv"><span>'+esc(x('whatsapp'))+'</span><span dir="ltr">'+esc(o.phone||'-')+'</span></div></div>'+
  '<div class="gt-c"><h2>'+esc(lang()==='en'?'Managers':'المديرون')+'</h2>'+((d.managers||[]).map(function(m){return '<div class="gt-kv"><span dir="ltr">'+esc(m.email)+'</span><span>'+esc(m.role)+'</span></div>'}).join('')||'-')+'</div>'+
  '<div class="gt-c"><h2>'+esc(lang()==='en'?'Facilities':'المنشآت')+' ('+(d.clinics||[]).length+')</h2>'+((d.clinics||[]).map(function(k){return '<div class="gt-kv"><span>'+esc(k.name)+'</span><span dir="ltr">'+(k.lat!=null?'<a href="https://www.google.com/maps?q='+encodeURIComponent(k.lat+','+k.lon)+'" target="_blank" rel="noopener">'+esc(Number(k.lat).toFixed(4)+', '+Number(k.lon).toFixed(4))+'</a>':'-')+'</span></div>'}).join('')||'-')+'</div>'+
  '<div class="gt-c"><h2>'+esc(x('k_emp'))+' ('+(d.employees||[]).length+')</h2>'+((d.employees||[]).map(function(e){return '<div class="gt-kv"><span>'+esc(e.name)+(e.clinic?' <small>· '+esc(e.clinic)+'</small>':'')+'</span><span>'+(e.account_linked?tag('ok','✓'):'')+'</span></div>'}).join('')||'-')+'<div class="gt-hint">'+esc(lang()==='en'?'Salaries and finance data are never shown here.':'لا تظهر هنا الرواتب أو البيانات المالية.')+'</div></div>'+
  ((d.docs&&d.docs.length)?'<div class="gt-c"><h2>'+esc(lang()==='en'?'Documents':'المستندات')+' ('+d.docs.length+')</h2>'+d.docs.map(function(g){return '<div class="gt-kv"><span>'+esc(g.title||g.file_name||'')+(g.clinic?' <small>· '+esc(g.clinic)+'</small>':'')+' <small>'+esc(fmtDate(g.created_at))+'</small></span><span><button type="button" class="alt" data-dv="'+esc(g.file_path)+'">'+esc(lang()==='en'?'View':'عرض')+'</button></span></div>'}).join('')+'</div>':'');
 [].forEach.call($('#ov-b',ov).querySelectorAll('[data-dv]'),function(btn){btn.onclick=async function(){var u=await signed(btn.getAttribute('data-dv'));if(u)window.open(u,'_blank','noopener')}});
 }catch(e2){var b3=$('#ov-b',ov);if(b3)b3.innerHTML=msg('er',errText(e2))}}
function aSetPlan(c){var end=c.plan_expires_at?String(c.plan_expires_at).slice(0,10):new Date(Date.now()+30*864e5).toISOString().slice(0,10);
 ovOpen(x('ad_setplan'),'<div class="gt-c"><h2>'+esc(c.name)+'</h2><label for="sp-p">'+esc(x('ad_plan_to'))+'</label><select id="sp-p">'+['free','monthly','yearly','3years'].map(function(p){return '<option value="'+p+'"'+(c.plan===p?' selected':'')+'>'+esc(planName(p))+'</option>'}).join('')+'</select><label for="sp-d">'+esc(x('ad_end'))+'</label><input id="sp-d" type="date" value="'+end+'"><div id="sp-m"></div><button class="gt-big" id="sp-s">'+esc(x('save'))+'</button></div>');
 $('#sp-s',ov).onclick=async function(){var d=$('#sp-d',ov).value;if(!d)return;var r=await sb.rpc('admin_set_plan',{p_org:c.id,p_plan:$('#sp-p',ov).value,p_expires:new Date(d+'T23:59:59').toISOString()});if(r.error){$('#sp-m',ov).innerHTML=msg('er',errText(r.error));return}ovClose();aCl()}}
async function aPl(){var b=$('#ad-b',gate),pr=await sb.from('plans').select('*').order('sort',{ascending:true}),st=await sb.from('app_settings').select('*').eq('k','free_days').limit(1);if(pr.error)throw pr.error;
 var fd=(st.data&&st.data[0]&&st.data[0].v!=null)?Number(st.data[0].v):90,P=pr.data||[];
 b.innerHTML='<div class="gt-c"><h2>'+IC2.clock+esc(x('plan_free'))+'</h2><label for="fd">'+esc(x('ad_free_days'))+'</label><input id="fd" dir="ltr" value="'+fd+'"><div class="gt-hint">'+esc(x('ad_free_h'))+'</div><div id="fd-m"></div><button class="gt-big" id="fd-s">'+esc(x('save'))+'</button></div>'+
  '<div class="xt-cards">'+P.map(function(p){return '<div class="xt-card'+(p.recommended?' rec':'')+'"><div class="xt-ct"><div><h3>'+esc(lang()==='en'?p.name_en:p.name_ar)+'</h3><small>'+esc(x('ad_months',p.months))+'</small></div>'+(p.recommended?tag('ok',x('plan_rec')):'')+'</div><label for="pp-'+p.code+'">'+esc(x('ad_price'))+'</label><input id="pp-'+p.code+'" dir="ltr" value="'+(p.price==null?'':p.price)+'"><label class="gt-chk"><input type="checkbox" id="pa-'+p.code+'"'+(p.active?' checked':'')+'>'+esc(x('ad_active'))+'</label><div id="pm-'+p.code+'"></div><button class="gt-big" data-ps="'+p.code+'">'+esc(x('save'))+'</button></div>'}).join('')+'</div>';
 numField($('#fd',b));P.forEach(function(p){var e=$('#pp-'+p.code,b);e.addEventListener('input',function(){var v=digits(e.value).replace(/[^0-9.]/g,'');if(v!==e.value)e.value=v})});
 $('#fd-s',b).onclick=async function(){var n=parseInt(digits($('#fd',b).value),10);if(isNaN(n)||n<1||n>3650){$('#fd-m',b).innerHTML=msg('er',x('e_fill'));return}var r=await sb.from('app_settings').update({v:n,updated_at:new Date().toISOString()}).eq('k','free_days');$('#fd-m',b).innerHTML=r.error?msg('er',errText(r.error)):msg('ok',x('saved'))};
 [].forEach.call(b.querySelectorAll('[data-ps]'),function(e){e.onclick=async function(){var c=e.getAttribute('data-ps'),v=digits($('#pp-'+c,b).value).trim(),pv=v===''?null:parseFloat(v),m=$('#pm-'+c,b);if(pv!==null&&(isNaN(pv)||pv<0)){m.innerHTML=msg('er',x('e_fill'));return}
  var r=await sb.from('plans').update({price:pv,active:$('#pa-'+c,b).checked}).eq('code',c);m.innerHTML=r.error?msg('er',errText(r.error)):msg('ok',x('saved'))}})}
async function aPy(){var b=$('#ad-b',gate),r=await sb.from('payment_options').select('*').order('created_at',{ascending:true});if(r.error)throw r.error;var L=r.data||[],th={};
 for(var i=0;i<L.length;i++)if(L[i].file_path)th[L[i].id]=await thumbHtml(L[i].file_path);
 b.innerHTML='<div class="gt-c"><h2>'+IC2.wallet+esc(x('ad_addopt'))+'</h2><label for="po-k">'+esc(x('ad_kind'))+'</label><select id="po-k"><option value="wallet">'+esc(x('w_wallet'))+'</option><option value="instapay">'+esc(x('w_insta'))+'</option></select><label for="po-h">'+esc(x('ad_holder'))+'</label><input id="po-h"><label for="po-n">'+esc(x('ad_recv'))+'</label><input id="po-n" dir="ltr" maxlength="30"><label>'+esc(x('ad_ofile'))+'</label><label class="xt-file-pick" for="po-f"><span>'+IC2.upload+'</span><b id="po-fn">'+esc(x('pf_pick'))+'</b></label><input id="po-f" type="file" accept="image/*,application/pdf" style="display:none"><div id="po-m"></div><button class="gt-big" id="po-s">'+IC.plus+esc(x('ad_addopt'))+'</button></div>'+
  '<div class="xt-cards">'+(L.length?L.map(function(o,i){return '<div class="xt-card'+(o.active?'':' off')+'"><div class="xt-ct"><div><h3>'+esc(o.kind==='wallet'?x('w_wallet'):x('w_insta'))+'</h3><small>'+esc(o.holder_name)+'</small><small dir="ltr">'+esc(o.receive_number)+'</small></div>'+tag(o.active?'ok':'wait',o.active?x('st_active'):x('ad_suspended'))+'</div>'+(th[o.id]?'<div class="xt-op-f">'+th[o.id]+'</div>':'')+'<div class="xt-ac"><button type="button" class="'+(o.active?'warn':'ok')+'" data-a="'+i+'">'+esc(o.active?x('ad_suspend'):x('ad_activate'))+'</button><button type="button" class="bad" data-x="'+i+'">'+esc(x('ad_delete'))+'</button></div></div>'}).join(''):emptyState('wallet',x('ad_noopt')))+'</div>';
 numField($('#po-n',b));var pf=null;$('#po-f',b).onchange=function(){pf=this.files&&this.files[0]||null;$('#po-fn',b).textContent=pf?pf.name:x('pf_pick')};
 $('#po-s',b).onclick=async function(){var m=$('#po-m',b),h=$('#po-h',b).value.trim(),n=digits($('#po-n',b).value).replace(/[^0-9]/g,'');if(!h||n.length<3){m.innerHTML=msg('er',x('e_fill'));return}this.disabled=true;
  try{var path=null;if(pf){var p=await prepFile(pf,1200,0.82);path='options/'+rid()+'.'+p.ext;var up=await sb.storage.from('private-files').upload(path,p.blob,{contentType:p.type,upsert:false});if(up.error)throw up.error}
   var ins=await sb.from('payment_options').insert({kind:$('#po-k',b).value,holder_name:h,receive_number:n,file_path:path,sort:L.length});if(ins.error)throw ins.error;aPy()}catch(e){this.disabled=false;m.innerHTML=msg('er',errText(e))}};
 [].forEach.call(b.querySelectorAll('[data-a]'),function(e){e.onclick=async function(){var o=L[+e.getAttribute('data-a')];e.disabled=true;var u=await sb.from('payment_options').update({active:!o.active}).eq('id',o.id);if(u.error)toast(errText(u.error));aPy()}});
 [].forEach.call(b.querySelectorAll('[data-x]'),function(e){e.onclick=async function(){var o=L[+e.getAttribute('data-x')];if(!confirm(x('ad_delq')))return;e.disabled=true;var u=await sb.from('payment_options').delete().eq('id',o.id);if(u.error){toast(errText(u.error));e.disabled=false;return}if(o.file_path)try{await sb.storage.from('private-files').remove([o.file_path])}catch(x2){}aPy()}})}
async function aRq(){var b=$('#ad-b',gate),r=await sb.rpc('admin_payment_requests');if(r.error)throw r.error;var A=r.data||[],f=ADM.rqf,L=A.filter(function(q){return f==='all'||q.status===f}),th={};
 for(var i=0;i<L.length;i++)th[L[i].id]=await thumbHtml(L[i].proof_path);
 var cnt=function(s){return A.filter(function(q){return q.status===s}).length},chips=[['pending','s_pending'],['approved','s_approved'],['rejected','s_rejected'],['all','rq_all']];
 b.innerHTML='<div class="xt-chips">'+chips.map(function(c){return '<button type="button" data-f="'+c[0]+'" class="'+(f===c[0]?'on':'')+'">'+esc(x(c[1]))+(c[0]!=='all'?' <i>'+cnt(c[0])+'</i>':'')+'</button>'}).join('')+'</div><div class="xt-cards">'+(L.length?L.map(function(q,k){
  return '<div class="xt-card"><div class="xt-ct"><div><h3>'+esc(q.org_name)+'</h3><small dir="ltr">'+esc(q.owner_email||'')+'</small></div>'+tag(q.status==='approved'?'ok':q.status==='rejected'?'bad':'wait',x({pending:'s_pending',approved:'s_approved',rejected:'s_rejected'}[q.status]))+'</div>'+
  '<div class="gt-kv"><span>'+esc(x('ad_plan_to'))+'</span><b>'+esc(q.plan_name)+' · '+esc(fmtMoney(q.price))+' '+esc(x('egp'))+'</b></div><div class="gt-kv"><span>'+esc(x('pf_amt'))+'</span><span>'+esc(q.amount_paid==null?'-':fmtMoney(q.amount_paid))+'</span></div><div class="gt-kv"><span>'+esc(x('pay_how'))+'</span><span>'+esc(q.option_name||'-')+'</span></div><div class="gt-kv"><span>'+esc(x('pf_from'))+'</span><b dir="ltr">'+esc(q.from_number)+'</b></div><div class="gt-kv"><span></span><small>'+esc(fmtDate(q.created_at))+'</small></div>'+
  (q.same_number_other>0?msg('wn',x('rq_dup',q.same_number_other)):'')+(th[q.id]?'<div class="xt-op-f"><small>'+esc(x('rq_receipt'))+'</small>'+th[q.id]+'</div>':'')+
  (q.status==='rejected'&&q.reject_reason?'<div class="gt-hint">'+esc(x('reason'))+': '+esc(q.reject_reason)+'</div>':'')+
  (q.status==='pending'?'<div class="gt-hint">'+esc(x('rq_conf'))+'</div><div id="rj-'+k+'" class="xt-rj" hidden><label>'+esc(x('rq_reason'))+'</label><input id="rjt-'+k+'"><button type="button" class="bad" data-rjc="'+k+'">'+esc(x('rq_reject'))+'</button></div><div class="xt-ac"><button type="button" class="ok" data-ap="'+k+'">'+IC2.check+esc(x('rq_approve'))+'</button><button type="button" class="bad" data-rj="'+k+'">'+IC2.xx+esc(x('rq_reject'))+'</button></div><div id="rm-'+k+'"></div>':'')+'</div>'}).join(''):emptyState('file',x('rq_none')))+'</div>';
 [].forEach.call(b.querySelectorAll('[data-f]'),function(e){e.onclick=function(){ADM.rqf=e.getAttribute('data-f');aRq()}});
 [].forEach.call(b.querySelectorAll('[data-ap]'),function(e){e.onclick=async function(){var k=+e.getAttribute('data-ap');if(!confirm(x('rq_conf')+'\n'+L[k].org_name))return;e.disabled=true;var r2=await sb.rpc('admin_decide_payment',{p_id:L[k].id,p_ok:true});if(r2.error){e.disabled=false;$('#rm-'+k,b).innerHTML=msg('er',errText(r2.error));return}toast(x('rq_approved',fmtDate(r2.data&&r2.data.expires)));await aRefreshStats();admRender()}});
 [].forEach.call(b.querySelectorAll('[data-rj]'),function(e){e.onclick=function(){$('#rj-'+e.getAttribute('data-rj'),b).hidden=false}});
 [].forEach.call(b.querySelectorAll('[data-rjc]'),function(e){e.onclick=async function(){var k=+e.getAttribute('data-rjc'),rs=$('#rjt-'+k,b).value.trim();if(!rs){$('#rm-'+k,b).innerHTML=msg('er',x('rq_reason'));return}e.disabled=true;var r2=await sb.rpc('admin_decide_payment',{p_id:L[k].id,p_ok:false,p_reason:rs});if(r2.error){e.disabled=false;$('#rm-'+k,b).innerHTML=msg('er',errText(r2.error));return}await aRefreshStats();admRender()}})}
async function aAn(){var b=$('#ad-b',gate),r=await sb.from('announcements').select('*').order('created_at',{ascending:false});if(r.error)throw r.error;var L=r.data||[];
 b.innerHTML='<div class="gt-c"><h2>'+IC2.mega+esc(x('ad_an'))+'</h2><div class="gt-hint">'+esc(x('an_hint'))+'</div><label for="an-t">'+esc(x('an_text'))+'</label><input id="an-t"><label for="an-e">'+esc(x('an_text_en'))+'</label><input id="an-e" dir="ltr"><div id="an-m"></div><button class="gt-big" id="an-s">'+IC.plus+esc(x('an_add'))+'</button></div>'+
  '<div class="xt-cards">'+(L.length?L.map(function(a,i){return '<div class="xt-card'+(a.active?'':' off')+'"><div class="xt-ct"><div><h3 style="font-size:15px;line-height:1.7">'+esc(a.text_ar)+'</h3>'+(a.text_en?'<small dir="ltr">'+esc(a.text_en)+'</small>':'')+'</div>'+tag(a.active?'ok':'wait',a.active?x('st_active'):x('ad_suspended'))+'</div><div class="xt-ac"><button type="button" class="'+(a.active?'warn':'ok')+'" data-a="'+i+'">'+esc(a.active?x('ad_suspend'):x('ad_activate'))+'</button><button type="button" class="alt" data-e="'+i+'">'+IC2.edit+esc(x('an_edit'))+'</button><button type="button" class="bad" data-x="'+i+'">'+esc(x('ad_delete'))+'</button></div></div>'}).join(''):emptyState('mega',x('an_none')))+'</div>';
 $('#an-s',b).onclick=async function(){var t1=$('#an-t',b).value.trim(),m=$('#an-m',b);if(!t1){m.innerHTML=msg('er',x('e_fill'));return}this.disabled=true;var ins=await sb.from('announcements').insert({text_ar:t1,text_en:$('#an-e',b).value.trim()||null,active:true,sort:0});if(ins.error){this.disabled=false;m.innerHTML=msg('er',errText(ins.error));return}aAn()};
 [].forEach.call(b.querySelectorAll('[data-a]'),function(e){e.onclick=async function(){var a=L[+e.getAttribute('data-a')];e.disabled=true;var u=await sb.from('announcements').update({active:!a.active}).eq('id',a.id);if(u.error)toast(errText(u.error));aAn()}});
 [].forEach.call(b.querySelectorAll('[data-e]'),function(e){e.onclick=async function(){var a=L[+e.getAttribute('data-e')],v=prompt(x('an_text'),a.text_ar);if(v==null||!v.trim())return;var u=await sb.from('announcements').update({text_ar:v.trim()}).eq('id',a.id);if(u.error)toast(errText(u.error));aAn()}});
 [].forEach.call(b.querySelectorAll('[data-x]'),function(e){e.onclick=async function(){var a=L[+e.getAttribute('data-x')];if(!confirm(x('ad_delq')))return;var u=await sb.from('announcements').delete().eq('id',a.id);if(u.error)toast(errText(u.error));aAn()}})}
/* ---------------- plan card at the top of the owner's settings panel ---------------- */
function panelTop(){return panelTop0()+teamCard()}
function admBack(){try{sessionStorage.removeItem('mp.noadmin');setRoleDay('adm')}catch(e){}location.reload()}
function panelTop0(){if(!PLAN||!ORG||ORG.role!=='owner'){setTimeout(function(){var c0=$('#xp-adm',cl);if(c0)c0.onclick=admBack},0);return IS_ADMIN?'<div class="gt-c"><button type="button" class="gt-big alt" id="xp-adm">'+IC2.shield+esc(x('ad_t'))+'</button></div>':'';}
 var cls=PLAN.expired?'bad':(PLAN.days_left<=14?'warn':'');
 setTimeout(function(){var a=$('#xp-pl',cl);if(a)a.onclick=openPlans;var b=$('#xp-bn',cl);if(b)b.onclick=openBonus;var c=$('#xp-adm',cl);if(c)c.onclick=admBack},0);
 return '<div class="gt-c xt-pc '+cls+'"><div class="xt-pc-h"><span>'+IC2.crown+'</span><div><small>'+esc(x('plan_cur'))+'</small><b>'+esc(planName(PLAN.plan))+'</b></div><em>'+esc(PLAN.expired?(lang()==='en'?'Expired':'منتهية'):x('plan_left',PLAN.days_left))+'</em></div><div class="gt-s">'+esc(x('plan_exp'))+' '+esc(fmtDate(PLAN.expires))+'</div><div class="gt-g2"><button type="button" id="xp-pl">'+IC2.card+esc(x('plan_renew'))+'</button></div></div>'+(IS_ADMIN?'<div class="gt-c"><button type="button" class="gt-big alt" id="xp-adm">'+IC2.shield+esc(x('ad_t'))+'</button></div>':'')}

var xcss=document.createElement('style');xcss.textContent=`
#mp-ov{position:fixed;inset:0;z-index:2147483200;overflow:auto;background:#f1f8fb;font-family:Alexandria,Tahoma,sans-serif;color:#17323b;-webkit-text-size-adjust:100%}
#mp-ov[hidden]{display:none!important}
#mp-ov[dir=rtl]{direction:ltr}
#mp-ov[dir=rtl]>*{direction:rtl}
#mp-ov svg,.xt-tk svg,#mp-hx svg,.xt-bn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
#mp-ov button,#mp-hx button,.xt-bn{font:inherit;border:0;border-radius:14px;min-height:44px;padding:10px 14px;background:#31accc;color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}
#mp-ov button.alt,#mp-gate button.alt{background:#e4f3f8;color:#1e5668}
#mp-ov .gt-c,#mp-ov .gt-w{box-sizing:border-box}
#mp-ov .gt-c{background:#fff;border:1px solid #d3e8ef;border-radius:20px;padding:18px 16px;margin:0 0 14px;box-shadow:0 4px 18px rgba(30,86,104,.07)}
#mp-ov .gt-c h2{margin:0 0 12px;font-size:17px;color:#1e5668;display:flex;align-items:center;gap:8px}
#mp-ov .gt-c label{display:block;font-size:13px;font-weight:600;margin:12px 0 5px;color:#456}
#mp-ov .gt-c input,#mp-ov .gt-c select{width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;border:1.5px solid #b9dbe6;border-radius:12px;font:inherit;font-size:16px;background:#fff;color:#17323b}
#mp-ov .gt-c input:focus,#mp-gate .gt-c input:focus,#mp-gate .gt-c select:focus{outline:0;border-color:#31accc;box-shadow:0 0 0 3px rgba(49,172,204,.2)}
#mp-ov .gt-big,#mp-gate .gt-big{width:100%;margin-top:14px;min-height:50px;font-weight:700;font-size:16px;border-radius:14px;box-shadow:0 6px 16px rgba(49,172,204,.28)}
#mp-ov .gt-big.alt,#mp-gate .gt-big.alt{box-shadow:none}
#mp-ov .gt-kv,#mp-gate .gt-kv{display:flex;justify-content:space-between;gap:10px;font-size:14px;padding:7px 0;border-bottom:1px solid #eef5f8}#mp-ov .gt-kv:last-child,#mp-gate .gt-kv:last-child{border:0}
#mp-ov .gt-kv span:first-child,#mp-gate .gt-kv span:first-child{color:#4f6672}
#mp-ov .gt-kv span:last-child,#mp-gate .gt-kv span:last-child{text-align:end;overflow-wrap:anywhere}
#mp-ov .gt-hint,#mp-gate .gt-hint{font-size:12px;color:#4f6672;margin:6px 0 10px;line-height:1.7}
.xt-w{max-width:620px!important;margin:0 auto;padding:16px 14px 60px!important}
.xt-wide{max-width:1040px!important}
.xt-ib{background:rgba(255,255,255,.22)!important;color:#fff!important;min-height:38px!important;min-width:38px;padding:0!important;border-radius:12px!important}.xt-ib.bad{background:#fdeaea!important;color:#b3261e!important}
.xt-h2{font-size:16px;color:#1e5668;margin:20px 2px 8px}.xt-h3{font-size:15px;color:#1e5668;margin:4px 0 0}
.xt-sep{height:1px;background:#e1eef3;margin:16px 0 4px}
.xt-kind{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 4px}
.xt-kind button{flex-direction:column;background:#f3fafc!important;color:#1e5668!important;border:2px solid #cfe6ee!important;min-height:112px!important;padding:12px 8px!important;gap:4px!important;text-align:center;box-shadow:none!important}
.xt-kind button.on{border-color:#31accc!important;background:#e4f5fa!important;box-shadow:0 4px 14px rgba(49,172,204,.22)!important}
.xt-kind button span{width:40px;height:40px;border-radius:14px;background:#fff;display:grid;place-items:center;color:#31accc}.xt-kind button span svg{width:22px;height:22px}
.xt-kind b{font-size:15px}.xt-kind i{font-style:normal;font-size:12px;color:#4f6672;line-height:1.5;font-weight:400}
.xt-seg{display:flex;gap:8px}.xt-seg button{flex:1;background:#f3fafc!important;color:#1e5668!important;border:2px solid #cfe6ee!important;box-shadow:none!important;font-weight:600}.xt-seg button.on{background:#31accc!important;color:#fff!important;border-color:#31accc!important}
.xt-cons{margin-top:16px!important;align-items:flex-start!important}.xt-cons span{font-size:13px;line-height:1.7;font-weight:400}
.xt-priv{margin:6px 0 0;font-size:12px;color:#456}.xt-priv summary{cursor:pointer;color:#1d6f86;font-weight:600}.xt-priv p{margin:6px 0 0;line-height:1.8}
/* ticker */
.xt-tk{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #fdbb5a;border-radius:16px;padding:8px 12px;margin:0 0 12px;box-shadow:0 3px 12px rgba(30,86,104,.06);overflow:hidden;font-family:Alexandria,Tahoma,sans-serif;color:#1e5668}
.xt-tk-i{flex:none;width:32px;height:32px;border-radius:10px;background:#e4f5fa;color:#31accc;display:grid;place-items:center}
.xt-tk-m{flex:1;overflow:hidden;direction:ltr;min-width:0}
.xt-tk-t{display:inline-flex;white-space:nowrap;animation:xt-tk linear infinite;will-change:transform}
.xt-tk-t span{padding-inline:3em;font-size:14px;font-weight:600}
.xt-tk:hover .xt-tk-t,.xt-tk:active .xt-tk-t{animation-play-state:paused}
@keyframes xt-tk{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.xt-tk-t{animation:none}.xt-tk-m{overflow-x:auto}}
/* home extras */
#mp-hx{margin:12px 0;font-family:Alexandria,Tahoma,sans-serif}
.xt-ps{display:flex;align-items:center;gap:10px;flex-wrap:wrap;border-radius:16px;padding:12px 14px;margin:0 0 12px;font-size:13px;line-height:1.7}
.xt-ps b{flex:1;min-width:150px}.xt-ps.ok{background:#e8f6fa;color:#1d6f86;border:1px solid #bfe3ee}
.xt-bl{position:absolute;top:8px;left:10px;height:42px;width:auto;margin:0;z-index:1}
.att-banner{position:relative}
.xt-lg{height:30px;width:auto;display:block;flex:none}
.xt-bell{position:relative;flex:none;width:34px;height:34px;border-radius:12px;background:rgba(255,255,255,.18);color:#fff;border:0;display:grid;place-items:center;cursor:pointer;padding:0}
.xt-bell svg{width:19px;height:19px}
.xt-adh .xt-bell{background:#e3f4f9;color:#31accc;align-self:center;height:36px;width:36px}
.xt-bell svg{flex:none}.xt-adh .xt-bell{display:grid;place-items:center;min-width:36px}
.xt-bell i{position:absolute;top:-4px;inset-inline-start:-4px;min-width:17px;height:17px;border-radius:9px;background:#e0453e;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;padding:0 4px;font-style:normal;border:2px solid #31accc}
.xt-nts{display:flex;flex-direction:column;gap:8px;margin:0 0 12px}
.xt-nt{display:flex;gap:10px;align-items:flex-start;text-align:start;background:#fff;border:1px solid #dcecf2;border-radius:16px;padding:12px;font:inherit;cursor:pointer;width:100%}
.xt-nt.on{background:#eef9fc;border-color:#9fd8e8}
.xt-nt-i{flex:none;width:34px;height:34px;border-radius:11px;background:#e8f6fa;color:#1d6f86;display:grid;place-items:center}
.xt-nt-i svg{width:18px;height:18px}
.xt-nt-b{display:flex;flex-direction:column;gap:2px;min-width:0}
.xt-nt-b b{font-size:14px}
.xt-nt-b small{font-size:12.5px;color:#4b6570;line-height:1.6}
.xt-nt-b i{font-size:12px;color:#4f6672;font-style:normal}
.xt-nt-f{display:flex;flex-direction:column;gap:8px}
.xt-nt-ok{display:flex;gap:6px;align-items:center;color:#1f7a45;font-size:13px}
.xt-nt-ok svg{width:16px;height:16px}
.xt-pwa{display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid #dcecf2;border-radius:16px;padding:12px;font-size:13px}
.xt-pwa b{display:block;font-size:14px}
.xt-pwa small{display:block;color:#5b7681;font-size:12px;line-height:1.7;margin-top:2px}
.xt-pwa button{margin-top:6px;display:inline-flex;gap:6px;align-items:center;justify-content:center}
.xt-pwa button svg{width:16px;height:16px}
.xt-pwa.ok{flex-direction:row;align-items:center;gap:8px;color:#1f7a45;border-color:#bfe6cd}
.xt-pwa.ok svg{width:18px;height:18px}
.xt-pwa-h{color:#4f6672!important}
.xt-nt-hint{font-size:11.5px;color:#4f6672;line-height:1.7}
#mp-bar{position:relative}
#mp-bar .xt-lg{position:absolute;left:12px;top:6px}
#mp-bar.lg-tight .xt-lg{position:static;transform:none}
.xt-lg-in{display:none;height:24px;width:auto;flex:none;margin-inline-end:6px}
.lg-tight .xt-lg{display:none}
.lg-tight .xt-lg-in{display:block}
.xt-ps.warn{background:#fff4dc;color:#7a4b00;border:1px solid #f0d28a}.xt-ps.bad{background:#fdeaea;color:#9b2c2c;border:1px solid #efb6b6}
.xt-ps button{background:#1e5668!important;min-height:38px!important;font-size:13px}
.xt-jr{background:#fff;border:1px solid #d3e8ef;border-radius:18px;padding:12px;margin:0 0 12px;box-shadow:0 4px 16px rgba(30,86,104,.07)}
.xt-jr-h{display:flex;align-items:center;gap:8px;color:#1e5668;margin-bottom:6px}.xt-jr-h span{width:32px;height:32px;border-radius:10px;background:#e4f5fa;color:#31accc;display:grid;place-items:center}.xt-jr-h i{font-style:normal;background:#d93b3b;color:#fff;border-radius:99px;min-width:22px;height:22px;display:grid;place-items:center;font-size:12px;padding:0 6px}
.xt-jr-r{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #eef5f8;flex-wrap:wrap}
.xt-jr-r .gt-av{flex:none;width:40px;height:40px;border-radius:50%;background:#e4f5fa;color:#1d6f86;display:grid;place-items:center;font-weight:700}
.xt-jr-n{flex:1;min-width:140px;display:flex;flex-direction:column;gap:2px;font-size:12px;color:#4f6672}.xt-jr-n b{font-size:14px;color:#17323b}.xt-jr-n a{color:#1d6f86;text-decoration:none;font-weight:600}
.xt-jr-b{display:flex;gap:6px}.xt-jr-b button{min-height:38px!important;padding:6px 14px!important;font-size:13px}.xt-jr-b .yes{background:#1b8a4b}.xt-jr-b .no{background:#fff!important;color:#b3261e!important;border:1px solid #e3b3ad!important}
.xt-bn{width:100%;margin:12px 0;flex-wrap:wrap;text-align:start;justify-content:flex-start;background:linear-gradient(135deg,#31accc,#2a8fb0)!important;color:#fff;border-radius:18px!important;padding:14px 16px!important;box-shadow:0 8px 20px rgba(49,172,204,.3)}
.xt-bn span{width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.22);display:grid;place-items:center}.xt-bn b{font-size:16px}.xt-bn i{flex-basis:100%;font-style:normal;font-size:12px;opacity:.92;font-weight:400;padding-inline-start:46px;margin-top:-6px}
/* plans */
.xt-cur{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#e6f6fb,#fff);border:1px solid #bfe3ee;border-radius:20px;padding:14px;margin-bottom:12px}
.xt-cur-i{width:46px;height:46px;border-radius:15px;background:#31accc;color:#fff;display:grid;place-items:center}.xt-cur-i svg{width:24px!important;height:24px!important}
.xt-cur small{display:block;color:#4f6672;font-size:12px}.xt-cur b{display:block;font-size:18px;color:#1e5668}.xt-cur span{font-size:12px;color:#456}.xt-cur.bad{background:#fdeaea;border-color:#efb6b6}.xt-cur.bad .xt-cur-i{background:#c0392b}
.xt-plans{display:grid;grid-template-columns:1fr;gap:10px}@media(min-width:520px){.xt-plans{grid-template-columns:repeat(3,1fr)}}
#mp-ov .xt-pl{flex-direction:column;align-items:center;gap:4px;background:#fff!important;color:#17323b!important;border:2px solid #d3e8ef!important;border-radius:18px!important;padding:16px 10px!important;position:relative;min-height:112px!important;box-shadow:0 3px 12px rgba(30,86,104,.06)}
#mp-ov .xt-pl.on{border-color:#31accc!important;background:#eaf7fb!important;box-shadow:0 6px 18px rgba(49,172,204,.28)}
#mp-ov .xt-pl.rec{border-color:#e0a73a!important}.xt-pl em{font-style:normal;position:absolute;top:-11px;background:#e0a73a;color:#fff;border-radius:99px;padding:2px 10px;font-size:12px;display:flex;align-items:center;gap:4px;font-weight:700}.xt-pl em svg{width:12px!important;height:12px!important}
.xt-pl b{font-size:16px;color:#1e5668}.xt-pl .pr{font-size:20px;font-weight:700}.xt-pl small{font-size:12px;color:#4f6672}.xt-pl:disabled{opacity:.55}
.xt-opts{display:grid;gap:10px}
.xt-op{background:#fff;border:2px solid #d3e8ef;border-radius:18px;padding:12px;cursor:pointer;box-shadow:0 3px 12px rgba(30,86,104,.05)}.xt-op.on{border-color:#31accc;background:#f2fbfd}
.xt-op-h{display:flex;align-items:center;gap:10px}.xt-op-h b{display:block}.xt-op-h small{color:#4f6672;font-size:12px}.xt-op-i{width:40px;height:40px;border-radius:13px;background:#e4f5fa;color:#31accc;display:grid;place-items:center;flex:none}
.xt-op-n{display:flex;align-items:center;gap:10px;margin-top:10px;background:#f4fafc;border-radius:12px;padding:8px 10px;flex-wrap:wrap}.xt-op-n small{color:#4f6672;font-size:12px;flex-basis:100%}.xt-op-n b{font-size:17px;letter-spacing:.5px;flex:1}
.xt-op-n button{min-height:36px!important;padding:4px 12px!important;font-size:13px}
.xt-op-f{margin-top:10px}.xt-img{max-width:100%;max-height:220px;border-radius:12px;border:1px solid #d3e8ef;display:block}
.xt-file{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:12px;background:#e4f5fa;color:#1e5668;text-decoration:none;font-weight:600}
.xt-file-pick{display:flex!important;align-items:center;gap:10px;border:2px dashed #9fd0e0;border-radius:14px;padding:14px;cursor:pointer;color:#1e5668;background:#f6fcfe;margin:0!important}.xt-file-pick span{color:#31accc}.xt-file-pick b{font-weight:600;font-size:14px;overflow-wrap:anywhere}
.xt-pv{max-width:100%;max-height:200px;border-radius:12px;margin-top:10px;border:1px solid #d3e8ef}
.xt-rq{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#fff;border:1px solid #d3e8ef;border-radius:16px;padding:12px;margin-bottom:8px}.xt-rq b{display:block}.xt-rq small{display:block;color:#4f6672;font-size:12px}.xt-rq small.bad{color:#b3261e}
.xt-st{display:inline-block;padding:3px 11px;border-radius:99px;font-size:12px;font-weight:700;white-space:nowrap}.xt-st.ok{background:#e1f5ea;color:#146c3b}.xt-st.wait{background:#fdbb5a;color:#17323b}.xt-st.bad{background:#fde4e1;color:#a52a1d}.xt-st.pending{background:#fdbb5a;color:#17323b}.xt-st.approved{background:#e1f5ea;color:#146c3b}.xt-st.rejected{background:#fde4e1;color:#a52a1d}
/* bonus */
.xt-bi{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #eef5f8}.xt-bi:last-child{border:0}.xt-bi>div{flex:1}.xt-bi b{display:block;font-size:14px}.xt-bi small{color:#4f6672;font-size:12px}.xt-bi .v{font-weight:700;color:#1b8a4b}
.xt-tot{display:flex;justify-content:space-between;margin-top:10px;padding:12px;border-radius:14px;background:#e6f6ee;color:#146c3b;font-weight:700}
/* employee */
.xt-me{display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,#31accc,#2a8fb0);color:#fff;border-radius:22px;padding:16px;margin-bottom:14px;box-shadow:0 10px 24px rgba(49,172,204,.3)}
.xt-me small{opacity:.85;display:block;font-size:12px}.xt-me b{font-size:18px;line-height:1.5}
.xt-ph{flex:none;width:62px;height:62px;border-radius:50%;background:rgba(255,255,255,.25);display:grid;place-items:center;font-size:24px;font-weight:700;overflow:hidden;border:3px solid rgba(255,255,255,.6)}.xt-ph img{width:100%;height:100%;object-fit:cover}
.xt-ph.sm{width:54px;height:54px;background:#e4f5fa;color:#1d6f86;border-color:#bfe3ee;font-size:20px}
.xt-pr{display:flex;align-items:center;gap:12px;margin-bottom:8px}.xt-pr b{display:block;font-size:13px;margin-bottom:6px}
.xt-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:12px;background:#e4f3f8;color:#1e5668;cursor:pointer;font-size:13px;font-weight:600;margin:0!important}
.xt-fr{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid #eef5f8}
#mp-gate .xt-danger{background:#fff!important;color:#b3261e!important;border:1px solid #e3b3ad!important;margin-top:18px}
/* admin */
.xt-adh{display:flex;align-items:center;gap:12px;margin:2px 0 12px}.xt-adh span{width:46px;height:46px;border-radius:15px;background:#31accc;color:#fff;display:grid;place-items:center;flex:none}.xt-adh span svg{width:26px!important;height:26px!important}.xt-adh div{flex:1}.xt-adh h1{margin:0;font-size:20px;color:#1e5668}
.xt-tabs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;margin-bottom:6px;scrollbar-width:none}.xt-tabs::-webkit-scrollbar{display:none}
#mp-gate .xt-tabs button{flex:none;background:#fff!important;color:#1e5668!important;border:1px solid #d3e8ef!important;min-height:42px!important;padding:6px 14px!important;border-radius:99px!important;font-size:13px;font-weight:600;box-shadow:0 2px 8px rgba(30,86,104,.05)}
#mp-gate .xt-tabs button.on{background:#31accc!important;color:#fff!important;border-color:#31accc!important;box-shadow:0 6px 14px rgba(49,172,204,.3)}
.xt-tabs button i{font-style:normal;background:#d93b3b;color:#fff;border-radius:99px;min-width:20px;height:20px;display:grid;place-items:center;font-size:12px;padding:0 5px}
.xt-tabs svg{width:17px!important;height:17px!important}
.xt-kpis{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}@media(min-width:900px){.xt-kpis{grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}}
.xt-kpi{background:#fff;border:1px solid #d3e8ef;border-radius:18px;padding:14px;box-shadow:0 4px 14px rgba(30,86,104,.06);display:flex;flex-direction:column;gap:4px}.xt-kpi span{width:36px;height:36px;border-radius:12px;background:#e4f5fa;color:#31accc;display:grid;place-items:center}.xt-kpi b{font-size:26px;color:#1e5668}.xt-kpi small{color:#4f6672;font-size:12px}
.xt-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px;margin-bottom:12px}
.xt-card{background:#fff;border:1px solid #d3e8ef;border-radius:20px;padding:14px;box-shadow:0 4px 16px rgba(30,86,104,.07);display:flex;flex-direction:column;gap:4px;min-width:0}.xt-card.off{opacity:.7}.xt-card.rec{border-color:#e0a73a}
.xt-ct{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}.xt-ct h3{margin:0 0 2px;font-size:16px;color:#17323b}.xt-ct small{display:block;color:#4f6672;font-size:12px;overflow-wrap:anywhere}
.xt-ac{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.xt-ac button{min-height:38px!important;padding:6px 12px!important;font-size:13px}
#mp-gate .xt-ac .ok,#mp-ov .xt-ac .ok{background:#1b8a4b}#mp-gate .xt-ac .warn{background:#fdbb5a;color:#17323b}#mp-gate .xt-ac .bad,#mp-gate .xt-rj .bad{background:#fff!important;color:#b3261e!important;border:1px solid #e3b3ad!important}
.xt-sr{display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #b9dbe6;border-radius:14px;padding:0 12px;margin-bottom:12px}.xt-sr input{border:0!important;min-height:46px;flex:1;font:inherit;font-size:16px;background:transparent;outline:0;min-width:0}.xt-sr span{color:#31accc;display:grid}
.xt-chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}#mp-gate .xt-chips button{background:#fff!important;color:#1e5668!important;border:1px solid #d3e8ef!important;border-radius:99px!important;min-height:38px!important;padding:4px 14px!important;font-size:13px}#mp-gate .xt-chips button.on{background:#1e5668!important;color:#fff!important}.xt-chips i{font-style:normal;opacity:.7}
.xt-sk{height:78px;border-radius:18px;margin:0 0 12px;background:linear-gradient(90deg,#e4f0f4 25%,#f2f8fa 50%,#e4f0f4 75%);background-size:200% 100%;animation:xt-sh 1.3s infinite}@keyframes xt-sh{to{background-position:-200% 0}}
.xt-empty{text-align:center;padding:26px 12px;color:#4f6672}.xt-empty div{width:60px;height:60px;border-radius:20px;background:#e4f5fa;color:#31accc;display:grid;place-items:center;margin:0 auto 10px}.xt-empty svg{width:28px!important;height:28px!important}.xt-empty p{margin:0;font-size:14px;line-height:1.8}
.xt-pc{border-inline-start:5px solid #31accc!important}.xt-pc.warn{border-inline-start-color:#e0a73a!important}.xt-pc.bad{border-inline-start-color:#c0392b!important}
.xt-pc-h{display:flex;align-items:center;gap:12px;margin-bottom:6px}.xt-pc-h span{width:42px;height:42px;border-radius:14px;background:#31accc;color:#fff;display:grid;place-items:center}.xt-pc-h div{flex:1}.xt-pc-h small{display:block;color:#4f6672;font-size:12px}.xt-pc-h b{font-size:17px;color:#1e5668}.xt-pc-h em{font-style:normal;font-size:12px;font-weight:700;background:#e4f5fa;color:#1e5668;border-radius:99px;padding:3px 10px}
#mp-gate{background:linear-gradient(180deg,#e9f6fa 0,#f4fafc 220px)}
.gt-hero .gt-ic{box-shadow:0 8px 22px rgba(49,172,204,.25);background:#fff}
@media(max-width:380px){.xt-kind button{min-height:104px!important}.xt-jr-b{width:100%}.xt-jr-b button{flex:1}}
`;document.head.appendChild(xcss);
/* v8-5-69: keep the admin header readable on narrow screens (switch button on its own row) */
var adhcss=document.createElement('style');adhcss.id='xm-adh-css';adhcss.textContent='@media (max-width:600px){.xt-adh{flex-wrap:wrap}.xt-adh>#ad-app{order:9;flex:1 1 100%;width:100%;min-height:44px;font-size:14px;white-space:nowrap}}'
+'#xm-ss-g .xm-qc-s{white-space:normal!important;overflow:visible!important;text-overflow:clip!important}';document.head.appendChild(adhcss);

/* ---------------- brand logo: far left of every top bar ----------------
   Rule: the logo sits at the far left (the empty side). Only when the bar is too
   tight for that does it move next to the text. */
function lgSrc(bar){var el=bar,r=0,g=0,b=0,a=0;
 while(el&&el.nodeType===1){var cs0=getComputedStyle(el),m=(cs0.backgroundColor||'').match(/rgba?\(([^)]+)\)/);if((!m||(m[1].split(',').length>3&&parseFloat(m[1].split(',')[3])<=0.5))&&/gradient/.test(cs0.backgroundImage||'')){var gm=cs0.backgroundImage.match(/rgba?\(([^)]+)\)/);if(gm)m=gm}if(m){var p=m[1].split(',').map(parseFloat);var al=p.length>3?p[3]:1;if(al>0.5){r=p[0];g=p[1];b=p[2];a=1;break}}el=el.parentElement}
 if(!a)return LOGO_B;return (0.299*r+0.587*g+0.114*b)/255<0.72?LOGO_A:LOGO_B}
function logoFix(){
 [].forEach.call(document.querySelectorAll('.gt-top,.xt-adh,#mp-bar'),function(bar){
  var host=bar.id==='mp-bar'?bar:(bar.classList.contains('xt-adh')?bar:(bar.querySelector('.gt-tools')||bar));
  var lg=bar.querySelector('.xt-lg');
  if(!lg){lg=document.createElement('img');lg.className='xt-lg';lg.alt='Mosaed';lg.width=65;lg.height=46;host.appendChild(lg)}
  var lsrc=lgSrc(bar);if(lg.getAttribute('src')!==lsrc)lg.src=lsrc;
  var bl=bar.querySelector('.xt-bell');
  if(!bl){bl=document.createElement('button');bl.type='button';bl.className='xt-bell';bl.setAttribute('aria-label',x('nt_bell'));bl.innerHTML=IC2.bell+'<i></i>';bl.onclick=openNotif;host.appendChild(bl);ntBadge()}
  var inl=bar.querySelector('.xt-lg-in');
  if(!bar.querySelector('.xt-lg-in')){inl=document.createElement('img');inl.className='xt-lg-in';inl.src=lgSrc(bar);inl.alt='Mosaed';inl.width=65;inl.height=46;
   var br=bar.querySelector('.gt-brand,.mp-who,.xt-adh div')||bar;br.insertBefore(inl,br.firstChild)}
  if(inl||(inl=bar.querySelector('.xt-lg-in'))){var isrc=lgSrc(bar);if(inl.getAttribute('src')!==isrc)inl.src=isrc}
  var cs=getComputedStyle(bar),gap=parseFloat(cs.columnGap)||0,sum=0,k=[].slice.call(bar.children);
  k.forEach(function(c){if(c===lg&&bar.classList.contains('lg-tight'))return;var s=getComputedStyle(c);sum+=c.getBoundingClientRect().width+(parseFloat(s.marginLeft)||0)+(parseFloat(s.marginRight)||0)});
  sum+=gap*Math.max(0,k.length-1);
  var tight=sum>bar.clientWidth+1;
  if(bar.id==='mp-bar'){
   bar.classList.remove('lg-tight');tight=false;var lr=lg.getBoundingClientRect();
   [].forEach.call(bar.querySelectorAll('*'),function(c){if(c===lg||c===inl||lg.contains(c)||c.contains(lg)||(inl&&c.contains(inl)))return;if(c.children.length&&c.tagName!=='BUTTON')return;var r=c.getBoundingClientRect();if(r.width<2||r.height<2)return;if(r.left<lr.right+6&&r.right>lr.left-6&&r.top<lr.bottom+4&&r.bottom>lr.top-4)tight=true})}
  bar.classList.toggle('lg-tight',tight)});
}
function logoBoot(){logoFix();try{setInterval(logoFix,1200)}catch(e){};window.addEventListener('resize',function(){setTimeout(logoFix,120)})}

/* ---------------- notifications: in-app bell, list, browser permission ---------------- */
var NT=[],NTN=0,NTSEEN=null,NTPERM=null;
X.nt_t=['الإشعارات','Notifications'];
X.nt_empty=['لا توجد إشعارات بعد','No notifications yet'];
X.nt_read_all=['تعليم الكل كمقروء','Mark all as read'];
X.nt_new=['جديد','New'];
X.nt_bell=['الإشعارات','Notifications'];
X.nt_allow=['تفعيل إشعارات المتصفح','Enable browser notifications'];
X.nt_on=['إشعارات المتصفح مفعلة على هذا الجهاز','Browser notifications are on for this device'];
X.nt_no=['المتصفح لا يدعم إشعارات النظام هنا','This browser does not support system notifications here'];
X.nt_off=['المتصفح رفض الإشعارات. فعّلها من إعدادات الموقع','The browser blocked notifications. Allow them in the site settings'];
X.nt_hint=['إشعارات المتصفح تظهر وأنت على الموقع فقط. لما التطبيق يكون مقفول مفيش إشعارات، والجرس جوه التطبيق هو الأساس.','Browser notifications appear only while the site is open. Nothing arrives when the app is closed; the in-app bell is the base.'];
X.ad_nt=['ارسل إشعار','Send notification'];
X.nt_scope=['المرسل إليه','Audience'];
X.nt_all=['الجميع','Everyone'];
X.nt_owners=['أصحاب المنشآت','Facility owners'];
X.nt_org=['منشأة معينة','One facility'];
X.nt_only_owner=['صاحبها وحده','Its owner only'];
X.nt_org_all=['صاحبها وموظفوها','Its owner and employees'];
X.nt_title=['العنوان','Title'];
X.nt_body=['النص','Text'];
X.nt_send=['إرسال','Send'];
X.nt_sent=['تم الإرسال إلى ','Sent to '];
X.nt_pick_org=['اختر المنشأة','Pick the facility'];
X.nt_req=['تفعيل إشعارات المتصفح','Enable browser notifications'];
function ntTime(s){try{var d=new Date(s),n=Date.now()-d.getTime();if(n<6e4)return lang()==='en'?'now':'الآن';if(n<36e5)return Math.round(n/6e4)+(lang()==='en'?'m':' د');if(n<864e5)return Math.round(n/36e5)+(lang()==='en'?'h':' س');return fmtDate(d)}catch(e){return ''}}
function ntIcon(k){return k==='pay_new'||k==='pay_approved'||k==='pay_rejected'?IC2.wallet:k==='join_new'||k==='join_approved'||k==='join_rejected'?IC2.user:k==='plan_active'||k==='plan_soon'||k==='plan_expired'?IC2.clock:IC2.mega}
async function loadNotif(){if(!sb)return;try{var r=await sb.rpc('my_notifications',{p_limit:40});if(r.error)throw r.error;NT=r.data||[]}catch(e){NT=[];window.__ntErr=String((e&&e.message)||e)}
 window.__ntDbg=NT.length;
 NTN=NT.filter(function(n){return !n.read_at}).length;ntBadge();ntMaybePush()}
function ntBadge(){document.documentElement.classList.toggle('xm-ring',NTN>0);[].forEach.call(document.querySelectorAll('.xt-bell i'),function(b){b.textContent=NTN>99?'99+':String(NTN);b.style.display=NTN?'flex':'none'})}
function ntSan(html){
 var OK={B:1,STRONG:1,I:1,EM:1,U:1,UL:1,OL:1,LI:1,BR:1,DIV:1,P:1,FONT:1,SPAN:1};
 var root=document.createElement('div');root.innerHTML=String(html||'');
 function at(ch){var a='';
  if(ch.tagName==='FONT'){var c=ch.getAttribute('color');if(c&&/^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,20})$/.test(c))a+=' color="'+c+'"'}
  else{var st=String(ch.getAttribute('style')||''),css=[];
   var m=st.match(/(?:^|;)\s*color\s*:\s*(#[0-9a-fA-F]{3,8}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\))/i);if(m)css.push('color:'+m[1]);
   var ta=st.match(/(?:^|;)\s*text-align\s*:\s*(right|center|left)/i);if(ta)css.push('text-align:'+ta[1].toLowerCase());
   if(css.length)a+=' style="'+css.join(';')+'"'}
  return a}
 function walk(nd){var out='';
  nd.childNodes.forEach(function(ch){
   if(ch.nodeType===3){out+=esc(ch.nodeValue);return}
   if(ch.nodeType!==1)return;
   var tg=ch.tagName;
   if(tg==='BR'){out+='<br>';return}
   if(!OK[tg]){out+=walk(ch);return}
   out+='<'+tg.toLowerCase()+at(ch)+'>'+walk(ch)+'</'+tg.toLowerCase()+'>'});
  return out}
 return walk(root)}
function ntStrip(s){var d=document.createElement('div');d.innerHTML=ntSan(s);return d.textContent||''}
function ntMaybePush(){
 if(NTPERM!=='granted'||!('Notification' in window))return;
 var fresh=NT.filter(function(n){return !n.read_at&&(!NTSEEN||NTSEEN.indexOf(n.id)<0)});
 NTSEEN=NT.map(function(n){return n.id});
 fresh.slice(0,3).forEach(function(n){try{new Notification(n.title,{body:ntStrip(n.body),tag:n.id,dir:'rtl'})}catch(e){}})}
function ntList(){
 if(!NT.length)return emptyState('mega',x('nt_empty'));
 return NT.map(function(n){return '<button type="button" class="xt-nt'+(n.read_at?'':' on')+'" data-nt="'+n.id+'"><span class="xt-nt-i">'+ntIcon(n.kind)+'</span><span class="xt-nt-b"><b>'+esc(n.title)+'</b>'+(n.body?'<small class="nt-rt">'+ntSan(n.body)+'</small>':'')+'<i>'+esc(ntTime(n.created_at))+'</i></span></button>'}).join('')}
function openNotif(){
 var perm=('Notification' in window)?(Notification.permission||'default'):'no';
 var foot='<div class="xt-nt-f">'+'<button type="button" class="alt" id="nt-all">'+esc(x('nt_read_all'))+'</button>'+
  (perm==='granted'?'<span class="xt-nt-ok">'+IC2.check+esc(x('nt_on'))+'</span>':perm==='no'?'<span class="xt-nt-hint">'+esc(x('nt_no'))+'</span>':'<button type="button" id="nt-perm">'+IC2.bell+esc(x('nt_allow'))+'</button>')+
  '<span class="xt-nt-hint">'+esc(x('nt_hint'))+'</span><button type="button" class="alt" id="nt-snd">'+esc(x(flOn()?'fl_on':'fl_off'))+'</button>'+pwaCard()+'</div>';
 ovOpen(x('nt_t'),'<div class="xt-nts">'+ntList()+'</div>'+foot);
 [].forEach.call(document.querySelectorAll('#mp-ov [data-nt]'),function(b){b.onclick=function(){ntOpen(b.getAttribute('data-nt'))}});
 var a=document.getElementById('nt-all');if(a)a.onclick=async function(){a.disabled=true;await sb.rpc('notif_read',{});await loadNotif();openNotif()};
 var sn=document.getElementById('nt-snd');if(sn)sn.onclick=function(){fbToggle();openNotif()};var p=document.getElementById('nt-perm');if(p)p.onclick=function(){ntAsk()}}
function ntOpen(id){
 var n=NT.filter(function(x2){return x2.id===id})[0];if(!n)return;
 sb.rpc('notif_read',{p_id:id}).then(function(){n.read_at=new Date().toISOString();loadNotif()});
 ovClose();
 setTimeout(function(){
  if(n.link==='plans')openPlans();
  else if(n.link==='profile'&&typeof vEmployee2==='function'&&ORG&&ORG.role==='employee')vEmployee2();
  else if(n.link==='rq'&&IS_ADMIN){ADM.tab='rq';vAdmin()}
 },180)}
async function ntAsk(){
 if(!('Notification' in window))return toast(x('nt_no'));
 try{var r=await Notification.requestPermission();NTPERM=r;
  if(r==='granted'){NTPERM='granted';try{new Notification(x('nt_t'),{body:x('nt_on'),dir:'rtl'})}catch(e){};toast(x('nt_on'))}
  else toast(x('nt_off'))}catch(e){toast(x('nt_no'))}
 openNotif()}
function ntBoot(){
 try{NTPERM=('Notification' in window)?Notification.permission:'no'}catch(e){NTPERM='no'}
 loadNotif();
 document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')loadNotif()})}
/* admin: send a notification */
X.ad_nt_d=['رسالة لكل المستخدمين أو لمجموعة أو لمنشأة واحدة','A message to everyone, a group, or one facility'];
(function(){var st=document.createElement('style');st.textContent='.xt-nt-b small.nt-rt{display:block;white-space:normal;line-height:1.8}.xt-nt-b small.nt-rt ul{margin:2px 0;padding-inline-start:18px}.xt-nt-b small.nt-rt p{margin:2px 0}';document.head.appendChild(st)})();
var NT_EMO=['\u2764\uFE0F','\uD83C\uDF39','\u2B50','\uD83C\uDF38','\uD83D\uDC4D','\uD83C\uDF89','\u2600\uFE0F','\uD83D\uDE0A'];
function ntEmRange(a,b2){var L=[];for(var i2=a;i2<=b2;i2++)L.push(String.fromCodePoint(i2));return L}
function ntEmSplit(str){var out=[];Array.from(str).forEach(function(c){if(c==='\uFE0F'&&out.length)out[out.length-1]+=c;else out.push(c)});return out}
var NT_ECATS=[
 ['\u0648\u062c\u0648\u0647','Faces','\uD83D\uDE00',ntEmRange(0x1F600,0x1F64F).concat(ntEmRange(0x1F910,0x1F92F),ntEmRange(0x1F970,0x1F97A))],
 ['\u0642\u0644\u0648\u0628','Hearts','\u2764\uFE0F',ntEmSplit('\u2764\uFE0F\uD83E\uDDE1\uD83D\uDC9B\uD83D\uDC9A\uD83D\uDC99\uD83D\uDC9C\uD83E\uDD0D\uD83E\uDD0E\uD83D\uDC94\u2763\uFE0F\uD83D\uDC95\uD83D\uDC9E\uD83D\uDC93\uD83D\uDC97\uD83D\uDC96\uD83D\uDC98\uD83D\uDC9D\u2728\u2B50\uD83C\uDF1F\uD83D\uDCAB\uD83D\uDD25\uD83C\uDF89\uD83C\uDF8A\uD83D\uDCAF')],
 ['\u0637\u0628\u064a\u0639\u0629','Nature','\uD83C\uDF39',ntEmSplit('\uD83C\uDF39\uD83C\uDF37\uD83C\uDF38\uD83D\uDC90\uD83C\uDF3A\uD83C\uDF3B\uD83C\uDF3C\uD83C\uDF40\uD83C\uDF3F\uD83C\uDF34\uD83C\uDF35\uD83C\uDF08\u2600\uFE0F\uD83C\uDF19\u2B50\u2601\uFE0F\u26C5\uD83C\uDF27\uFE0F\u2744\uFE0F\u26A1')],
 ['\u0623\u064a\u062f\u064a','Hands','\uD83D\uDC4D',ntEmRange(0x1F44B,0x1F44F).concat(ntEmRange(0x1F64F,0x1F64F),ntEmRange(0x1F91D,0x1F91D),ntEmSplit('\u270C\uFE0F\uD83E\uDD1E\uD83D\uDC4C\uD83E\uDD19\uD83D\uDCAA\u270D\uFE0F\uD83D\uDC4A\uD83E\uDD32\uD83D\uDD90\uFE0F\uD83E\uDD0C'))],
 ['\u0645\u0646\u0627\u0633\u0628\u0627\u062a','Occasions','\uD83C\uDF89',ntEmSplit('\uD83C\uDF81\uD83C\uDF88\uD83C\uDF82\uD83C\uDF70\uD83C\uDF89\uD83C\uDF8A\uD83C\uDFC6\uD83E\uDD47\uD83C\uDF96\uFE0F\uD83E\uDD73\uD83C\uDF7D\uFE0F\u2615\uD83C\uDF72')],
 ['\u0631\u0645\u0648\u0632','Symbols','\uD83D\uDD14',ntEmSplit('\u2705\u2611\uFE0F\u2714\uFE0F\u274C\u26A0\uFE0F\uD83D\uDCCC\uD83D\uDCCD\uD83D\uDCC5\uD83D\uDD50\uD83D\uDCDE\uD83D\uDCAC\uD83D\uDD14\uD83D\uDD12\uD83D\uDD11\uD83D\uDCB0\uD83E\uDDFE\uD83D\uDCC4\u2712\uFE0F\uD83D\uDD8A\uFE0F\u267B\uFE0F\u2795\u2796\uD83D\uDD0D')]];
function ntEmRecent(){try{return JSON.parse(localStorage.getItem('mp:nt-recent')||'[]')}catch(e){return[]}}
function ntEmPush(ch){try{var L=ntEmRecent().filter(function(x2){return x2!==ch});L.unshift(ch);localStorage.setItem('mp:nt-recent',JSON.stringify(L.slice(0,24)))}catch(e){}}
function ntEmPanel(){
 return '<div class="nt-epg" id="nt-epg"></div><div class="nt-epb" id="nt-epb"></div>'}
function ntEmFill(box,i){
 var g=box.querySelector('#nt-epg'),tb=box.querySelector('#nt-epb');if(!g||!tb)return;
 var cats=[['\u0627\u0644\u0623\u062e\u064a\u0631\u0629','Recent','\uD83D\uDD54',ntEmRecent()]].concat(NT_ECATS);
 if(i===0&&!cats[0][3].length)i=1;
 tb.innerHTML=cats.map(function(c,k){return '<button type="button" data-ecat="'+k+'" class="'+(k===i?'on':'')+'" title="'+esc(lang()==='en'?c[1]:c[0])+'">'+c[2]+'</button>'}).join('');
 var items=(cats[i]&&cats[i][3])||[];
 g.innerHTML=items.length?items.map(function(e2){return '<button type="button" data-emj="'+e2+'">'+e2+'</button>'}).join(''):'<div class="nt-epe">\u2014</div>'}
var NT_COLS=['#17323b','#1f7fa0','#c0392b','#1b8a4b'];
function aNt(){
 var C=(ADM.st&&ADM.st.clients)||[],sc=ADM.nsc||'all',au=ADM.nau||'owner',oid=ADM.norg||(C[0]&&C[0].id)||'';
 var h='<style>#ad-b .nt-ed{width:100%;box-sizing:border-box;min-height:150px;max-height:46vh;overflow:auto;padding:12px 14px;border:1.5px solid #b9dbe6;border-radius:12px;font:inherit;font-size:16px;line-height:1.9;background:#fff;color:#17323b}#ad-b .nt-ed:empty:before{content:attr(data-ph);color:#9ab5bf}#ad-b .nt-ed ul{margin:4px 0;padding-inline-start:22px}#ad-b .nt-tb,#ad-b .nt-em{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}#ad-b .nt-tb button,#ad-b .nt-em button{min-height:40px;min-width:44px;padding:6px 10px;border-radius:10px;background:#e4f3f8;border:1px solid #cfe6ee;color:#17323b;font:700 15px Alexandria,sans-serif;cursor:pointer}#ad-b .nt-em button{font-size:19px;font-weight:400}#ad-b .nt-ep{border:1.5px solid #b9dbe6;border-radius:12px;background:#fbfeff;margin:4px 0;overflow:hidden}#ad-b .nt-epg{display:grid;grid-template-columns:repeat(auto-fill,minmax(38px,1fr));gap:2px;height:216px;overflow-y:auto;padding:8px 8px 2px}#ad-b .nt-epg button{min-height:38px;padding:2px;border:0;background:none;font-size:21px;cursor:pointer;border-radius:8px}#ad-b .nt-epg button:active{background:#e4f3f8}#ad-b .nt-epe{grid-column:1/-1;text-align:center;color:#9ab5bf;padding:20px}#ad-b .nt-epb{display:flex;gap:2px;border-top:1px solid #dcecf2;padding:4px 6px;background:#fff;overflow-x:auto}#ad-b .nt-epb button{flex:1;min-width:40px;min-height:36px;border:0;background:none;font-size:18px;cursor:pointer;border-radius:8px;opacity:.55}#ad-b .nt-epb button.on{opacity:1;background:#e4f3f8}#ad-b .nt-tb .nt-cw{width:26px;min-width:26px;height:26px;min-height:26px;border-radius:8px;border:1px solid rgba(0,0,0,.18);padding:0;align-self:center}</style>'+
 '<div class="gt-c xt-form"><h2>'+IC2.bell+esc(x('ad_nt'))+'</h2><p class="gt-hint">'+esc(x('ad_nt_d'))+'</p>'+
  '<label>'+esc(x('nt_scope'))+'</label><div class="xt-seg">'+[['all',x('nt_all')],['owners',x('nt_owners')],['org',x('nt_org')]].map(function(a){return '<button type="button" data-nsc="'+a[0]+'" class="'+(sc===a[0]?'on':'')+'">'+esc(a[1])+'</button>'}).join('')+'</div>'+
  (sc==='org'?'<label>'+esc(x('nt_pick_org'))+'</label><select id="nt-org">'+C.map(function(c){return '<option value="'+esc(c.id)+'"'+(c.id===oid?' selected':'')+'>'+esc(c.name)+'</option>'}).join('')+'</select><label>'+esc(x('nt_scope'))+'</label><div class="xt-seg">'+[['owner',x('nt_only_owner')],['all',x('nt_org_all')]].map(function(a){return '<button type="button" data-nau="'+a[0]+'" class="'+(au===a[0]?'on':'')+'">'+esc(a[1])+'</button>'}).join('')+'</div>':'')+
  '<label for="nt-t">'+esc(x('nt_title'))+'</label><input id="nt-t" maxlength="80">'+
  '<label>'+esc(x('nt_body'))+'</label>'+
  '<div class="nt-tb">'+
   '<button type="button" data-cmd="bold" title="Bold"><b>B</b></button>'+
   '<button type="button" data-cmd="italic" title="Italic"><i>I</i></button>'+
   '<button type="button" data-cmd="underline" title="Underline"><u>U</u></button>'+
   '<button type="button" data-cmd="insertUnorderedList" title="List">\u2022\u2261</button>'+
   '<button type="button" data-cmd="justifyRight" title="Right">\u21E5</button>'+
   '<button type="button" data-cmd="justifyCenter" title="Center">\u2261</button>'+
   '<button type="button" data-cmd="justifyLeft" title="Left">\u21E4</button>'+
   NT_COLS.map(function(c){return '<button type="button" class="nt-cw" data-col="'+c+'" title="'+c+'" style="background:'+c+'"></button>'}).join('')+
  '</div>'+
  '<div class="nt-em"><button type="button" id="nt-emp" title="\u0625\u064a\u0645\u0648\u062c\u064a">\uD83D\uDE0A \u0625\u064a\u0645\u0648\u062c\u064a \u25BE</button></div><div class="nt-ep" id="nt-ep" hidden></div>'+
  '<div id="nt-b" class="nt-ed" contenteditable="true" dir="auto" data-ph="'+(lang()==='en'?'Type the message...':'\u0627\u0643\u062a\u0628 \u0646\u0635 \u0627\u0644\u0631\u0633\u0627\u0644\u0629...')+'"></div>'+
  '<div id="nt-m"></div><button class="gt-big" id="nt-s">'+esc(x('nt_send'))+'</button></div>';
 var b=$('#ad-b',gate);b.innerHTML=h;
 [].forEach.call(b.querySelectorAll('[data-nsc]'),function(e){e.onclick=function(){ADM.nsc=e.getAttribute('data-nsc');aNt()}});
 [].forEach.call(b.querySelectorAll('[data-nau]'),function(e){e.onclick=function(){ADM.nau=e.getAttribute('data-nau');aNt()}});
 var so=$('#nt-org',b);if(so)so.onchange=function(){ADM.norg=so.value};
 var ed=$('#nt-b',b);
 [].forEach.call(b.querySelectorAll('[data-cmd]'),function(e){e.onmousedown=function(x2){x2.preventDefault()};e.onclick=function(){ed.focus();try{document.execCommand(e.getAttribute('data-cmd'),false,null)}catch(x2){}}});
 [].forEach.call(b.querySelectorAll('[data-col]'),function(e){e.onmousedown=function(x2){x2.preventDefault()};e.onclick=function(){ed.focus();try{document.execCommand('foreColor',false,e.getAttribute('data-col'))}catch(x2){}}});
 var ep=$('#nt-ep',b),epb=$('#nt-emp',b);
 ep.innerHTML=ntEmPanel();ntEmFill(ep,0);
 epb.onmousedown=function(x2){x2.preventDefault()};
 epb.onclick=function(){ep.hidden=!ep.hidden};
 [].forEach.call(ep.querySelectorAll('[data-ecat]'),function(e){e.onmousedown=function(x2){x2.preventDefault()};e.onclick=function(){ntEmFill(ep,+e.getAttribute('data-ecat'))}});
 b.addEventListener('mousedown',function(x2){var t2=x2.target&&x2.target.closest?x2.target.closest('[data-emj]'):null;if(t2)x2.preventDefault()});
 b.addEventListener('click',function(x2){var t2=x2.target&&x2.target.closest?x2.target.closest('[data-emj]'):null;if(!t2)return;ed.focus();var ch=t2.getAttribute('data-emj');try{document.execCommand('insertText',false,ch)}catch(x3){ed.innerHTML+=ch}ntEmPush(ch);var on=ep.querySelector('.nt-epb button.on');if(on&&on.getAttribute('data-ecat')==='0')ntEmFill(ep,0)});
 $('#nt-s',b).onclick=async function(){var t2=$('#nt-t',b).value.trim(),m=$('#nt-m',b);
  var plain=(ed.textContent||'').replace(/\s+/g,' ').trim(),bo=plain?ntSan(ed.innerHTML):'';
  if(!t2){m.innerHTML=msg('er',x('e_fill'));return}
  this.disabled=true;m.innerHTML=msg('nt',t('loading'));
  var oid2=$('#nt-org',b)?$('#nt-org',b).value:null;
  var r=await sb.rpc('admin_broadcast',{p_scope:ADM.nsc||'all',p_org:(ADM.nsc==='org'?(oid2||ADM.norg):null),p_audience:ADM.nau||'owner',p_title:t2,p_body:bo});
  this.disabled=false;
  if(r.error){m.innerHTML=msg('er',errText(r.error));return}
  m.innerHTML=msg('ok',x('nt_sent')+(r.data||0));$('#nt-t',b).value='';ed.innerHTML=''}}

/* ---------------- PWA: manifest, service worker, install prompt ---------------- */
X.pwa_t=['تثبيت التطبيق','Install the app'];
X.pwa_d=['ثبّت مساعد الحضور والرواتب على الشاشة الرئيسية وافتحه ملء الشاشة زي أي تطبيق.','Add Mosaed Payroll & Attendance to your home screen and open it full screen like an app.'];
X.pwa_btn=['تثبيت','Install'];
X.pwa_ios=['على iPhone: افتح الموقع في Safari، اضغط زر المشاركة ثم "إضافة إلى الشاشة الرئيسية".','On iPhone: open the site in Safari, tap Share, then "Add to Home Screen".'];
X.pwa_done=['التطبيق مثبت','App installed'];
X.pwa_off=['للتثبيت والإشعارات: افتح الموقع من رابطه على الإنترنت (مش من ملف محلي).','To install: open the site from its web address (not a local file).'];
var PWA={ev:null,on:false};var PLUSI='<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
X.pwa_man=['لو مفيش نافذة تثبيت: من قائمة المتصفح (⋮ أو زر المشاركة) اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".','If no install window appears: from the browser menu (⋮ or Share) choose "Install app" or "Add to Home Screen".'];
function pwaHead(){
 try{var m=document.createElement('link');m.rel='manifest';m.href='manifest.webmanifest';document.head.appendChild(m);
  var t=document.createElement('meta');t.name='theme-color';t.content='#31accc';document.head.appendChild(t);
  var a=document.createElement('link');a.rel='apple-touch-icon';a.href='apple-touch-icon.png';document.head.appendChild(a);
  var mt=document.createElement('meta');mt.name='apple-mobile-web-app-capable';mt.content='yes';document.head.appendChild(mt);
  var ms=document.createElement('meta');ms.name='apple-mobile-web-app-status-bar-style';ms.content='black-translucent';document.head.appendChild(ms)}catch(e){}}
function pwaSW(){
 if(!('serviceWorker' in navigator))return;
 if(location.protocol!=='http:'&&location.protocol!=='https:')return;
 try{navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(function(){})}catch(e){}}
function pwaInstall(){
 var h=document.querySelector('.xt-pwa-h');
 if(!PWA.ev){var m=x(location.protocol==='file:'?'pwa_off':'pwa_man');if(h)h.textContent=m;toast(m);return}
 try{PWA.ev.prompt();PWA.ev.userChoice.then(function(r){if(r&&r.outcome==='accepted')toast(x('pwa_done'));PWA.ev=null}).catch(function(){})}catch(e){toast(x('pwa_man'))}}
function pwaCard(){
 var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 var st=window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches;
 if(st)return '<div class="xt-pwa ok">'+IC2.check+'<span>'+esc(x('pwa_done'))+'</span></div>';
 return '<div class="xt-pwa"><div><b>'+esc(x('pwa_t'))+'</b><small>'+esc(x('pwa_d'))+'</small></div>'+
  '<button type="button" id="pwa-i">'+PLUSI+esc(x('pwa_btn'))+'</button>'+
  '<small class="xt-pwa-h">'+esc(ios?x('pwa_ios'):(PWA.ev?'':(location.protocol==='file:'?x('pwa_off'):x('pwa_man'))))+'</small></div>'}
function pwaBoot(){
 pwaHead();pwaSW();
 window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();PWA.ev=e;
  var c=document.getElementById('pwa-slot');if(c)c.innerHTML=pwaCard();var b=document.getElementById('pwa-i');if(b)b.onclick=pwaInstall});
 var slot=document.getElementById('pwa-slot');if(slot){slot.innerHTML=pwaCard();var b=document.getElementById('pwa-i');if(b)b.onclick=pwaInstall}
 document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('#pwa-i');if(b)pwaInstall()},true)}


/* ---------- floating logo (v5) ---------- */
X.fl_on=['صوت الأيقونة العائمة: شغال (اضغط للإيقاف)','Floating logo sound: on (tap to mute)'];
X.fl_off=['صوت الأيقونة العائمة: مقفول (اضغط للتشغيل)','Floating logo sound: off (tap to turn on)'];
var FLS=[{"in": [[0.0, "sine", 523.2511306011972, 523.2511306011972, 0.5, 0.04], [0.09, "sine", 659.2551138257398, 659.2551138257398, 0.5, 0.04], [0.18, "sine", 783.9908719634985, 783.9908719634985, 0.5, 0.04], [0.27, "sine", 1046.5022612023945, 1046.5022612023945, 0.5, 0.04]], "hop": [[0, "sine", 1318.5102276514797, 1318.5102276514797, 0.35, 0.03]], "out": [[0.0, "sine", 1046.5022612023945, 1046.5022612023945, 0.45, 0.035], [0.09, "sine", 783.9908719634985, 783.9908719634985, 0.45, 0.035], [0.18, "sine", 659.2551138257398, 659.2551138257398, 0.45, 0.035], [0.27, "sine", 523.2511306011972, 523.2511306011972, 0.45, 0.035]]}, {"in": [[0, "noise", 400, 2500, 0.35, 0.09]], "hop": [[0, "sine", 700, 160, 0.09, 0.08]], "out": [[0, "noise", 2500, 300, 0.35, 0.09]]}, {"in": [[0.0, "square", 261.6255653005986, 261.6255653005986, 0.07, 0.018], [0.06, "square", 329.6275569128699, 329.6275569128699, 0.07, 0.018], [0.12, "square", 391.99543598174927, 391.99543598174927, 0.07, 0.018], [0.18, "square", 523.2511306011972, 523.2511306011972, 0.07, 0.018]], "hop": [[0, "square", 783.9908719634985, 783.9908719634985, 0.05, 0.016]], "out": [[0.0, "square", 523.2511306011972, 523.2511306011972, 0.07, 0.018], [0.06, "square", 391.99543598174927, 391.99543598174927, 0.07, 0.018], [0.12, "square", 329.6275569128699, 329.6275569128699, 0.07, 0.018], [0.18, "square", 261.6255653005986, 261.6255653005986, 0.07, 0.018]]}, {"in": [[0.0, "sine", 293.6647679174076, 293.6647679174076, 0.22, 0.06], [0.11, "sine", 369.9944227116344, 369.9944227116344, 0.22, 0.06], [0.22, "sine", 440.0, 440.0, 0.22, 0.06]], "hop": [[0, "triangle", 900, 420, 0.05, 0.08]], "out": [[0.0, "sine", 440.0, 440.0, 0.22, 0.055], [0.11, "sine", 369.9944227116344, 369.9944227116344, 0.22, 0.055], [0.22, "sine", 293.6647679174076, 293.6647679174076, 0.22, 0.055]]}, {"in": [[0, "saw", 150, 700, 0.4, 0.012], [0, "sine", 300, 1400, 0.4, 0.03]], "hop": [[0, "sine", 1568, 1568, 0.12, 0.03], [0.07, "sine", 2093, 2093, 0.15, 0.025]], "out": [[0, "saw", 700, 120, 0.45, 0.012], [0, "sine", 1400, 250, 0.45, 0.03]]}, {"in": [[0, "sine", 300, 900, 0.12, 0.06], [0.1, "sine", 450, 1200, 0.12, 0.06], [0.2, "sine", 350, 1000, 0.14, 0.05]], "hop": [[0, "sine", 400, 1100, 0.1, 0.07]], "out": [[0, "sine", 1100, 350, 0.14, 0.06], [0.12, "sine", 900, 300, 0.16, 0.055]]}, {"in": [[0, "triangle", 150, 520, 0.12, 0.07], [0.12, "triangle", 520, 200, 0.22, 0.07]], "hop": [[0, "triangle", 200, 420, 0.07, 0.07], [0.07, "triangle", 420, 230, 0.1, 0.07]], "out": [[0, "triangle", 300, 600, 0.1, 0.065], [0.1, "triangle", 600, 120, 0.3, 0.07]]}],FL_AP=0,FL_AC=null,FL_ON=true,FL_CUR=FLS[0],FL_DUR=14000,FL_LAND=[1300,1950,3750],FL_EXIT=13400,FL_EL=null,FL_BUSY=false;
function flOn(){try{var v=localStorage.getItem('mp.snd');FL_ON=(v==null?true:v==='1')}catch(e){FL_ON=true}return FL_ON}
function fbToggle(){flOn();FL_ON=!FL_ON;try{localStorage.setItem('mp.snd',FL_ON?'1':'0')}catch(e){}flUnlock()}
function flUnlock(){try{if(!FL_AC)FL_AC=new (window.AudioContext||window.webkitAudioContext)();if(FL_AC.state!=='running')FL_AC.resume()}catch(e){}}
['pointerdown','touchstart','keydown','click'].forEach(function(n){addEventListener(n,flUnlock,{once:true,passive:true})});
function flEv(list,at){list.forEach(function(e){if(!FL_ON||!FL_AC||FL_AC.state!=='running')return;var ac=FL_AC,t0=ac.currentTime+(at||0)+e[0],d=e[4],v=ac.createGain(),o;
 if(e[1]==='noise'){var n=Math.floor(ac.sampleRate*d),bf=ac.createBuffer(1,n,ac.sampleRate),a=bf.getChannelData(0);for(var k=0;k<n;k++)a[k]=Math.random()*2-1;o=ac.createBufferSource();o.buffer=bf;var f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(e[2],t0);f.frequency.exponentialRampToValueAtTime(e[3],t0+d);o.connect(f);f.connect(v)}
 else{o=ac.createOscillator();o.type=e[1]==='saw'?'sawtooth':e[1];o.frequency.setValueAtTime(e[2],t0);if(e[3]!==e[2])o.frequency.exponentialRampToValueAtTime(e[3],t0+d);if(e[1]==='square'||e[1]==='saw'){var lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;o.connect(lp);lp.connect(v)}else o.connect(v)}
 v.gain.setValueAtTime(0.0001,t0);v.gain.exponentialRampToValueAtTime(e[5],t0+Math.min(.03,d/3));v.gain.exponentialRampToValueAtTime(0.0001,t0+d);v.connect(ac.destination);o.start(t0);o.stop(t0+d+.02)})}
function flEase(a){return 1-Math.pow(1-a,3)}function flIn(a){return a*a*a}
var FL_STY=0,FL_LAST=-1,FL_NSTY=12,FL_CI=0,FL_BOP=.92,FL_BF=null,FL_BP=null,FL_BS=false,FL_RA=0;
var FL_COLORS=[
 {f:'linear-gradient(145deg,#fff,#e3f4f9)',fl:'B',b:'linear-gradient(145deg,#3bbbdc,#2488a6)',bl:'A'},
 {f:'linear-gradient(145deg,#3bbbdc,#2488a6)',fl:'W',b:'linear-gradient(145deg,#fff,#e3f4f9)',bl:'B'},
 {f:'linear-gradient(145deg,#ffd07a,#f5a93b)',fl:'T',b:'linear-gradient(145deg,#3bbbdc,#2488a6)',bl:'A'}];
function flLg(k){try{if(k==='A'&&typeof LOGO_A!=='undefined'&&LOGO_A)return LOGO_A;if(k==='B'&&typeof LOGO_B!=='undefined'&&LOGO_B)return LOGO_B;if(typeof ssLg==='function'){var s=ssLg(k);if(s)return s}}catch(e){}return''}
function flBurst(t,w,h){
 if(t<3750||t>4900){if(FL_BF&&FL_BS&&t>4900){FL_BF.style.display='none';FL_BS=false}return}
 if(!FL_BS){FL_BS=true;
  if(!FL_BF){FL_BF=document.createElement('div');FL_BF.style.cssText='position:fixed;z-index:2147483100;pointer-events:none';document.body.appendChild(FL_BF)}
  var fr=FL_EL.getBoundingClientRect();FL_BF.style.left=fr.left+'px';FL_BF.style.top=fr.top+'px';FL_BF.style.width=fr.width+'px';FL_BF.style.height=fr.height+'px';
  FL_BF.style.display='block';FL_BF.innerHTML='';FL_BP=[];
  var cols=['#31accc','#fdbb5a','#ffffff','#2488a6'];
  for(var i=0;i<14;i++){var p=document.createElement('div'),sz=5+Math.random()*5,a=Math.random()*Math.PI*2,d=38+Math.random()*58;
   p.style.cssText='position:absolute;left:50%;top:50%;width:'+sz+'px;height:'+sz+'px;margin:'+(-sz/2)+'px 0 0 '+(-sz/2)+'px;border-radius:'+(i%3?40:50)+'%;background:'+cols[i%4]+';box-shadow:0 2px 6px rgba(0,0,0,.25);will-change:transform,opacity';
   FL_BF.appendChild(p);FL_BP.push({el:p,a:a,d:d,sp:Math.random()*540-270})}}
 var q=Math.min(1,(t-3750)/1050),e=1-Math.pow(1-q,2.4);
 for(var j=0;j<FL_BP.length;j++){var bp=FL_BP[j];
  bp.el.style.transform='translate('+(Math.cos(bp.a)*bp.d*e)+'px,'+(Math.sin(bp.a)*bp.d*e+70*q*q)+'px) rotate('+(bp.sp*q)+'deg) scale('+(1-.45*q)+')';
  bp.el.style.opacity=String(Math.max(0,1-q*1.05))}}
function flPose(t){var x=0,y=0,sx=1,sy=1,o=1,ry=0,rx=0,rz=0,W=Math.max(320,window.innerWidth||360),st=FL_STY;
 function hop(t0,h,d){var a=(t-t0)/d;if(a>=0&&a<=1){y-=4*h*a*(1-a)*-1*-1;var sq=Math.sin(a*Math.PI);sy=1+.08*sq;sx=1-.06*sq}else if(a>1&&a<1.25){var k=Math.sin((a-1)/.25*Math.PI);sy=1-.12*k;sx=1+.1*k}}
 function hopy(t0,h,d){var a=(t-t0)/d;if(a>=0&&a<=1){y=-4*h*a*(1-a);var sq=Math.sin(a*Math.PI);sy=1+.08*sq;sx=1-.06*sq}else if(a>1&&a<1.25){var k=Math.sin((a-1)/.25*Math.PI);sy=1-.12*k;sx=1+.1*k}}
 if(t<0||t>=FL_DUR)return {ry:0,rx:0,rz:0,x:0,y:0,sx:1,sy:1,o:0};
 var inA=t<600,mid=t>=600&&t<FL_EXIT,outA=t>=FL_EXIT;
 if(st===0){
  if(inA){var a=flEase(t/600);x=-70*(1-a);o=Math.min(1,t/200);ry=-80*(1-a)}
  else if(mid){hopy(800,30,500);var y1=y;y=0;hopy(1500,24,450);y+=y1;var y2=y;y=0;hopy(3300,18,450);y+=y2;
   if(t>=800&&t<1300)ry=180*flEase((t-800)/500);else if(t>=1300&&t<1500)ry=180;else if(t>=1500&&t<1950)ry=180+180*flEase((t-1500)/450);else if(t>=1950)ry=360;
   if(t>=1950&&t<3300)y+=-4*Math.sin((t-1950)/1350*Math.PI*2);
   if(t>=3300&&t<3750){rx=-8*Math.sin((t-3300)/450*Math.PI)}
   if(t>=3750)y+=-3*Math.sin((t-3750)/1500*Math.PI*2)}
  else{var b=flIn((t-FL_EXIT)/600);x=-70*b;o=1-b*.6;ry=70*b}
 }else if(st===1){ /* fly across the screen */
  if(inA){var a=flEase(t/600);x=-90*(1-a);o=Math.min(1,t/200);rz=-20*(1-a)}
  else if(mid){var span=W-84,p=0;if(t<3800)p=0;else if(t<8000)p=flEase((t-3800)/4200);else if(t<12600)p=1-flEase((t-8000)/4600);else p=0;
   x=span*p;y=-26*Math.sin(Math.PI*p)*0+(-10*Math.sin(t/260))*(p>0&&p<1?1:0)+(p>0&&p<1?-30*Math.sin(Math.PI*p):0);rz=(p>0&&p<1?-8*Math.sin(t/260):0);
   if(t>=800&&t<1300)ry=360*flEase((t-800)/500);
   y+=(function(){var a=(t-1300)/300;return a>=0&&a<=1?-22*4*a*(1-a):0})()+(function(){var a=(t-1950)/300;return a>=0&&a<=1?-22*4*a*(1-a):0})()+(function(){var a=(t-3750)/300;return a>=0&&a<=1?-22*4*a*(1-a):0})()}
  else{var b=flIn((t-FL_EXIT)/600);x=-90*b;o=1-b*.6;rz=-20*b}
 }else if(st===2){ /* bounce */
  if(inA){var a=t/600;o=Math.min(1,t/200);y=-300*(1-flEase(a))*0}
  if(inA){o=Math.min(1,t/150);var q=t/600;y=-120*(1-q*q);sy=1+.1*(1-q);x=0}
  else if(mid){var u=t-600;hopy(800,60,500);var y1=y;y=0;hopy(1500,46,450);y+=y1;var y2=y;y=0;hopy(3300,40,450);y+=y2;
   if(t>=3750){var q=((t-3750)%900)/900;var h=46*(1-Math.min(.6,(t-3750)/16000));y=-4*h*q*(1-q);var k=Math.sin(q*Math.PI);sy=1+.1*k;sx=1-.07*k;if(q<.08||q>.92){sy=.86;sx=1.1}}}
  else{var b=flIn((t-FL_EXIT)/600);y=-150*b;o=1-b}
 }else if(st===3){ /* spin (flat, on z axis) with pops */
  if(inA){var a=flEase(t/600);o=Math.min(1,t/200);sx=sy=.2+.8*a;rz=-360*(1-a)}
  else if(mid){hopy(800,26,500);var y1=y;y=0;hopy(1500,22,450);y+=y1;var y2=y;y=0;hopy(3300,18,450);y+=y2;
   if(t>=800&&t<1300)rz=360*flEase((t-800)/500);else if(t>=1500&&t<1950)rz=-360*flEase((t-1500)/450);else if(t>=3300&&t<3750)rz=360*flEase((t-3300)/450);
   if(t>=3750&&t<12300){var c=(t-3750)%3000;if(c<700)rz=360*flEase(c/700)}
   if(t>=3750)y+=-3*Math.sin((t-3750)/1500*Math.PI*2)}
  else{var b=flIn((t-FL_EXIT)/600);o=1-b;sx=sy=1-.8*b;rz=360*b}
 }else if(st===4){ /* wave / wiggle */
  if(inA){var a=flEase(t/600);o=Math.min(1,t/200);y=60*(1-a);sy=.7+.3*a}
  else if(mid){hopy(800,22,500);var y1=y;y=0;hopy(1500,16,450);y+=y1;var y2=y;y=0;hopy(3300,14,450);y+=y2;
   var d=function(t0,dur,amp,n){var a=(t-t0)/dur;return a>=0&&a<=1?amp*Math.sin(a*Math.PI*2*n)*(1-a):0};
   rz=d(1300,650,22,2)+d(2000,700,20,2.5)+d(3750,1400,24,3)+d(6500,1400,22,3)+d(9500,1400,22,3);
   if(t>=3750)y+=-3*Math.sin((t-3750)/1500*Math.PI*2)}
  else{var b=flIn((t-FL_EXIT)/600);y=60*b;o=1-b;sy=1-.3*b}
 }else if(st===5){ /* peek from the edge */
  var H=-38;
  if(inA){var a=flEase(t/600);x=-70*(1-a)+H*a;o=Math.min(1,t/200);rz=-16*a}
  else if(mid){var pk=0;if(t<1300)pk=0;else if(t<2400)pk=flEase((t-1300)/600>1?1:(t-1300)/600);else pk=0;
   var peek=function(t0,dur){var a=(t-t0)/dur;return a>=0&&a<=1?Math.sin(a*Math.PI):0};
   var p=Math.max(peek(1300,900),peek(1950,900)*.8,peek(3750,1200),peek(6500,1500),peek(9500,1500));
   x=H+(-H)*p;rz=-16*(1-p)+8*Math.sin(t/200)*p;y=-4*Math.sin(t/500)*p;
   if(p>.5){sy=1+.05*Math.sin(t/90)}}
  else{var b=flIn((t-FL_EXIT)/600);x=H-60*b;o=1-b;rz=-16}
 }
 else if(st===6){ /* zigzag */
  var env=function(){return t<3750?0:t>12400?0:Math.min(1,(t-3750)/900,(12400-t)/900)};
  if(inA){var a=flEase(t/600);x=-70*(1-a);o=Math.min(1,t/200)}
  else if(mid){hopy(800,26,500);var y1=y;y=0;hopy(1500,20,450);y+=y1;var y2=y;y=0;hopy(3300,16,450);y+=y2;
   var e=env(),w=Math.abs(((t-3750)%2400)/2400*2-1),tri=1-w;x=(Math.min(W,700)-120)*.55*tri*e;y+=-110*Math.sin(Math.PI*Math.max(0,Math.min(1,(t-3750)/8650)))*e*0+(-90*Math.sin(Math.PI*Math.max(0,Math.min(1,(t-3750)/8650)))*(e>0?1:0));rz=(tri>0&&e>0?(((t-3750)%2400)<1200?14:-14)*e:0)}
  else{var b=flIn((t-FL_EXIT)/600);x=-70*b;o=1-b*.6}
 }else if(st===7){ /* slow float */
  if(inA){var a=flEase(t/600);o=Math.min(1,t/450);y=24*(1-a)}
  else if(mid){hopy(1300,10,400);var y1=y;y=0;hopy(1950,8,350);y+=y1;var y2=y;y=0;hopy(3750,8,400);y+=y2;
   var f=Math.min(1,Math.max(0,(t-3750)/1200));y+=-16*Math.sin(t/480)*f;x=12*Math.sin(t/900)*f;rz=5*Math.sin(t/700)*f;o=.92+.08*Math.sin(t/500)}
  else{var b=flIn((t-FL_EXIT)/600);y=-30*b;o=1-b}
 }else if(st===8){ /* shake */
  var bs=function(t0,d,A){var a=(t-t0)/d;return a>=0&&a<=1?A*Math.sin(a*Math.PI*10)*(1-a):0};
  if(inA){var a=flEase(t/600);o=Math.min(1,t/200);x=-60*(1-a)}
  else if(mid){hopy(1300,14,400);var y1=y;y=0;hopy(1950,12,350);y+=y1;
   var sh=bs(1300,600,1)+bs(2000,600,1)+bs(3750,800,1)+bs(6500,800,1)+bs(9500,800,1);x=7*sh;rz=12*sh}
  else{var b=flIn((t-FL_EXIT)/600);x=-70*b;o=1-b*.6;rz=-10*b}
 }else if(st===9){ /* flip */
  if(inA){var a=flEase(t/600);o=Math.min(1,t/200);rx=-90*(1-a)}
  else if(mid){hopy(800,26,500);var y1=y;y=0;hopy(1500,20,450);y+=y1;var y2=y;y=0;hopy(3300,16,450);y+=y2;
   if(t>=800&&t<1300)rx=360*flEase((t-800)/500);else if(t>=1500&&t<1950)rx=-360*flEase((t-1500)/450);else if(t>=3750&&t<12300){var c=(t-3750)%3000;if(c<700)ry=360*flEase(c/700);else if(c>=1500&&c<2200)rx=360*flEase((c-1500)/700)}}
  else{var b=flIn((t-FL_EXIT)/600);o=1-b;rx=90*b}
 }else if(st===11){ /* burst into pieces, vanish, then come back */
  if(inA){var a=flEase(t/600);o=Math.min(1,t/150);sx=sy=.3+.7*a;rz=-360*(1-a)}
  else if(t<3750){y=-4*Math.sin(t/480);rz=4*Math.sin(t/700)}
  else if(t<12000){o=0}
  else if(mid){var a2=flEase(Math.min(1,(t-12000)/700));o=a2;sx=sy=.4+.6*a2;rz=180*(1-a2);y=-5*Math.sin(t/450)*a2}
  else{var b=flIn((t-FL_EXIT)/600);o=1-b;sx=sy=1-.7*b;rz=-14*b}
 }else{ /* pop-in with sparkle */
  var el=function(a){return a>=1?1:1-Math.pow(1-a,3)*Math.cos(a*Math.PI*3)};
  if(inA){var a=t/600;o=Math.min(1,t/120);sx=sy=Math.max(.01,.2+.8*el(a))}
  else if(mid){var pop=function(t0){var a=(t-t0)/400;return a>=0&&a<=1?.28*Math.sin(a*Math.PI):0};var P=pop(1300)+pop(1950)+pop(3750)+pop(6500)+pop(9500);sx=sy=1+P;y=-3*Math.sin(t/500)*(t>3750?1:0)}
  else{var b=flIn((t-FL_EXIT)/600);o=1-b;sx=sy=1-.85*b}
 }
 return {ry:ry,rx:rx,rz:rz,x:x,y:y,sx:sx,sy:sy,o:Math.max(0,o)}}
function flApply(t){if(!FL_EL)return;var p=flPose(t);FL_EL.style.opacity=String(Math.max(0.62,(t<0||t>=FL_DUR)?0:p.o*FL_BOP));if(FL_STY===11)flBurst(t);FL_EL.style.transform='perspective(420px) translate('+p.x+'px,'+p.y+'px) rotateY('+p.ry+'deg) rotateX('+p.rx+'deg) rotateZ('+p.rz+'deg) scale('+p.sx+','+p.sy+')';FL_EL.classList.toggle('xm-spk',FL_STY===10&&t>250&&t<2600);FL_EL.style.setProperty('--sh',(((p.ry%360)+360)%360/360*140-20)+'%')}
function flMake(){if(FL_EL)return;var st=document.createElement('style');st.textContent=".xt-fl{position:fixed;left:14px;bottom:84px;z-index:2147483100;position:fixed;width:var(--fls,46px);height:var(--fls,46px);opacity:0;pointer-events:none;will-change:transform;transform-style:preserve-3d}\n.xt-fl .f,.xt-fl .b,.xt-fl .e{position:absolute;inset:0;border-radius:16px}\n.xt-fl .f,.xt-fl .b{display:grid;place-items:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden}\n.xt-fl .f{background:linear-gradient(145deg,#fff,#e3f4f9);box-shadow:0 2px 0 #fff inset,0 -3px 6px rgba(49,172,204,.25) inset;transform:translateZ(4px)}\n.xt-fl .b{background:linear-gradient(145deg,#3bbbdc,#2488a6);box-shadow:0 1px 0 rgba(255,255,255,.22) inset,0 -3px 6px rgba(0,0,0,.14) inset;transform:rotateY(180deg) translateZ(4px)}\n.xt-fl .e{background:#7fc6d9;transform:translateZ(0);box-shadow:0 10px 16px rgba(30,86,104,.32)}\n.xt-fl img{width:calc(var(--fls,46px)*.65);height:auto;display:block}\n.xt-fl .f::after{content:\"\";position:absolute;inset:0;background:linear-gradient(115deg,transparent calc(var(--sh,0%) - 14%),rgba(255,255,255,.8) var(--sh,0%),transparent calc(var(--sh,0%) + 14%))}\n.xt-fl .b::after{content:\"\";position:absolute;inset:0;background:linear-gradient(115deg,transparent calc(var(--sh,0%) - 14%),rgba(255,255,255,.38) var(--sh,0%),transparent calc(var(--sh,0%) + 14%))}\n";document.head.appendChild(st);
 var d=document.createElement('div');d.className='xt-fl';d.setAttribute('aria-hidden','true');d.innerHTML='<div class="e"></div><div class="f"><img alt=""></div><div class="b"><img alt=""></div>';
 d.querySelector('.f img').src=LOGO_B;d.querySelector('.b img').src=LOGO_A;d.querySelector('.f img').width=46;d.querySelector('.f img').height=46;d.querySelector('.b img').width=46;d.querySelector('.b img').height=46;document.body.appendChild(d);FL_EL=d}
function flPlay(forceSt){if(FL_BUSY||document.visibilityState==='hidden')return;flMake();FL_BUSY=true;flOn();
 var reduce=false;try{reduce=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
 if(reduce){FL_EL.style.opacity=1;FL_EL.style.transform='none';setTimeout(function(){FL_EL.style.opacity=0;FL_BUSY=false},14000);return}
 FL_CUR=FLS[FL_AP++%FLS.length];var ns=(typeof forceSt==='number')?forceSt:Math.floor(Math.random()*(FL_NSTY-1));if(typeof forceSt!=='number'&&ns>=FL_LAST)ns++;FL_STY=FL_LAST=ns;var lead=.05,t0=performance.now()+lead*1000;
 try{document.documentElement.style.setProperty('--fls',(matchMedia('(max-width:600px)').matches?'36px':'46px'))}catch(e){}
 try{var cc=FL_COLORS[FL_CI++%FL_COLORS.length],qf=FL_EL.querySelector('.f'),qb=FL_EL.querySelector('.b');
  qf.style.background=cc.f;qf.querySelector('img').src=flLg(cc.fl);qb.style.background=cc.b;qb.querySelector('img').src=flLg(cc.bl)}catch(e){}
 FL_BS=false;if(FL_BF)FL_BF.style.display='none';
 flEv(FL_CUR['in'],lead);FL_LAND.forEach(function(l){flEv(FL_CUR.hop,lead+l/1000)});flEv(FL_CUR.out,lead+FL_EXIT/1000);
 (function f(){var t=performance.now()-t0;flApply(t);if(t<FL_DUR)FL_RA=requestAnimationFrame(f);else{flApply(FL_DUR);FL_BUSY=false}})()}
function flBoot(){setTimeout(function loop(){flPlay();setTimeout(loop,22000)},8000)}

/* ---------- background refresh (no page reload) ---------- */
var BG_LAST=Date.now(),BG_N=0;
['pointerdown','keydown','touchstart','scroll'].forEach(function(n){addEventListener(n,function(){BG_LAST=Date.now()},{passive:true,capture:true})});
function bgIdle(){ // nothing is open or half-typed
 var ae=document.activeElement;if(ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))return false;
 if(typeof ov!=='undefined'&&ov&&!ov.hidden)return false;
 var ins=document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]),textarea');
 for(var i=0;i<ins.length;i++){if(ins[i].offsetParent!==null&&ins[i].value&&ins[i].id!=='mo')return false}
 return true}
async function bgTick(){
 if(document.visibilityState==='hidden'||!sb)return;
 BG_N++;if(Date.now()-BG_LAST>180000&&BG_N%4!==0)return; // idle for 3 min: every 2 minutes instead of 30 s
 try{await loadNotif()}catch(e){}
 try{
  if(typeof ADM!=='undefined'&&typeof gate!=='undefined'&&!gate.hidden&&ADM.st){
   var r=await sb.rpc('admin_stats');if(!r.error&&r.data){var old=JSON.stringify(ADM.st);ADM.st=r.data;
    if(JSON.stringify(ADM.st)!==old&&bgIdle()&&(ADM.tab==='ov'||ADM.tab==='rq'||ADM.tab==='cl'||ADM.tab==='py'))admRender()}}
  else if(ORG){await loadPlan();await loadJR();await loadAnn();await refreshAuto()}
 }catch(e){}}
function bgBoot(){setInterval(bgTick,30000);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){BG_LAST=Date.now();bgTick()}})}

try{window.__flPlay=flPlay;window.__flReset=function(){FL_BUSY=false;if(FL_RA)cancelAnimationFrame(FL_RA)};window.__flInfo=function(){return{sty:FL_STY,ci:FL_CI,busy:FL_BUSY}}}catch(e){}

/* ---------- management team (owner screen) ---------- */
function LL(a,e){return (lang()==='en')?e:a}
var PERMS=[['att','الحضور والانصراف','Attendance'],['join','طلبات الانضمام','Join requests'],['emp','الموظفون','Employees'],['bon','المكافآت','Bonuses'],['adv','السلف','Advances'],['rep','التقارير','Reports'],['set','الإعدادات','Settings'],['pay','الرواتب (حساسة)','Payroll (sensitive)']];
function myPerm(k){if(!ORG)return false;if(ORG.role==='owner'||ORG.role==='manager')return true;if(ORG.role!=='assistant'||ORG.suspended)return false;return !!(ORG.perms&&ORG.perms[k])}
function teamCard(){return '';return '<div class="gt-c"><button type="button" class="gt-big alt" id="xp-team">'+IC2.users+esc(LL('فريق الإدارة','Management team'))+'</button></div>'}
document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('#xp-team');if(t)openTeam()});
function tmTag(c,t){return '<span class="xt-tag '+c+'">'+esc(t)+'</span>'}
function tmHost(){var h=document.getElementById('xa-team');return(h&&ov.hidden)?h:$('#ov-b',ov)}
window.__teamSync=async function(){try{if(!ORG)return;var r=await sb.rpc('team_list',{p_org:ORG.id});if(r.error)return;var D=r.data||{},fkr=await sb.rpc('team_facilities',{p_org:ORG.id}),FK={};((fkr&&!fkr.error&&fkr.data)||[]).forEach(function(z){FK[z.user_id]=z.facility_key});localStorage.setItem('attapp:team.v1',JSON.stringify({at:Date.now(),members:(D.members||[]).map(function(m){return {id:m.user_id,name:m.name||m.email||'',role:m.role,key:FK[m.user_id]||null}})}))}catch(e){}};
async function openTeam(){
 var _in=ov.hidden&&document.getElementById('xa-team');if(_in)_in.innerHTML=skel(3);else ovOpen(LL('فريق الإدارة','Management team'),skel(3));
 var r=await sb.rpc('team_list',{p_org:ORG.id});if(r.error){tmHost().innerHTML=msg('er',errText(r.error));return}
 var D=r.data||{},M=D.members||[],C=D.candidates||[],G=D.log||[]; try{var fkr=await sb.rpc('team_facilities',{p_org:ORG.id});var FK={};((fkr&&!fkr.error&&fkr.data)||[]).forEach(function(z){FK[z.user_id]=z.facility_key});try{localStorage.setItem('attapp:team.v1',JSON.stringify({at:Date.now(),members:(D.members||[]).map(function(m){return {id:m.user_id,name:m.name||m.email||'',role:m.role,key:FK[m.user_id]||null}})}))}catch(e2){}}catch(e2){}
 function sw(id,k,on){var p=PERMS.filter(function(a){return a[0]===k})[0];return '<label class="tm-sw'+(k==='pay'?' warn':'')+'"><input type="checkbox" data-k="'+k+'"'+(on?' checked':'')+'><span>'+esc(LL(p[1],p[2]))+'</span></label>'}
 function facOpts(m){var L=(cfg().clinics||[]),cur=m.facility_key||'',o='<option value="">'+esc(LL('بدون','None'))+'</option>';for(var q=0;q<L.length;q++){var k=L[q].key||('c'+(L[q].id||(q+1)));o+='<option value="'+esc(k)+'"'+(k===cur?' selected':'')+'>'+esc(L[q].name)+'</option>'}return o}
 var h='<style>.tm-c{background:#fff;border-radius:16px;padding:14px;margin:10px 0;box-shadow:0 6px 18px rgba(30,86,104,.08)}.tm-h{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}.tm-h b{font-size:15px}.tm-sw{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid #e6eef1;font-size:14px}.tm-sw.warn span{color:#b4361f;font-weight:700}.tm-sw input{width:20px;height:20px;accent-color:#31accc}.tm-a{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.tm-a button{flex:1 1 90px;min-height:40px;border-radius:12px;border:0;font:600 13px Alexandria,sans-serif;background:#31accc;color:#fff}.tm-a button.alt{background:#e3f4f9;color:#1e5668}.tm-a button.bad{background:#fbe9e7;color:#b4361f}.tm-n{font-size:12px;opacity:.75;margin-top:6px;line-height:1.7}.tm-log{font-size:12px;line-height:1.9}</style>'+
  '<p class="gt-hint">'+esc(LL('اختر من موظفيك المرتبطين بحسابات مساعدا يساعدك في الإدارة، وحدد صلاحياته بمفاتيح. المالك وحده يغير الباقة والدفع والفريق.','Pick one of your linked employees as an assistant and set what they can do. Only the owner changes the plan, payment and the team.'))+'</p>'+
  '<div class="tm-c"><div class="tm-h"><b>'+esc(LL('إضافة مدير أو مساعد بالإيميل','Add a manager or assistant by email'))+'</b></div><div class="tm-n">'+esc(LL('اكتب الإيميل المسجل للشخص في النظام بالضبط. تقدر تضيف أكتر من شخص، واحد بعد الآخر.','Type the exact email the person registered with. You can add several people, one after another.'))+'</div><input id="tm-em" type="email" dir="ltr" autocomplete="off" placeholder="name@example.com" style="width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;border:1.5px solid #b9dbe6;border-radius:12px;font:inherit;font-size:16px;margin-top:8px">'+
  '<div class="tm-a" id="tm-role"><button type="button" data-r="assistant">'+esc(LL('مساعد','Assistant'))+'</button><button type="button" class="alt" data-r="manager">'+esc(LL('مدير','Manager'))+'</button></div>'+
  '<div id="tm-pp"><label class="tm-sw" style="border-top:0"><input type="checkbox" id="tm-all"><span><b>'+esc(LL('كل الصلاحيات','All permissions'))+'</b></span></label>'+PERMS.map(function(p){return '<label class="tm-sw'+(p[0]==='pay'?' warn':'')+'"><input type="checkbox" data-n="'+p[0]+'"><span>'+esc(LL(p[1],p[2]))+'</span></label>'}).join('')+'</div>'+
  '<div class="tm-n" id="tm-rn"></div><div class="tm-a"><button id="tm-add" type="button">'+esc(LL('إضافة','Add'))+'</button></div><div id="tm-am"></div></div>'+
  '<h3>'+esc(LL('المديرون والمساعدون','Managers and assistants'))+'</h3>';
 h+=M.length?M.map(function(m,i){return '<div class="tm-c" data-m="'+i+'"><div class="tm-h"><b>'+esc(m.name||m.email)+'</b>'+(m.role==='manager'?tmTag('ok',LL('مدير','Manager')):'')+(m.suspended?tmTag('bad',LL('معلّق','Suspended')):tmTag('ok',LL('نشط','Active')))+'</div><div class="tm-n" dir="ltr" style="margin:0 0 6px">'+esc(m.email||'')+'</div>'+'<div class="tm-n" style="margin:8px 0 4px">'+esc(LL('المنشأة','Facility'))+'</div><select data-fk="'+i+'" style="width:100%;box-sizing:border-box;min-height:42px;padding:8px 10px;border:1.5px solid #b9dbe6;border-radius:12px;font:inherit;font-size:15px;background:#fff;margin:0 0 8px">'+facOpts(m)+'</select>'+(m.role==='manager'?'<div class="tm-n">'+esc(LL('مدير: كل الصلاحيات بما فيها الرواتب. لتغيير ذلك أزله وأضفه كمساعد.','Manager: all permissions including payroll. To change that, remove and re-add as an assistant.'))+'</div>':PERMS.map(function(p){return sw(i,p[0],m.perms&&m.perms[p[0]])}).join('')+
   (m.role==='manager'?'':'<div class="tm-n">'+esc(LL('الرواتب مقفولة إلا لو فتحتها. التغيير يسري فورا.','Payroll stays locked unless you turn it on. Changes apply at once.'))+'</div>'))+
   '<div class="tm-a">'+(m.role==='manager'?'':'<button data-save="'+i+'">'+esc(LL('حفظ الصلاحيات','Save'))+'</button>')+'<button class="alt" data-st="'+i+'|'+(m.suspended?'activate':'suspend')+'">'+esc(m.suspended?LL('تفعيل','Activate'):LL('تعليق','Suspend'))+'</button><button class="bad" data-st="'+i+'|remove">'+esc(LL('إزالة','Remove'))+'</button></div></div>'}).join(''):'<div class="tm-n">'+esc(LL('لا يوجد مساعدون بعد.','No assistants yet.'))+'</div>';
 h+='<h3>'+esc(LL('حسابات الموظفين','Employee accounts'))+'</h3>';
 h+=C.length?C.map(function(c,i){var sus=c.status==='S';return '<div class="tm-c"><div class="tm-h"><b>'+esc(c.name)+'</b>'+(sus?tmTag('bad',LL('معلّق','Suspended')):tmTag('ok',LL('نشط','Active')))+'</div><div class="tm-n" dir="ltr">'+esc(c.email||'')+'</div><div class="tm-a">'+
   '<button data-mk="'+i+'">'+esc(LL('اجعله مساعدا','Make assistant'))+'</button><button class="alt" data-cs="'+i+'|'+(sus?'activate':'suspend')+'">'+esc(sus?LL('تفعيل','Activate'):LL('تعليق','Suspend'))+'</button><button class="bad" data-cs="'+i+'|remove">'+esc(LL('إزالة من المنشأة','Remove'))+'</button></div></div>'}).join(''):'<div class="tm-n">'+esc(LL('لا توجد حسابات موظفين مرتبطة.','No linked employee accounts.'))+'</div>';
 h+='<h3>'+esc(LL('سجل التغييرات','Change log'))+'</h3><div class="tm-c tm-log">'+(G.length?G.map(function(g){return esc(new Date(g.at).toLocaleString(lang()==='en'?'en-GB':'ar-EG'))+' · '+esc(g.action)}).join('<br>'):esc(LL('لا يوجد.','Empty.')))+'</div><div id="tm-m"></div>';
 tmHost().innerHTML=h;
var ROLE='assistant',HH=tmHost();
 function rnote(){var m=ROLE==='manager';HH.querySelector('#tm-pp').style.display=m?'none':'';HH.querySelector('#tm-rn').textContent=m?LL('المدير يحصل على كل الصلاحيات بما فيها الرواتب وكل مبالغها. المالك وحده يبقى المتحكم في الباقة والدفع والفريق.','A manager gets every permission including payroll and all salary amounts. Only the owner keeps control of the plan, payment and team.'):LL('المساعد يحصل فقط على ما تفعّله له. الرواتب مقفولة إلا لو فعّلتها.','An assistant only gets what you turn on. Payroll stays locked unless you enable it.');
  [].forEach.call(HH.querySelectorAll('#tm-role button'),function(x2){x2.className=x2.getAttribute('data-r')===ROLE?'':'alt'})}
 [].forEach.call(HH.querySelectorAll('#tm-role button'),function(x2){x2.onclick=function(){ROLE=x2.getAttribute('data-r');rnote()}});
 var al=HH.querySelector('#tm-all');al.onchange=function(){[].forEach.call(HH.querySelectorAll('#tm-pp input[data-n]'),function(i){i.checked=al.checked})};
 [].forEach.call(HH.querySelectorAll('#tm-pp input[data-n]'),function(i){i.onchange=function(){var all=[].every.call(HH.querySelectorAll('#tm-pp input[data-n]'),function(q){return q.checked});al.checked=all}});
 rnote();
 var ab=HH.querySelector('#tm-add');if(ab)ab.onclick=async function(){var em=HH.querySelector('#tm-em').value.trim(),mm=HH.querySelector('#tm-am'),pp={};
  [].forEach.call(HH.querySelectorAll('#tm-pp input[data-n]'),function(i){pp[i.getAttribute('data-n')]=i.checked});
  if(!em){mm.innerHTML=msg('er',LL('اكتب الإيميل أولاً.','Enter an email first.'));return}
  if(ROLE==='manager'||pp.pay){if(!confirm(ROLE==='manager'?LL('المدير يرى كل مبالغ الرواتب ويملك كل الصلاحيات. تأكيد إضافته كمدير؟','A manager sees all salary amounts and has every permission. Add as manager?'):LL('الرواتب حساسة: هذا المساعد سيرى كل مبالغ الرواتب. تفعيل؟','Payroll is sensitive: this assistant will see all salary amounts. Turn it on?')))return}
  ab.disabled=true;var rr=await sb.rpc('team_add_by_email',{p_org:ORG.id,p_email:em,p_role:ROLE,p_perms:pp});ab.disabled=false;
  if(rr.error){var e0=String(rr.error.message||'');mm.innerHTML=msg('er',/could not find|schema cache|does not exist/i.test(e0)?LL('الميزة تحتاج تشغيل ملف supabase-v7-3.sql مرة واحدة في Supabase.','This needs supabase-v7-3.sql run once in Supabase.'):errText(rr.error));return}
  var st=(rr.data||{}).status;
  if(st==='added'){var rl=(rr.data||{}).role==='manager'?LL('مدير','manager'):LL('مساعد','assistant'),nm=(rr.data||{}).name||em;
   var sub=LL('تم تعيينك في '+(ORG.name||'المنشأة'),'You were added to '+(ORG.name||'the facility')),bd=LL('تم تعيينك '+rl+' في "'+(ORG.name||'المنشأة')+'" على تطبيق مساعد الحضور والرواتب.\nسجّل الدخول بنفس هذا الإيميل من الرابط: '+recUrl(),'You were added as '+rl+' of "'+(ORG.name||'the facility')+'" on the Mosaed Payroll & Attendance app.\nSign in with this same email: '+recUrl());
   var ml='mailto:'+encodeURIComponent(em)+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(bd);
   toast(LL('تمت إضافة '+rl,'Added as '+rl));
   await openTeam();var m2=tmHost().querySelector('#tm-am');if(m2)m2.innerHTML=msg('ok',LL('تمت إضافة '+nm+' كـ'+rl+'. وصله إشعار داخل التطبيق.','Added '+nm+' as '+rl+'. They got an in-app notification.'))+'<div class="tm-a"><a class="tm-mail" href="'+ml+'" style="flex:1 1 100%;text-align:center;text-decoration:none;min-height:40px;line-height:40px;border-radius:12px;background:#e3f4f9;color:#1e5668;font:600 13px Alexandria,sans-serif">'+esc(LL('أرسل له إشعارًا بالإيميل من بريدك','Email them a notice from your mail app'))+'</a></div>';return}
  mm.innerHTML=msg(st==='already'?'nt':'er',{not_found:LL('لا يوجد حساب مسجل بهذا الإيميل. اطلب منه إنشاء حساب في التطبيق أولاً ثم أعد المحاولة.','No account is registered with this email. Ask them to sign up in the app first.'),already:LL('هذا الشخص موجود بالفعل في فريقك.','This person is already on your team.'),self:LL('هذا إيميلك أنت.','That is your own email.'),bad_email:LL('صيغة الإيميل غير صحيحة.','The email format is invalid.'),bad_role:LL('الدور غير صحيح.','Invalid role.')}[st]||LL('تعذر التنفيذ.','Could not complete.'))};
 [].forEach.call(tmHost().querySelectorAll('[data-fk]'),function(sl){sl.onchange=async function(){var i9=+sl.getAttribute('data-fk'),v9=sl.value,rr9=await sb.rpc('team_set_facility',{p_org:ORG.id,p_user:M[i9].user_id,p_key:v9});if(rr9.error){var e9=String(rr9.error.message||'');tmHost().querySelector('#tm-m').innerHTML=msg('er',/does not exist|schema cache|function|permission/i.test(e9)?LL('ربط المنشأة محتاج تحديث السيرفر (SQL) الأول.','Facility linking needs the server SQL update first.'):errText(rr9.error));return}toast(LL('تم','Done'));if(window.__teamSync)window.__teamSync();openTeam()}});
 function perms(card){var o={};[].forEach.call(card.querySelectorAll('input[data-k]'),function(i){o[i.getAttribute('data-k')]=i.checked});return o}
 async function call(fn,args,ok){var rr=await sb.rpc(fn,args);if(rr.error){tmHost().querySelector('#tm-m').innerHTML=msg('er',errText(rr.error));return}toast(ok);openTeam()}
 [].forEach.call(tmHost().querySelectorAll('[data-save]'),function(b){b.onclick=function(){var i=+b.getAttribute('data-save'),card=b.closest('.tm-c'),p=perms(card);
   if(p.pay&&!(M[i].perms&&M[i].perms.pay)&&!confirm(LL('الرواتب حساسة: هذا المساعد سيرى كل مبالغ الرواتب. تفعيل؟','Payroll is sensitive: this assistant will see all salary amounts. Turn it on?')))return;
   call('team_set',{p_org:ORG.id,p_user:M[i].user_id,p_perms:p,p_remove:false},LL('تم الحفظ','Saved'))}});
 [].forEach.call(tmHost().querySelectorAll('[data-st]'),function(b){b.onclick=function(){var a=b.getAttribute('data-st').split('|'),i=+a[0];
   if(a[1]==='remove'&&!confirm(LL('إزالة هذا المساعد من المنشأة؟','Remove this assistant from the facility?')))return;
   call('team_member_state',{p_org:ORG.id,p_user:M[i].user_id,p_action:a[1]},LL('تم','Done'))}});
 [].forEach.call(tmHost().querySelectorAll('[data-mk]'),function(b){b.onclick=function(){var c=C[+b.getAttribute('data-mk')];
   call('team_set',{p_org:ORG.id,p_user:c.user_id,p_perms:{},p_remove:false},LL('تم التعيين: فعّل الصلاحيات التي تريدها','Assistant added: turn on the permissions you want'))}});
 [].forEach.call(tmHost().querySelectorAll('[data-cs]'),function(b){b.onclick=function(){var a=b.getAttribute('data-cs').split('|'),c=C[+a[0]];
   if(a[1]==='remove'&&!confirm(LL('إزالة حساب هذا الموظف من المنشأة؟ تبقى بياناته ورواتبه.','Remove this employee account from the facility? Data and payroll stay.')))return;
   call('team_member_state',{p_org:ORG.id,p_user:c.user_id,p_action:a[1]},LL('تم','Done'))}})
}
function anyPerm(){if(!ORG||!ORG.perms)return false;for(var k in ORG.perms){if(ORG.perms[k]===true)return true}return false}

/* ---------- gen45: right-side quick-nav sidebar + permission tabs ---------- */
var SB={open:false,el:null,hd:null,ov:null,tm:0};
var SB_IC={dash:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',att:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M9 15l2 2 4-4"/>',pay:'<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="3"/><path d="M6 9v7M18 9v7"/>',fin:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',adv:'<path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/>',acct:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M17 8v6M14 11h6"/>',emp:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .6 3.3 2.3 3.5 5"/>',rep:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',ov:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',cl:'<path d="M4 21V5l8-2v18M12 8l8 2v11M3 21h18M8 9h1M8 13h1M16 14h1M16 18h1"/>',pl:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',py:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',rq:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',an:'<path d="M4 10v4h3l7 4V6L7 10zM17 9a4 4 0 0 1 0 6"/>',nt:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',sh:'<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/>'};
function sbIc(k){return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(SB_IC[k]||SB_IC.dash)+'</svg>'}
var APP_KEYS=['dash','att','pay','fin','adv','emp','rep','set'];
var TAB_LB={'الرئيسية':'dash','Home':'dash','الحضور':'att','Attendance':'att','الرواتب':'pay','Payroll':'pay','المالية':'fin','Finance':'fin','السلف':'adv','Advances':'adv','الموظفون':'emp','Staff':'emp','التقارير':'rep','Reports':'rep','الإعدادات':'set','Settings':'set'};
function tabKey(b){if(b.id==='xa-tab')return 'acct';return TAB_LB[(b.textContent||'').trim()]||null}
function permFor(k){if(k==='acct')return !!(ORG&&ORG.role==='owner');if(!ORG||ORG.role==='owner'||ORG.role==='manager')return true;var p=function(a){return myPerm(a)};
 return {dash:true,att:p('att'),pay:p('pay'),fin:p('pay')||p('adv')||p('bon'),adv:p('adv')||p('pay'),emp:p('emp'),rep:p('rep'),set:p('set')}[k]!==false&&({dash:true,att:p('att'),pay:p('pay'),fin:p('pay')||p('adv')||p('bon'),adv:p('adv')||p('pay'),emp:p('emp'),rep:p('rep'),set:p('set')})[k]}
function sbTabs(){return document.querySelector('.att-tabs8')}
function sbCtx(){if(!gate.hidden&&(gate.querySelector('.xt-adh')||gate.querySelector('.xt-tabs')))return 'adm';if(gate.hidden&&ORG&&sbTabs()&&!document.documentElement.classList.contains('att-locked')&&!document.querySelector('#mp-gate:not([hidden])'))return 'app';return null}
function sbHideTabs(){var t=sbTabs();if(!t||!ORG||ORG.role!=='assistant')return;[].forEach.call(t.children,function(b){var k=tabKey(b);if(k&&k!=='acct')b.style.display=permFor(k)?'':'none'})}
function sbCss(){if(document.getElementById('xs-css'))return;var s=document.createElement('style');s.id='xs-css';
 s.textContent=".xs-h{position:fixed;right:0;top:46%;z-index:2147483050;width:26px;height:64px;border:0;border-radius:14px 0 0 14px;background:#31accc;color:#fff;display:none;align-items:center;justify-content:center;box-shadow:-2px 2px 10px rgba(0,0,0,.18);cursor:pointer;padding:0;opacity:.92}.xs-h.on{display:flex}.xs-h svg{width:18px;height:18px}"+
 ".xs-ov{position:fixed;inset:0;z-index:2147483001;background:rgba(10,30,40,.38);opacity:0;pointer-events:none;transition:opacity .2s}.xs-ov.on{opacity:1;pointer-events:auto}"+
 ".xs{position:fixed;top:0;bottom:0;right:0;z-index:2147483002;width:min(78vw,280px);background:#fff;color:#12333d;box-shadow:-6px 0 24px rgba(0,0,0,.2);transform:translateX(105%);transition:transform .22s ease;display:flex;flex-direction:column;font-family:Alexandria,system-ui,sans-serif;direction:rtl;visibility:hidden}.xs.on{transform:none;visibility:visible}"+
 ".xs-t{background:#31accc;color:#fff;padding:16px 16px;font-weight:700;font-size:15px;display:flex;align-items:center;justify-content:space-between}.xs-t button{background:none;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer;padding:4px 8px}"+
 ".xs-l{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:10px;background:#f2f9fb}.xs-l button{display:flex;align-items:center;gap:12px;width:100%;min-height:54px;padding:12px 14px;border:1.5px solid #bcd9e4;background:#fff;border-radius:16px;font:600 14px Alexandria,system-ui,sans-serif;color:#12333d;cursor:pointer;text-align:start;box-shadow:0 2px 8px rgba(30,86,104,.07);transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease,background .18s ease;-webkit-tap-highlight-color:transparent}.xs-l button svg{color:#31accc;flex:none;transition:transform .18s ease}.xs-l button.cur{border-color:#31accc;background:#e6f6fa}.xs-l button:hover{box-shadow:0 3px 9px rgba(30,86,104,.10);border-color:#b6e0ec}.xs-l button:active{box-shadow:0 1px 4px rgba(30,86,104,.12);background:#d9f0f6}.xs-l hr{display:none}.xs-l .adm{color:#1f6f86;border-style:dashed}"+
 "@media (prefers-reduced-motion:reduce){.xs-l button,.xs-l button svg{transition:none}.xs-l button:hover,.xs-l button:hover svg,.xs-l button:active{transform:none}}"+
 "html.mpg-pending body>nav.xs.on:not(#x),html.mpg-pending body>button.xs-h.on:not(#x),html.mpg-pending body>div.xs-ov.on:not(#x){visibility:visible!important}"+
 "@media (prefers-reduced-motion:reduce){.xs,.xs-ov{transition:none}}";document.head.appendChild(s)}
function sbMake(){if(SB.el)return;sbCss();
 var h=document.createElement('button');h.type='button';h.className='xs-h';h.setAttribute('aria-label','Menu');h.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
 var o=document.createElement('div');o.className='xs-ov';var e=document.createElement('nav');e.className='xs';e.setAttribute('aria-label','Quick navigation');
 document.body.appendChild(h);document.body.appendChild(o);document.body.appendChild(e);SB.el=e;SB.hd=h;SB.ov=o;
 h.onclick=function(){try{sbTick()}catch(e){}sbToggle()};o.onclick=function(){sbClose()};
 var sx=0,sy=0,tr=false;
 document.addEventListener('touchstart',function(ev){var t=ev.touches[0];sx=t.clientX;sy=t.clientY;tr=(sx>window.innerWidth-24&&!SB.open&&!!sbCtx())||SB.open},{passive:true});
 document.addEventListener('touchend',function(ev){if(!tr)return;var t=ev.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){if(dx<0&&!SB.open)sbOpen();else if(dx>0&&SB.open)sbClose()}tr=false},{passive:true});
 document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&SB.open)sbClose()})}
function sbItems(){var c=sbCtx(),L=[];
 if(c==='adm'){[['ov','ad_ov'],['cl','ad_cl'],['pl','ad_pl'],['py','ad_py'],['rq','ad_rq'],['an','ad_an'],['nt','ad_nt']].forEach(function(a){L.push({ic:a[0],lb:x(a[1]),cur:ADM.tab===a[0],go:function(){ADM.cf='';ADM.tab=a[0];admRender()}})});
  L.push({sep:1},{ic:'dash',lb:x('role_switch'),go:function(){try{setRoleDay('org');sessionStorage.setItem('mp.noadmin','1')}catch(e){}route()}});return L}
 if(c==='app'){var t=sbTabs();[].forEach.call(t.children,function(b){var k=tabKey(b);if(!k||k==='adv'||!permFor(k)||b.style.display==='none')return;L.push({ic:k,lb:(b.textContent||'').trim(),cur:/is-on|on/.test(b.className)&&b.className.indexOf('is-on')>-1,go:function(){b.click()}})});
  if(IS_ADMIN){L.push({sep:1},{ic:'sh',lb:x('ad_t'),adm:1,go:function(){sessionStorage.removeItem('mp.noadmin');setRoleDay('adm');location.reload()}})}return L}
 return L}
function sbRender(){var L=sbItems();SB.el.innerHTML='<div class="xs-t"><span>'+esc(sbCtx()==='adm'?x('ad_t'):((ORG&&ORG.name)||'Mosaed'))+'</span><button type="button" aria-label="Close" id="xs-x">\u00d7</button></div><div class="xs-l">'+L.map(function(a,i){return a.sep?'<hr>':'<button type="button" data-i="'+i+'" class="'+(a.cur?'cur ':'')+(a.adm?'adm':'')+'">'+sbIc(a.ic)+'<span>'+esc(a.lb)+'</span></button>'}).join('')+'</div>';
 SB.el.querySelector('#xs-x').onclick=sbClose;[].forEach.call(SB.el.querySelectorAll('.xs-l button'),function(b){b.onclick=function(){var a=L[+b.getAttribute('data-i')];sbClose();setTimeout(a.go,120)}})}
function sbOpen(){if(!sbCtx())return;sbRender();SB.open=true;SB.el.classList.add('on');SB.ov.classList.add('on')}
function sbClose(){SB.open=false;if(SB.el){SB.el.classList.remove('on');SB.ov.classList.remove('on')}}
function sbToggle(){SB.open?sbClose():sbOpen()}
function sbTick(){sbMake();sbHideTabs();var c=sbCtx();SB.hd.classList.toggle('on',!!c);if(!c&&SB.open)sbClose()}
function sbBoot(){sbMake();setInterval(sbTick,600);sbTick()}

/* ---------- gen45: "إدارة الحساب" tab (team + أموالي) ---------- */
var AM={sub:'team',was:false};
function amFind(){var t=sbTabs();if(!t)return null;var o=[].filter.call(t.children,function(b){return b.id!=='xa-tab'&&/^(أموالي|My Money)$/.test((b.textContent||'').trim())})[0];return o?{t:t,o:o}:null}
function amCss(){if(document.getElementById('xa-css'))return;var s=document.createElement('style');s.id='xa-css';s.textContent="#xa-sub{display:flex;gap:8px;margin:2px 0 14px;font-family:Alexandria,system-ui,sans-serif}#xa-sub{flex-wrap:wrap}#xa-sub button{flex:1 1 30%;min-height:44px;padding:0 8px;font-size:13px!important;border-radius:14px;border:1.5px solid #31accc;background:#fff;color:#1f6f86;font:700 14px Alexandria,system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}#xa-sub button.on{background:#31accc;color:#fff}#xa-sub svg{width:18px;height:18px}#xa-team{margin:0 0 16px}#mp-cl.xa-in{position:static;inset:auto;overflow:visible;background:none;z-index:auto;min-height:0}#mp-cl.xa-in>.gt-top{display:none}#xa-team[data-k=sub] button{font:700 15px Alexandria,system-ui,sans-serif;border:0;border-radius:14px;min-height:46px;padding:10px 14px;background:#31accc;color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%}#xa-team[data-k=sub] button svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#xa-tab{display:none!important}#xa-team[data-k=sub] .xt-pc-h svg{width:22px;height:22px}#xa-dm svg[data-c]{fill:#31accc;stroke:none}#xa-dd{display:inline-flex;align-items:center;gap:5px;min-height:34px;padding:4px 10px;border-radius:999px;border:1px solid #31accc;background:#fff;color:#1d6f86;font:700 12.5px Alexandria,system-ui,sans-serif;cursor:pointer}#xa-dd svg{width:16px;height:16px}#xa-dm hr{border:0;border-top:1px solid #e1f0f5;margin:6px 4px}#xa-dm .xa-red{color:#b3261e}#xa-dm .xa-red svg{color:#b3261e}.xa-me{display:flex;align-items:center;gap:10px;padding:8px 10px 10px;border-bottom:1px solid #e1f0f5;margin-bottom:6px}.xa-me i{width:40px;height:40px;border-radius:50%;background:#31accc;color:#fff;display:grid;place-items:center;font:700 17px Alexandria,system-ui,sans-serif;font-style:normal;flex:none}.xa-me b{display:block;font:700 14px Alexandria,system-ui,sans-serif;color:#12333d}.xa-me small{display:block;font:500 12px Alexandria,system-ui,sans-serif;color:#5b7681;word-break:break-all}#xa-dm{max-height:calc(100vh - 90px);overflow:auto}#xa-dlg{position:fixed;inset:0;z-index:2147483300;background:rgba(10,30,40,.45);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Alexandria,system-ui,sans-serif}#xa-dlg .bx{background:#fff;border-radius:20px;padding:20px 18px;width:100%;max-width:380px;box-shadow:0 18px 50px rgba(0,0,0,.3);max-height:92vh;overflow:auto}#xa-dlg h3{margin:0 0 12px;font-size:17px;color:#1e5668}#xa-dlg label{display:block;font-size:13px;font-weight:600;margin:12px 0 5px;color:#456}#xa-dlg input{width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;border:1.5px solid #b9dbe6;border-radius:12px;font:inherit;font-size:16px}#xa-dlg select{width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;border:1.5px solid #b9dbe6;border-radius:12px;font:inherit;font-size:16px;background:#fff}\n#xa-dlg .ck{display:flex;gap:10px;align-items:flex-start;font-weight:500;line-height:1.7}\n#xa-dlg .ck input{width:20px;min-height:20px;margin-top:3px;flex:none}\n#xa-dlg .note{font-size:13px;line-height:1.8;color:#456;background:#f1f8fb;border-radius:12px;padding:10px 12px;margin-bottom:4px}\n#xa-dlg button.red{background:#c0392b}\n#xa-dlg input:focus{outline:0;border-color:#31accc;box-shadow:0 0 0 3px rgba(49,172,204,.2)}#xa-dlg .row{display:flex;gap:8px;margin-top:16px}#xa-dlg button{flex:1;min-height:46px;border:0;border-radius:14px;font:700 15px Alexandria,system-ui,sans-serif;cursor:pointer;background:#31accc;color:#fff}#xa-dlg button.alt{background:#e4f3f8;color:#1e5668}#xa-dlg button:disabled{opacity:.6}#xa-dlg .m{margin-top:12px;padding:10px 12px;border-radius:12px;font-size:13.5px;line-height:1.7}#xa-dlg .m.er{background:#fdeaea;color:#9b2c2c}#xa-dlg .m.ok{background:#e3f6ea;color:#1f7a45}#xa-dm{position:fixed;z-index:2147483100;min-width:200px;background:#fff;border:1px solid #cfe6ee;border-radius:16px;box-shadow:0 10px 28px rgba(20,70,90,.22);padding:8px;display:none;font-family:Alexandria,system-ui,sans-serif}#xa-dm.on{display:block}#xa-dm button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;border:0;background:none;border-radius:12px;padding:8px 12px;font:600 14px Alexandria,system-ui,sans-serif;color:#12333d;cursor:pointer;text-align:start}#xa-dm button:hover{background:#e6f6fa}#xa-dm button:active{filter:brightness(.95)}#xa-dm svg{width:18px;height:18px;color:#31accc}";document.head.appendChild(s)}
function amClean(){if(cl.classList.contains('xa-in')){cl.classList.remove('xa-in');cl.hidden=true;document.body.appendChild(cl)}AM.cl=false;var b=document.getElementById('xa-sub');if(b)b.remove();var h=document.getElementById('xa-team');if(h)h.remove();[].forEach.call(document.querySelectorAll('[data-xah]'),function(e){e.style.display='';e.removeAttribute('data-xah')})}
function amTick(){
 if(!ORG||ORG.role!=='owner')return;
 var f=amFind();if(!f){if(!document.getElementById('xa-tab'))amClean();return}
 amCss();var o=f.o,t=f.t,c=document.getElementById('xa-tab');
 if(!c){c=o.cloneNode(true);c.id='xa-tab';c.onclick=function(){AM.sub='team';o.click();setTimeout(amTick,60)};t.insertBefore(c,t.children[1]||o)}
 o.style.display='none';c.className=o.className;
 var sv=c.querySelector('svg');if(sv&&!c.getAttribute('data-i')){var tp=document.createElement('div');tp.innerHTML=IC2.users;var ns=tp.querySelector('svg');if(ns){['class','width','height','style'].forEach(function(a){if(sv.getAttribute(a)!==null)ns.setAttribute(a,sv.getAttribute(a));else ns.removeAttribute(a)});sv.replaceWith(ns)}c.setAttribute('data-i','1')}
 var w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT),n,lb=LL('إعدادات حسابي','My account settings');while(n=w.nextNode()){if(n.nodeValue.trim()&&n.nodeValue!==lb)n.nodeValue=lb}
 var on=/is-on/.test(o.className);
 if(!on){if(AM.was){AM.was=false;amClean();AM.sub='team'}return}
 AM.was=true;
 var bar=document.getElementById('xa-sub');
 if(!bar){bar=document.createElement('div');bar.id='xa-sub';bar.dir=dirOf();
  bar.innerHTML='<button type="button" data-s="team">'+IC2.users+'<span>'+esc(LL('فريق الإدارة','Management team'))+'</span></button><button type="button" data-s="my"><span>'+esc(LL('أموالي','My Money'))+'</span></button><button type="button" data-s="sub"><span>'+esc(LL('اشتراكي','My subscription'))+'</span></button><button type="button" data-s="cloud"><span>'+esc(LL('النسخة الاحتياطية','Backup'))+'</span></button>';
  t.parentNode.insertBefore(bar,t.nextSibling);
  [].forEach.call(bar.querySelectorAll('button'),function(b){b.onclick=function(){AM.sub=b.getAttribute('data-s');amTick()}})}
 [].forEach.call(bar.querySelectorAll('button'),function(b){b.classList.toggle('on',b.getAttribute('data-s')===AM.sub)});
 var th=document.getElementById('xa-team');
 if(AM.sub==='team'||AM.sub==='cloud'||AM.sub==='sub'){
  if(AM.sub==='team'&&cl.classList.contains('xa-in')){cl.classList.remove('xa-in');cl.hidden=true;document.body.appendChild(cl);AM.cl=false}
  if(th&&th.getAttribute('data-k')!==AM.sub){th.remove();th=null}
  if(!th){th=document.createElement('div');th.id='xa-team';th.setAttribute('data-k',AM.sub);th.dir=dirOf();bar.parentNode.insertBefore(th,bar.nextSibling);
   if(AM.sub==='team')openTeam();else if(AM.sub==='sub')amSub(th);else{th.appendChild(cl);cl.classList.add('xa-in');AM.cl=true;openPanel()}}
  for(var e=th.nextElementSibling;e;e=e.nextElementSibling){if(e.style.display!=='none'&&e.id!=='xa-dm'){e.style.display='none';e.setAttribute('data-xah','1')}}
 }else{
  if(th)th.remove();if(cl.classList.contains('xa-in')){cl.classList.remove('xa-in');cl.hidden=true;document.body.appendChild(cl);AM.cl=false}
  [].forEach.call(document.querySelectorAll('[data-xah]'),function(e){e.style.display='';e.removeAttribute('data-xah')})}}
function amGo(k){AM.sub=k;var c=document.getElementById('xa-tab');var f=amFind();if(f&&!/is-on/.test(f.o.className)){f.o.click()}AM.was=true;setTimeout(amTick,80);setTimeout(amTick,400);setTimeout(function(){var s2=document.getElementById('xa-sub');if(s2)s2.scrollIntoView({behavior:'smooth',block:'start'})},500)}
function amDd(){
 var own=ORG&&ORG.role==='owner',adm=!ORG&&IS_ADMIN&&!gate.hidden&&!!gate.querySelector('#ad-b'),who=(adm&&gate.querySelector('.gt-tools'))||document.querySelector('#mp-bar .mp-bar-r'),b=document.getElementById('xa-dd');
 if(!(adm||((document.getElementById('mp-gate')||gate||{}).hidden)||(window.__attUser&&window.__attUser()))){if(b)b.remove();var m0=document.getElementById('xa-dm');if(m0)m0.classList.remove('on');return}
 if(!who)return;
 try{if(IS_ADMIN&&!adm&&!document.getElementById('mp-adm-sw')){var _sw=document.createElement('button');_sw.type='button';_sw.id='mp-adm-sw';_sw.className='mp-b sm';_sw.textContent=LL('لوحة تحكم مدير النظام','System admin dashboard');_sw.onclick=function(){try{setRoleDay('adm')}catch(e){}try{document.documentElement.classList.add('mp-adm')}catch(e){}try{route()}catch(e){}};who.insertBefore(_sw,who.firstChild)}}catch(e){}
 amCss(); if(b&&b.parentNode!==who)who.insertBefore(b,who.firstChild);
 if(!b){b=document.createElement('button');b.type='button';b.id='xa-dd';b.setAttribute('data-gi','1');
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg><span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  who.insertBefore(b,who.firstChild);
  b.onclick=function(ev){ev.stopPropagation();var m=document.getElementById('xa-dm');if(!m){m=document.createElement('div');m.id='xa-dm';m.setAttribute('role','menu');document.body.appendChild(m);document.addEventListener('click',function(){m.classList.remove('on')})}
   if(m.classList.contains('on')){m.classList.remove('on');return}
   var it=own?[['team','users',LL('فريق الإدارة','Management team')],['my','coin',LL('أموالي','My Money')],['sub','crown',LL('اشتراكي','My subscription')],['cloud','cloud',LL('النسخة الاحتياطية / السحابة','Backup / Cloud')]]:(adm&&ADM.role==='owner'?[['pa','users',LL('فريق النظام','System team')]]:[]);
   var ac=[['name','user',LL('تعديل الاسم','Edit name')],['pw','lock',LL('تغيير كلمة المرور','Change password')],].concat(adm?[]:[['leave','leave',LL('مغادرة منشأة','Leave a facility')]]).concat([['out','out',LL('تسجيل الخروج','Sign out')]]);
   var nm0=((ME&&ME.profile&&ME.profile.full_name)||(document.querySelector('#mp-bar .mp-who b')||{}).textContent||'').trim(),em0=(USER&&USER.email)||'';
   m.dir=dirOf();m.innerHTML='<div class="xa-me"><i>'+esc((nm0||em0||'?').charAt(0))+'</i><div><b id="xa-nm">'+esc(nm0||em0)+'</b><small dir="ltr">'+esc(em0)+'</small></div></div>'+
    it.map(function(a){return '<button type="button" data-s="'+a[0]+'">'+DDI[a[1]]+'<span>'+esc(a[2])+'</span></button>'}).join('')+(it.length?'<hr>':'')+
    ac.map(function(a){return '<button type="button" data-a="'+a[0]+'"'+(a[0]==='out'?' class="xa-red"':'')+'>'+DDI[a[1]]+'<span>'+esc(a[2])+'</span></button>'}).join('');
   [].forEach.call(m.querySelectorAll('button[data-s]'),function(x2){x2.onclick=function(e2){e2.stopPropagation();m.classList.remove('on');var key=x2.getAttribute('data-s');if(key==='pa'){ADM.tab='pa';admRender();return}amGo(key)}});
   [].forEach.call(m.querySelectorAll('button[data-a]'),function(x2){x2.onclick=function(e2){e2.stopPropagation();m.classList.remove('on');amAcct(x2.getAttribute('data-a'))}});
   amMyName(m);
   var r=b.getBoundingClientRect();m.style.top=(r.bottom+6)+'px';m.style.maxWidth='calc(100vw - 16px)';
   if(dirOf()==='rtl'){m.style.right=Math.max(8,innerWidth-r.right)+'px';m.style.left='auto'}else{m.style.left=Math.max(8,r.left)+'px';m.style.right='auto'}
   m.classList.add('on')}}
 b.querySelector('span').textContent=LL('حسابي','Account')}
var DDI={leave:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/></svg>',user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',crown:IC2.crown.replace('<svg','<svg data-c="1"'),users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>',coin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.5 9a2.5 2.5 0 0 0-2.5-1.5c-1.4 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2A2.5 2.5 0 0 1 9.5 15M12 6v1.5M12 16.5V18"/></svg>',cloud:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.3A7 7 0 1 0 4 14.9 4.5 4.5 0 0 0 6.5 19H18a4.5 4.5 0 0 0 0-9z"/></svg>'};
function barCloud(nm,lbl){try{var b=document.getElementById('mp-bar');if(!b){b=document.createElement('div');b.id='mp-bar';document.body.insertBefore(b,document.getElementById('root'))}b.style.display='';while(b.firstChild)b.removeChild(b.firstChild);var who=document.createElement('span');who.className='mp-who';var bb=document.createElement('b');bb.textContent=nm||'';who.appendChild(bb);var sm=document.createElement('small');sm.textContent=lbl||'';who.appendChild(sm);b.appendChild(who);var r=document.createElement('span');r.className='mp-bar-r';b.appendChild(r)}catch(e){}}
setInterval(function(){try{var _b=document.getElementById('mp-bar');if(_b&&_b.children&&_b.children.length&&_b.style.display!=='none')return;if(typeof gate==='undefined'||!gate||!gate.hidden)return;if(typeof USER==='undefined'||!USER)return;var nm=((typeof ME!=='undefined'&&ME&&ME.profile&&ME.profile.full_name)||USER.email||'');var o=(typeof ORG!=='undefined')?ORG:null;var lbl=(o&&o.role==='owner')?'مالك':(o&&o.role==='viewer')?'زائر (عرض فقط)':'مساعد';barCloud(nm,lbl)}catch(e){}},500);
(function(){try{setInterval(function(){try{var _b=document.getElementById('mp-bar');if(!_b)return;var _h=_b.offsetHeight||62;if(_h!==window.__mpBarH){window.__mpBarH=_h;document.documentElement.style.setProperty('--mp-bar-h',_h+'px')}}catch(e){}},400)}catch(e){}})();
(function(){try{var _s=document.createElement('style');_s.id='mp-bar-sticky';_s.textContent='#mp-bar{position:fixed!important;top:0!important;left:0!important;right:0!important;z-index:2147482990!important}body{padding-top:var(--mp-bar-h,62px)!important}';document.head.appendChild(_s)}catch(e){}})();
(function(){try{var _s=document.createElement('style');_s.id='mp-bn-fix';_s.textContent='.att-banner{position:fixed!important;top:var(--mp-bar-h,62px)!important;left:0!important;right:0!important;margin:0!important;border-radius:0!important;padding-top:10px!important;padding-bottom:27px!important;z-index:2147482985!important}.att-banner{flex-wrap:wrap!important}.mp-cls{flex:0 0 100%!important;width:100%!important;box-sizing:border-box!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:6px!important;margin-top:8px!important;max-width:100%!important}.mp-cls .mp-cls-r{display:flex!important;justify-content:center!important;align-items:center!important;gap:6px!important;max-width:100%!important}.mp-cls .mp-cls-r>button{flex:0 1 auto!important;min-width:0!important;max-width:100%!important;padding:6px 11px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}';document.head.appendChild(_s)}catch(e){}try{setInterval(function(){try{var bn=document.querySelector('.att-banner'),h=0;if(bn&&getComputedStyle(bn).display!=='none')h=Math.round(bn.getBoundingClientRect().height)||0;if(h!==window.__mpBnH){window.__mpBnH=h;document.documentElement.style.setProperty('--mp-bn-h',h+'px')}var p=bn&&bn.parentNode;if(p&&p.style){var w=h?(h+22)+'px':'';if(p.style.paddingTop!==w)p.style.paddingTop=w}}catch(e){}},400)}catch(e){}})();
(function(){try{var _s=document.createElement('style');_s.id='mp-q-css';_s.textContent='#mp-bar .xt-bell{display:none!important}html .att-banner{border-bottom-left-radius:16px!important;border-bottom-right-radius:16px!important}.mp-bellh{position:absolute;left:78px;top:18px;width:22px;height:22px;background:none!important;border:0!important;border-radius:0!important;padding:0;display:grid;place-items:center;color:#fff!important;z-index:4;cursor:pointer}.mp-bellh svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.att-seg.is-on,.att-seg[aria-pressed=true]{background:#23819a!important;border-color:#23819a!important;color:#fff!important}@media (max-width:359px){.att-banner strong{font-size:17px!important}}';document.head.appendChild(_s)}catch(e){}
 function qBell(){try{var bn=document.querySelector('.att-banner');if(!bn)return;var b=document.getElementById('mp-bellh');if(!b){b=document.createElement('button');b.type='button';b.id='mp-bellh';b.className='xt-bell mp-bellh';b.setAttribute('aria-label',x('nt_bell'));b.innerHTML=IC2.bell+'<i></i>';b.onclick=openNotif;bn.appendChild(b);try{ntBadge()}catch(e){}}var lg=bn.querySelector('.xt-bl');if(lg){var lx=(lg.offsetLeft+lg.offsetWidth+8)+'px',ty=Math.round(lg.offsetTop+lg.offsetHeight/2-11)+'px';if(b.style.left!==lx)b.style.left=lx;if(b.style.top!==ty)b.style.top=ty}}catch(e){}}
 function qIcons(){try{var D={'rgb(23, 50, 59)':1,'rgb(62, 101, 118)':1,'rgb(63, 78, 90)':1};var s=document.querySelectorAll('svg');for(var i=0;i<s.length;i++){var e=s[i];if(e.getAttribute('data-qc')){var pc=e.parentNode?getComputedStyle(e.parentNode).color:'';if(!D[pc]){e.style.removeProperty('color');e.removeAttribute('data-qc')}continue}var c=getComputedStyle(e).color;if(D[c]){e.style.setProperty('color','#2892af');e.setAttribute('data-qc','1')}}}catch(e){}}
 function qBar(){try{var b=document.getElementById('mp-bar');if(!b)return;var h=Math.round(b.getBoundingClientRect().height)||62;var cur=getComputedStyle(document.documentElement).getPropertyValue('--mp-bar-h');if(cur!==h+'px')document.documentElement.style.setProperty('--mp-bar-h',h+'px')}catch(e){}}
 try{qBar();qBell();qIcons()}catch(e){}
 setInterval(function(){try{qBar();qBell();qIcons()}catch(e){}},800);
})();

(function(){try{var _s=document.createElement('style');_s.id='mp-adm-scroll';_s.textContent='html.mp-adm,html.mp-adm body{overflow:hidden!important;height:100%!important}html.mp-adm #mp-gate{overflow-y:auto!important;direction:ltr!important;overscroll-behavior:contain}html.mp-adm #mp-gate>*{direction:rtl}html.mp-adm #root{display:none!important}';document.head.appendChild(_s)}catch(e){}})();
function amBoot(){setInterval(amTick,600);setInterval(amDd,120);setInterval(function(){try{if(typeof ORG!=='undefined'&&ORG)return;var bn=document.querySelector('.att-banner');if(bn&&!bn.querySelector('.xt-bl')&&typeof LOGO_A!=='undefined'){var _i=document.createElement('img');_i.className='xt-bl';_i.src=LOGO_A;_i.alt='Mosaed';_i.width=46;_i.height=46;bn.insertBefore(_i,bn.firstChild)}}catch(e){}},600)}

async function amSub(th){
 th.innerHTML=skel(2);
 try{await loadPlan()}catch(e){}
 var rq=null,pl=null;
 try{rq=await sb.from('payment_requests').select('*').eq('org_id',ORG.id).order('created_at',{ascending:false}).limit(50)}catch(e){}
 try{pl=await sb.from('plans').select('*')}catch(e){}
 if(!th.isConnected)return;
 var R=(rq&&rq.data)||[],P=PLAN,tot=0,paid=0;
 R.forEach(function(r){if(r.status==='approved'){paid+=Number(r.amount_paid!=null?r.amount_paid:r.price)||0}});
 var cp=((pl&&pl.data)||[]).filter(function(p){return P&&p.code===P.plan})[0],days=cp&&cp.months?cp.months*30:0;
 var h='';
 if(P){var pc=days?Math.max(0,Math.min(100,Math.round(100*P.days_left/days))):0;
  h+='<div class="gt-c xt-pc '+(P.expired?'bad':(P.days_left<=14?'warn':''))+'"><div class="xt-pc-h"><span>'+IC2.crown+'</span><div><small>'+esc(x('plan_cur'))+'</small><b>'+esc(planName(P.plan))+'</b></div><em>'+esc(P.expired?LL('منتهية','Expired'):x('plan_left',P.days_left))+'</em></div>'+
  (days&&!P.expired?'<div style="height:8px;border-radius:6px;background:#dff0f5;margin:10px 0 4px;overflow:hidden"><div style="height:100%;width:'+pc+'%;background:#31accc"></div></div>':'')+
  '<div class="gt-s">'+esc(x('plan_exp'))+' '+esc(fmtDate(P.expires))+'</div><div class="gt-g2"><button type="button" id="xa-renew">'+IC2.card+esc(x('plan_renew'))+'</button></div></div>'}
 else h+=msg('wn',LL('تعذر تحميل بيانات الباقة','Could not load plan data'));
 h+='<div class="gt-c"><div class="gt-kv"><span>'+esc(LL('إجمالي ما دفعته (المعتمد)','Total paid (approved)'))+'</span><span><b>'+esc(fmtMoney(paid))+'</b> '+esc(x('egp'))+'</span></div></div>';
 h+='<div class="gt-c"><h2>'+esc(LL('مدفوعاتي','My payments'))+'</h2>'+(R.length?R.map(function(r){var st={pending:'s_pending',approved:'s_approved',rejected:'s_rejected'}[r.status];
  return '<div class="gt-row"><b>'+esc(r.plan_code?planName(r.plan_code):'')+' · '+esc(fmtMoney(r.amount_paid!=null?r.amount_paid:r.price))+' '+esc(x('egp'))+'</b><div><span class="gt-tag '+(r.status==='approved'?'g':(r.status==='rejected'?'w':''))+'">'+esc(x(st))+'</span> <span class="gt-tag">'+esc(fmtDate(r.created_at))+'</span></div>'+(r.option_name||r.from_number?'<div class="gt-s">'+esc(LL('تحويل إلى','Transfer to'))+': '+esc(r.option_name||'')+(r.from_number?' · '+esc(LL('من رقم','from'))+' <span dir="ltr">'+esc(r.from_number)+'</span>':'')+'</div>':'')+(r.reject_reason?'<div class="gt-s">'+esc(x('reason'))+': '+esc(r.reject_reason)+'</div>':'')+'</div>'}).join(''):'<div class="gt-s">'+esc(LL('لا توجد مدفوعات مسجلة بعد.','No payments recorded yet.'))+'</div>')+'</div>';
 th.innerHTML=h;var b=th.querySelector('#xa-renew');if(b)b.onclick=openPlans}

async function amMyName(m){try{var r=await sb.rpc('my_status');var p=r&&r.data&&r.data.profile;if(p&&p.full_name){ME=ME||{};ME.profile=p;var e=m.querySelector('#xa-nm');if(e)e.textContent=p.full_name;var i=m.querySelector('.xa-me i');if(i)i.textContent=String(p.full_name).trim().charAt(0)}}catch(e){}}
function amDlg(title,fields,okLb,fn,red){
 var o=document.getElementById('xa-dlg');if(o)o.remove();o=document.createElement('div');o.id='xa-dlg';o.dir=dirOf();
 o.innerHTML='<div class="bx" role="dialog" aria-modal="true"><h3>'+esc(title)+'</h3>'+fields.map(function(f){if(f.t==='note')return '<div class="note">'+esc(f.lb)+'</div>';if(f.t==='select')return '<label for="'+f.id+'">'+esc(f.lb)+'</label><select id="'+f.id+'">'+f.o.map(function(p){return '<option value="'+esc(p[0])+'">'+esc(p[1])+'</option>'}).join('')+'</select>';if(f.t==='check')return '<label class="ck" for="'+f.id+'"><input id="'+f.id+'" type="checkbox"><span>'+esc(f.lb)+'</span></label>';return '<label for="'+f.id+'">'+esc(f.lb)+'</label><input id="'+f.id+'" type="'+(f.t||'text')+'" autocomplete="'+(f.ac||'off')+'" dir="'+(f.t==='password'?'ltr':dirOf())+'"'+(f.v?' value="'+esc(f.v)+'"':'')+'>'}).join('')+'<div id="xa-dm2"></div><div class="row"><button type="button" id="xa-ok"'+(red?' class="red"':'')+'>'+esc(okLb)+'</button><button type="button" class="alt" id="xa-no">'+esc(LL('إلغاء','Cancel'))+'</button></div></div>';
 document.body.appendChild(o);
 var msg2=function(c,t){o.querySelector('#xa-dm2').innerHTML=t?'<div class="m '+c+'">'+esc(t)+'</div>':''};
 o.querySelector('#xa-no').onclick=function(){o.remove()};o.onclick=function(e){if(e.target===o)o.remove()};
 o.querySelector('#xa-ok').onclick=async function(){var b=this;msg2('','');var v={};fields.forEach(function(f){if(f.t==='note')return;var e=o.querySelector('#'+f.id);v[f.id]=f.t==='check'?e.checked:e.value});b.disabled=true;
  try{var res=await fn(v,msg2);if(res===true){setTimeout(function(){o.remove()},1400)}else b.disabled=false}catch(e){msg2('er',LL('حدث خطأ غير متوقع، حاول مرة أخرى.','Unexpected error, please try again.'));b.disabled=false}};
 var f0=o.querySelector('input,select');if(f0)setTimeout(function(){f0.focus()},50)}
function amLeave(){
 (async function(){
  var L=[];try{var mm=await sb.from('org_members').select('org_id,role').eq('user_id',USER.id);var rows=((mm&&mm.data)||[]).filter(function(r){return r.role!=='owner'});
   if(rows.length){var oo=await sb.from('orgs').select('id,name').in('id',rows.map(function(r){return r.org_id}));var nm={};((oo&&oo.data)||[]).forEach(function(o){nm[o.id]=o.name});
    L=rows.map(function(r){return [r.org_id,(nm[r.org_id]||LL('منشأة','Facility'))+' ('+(r.role==='manager'?LL('مدير','manager'):LL('مساعد','assistant'))+')']})}}catch(e){}
  if(!L.length){amDlg(LL('مغادرة منشأة','Leave a facility'),[{id:'xl0',t:'note',lb:LL('أنت لست مديرًا أو مساعدًا في أي منشأة أخرى. منشآتك كمالك لا يمكن مغادرتها من هنا.','You are not a manager or assistant in any other facility. Facilities you own cannot be left from here.')}],LL('حسنًا','OK'),async function(){return true});return}
  amDlg(LL('مغادرة منشأة','Leave a facility'),[
   {id:'xl0',t:'note',lb:LL('ستفقد صلاحيات الإدارة في المنشأة المختارة، وتستمر المنشأة وبياناتها كما هي عند صاحبها. لن يتم حذف أي بيانات.','You will lose your management access to the selected facility. The facility and its data stay with its owner. No data is deleted.')},
   {id:'xl1',t:'select',lb:LL('المنشأة','Facility'),o:L},
   {id:'xl2',t:'check',lb:LL('افصل حسابي أيضًا عن سجلي كموظف في هذه المنشأة (اختياري)','Also unlink my account from my employee record in this facility (optional)')}
  ],LL('مغادرة المنشأة','Leave facility'),async function(v,msg2){
   var lab=(L.filter(function(p){return p[0]===v.xl1})[0]||[0,''])[1];
   if(!confirm(LL('تأكيد: مغادرة "'+lab+'"؟ لن تقدر ترجع إلا لو المالك أضافك مرة ثانية.','Confirm: leave "'+lab+'"? You can only return if the owner adds you again.')))return false;
   msg2('ok',LL('جارٍ المغادرة...','Leaving...'));
   var r=await sb.rpc('leave_org',{p_org:v.xl1,p_unlink:!!v.xl2});
   if(r.error){var m=String(r.error.message||'');return msg2('er',/owner_cannot_leave/i.test(m)?LL('المالك لا يمكنه مغادرة منشأته.','An owner cannot leave their own facility.'):/not_member/i.test(m)?LL('أنت لست عضوًا في هذه المنشأة.','You are not a member of this facility.'):/could not find|does not exist|schema cache/i.test(m)?LL('ميزة المغادرة تحتاج تشغيل ملف v7 SQL مرة واحدة في Supabase.','Leaving needs the v7 SQL file run once in Supabase.'):LL('تعذرت المغادرة، حاول مرة أخرى.','Could not leave, please try again.'))}
   msg2('ok',LL('تمت المغادرة. جارٍ تحديث الصفحة...','Done. Reloading...'));setTimeout(function(){location.reload()},1400);return true},true)})()}
function amAcct(k){
 if(k==='leave')return amLeave();
 if(k==='out'){if(confirm(LL('هل تريد تسجيل الخروج؟','Sign out?'))){try{localStorage.removeItem('attnav:v1')}catch(e){}fullOut()}return}
 if(k==='pw'){amDlg(LL('تغيير كلمة المرور','Change password'),[{id:'xp0',lb:LL('كلمة المرور الحالية','Current password'),t:'password',ac:'current-password'},{id:'xp1',lb:LL('كلمة المرور الجديدة (8 أحرف على الأقل)','New password (min 8 characters)'),t:'password',ac:'new-password'},{id:'xp2',lb:LL('تأكيد كلمة المرور الجديدة','Confirm new password'),t:'password',ac:'new-password'}],LL('حفظ كلمة المرور','Save password'),async function(v,msg2){
   if(!v.xp0)return msg2('er',LL('اكتب كلمة المرور الحالية.','Enter your current password.'));
   if(v.xp1.length<8)return msg2('er',LL('كلمة المرور الجديدة لازم تكون 8 أحرف على الأقل.','The new password must be at least 8 characters.'));
   if(v.xp1!==v.xp2)return msg2('er',LL('تأكيد كلمة المرور غير مطابق.','The confirmation does not match.'));
   if(v.xp1===v.xp0)return msg2('er',LL('كلمة المرور الجديدة لازم تختلف عن الحالية.','The new password must differ from the current one.'));
   msg2('ok',LL('جارٍ الحفظ...','Saving...'));
   var c=await sb.auth.signInWithPassword({email:USER.email,password:v.xp0});
   if(c.error)return msg2('er',LL('كلمة المرور الحالية غير صحيحة.','The current password is wrong.'));
   var u=await sb.auth.updateUser({password:v.xp1});
   if(u.error){var m=String(u.error.message||'');return msg2('er',/same|different/i.test(m)?LL('كلمة المرور الجديدة لازم تختلف عن الحالية.','The new password must differ from the current one.'):/weak|short|least|characters/i.test(m)?LL('كلمة المرور ضعيفة، اختر كلمة أقوى.','Password is too weak, choose a stronger one.'):/rate|too many/i.test(m)?LL('محاولات كثيرة، انتظر قليلاً ثم حاول.','Too many attempts, wait a bit and retry.'):LL('تعذر تغيير كلمة المرور: ','Could not change password: ')+m)}
   msg2('ok',LL('تم تغيير كلمة المرور بنجاح. استخدمها في تسجيل الدخول القادم.','Password changed. Use it next time you sign in.'));return true})}
 if(k==='name'){var cur=((ME&&ME.profile&&ME.profile.full_name)||'').trim();
  amDlg(LL('تعديل الاسم','Edit name'),[{id:'xn1',lb:LL('الاسم','Name'),v:cur,ac:'name'}],LL('حفظ','Save'),async function(v,msg2){
   var n=v.xn1.trim();if(n.length<3)return msg2('er',LL('اكتب اسماً من 3 أحرف على الأقل.','Name must be at least 3 characters.'));
   var r=await sb.rpc('set_my_name',{p_name:n});
   if(r.error){var m=String(r.error.message||'');return msg2('er',/no profile/i.test(m)?LL('حسابك ليس له ملف شخصي لتعديل الاسم عليه.','Your account has no profile record to edit.'):/name_taken|norm_uq|duplicate/i.test(m)?LL('هذا الاسم مستخدم بالفعل، اختر اسماً آخر.','That name is already taken.'):/could not find|does not exist|schema cache/i.test(m)?LL('ميزة تعديل الاسم تحتاج تشغيل ملف v6 SQL مرة واحدة في Supabase.','Name editing needs the v6 SQL file run once in Supabase.'):LL('تعذر حفظ الاسم: ','Could not save name: ')+m)}
   ME=ME||{};ME.profile=Object.assign({},ME.profile||{},{full_name:n});msg2('ok',LL('تم حفظ الاسم.','Name saved.'));return true})}}

/* ---------- gen46: forgot password + set new password (recovery link) ---------- */
var REC={on:false,shown:false};
X.fp_link=['نسيت كلمة المرور؟','Forgot password?'];
X.fp_t=['استعادة كلمة المرور','Reset password'];
X.fp_d=['اكتب بريدك المسجل وسنرسل لك رابطًا لتعيين كلمة مرور جديدة.','Enter your registered email and we will send you a link to set a new password.'];
X.fp_send=['أرسل الرابط','Send link'];X.fp_back=['رجوع لتسجيل الدخول','Back to sign in'];
X.fp_ok=['لو البريد مسجل عندنا، هيوصلك رابط الاستعادة خلال دقائق. افحص صندوق الوارد والرسائل غير المرغوبة (Spam). الرابط يعمل مرة واحدة ولمدة محدودة.','If this email is registered, a reset link will arrive in a few minutes. Check your inbox and spam. The link works once and for a limited time.'];
X.fp_em=['اكتب بريدًا إلكترونيًا صحيحًا.','Enter a valid email address.'];
X.fp_rate=['طلبات كثيرة، انتظر دقيقة ثم حاول مرة أخرى.','Too many requests, wait a minute and try again.'];
X.fp_err=['تعذر إرسال الرابط، حاول مرة أخرى بعد قليل.','Could not send the link, please try again shortly.'];
X.rc_t=['تعيين كلمة مرور جديدة','Set a new password'];
X.rc_d=['اختر كلمة مرور جديدة لحسابك.','Choose a new password for your account.'];
X.rc_p1=['كلمة المرور الجديدة (8 أحرف على الأقل)','New password (at least 8 characters)'];
X.rc_p2=['تأكيد كلمة المرور الجديدة','Confirm new password'];
X.rc_save=['حفظ كلمة المرور','Save password'];
X.rc_short=['كلمة المرور لازم تكون 8 أحرف على الأقل.','The password must be at least 8 characters.'];
X.rc_mis=['تأكيد كلمة المرور غير مطابق.','The confirmation does not match.'];
X.rc_same=['كلمة المرور الجديدة لازم تختلف عن القديمة.','The new password must differ from the old one.'];
X.rc_weak=['كلمة المرور ضعيفة، اختر كلمة أقوى.','Password is too weak, choose a stronger one.'];
X.rc_done=['تم تغيير كلمة المرور. جارٍ الدخول...','Password changed. Signing you in...'];
X.rc_exp=['الرابط منتهي أو استُخدم من قبل. اطلب رابطًا جديدًا من "نسيت كلمة المرور؟".','The link has expired or was already used. Request a new one from "Forgot password?".'];
X.rc_wait=['جارٍ التحقق من الرابط...','Checking the link...'];
X.rc_err=['تعذر تغيير كلمة المرور، حاول مرة أخرى.','Could not change the password, please try again.'];
function recUrl(){if(location.protocol!=='http:'&&location.protocol!=='https:')return 'https://abdulrahmanfarag86-pro.github.io/MOSAED/';return location.origin+location.pathname.replace(/index\.html$/,'')}
function recHero(t1,d1){return '<div class="gt-hero"><div class="gt-ic"><img src="'+LOGO_B+'" alt="Mosaed" width="92" height="65"></div><h1>'+esc(t1)+'</h1><p>'+esc(d1)+'</p></div>'}
function vForgot(){
 var S=vLogin2.S||{};
 frame(recHero(x('fp_t'),x('fp_d'))+'<div class="gt-c"><label for="fp-em">'+esc(t('email'))+'</label><input id="fp-em" type="email" dir="ltr" autocomplete="email" value="'+esc(S.em||'')+'"><div id="lm"></div><button class="gt-big" id="fp-go" type="button">'+esc(x('fp_send'))+'</button><button class="gt-big gt-alt" id="fp-bk" type="button" style="margin-top:8px;background:#e4f3f8;color:#1e5668">'+esc(x('fp_back'))+'</button></div>');
 var lm=function(c,tx){$('#lm',gate).innerHTML=msg(c,tx)};
 $('#fp-bk',gate).onclick=function(){vLogin2.mode='in';vLogin2()};
 $('#fp-go',gate).onclick=async function(){var b=this,e=($('#fp-em',gate).value||'').trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))return lm('er',x('fp_em'));
  b.disabled=true;lm('nt',t('loading'));
  try{var r=await sb.auth.resetPasswordForEmail(e,{redirectTo:recUrl()});b.disabled=false;
   if(r&&r.error){var m=String(r.error.message||'');return lm('er',/rate|too many|seconds/i.test(m)?x('fp_rate'):x('fp_err'))}
   S.em=e;lm('ok',x('fp_ok'))}catch(er){b.disabled=false;lm('er',x('fp_err'))}}}
function vRecovery(){
 if(REC.shown)return;REC.shown=true;REC.on=true;
 frame(recHero(x('rc_t'),x('rc_d'))+'<div class="gt-c"><label for="rc-1">'+esc(x('rc_p1'))+'</label><input id="rc-1" type="password" dir="ltr" autocomplete="new-password"><label for="rc-2">'+esc(x('rc_p2'))+'</label><input id="rc-2" type="password" dir="ltr" autocomplete="new-password"><div id="lm"></div><button class="gt-big" id="rc-go" type="button">'+esc(x('rc_save'))+'</button></div>');
 var lm=function(c,tx){$('#lm',gate).innerHTML=msg(c,tx)};
 $('#rc-go',gate).onclick=async function(){var b=this,p1=$('#rc-1',gate).value,p2=$('#rc-2',gate).value;
  if(p1.length<8)return lm('er',x('rc_short'));if(p1!==p2)return lm('er',x('rc_mis'));
  b.disabled=true;lm('nt',t('loading'));
  try{var u=await sb.auth.updateUser({password:p1});
   if(u.error){b.disabled=false;var m=String(u.error.message||'');return lm('er',/same|different/i.test(m)?x('rc_same'):/weak|short|least|characters/i.test(m)?x('rc_weak'):/session|jwt|expired|not authenticated/i.test(m)?x('rc_exp'):x('rc_err'))}
   lm('ok',x('rc_done'));try{history.replaceState(null,'',location.pathname+location.search.replace(/[?&]?(code|type)=[^&]*/g,''))}catch(e){}
   setTimeout(function(){REC.on=false;REC.shown=false;route()},1200)}catch(er){b.disabled=false;lm('er',x('rc_err'))}}}
function recInit(){
 var h=(location.hash||'')+'&'+(location.search||'');
 try{sb.auth.onAuthStateChange(function(ev){if(ev==='PASSWORD_RECOVERY'){REC.on=true;setTimeout(vRecovery,0)}})}catch(e){}
 if(/type=recovery/.test(h)||/[?&]code=/.test(location.search)&&/recovery/.test(h)){REC.on=true;
  frame(recHero(x('rc_t'),x('rc_wait')));
  var n=0,iv=setInterval(async function(){n++;if(REC.shown){clearInterval(iv);return}
   var s=null;try{var g=await sb.auth.getSession();s=g&&g.data&&g.data.session}catch(e){}
   if(s){clearInterval(iv);vRecovery()}else if(n>25){clearInterval(iv);REC.on=false;try{history.replaceState(null,'',location.pathname)}catch(e){}vLogin2.mode='in';vLogin2(msg('er',x('rc_exp')))}},300);
  return true}
 if(/error_code=|error=access_denied/.test(h)&&/otp_expired|expired|invalid/i.test(h)){try{history.replaceState(null,'',location.pathname)}catch(e){}vLogin2.mode='in';vLogin2(msg('er',x('rc_exp')));return true}
 return false}
var _vl2=vLogin2;
vLogin2=function(note){_vl2(note);
 if((vLogin2.mode||'in')!=='in')return;var go=$('#go',gate);if(!go||$('#fp',gate))return;
 var a=document.createElement('button');a.type='button';a.id='fp';a.className='xt-fp';a.textContent=x('fp_link');go.insertAdjacentElement('afterend',a);
 a.onclick=function(){var e=$('#em',gate);if(e){var S=vLogin2.S||(vLogin2.S={});S.em=e.value}vForgot()}};
var _rt=route;route=function(){if(REC.on)return;return _rt.apply(this,arguments)};
(function(){var s=document.createElement('style');s.textContent='#mp-gate .xt-fp,.gt-w .xt-fp{background:none!important;box-shadow:none!important;border:0!important;color:#1e7f99!important;width:auto!important;min-width:0!important}.xt-fp{display:block;margin:12px auto 0;background:none;border:0;color:#1e7f99;font:600 14px Alexandria,system-ui,sans-serif;text-decoration:underline;padding:8px;cursor:pointer;min-height:40px}';document.head.appendChild(s)})();

(function(){var s=document.createElement('style');s.textContent='#gt-lng,#mp-lang{min-width:34px!important;min-height:34px!important;padding:0 9px!important;font-size:13px!important;font-weight:700!important;letter-spacing:.3px;line-height:1}.gt-top{gap:8px 10px;flex-wrap:wrap}.gt-brand{min-width:150px;flex:1 1 150px}.gt-brand span{display:block;font-size:15px;line-height:1.35;white-space:normal;overflow-wrap:anywhere}.gt-tools{flex:none;gap:6px!important;margin-inline-start:auto}html.mpg-pending body>#xa-dm,html.mpg-pending body>#xa-dlg,html.mpg-pending body>#mp-toast{visibility:visible!important}';document.head.appendChild(s);
 setInterval(function(){['gt-lng','mp-lang'].forEach(function(id){var e=document.getElementById(id);if(e){e.title=(e.textContent==='EN'?'English':'العربية');e.setAttribute('aria-label',e.title)}})},900)})();
/* ---------- gen47: top-bar layout (physical): logo + 3 buttons at the left, app name + حسابي at the right ---------- */
(function(){
 var s=document.createElement('style');s.id='xl-bar-css';
 s.textContent=
 '#mp-bar,.gt-top{direction:ltr!important;display:flex!important;flex-direction:row!important;flex-wrap:wrap;align-items:center!important;justify-content:flex-start!important;gap:8px 8px!important;min-height:62px;padding-top:8px;padding-bottom:8px}'+
 '#mp-bar .mp-bar-r,.gt-top .gt-tools{display:contents!important}'+
 '.gt-top .xt-lg,#mp-bar .xt-lg{position:static!important;display:block!important;height:46px!important;width:auto;order:1;margin:0;transform:none!important}'+
 '.xt-lg-in{display:none!important}'+
 '#mp-bar .mp-b.out,#gt-out{order:2}'+
 '#mp-lang,#gt-lng{order:3}'+
 '.gt-top .xt-bell,#mp-bar .xt-bell{position:relative!important;order:4;inset:auto!important;margin:0}'+
 '#mp-bar .mp-who{order:5;margin-left:auto;direction:ltr}'+
 '#mp-bar .xl-brand,.gt-top .gt-brand{order:6;font-weight:700;font-size:15px;white-space:nowrap}'+
 '.gt-top .gt-brand{margin-left:auto;min-width:0}'+
 '.gt-top .gt-brand span{white-space:nowrap}'+
 '#mp-bar .xl-brand{color:#1e5668;max-width:34vw;overflow:hidden;text-overflow:ellipsis}'+
 '#xa-dd{order:7}'+
 '#mp-bar button.mp-hide{display:none!important}'+
 '#mp-bar::before,.gt-top::before{content:"";display:none}'+
 'html.xl-ar #mp-bar button,html.xl-ar .gt-top button,html.xl-ar .gt-brand,html.xl-ar .xl-brand,html.xl-ar #mp-bar .mp-who{direction:rtl}'+
 'html:not(.xl-ar) #mp-bar button,html:not(.xl-ar) .gt-top button,html:not(.xl-ar) .gt-brand,html:not(.xl-ar) .xl-brand{direction:ltr}'+
 '@media(max-width:600px){'+
  '#mp-bar::before,.gt-top::before{display:block;order:3;flex:0 0 100%;height:0}'+
  '#mp-bar .xl-brand,.gt-top .gt-brand{order:1;margin-left:auto}'+
  '#xa-dd{order:2}'+
  '.gt-top .xt-lg{order:4;height:42px!important}#mp-bar .xt-lg{order:4;height:30px!important;margin-block:auto}'+
  '#mp-bar .mp-b.out,#gt-out{order:5}#mp-lang,#gt-lng{order:6}.gt-top .xt-bell,#mp-bar .xt-bell{order:7}'+
  '#mp-bar .mp-who{display:none}'+
 '}';
 document.head.appendChild(s);
 function tick(){
  var ar=(typeof lang==='function'&&lang()!=='en');document.documentElement.classList.toggle('xl-ar',ar);
  var bar=document.getElementById('mp-bar');
  if(bar){var b=bar.querySelector('.xl-brand');if(!b){b=document.createElement('span');b.className='xl-brand';bar.appendChild(b)}
   var fn='';try{fn=(typeof ORG!=='undefined'&&ORG&&ORG.name)?ORG.name:''}catch(e){}
   var rl='';try{var en=(typeof lang==='function'&&lang()==='en');var rr='';if(typeof me!=='undefined'&&me&&me.role)rr=me.role;else if(typeof ORG!=='undefined'&&ORG&&ORG.role)rr=ORG.role;rl=(rr==='admin'||rr==='owner'||rr==='manager')?(en?'Manager':'مدير'):rr==='guest'?(en?'Viewer':'زائر'):rr?(en?'Assistant':'مساعد'):''}catch(e){}
   var tx=fn?(fn+(rl?' · '+rl:'')):rl;if(b.textContent!==tx)b.textContent=tx}}
 tick();setInterval(tick,700)})();
/* ---------- v8-5-70: visible return-to-dashboard button in the facility app header (platform admins only) ---------- */
(function(){
 var css=document.createElement('style');css.id='xm-adm-b-css';
 css.textContent='#xm-adm-b{order:4;flex:none;display:inline-grid;place-items:center;width:44px;height:44px;min-width:44px;box-sizing:border-box;border-radius:14px;border:0;background:#e3f4f9;color:#1e5668;cursor:pointer;padding:0;margin:0}'+
 '#xm-adm-b svg{width:22px;height:22px;display:block}'+
 '#xm-adm-b:active{filter:brightness(.95)}'+
 '@media(max-width:600px){#xm-adm-b{order:8}}';
 document.head.appendChild(css);
 function tick(){
  var bar=document.getElementById('mp-bar'),ex=document.getElementById('xm-adm-b'),want=false;
  try{want=!!(IS_ADMIN&&bar&&!bar.hidden)}catch(e){want=false}
  if(!want){if(ex)ex.remove();return}
  if(ex)return;
  ex=document.createElement('button');ex.type='button';ex.id='xm-adm-b';
  var lb=(typeof x==='function')?x('ad_t'):'لوحة تحكم مدير النظام';
  ex.setAttribute('aria-label',lb);ex.title=lb;
  ex.innerHTML=(typeof SB_IC!=='undefined'&&SB_IC.sh)?('<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+SB_IC.sh+'</svg>'):'';
  ex.onclick=admBack;
  var bell=bar.querySelector('.xt-bell');
  if(bell&&bell.parentNode)bell.parentNode.insertBefore(ex,bell.nextSibling);else bar.appendChild(ex)}
 tick();setInterval(tick,700)})();
/* ---------- gen48: platform co-admins (system owner only) ---------- */
X.pa_tab=['فريق النظام','System team'];
var _va=vAdmin;
vAdmin=async function(){try{var r=await sb.rpc('my_platform_role');ADM.role=(r&&!r.error)?r.data:null}catch(e){ADM.role=null}
 if(ADM.role!=='owner'&&ADM.tab==='pa')ADM.tab='ov';return _va()};
var _ar=admRender;
admRender=function(errTxt){
 try{document.documentElement.classList.add('mp-adm')}catch(e){}
 if(ADM.tab!=='pa'||ADM.role!=='owner')return _ar(errTxt);
 frame('<div class="xt-adh"><span>'+IC2.shield+'</span><div><h1>'+esc(x('ad_t'))+'</h1></div>'+'<button type="button" class="alt" id="ad-app">'+esc(x('role_switch'))+'</button>'+'</div>'+admTabs()+'<div id="ad-b">'+skel(3)+'</div>',true);
 $('.gt-w',gate).classList.add('xt-wide');
 [].forEach.call(gate.querySelectorAll('.xt-tabs button'),function(b){b.onclick=function(){ADM.tab=b.getAttribute('data-t');admRender()}});
 var oa=$('#ad-app',gate);if(oa)oa.onclick=function(){try{setRoleDay('org');sessionStorage.setItem('mp.noadmin','1')}catch(e){}route()};
 aPa().catch(function(e){var b=$('#ad-b',gate);if(b){b.innerHTML=msg('er',admErrText(e))+'<button type="button" class="gt-big" id="ad-retry3">'+esc(x('retry'))+'</button>';var _r3=$('#ad-retry3',gate);if(_r3)_r3.onclick=function(){_r3.disabled=true;vAdmin()}}})};

async function aPa(){
 var b=$('#ad-b',gate),r=await sb.rpc('pa_list');
 if(r.error){var e0=String(r.error.message||'');b.innerHTML=msg('er',/could not find|schema cache|does not exist/i.test(e0)?LL('الميزة تحتاج تشغيل ملف supabase-v7-4.sql مرة واحدة في Supabase.','This needs supabase-v7-4.sql run once in Supabase.'):errText(r.error));return}
 var A=r.data||[];
 var tg=function(c,t2){return '<span class="xt-st '+c+'">'+esc(t2)+'</span>'};
 var h='<style>.pa-c{background:#fff;border-radius:16px;padding:14px;margin:10px 0;box-shadow:0 6px 18px rgba(30,86,104,.08)}.pa-h{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px}.pa-n{font-size:12.5px;opacity:.75;line-height:1.8}.pa-a{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.pa-a button{flex:1 1 90px;min-height:40px;border-radius:12px;border:0;font:600 13px Alexandria,sans-serif;background:#31accc;color:#fff;cursor:pointer}.pa-a button.alt{background:#e3f4f9;color:#1e5668}.pa-a button.bad{background:#fbe9e7;color:#b4361f}.pa-in{width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;border:1.5px solid #b9dbe6;border-radius:12px;font:inherit;font-size:16px;margin-top:8px}</style>'+
  '<div class="pa-c"><div class="pa-h"><b>'+esc(LL('إضافة مساعد للنظام بالإيميل','Add a system assistant by email'))+'</b></div><div class="pa-n">'+esc(LL('اكتب الإيميل المسجل للشخص بالضبط. بعد الإضافة يقدر يدخل لوحة تحكم مدير النظام ويدير العملاء والباقات والمدفوعات والإعلانات معك. أنت وحدك تضيف وتعلّق وتزيل. لا يقدر هو يضيف أحدًا.','Type the exact email the person registered with. They can then enter the system admin panel and help with clients, plans, payments and announcements. Only you can add, suspend or remove. They cannot add anyone.'))+'</div><input id="pa-em" class="pa-in" type="email" dir="ltr" autocomplete="off" placeholder="name@example.com"><div class="pa-a"><button id="pa-add" type="button">'+esc(LL('إضافة','Add'))+'</button></div><div id="pa-m"></div></div>'+
  '<h3>'+esc(LL('مديرو النظام','System admins'))+'</h3>'+
  A.map(function(a,i){var own=a.role==='owner';return '<div class="pa-c"><div class="pa-h"><b>'+esc(a.name||a.email)+'</b><span>'+tg(own?'ok':'',own?LL('المالك','Owner'):LL('مساعد','Assistant'))+(a.suspended?' '+tg('bad',LL('معلّق','Suspended')):'')+'</span></div><div class="pa-n" dir="ltr">'+esc(a.email||'')+'</div>'+
   (own?'':'<div class="pa-a"><button class="alt" data-pa="'+i+'|'+(a.suspended?'activate':'suspend')+'">'+esc(a.suspended?LL('تفعيل','Activate'):LL('تعليق','Suspend'))+'</button><button class="bad" data-pa="'+i+'|remove">'+esc(LL('إزالة','Remove'))+'</button></div>')+'</div>'}).join('');
 b.innerHTML=h;
 var msg2=function(c,t2){b.querySelector('#pa-m').innerHTML=msg(c,t2)};
 b.querySelector('#pa-add').onclick=async function(){var btn=this,em=b.querySelector('#pa-em').value.trim();
  if(!em)return msg2('er',LL('اكتب الإيميل أولاً.','Enter an email first.'));
  if(!confirm(LL('هذا الشخص سيدخل لوحة تحكم النظام كلها. تأكيد الإضافة؟','This person will be able to enter the whole system admin panel. Add them?')))return;
  btn.disabled=true;var rr=await sb.rpc('pa_add_by_email',{p_email:em});btn.disabled=false;
  if(rr.error)return msg2('er',errText(rr.error));
  var st=(rr.data||{}).status;
  if(st==='added'){toast(LL('تمت الإضافة','Added'));await aPa();var m2=b.querySelector('#pa-m');if(m2)m2.innerHTML=msg('ok',LL('تمت إضافة '+((rr.data||{}).name||em)+'. وصله إشعار داخل التطبيق ويقدر يدخل لوحة النظام الآن.','Added '+((rr.data||{}).name||em)+'. They got an in-app notice and can open the admin panel now.'));return}
  msg2(st==='already'?'nt':'er',{not_found:LL('لا يوجد حساب مسجل بهذا الإيميل. اطلب منه إنشاء حساب في التطبيق أولاً.','No account is registered with this email. Ask them to sign up first.'),already:LL('هذا الشخص مضاف بالفعل.','This person is already added.'),self:LL('هذا إيميلك أنت.','That is your own email.'),bad_email:LL('صيغة الإيميل غير صحيحة.','The email format is invalid.')}[st]||LL('تعذر التنفيذ.','Could not complete.'))};
 [].forEach.call(b.querySelectorAll('[data-pa]'),function(bt){bt.onclick=async function(){var p=bt.getAttribute('data-pa').split('|'),a=A[+p[0]];
  if(p[1]==='remove'&&!confirm(LL('إزالة هذا الشخص من مديري النظام؟','Remove this person from the system admins?')))return;
  bt.disabled=true;var rr=await sb.rpc('pa_set',{p_user:a.user_id,p_action:p[1]});
  if(rr.error){bt.disabled=false;return msg2('er',errText(rr.error))}
  toast(LL('تم','Done'));aPa()}})}

/* ---------- gen46: clickable stat cards, hover/press motion, tappable floating logo ---------- */
function mCss(){if(document.getElementById('xm-css'))return;var s=document.createElement('style');s.id='xm-css';
 s.textContent="#mp-gate button.xt-kpi,#mp-gate button.xt-kpi:hover,#mp-gate button.xt-kpi:active,#mp-gate button.xt-kpi:focus,#mp-gate button.xt-kpi:focus-visible{background:#fff!important;color:#17323b!important}#mp-gate button.xt-kpi:hover,#mp-gate button.xt-kpi:active{border-color:#31accc!important}#mp-gate button.xt-kpi span{background:#e4f5fa!important;color:#31accc!important}"+
 "button.xt-kpi{font:inherit;color:inherit;text-align:start;width:100%;cursor:pointer;-webkit-appearance:none;appearance:none}"+
 ".xt-go,.att-stat>div.xm-go{cursor:pointer}"+
 ".xt-kpi,.xt-card,.gt-card,.att-card,.att-stat>div,.xt-rq,.xt-fr,.att-seg,.att-btn,.xt-chips button,.xt-tabs button,.xs-l button,.gt-c,.att-trow,.att-sumbar{transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease,filter .18s ease}"+
 "@media (hover:hover){.xt-kpi:hover,.att-stat>div.xm-go:hover{box-shadow:0 10px 22px rgba(30,86,104,.16);border-color:#31accc}.xt-card:hover,.gt-card:hover,.xt-rq:hover,.att-card:hover{box-shadow:0 5px 12px rgba(30,86,104,.09)}.att-seg:hover,.att-btn:hover,.xt-chips button:hover,.xt-tabs button:hover{filter:brightness(1.02)}.att-btn,.att-seg,.xt-chips button,.xt-tabs button,.gt-card summary,.xt-card button{cursor:pointer}}"+
 ".xt-kpi:active,.att-stat>div.xm-go:active{filter:brightness(.96)}.xt-card:active,.gt-card:active,.att-card:active,.xt-rq:active{filter:brightness(.98)}.att-seg:active,.att-btn:active,.xt-chips button:active,.xt-tabs button:active{filter:brightness(.96)}"+
 ".xt-kpi,.att-stat>div{-webkit-tap-highlight-color:transparent;touch-action:manipulation}"+
 ".xt-fl.xm-on{pointer-events:auto;cursor:pointer}"+
 "@media (prefers-reduced-motion:reduce){.xt-kpi,.xt-card,.gt-card,.att-card,.att-stat>div,.xt-rq,.xt-fr,.att-seg,.att-btn,.xt-chips button,.xt-tabs button,.gt-c,.att-trow,.att-sumbar{transition:none}.xt-kpi:hover,.xt-kpi:active,.xt-card:hover,.att-seg:active,.att-btn:active,.att-stat>div.xm-go:hover,.att-stat>div.xm-go:active,.gt-card:hover,.att-card:hover{transform:none}}"+
 "@keyframes xmw{0%{transform:rotate(0) scale(1)}20%{transform:rotate(-4deg) scale(1.05)}45%{transform:rotate(3deg) scale(1.04)}70%{transform:rotate(-2deg) scale(1.02)}100%{transform:rotate(0) scale(1)}}@keyframes xmp{0%{transform:scale(1)}40%{transform:scale(1.06)}70%{transform:scale(.985)}100%{transform:scale(1)}}"+
 ".xt-kpi,.xt-card,.gt-card,.att-card,.att-stat>div,.xt-rq,.att-seg,.att-btn,.xt-chips button,.xt-tabs button,.xs-l button,.xt-bell,.mp-langbtn{transition:transform .32s cubic-bezier(.34,1.56,.64,1),box-shadow .22s ease,border-color .2s ease,filter .2s ease}"+
 ".xt-kpi:active,.att-stat>div.xm-go:active,.att-seg:active,.att-btn:active,.xt-chips button:active,.xt-tabs button:active,.xs-l button:active,.xt-bell:active{transition-duration:.09s}"+
 "@media (hover:hover){.xt-kpi:hover,.att-stat>div.xm-go:hover{box-shadow:0 10px 24px rgba(30,86,104,.2)!important;border-color:#31accc}.xt-card:hover,.gt-card:hover,.xt-rq:hover,.att-card:hover,.fin-card:hover,.gc-card:hover{box-shadow:0 8px 20px rgba(30,86,104,.15)}.att-seg:hover,.att-btn:hover,.xt-chips button:hover,.xt-tabs button:hover,.xs-l button:hover,.xt-bell:hover,.mp-langbtn:hover{filter:brightness(1.05)}}"+
 ".xt-kpi:active,.att-stat>div.xm-go:active{box-shadow:0 2px 6px rgba(30,86,104,.12)!important;filter:brightness(.93)}.att-seg:active,.att-btn:active,.xt-chips button:active,.xt-tabs button:active,.xs-l button:active,.xt-bell:active,.mp-langbtn:active{filter:brightness(.9)}.xt-card:active,.gt-card:active,.att-card:active,.xt-rq:active,.fin-card:active,.gc-card:active{filter:brightness(.94)}"+
 ""+
 "@media (prefers-reduced-motion:reduce){.xt-kpi span,.att-seg .gi,.att-seg svg,.att-btn svg,.xs-l button svg,.xt-tabs button svg,.xt-card button svg,.xt-bell svg{animation:none!important}.xt-kpi,.xt-card,.gt-card,.att-card,.att-stat>div,.xt-rq,.att-seg,.att-btn,.xt-chips button,.xt-tabs button,.xs-l button,.xt-bell,.mp-langbtn{transition:none!important;transform:none!important}.xt-card :is(svg,.gi),.gt-card :is(svg,.gi),.att-card :is(svg,.gi),.xt-rq :is(svg,.gi),.fin-card :is(svg,.gi),.gc-card :is(svg,.gi),.gt-c :is(svg,.gi),.att-stat>div :is(svg,.gi){transition:none!important;transform:none!important}}"+
 ":is(button:not(:disabled):not(.xs-h):not(.xs-ov),[role=button],a[href],summary,.att-chip,.gc-card,.fin-card,.task-row){transition:transform .32s cubic-bezier(.34,1.56,.64,1),box-shadow .22s ease,filter .2s ease;-webkit-tap-highlight-color:transparent;touch-action:manipulation}"+
 "@media (hover:hover){:is(button:not(:disabled):not(.xs-h):not(.xs-ov),[role=button],a[href],summary,.att-chip,.gc-card,.fin-card,.task-row):hover{box-shadow:0 4px 10px rgba(30,86,104,.09)}}"+
 ":is(button:not(:disabled):not(.xs-h):not(.xs-ov),[role=button],a[href],summary,.att-chip,.gc-card,.fin-card,.task-row):active{transition-duration:.09s;box-shadow:0 1px 4px rgba(30,86,104,.09)}"+
 "@media (prefers-reduced-motion:reduce){:is(button:not(:disabled):not(.xs-h):not(.xs-ov),[role=button],a[href],summary,.att-chip,.gc-card,.fin-card,.task-row),:is(button:not(:disabled):not(.xs-h):not(.xs-ov),[role=button],a[href],summary,.att-chip,.gc-card,.fin-card,.task-row) :is(svg,.gi){transition:none!important;animation:none!important;transform:none!important}}"+
 ".xt-fl{left:12px!important;bottom:78px!important;width:76px!important;height:76px!important}.xt-fl .f,.xt-fl .b,.xt-fl .e{border-radius:26px!important}.xt-fl img{width:52px!important}@media (max-width:600px){.xt-fl{width:46px!important;height:46px!important;bottom:76px!important}.xt-fl .f,.xt-fl .b,.xt-fl .e{border-radius:15px!important}.xt-fl img{width:31px!important}}"+
 "@keyframes xmsp{0%{opacity:0;transform:scale(.2) rotate(0)}40%{opacity:1;transform:scale(1.2) rotate(40deg)}100%{opacity:0;transform:scale(.4) rotate(90deg)}}.xt-fl.xm-spk::before,.xt-fl.xm-spk::after{content:'\\2726';position:absolute;color:#fdbb5a;font-size:22px;line-height:1;text-shadow:0 0 6px #fff;animation:xmsp 1s ease-out infinite;pointer-events:none}.xt-fl.xm-spk::before{top:-14px;right:-8px}.xt-fl.xm-spk::after{bottom:-6px;left:-12px;font-size:16px;animation-delay:.35s;color:#31accc}"+
 "#mp-bar .mp-who b,#mp-bar .mp-who small,#mp-bar .mp-who>span:not(.mp-bar-r){display:none!important}#xa-dd,button#xa-dd{border:2px solid #fdbb5a!important;box-sizing:border-box}"+
 "html.mpg-pending body>div.xt-fl:not(#x){visibility:visible!important}"+
 "/* v8.5-5 stronger icon motion: icons tilt/scale, targets never move */"+
 ":is(button:not(:disabled),[role=button]) :is(svg,.gi){transition:transform .2s cubic-bezier(.34,1.7,.5,1)}"+
 "@media (hover:hover){:is(button:not(:disabled),[role=button]):hover :is(svg,.gi){transform:none}}"+ ".att-seg:not(:disabled):hover .gi,.att-btn:not(:disabled):hover .gi,#mp-bar button:hover .gi,#mp-psheet button:hover .gi{transform:none}"+

 ":is(button:not(:disabled),[role=button]):active :is(svg,.gi){transform:none;transition-duration:.08s}"+ ".att-seg:not(:disabled):active .gi,.att-btn:not(:disabled):active .gi{transform:none;transition-duration:.08s}"+

 ".xt-card :is(svg,.gi),.gt-card :is(svg,.gi),.att-card :is(svg,.gi),.xt-rq :is(svg,.gi),.fin-card :is(svg,.gi),.gc-card :is(svg,.gi),.gt-c :is(svg,.gi),.att-stat>div :is(svg,.gi){transition:transform .22s cubic-bezier(.34,1.6,.5,1)}"+
 "@media (hover:hover){.xt-card:hover,.gt-card:hover,.att-card:hover,.xt-rq:hover,.fin-card:hover,.gc-card:hover,.set-card:hover,.xt-kpi:hover,.att-stat>div.xm-go:hover,.gt-c:hover{transform:none}}"+  "@media (hover:hover){.xt-card:hover :is(svg,.gi),.gt-card:hover :is(svg,.gi),.att-card:hover :is(svg,.gi),.xt-rq:hover :is(svg,.gi),.fin-card:hover :is(svg,.gi),.gc-card:hover :is(svg,.gi),.gt-c:hover :is(svg,.gi),.att-stat>div:hover :is(svg,.gi){transform:none}}"+
 ".xt-card:active :is(svg,.gi),.gt-card:active :is(svg,.gi),.att-card:active :is(svg,.gi),.xt-rq:active :is(svg,.gi),.fin-card:active :is(svg,.gi),.gc-card:active :is(svg,.gi),.gt-c:active :is(svg,.gi),.att-stat>div:active :is(svg,.gi){transform:none;transition-duration:.08s}"+
 "@media (prefers-reduced-motion:reduce){:is(button:not(:disabled),[role=button]) :is(svg,.gi){transition:none!important;transform:none!important}}"+
 "@media (hover:hover){.xm-ring .xt-bell:hover svg{animation:none!important;transform:none}}"+
 ".xm-ring .xt-bell:active svg{animation:none!important;transform:none;transition-duration:.08s}"+
 ".xm-ring .xt-bell{color:#c98a00!important}"+
 "@keyframes xmring{0%,100%{transform:rotate(0)}10%{transform:rotate(13deg)}20%{transform:rotate(-11deg)}30%{transform:rotate(7deg)}40%{transform:rotate(-4deg)}50%{transform:rotate(0)}}"+
 ".xm-ring .xt-bell svg{animation:xmring 1.7s ease-in-out infinite;transform-origin:50% 0}"+
 "@media (prefers-reduced-motion:reduce){.xm-ring .xt-bell svg{animation:none!important}}";

 document.head.appendChild(s)}
var XM_MAP=[[/الموظفون|staff/i,'emp'],[/صافي|net pay/i,'pay'],[/الغياب|absent/i,'att'],[/التأخير|late/i,'att'],[/معلقة|pending/i,'adv'],[/السلف|advance/i,'adv']];
function xmTab(key){var t=sbTabs();if(!t)return null;var f=null;[].forEach.call(t.children,function(b){if(tabKey(b)===key&&b.style.display!=='none')f=b});return f}
function xmStat(){var c=document.querySelectorAll('.att-stat');if(!c.length)return;[].forEach.call(c,function(g){if(g.closest('.att-pdf')||g.__xm)return;g.__xm=1;[].forEach.call(g.children,function(d){var sm=d.querySelector('small'),lb=sm?sm.textContent:'',k=null;XM_MAP.forEach(function(p){if(!k&&p[0].test(lb))k=p[1]});if(!k)return;d.__xk=k})});
 [].forEach.call(document.querySelectorAll('.att-stat>div'),function(d){if(d.__xk){var b=xmTab(d.__xk);d.classList.toggle('xm-go',!!b);if(b){d.setAttribute('role','button');d.tabIndex=0}}})}
function xmBoot(){mCss();document.addEventListener('touchstart',function(){},{passive:true});setInterval(xmStat,700);setInterval(xmFin,300);setInterval(function(){var f=document.querySelector('.chk-fab');if(f){var hide=!!(ORG&&ORG.role==='owner')||sbCtx()==='adm';f.style.setProperty('display',hide?'none':'','important')}},400);
 document.addEventListener('click',function(ev){var d=ev.target.closest&&ev.target.closest('.att-stat>div.xm-go');if(!d||!d.__xk)return;var b=xmTab(d.__xk);if(b){b.click();try{window.scrollTo({top:0,behavior:'smooth'})}catch(e){}}});
 document.addEventListener('keydown',function(ev){if((ev.key==='Enter'||ev.key===' ')&&ev.target.classList&&ev.target.classList.contains('xm-go')){ev.preventDefault();ev.target.click()}});
 setInterval(function(){if(!FL_EL)return;var on=FL_EL.style.opacity>0.5;FL_EL.classList.toggle('xm-on',on);if(!FL_EL.__xm){FL_EL.__xm=1;FL_EL.addEventListener('click',function(ev){ev.stopPropagation();FL_EL.style.filter='brightness(1.15)';setTimeout(function(){FL_EL.style.filter=''},180);/* v8-5-99: logo keeps its motion only, never opens the nav drawer */})}},300)}

function xmExp(bn){if(!bn)return;var o=bn.querySelector('.xt-exp');if(o)o.remove();
 if(!(PLAN&&ORG&&ORG.role==='owner'&&!PLAN.expired&&PLAN.days_left!=null&&PLAN.days_left>=0&&PLAN.days_left<=30))return;
 var en=lang()==='en',n=PLAN.days_left,tx=en?(n+' day'+(n===1?'':'s')+' left until the subscription ends'):('\u0645\u062a\u0628\u0642\u064a '+n+' \u064a\u0648\u0645 \u0639\u0644\u0649 \u0627\u0646\u062a\u0647\u0627\u0621 \u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643');
 var e=document.createElement('button');e.type='button';e.className='xt-exp';e.innerHTML='<span>'+IC2.clock+'</span><b>'+esc(tx)+'</b>';e.onclick=openPlans;bn.appendChild(e);
 var li=bn.querySelector('.xt-bl');if(li){var cs=getComputedStyle(bn);if(cs.position==='static')bn.style.position='relative';var t=li.getBoundingClientRect().bottom-bn.getBoundingClientRect().top+5;e.style.top=Math.max(64,Math.round(t))+'px';bn.style.minHeight=(Math.max(64,Math.round(t))+e.offsetHeight+10)+'px'}}
(function(){var s=document.createElement('style');s.textContent=".xt-exp{position:absolute;left:10px;top:64px;width:106px;max-width:36%;box-sizing:border-box;display:flex;align-items:center;gap:5px;background:#fdbb5a;color:#4a2e00;border:0;border-radius:12px;padding:4px 8px;font:700 10.5px/1.3 Alexandria,Tahoma,sans-serif;cursor:pointer;text-align:start;box-shadow:0 2px 6px rgba(0,0,0,.15)}.xt-exp span{flex:none;width:16px;height:16px;display:grid;place-items:center}.xt-exp svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2}.xt-exp b{font-weight:700;min-width:0}";document.head.appendChild(s)})();

/* finance holds advances: the advances tab is hidden and reached through a sub-switch */
(function(){var s=document.createElement('style');s.textContent="[data-xm=adv]{display:none!important}#xm-fs{display:flex;gap:8px;margin:2px 0 14px;font-family:Alexandria,system-ui,sans-serif}#xm-fs button{flex:1 1 40%;min-height:44px;padding:0 8px;border-radius:14px;border:1.5px solid #31accc;background:#fff;color:#1f6f86;font:700 14px Alexandria,system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}#xm-fs button.on{background:#31accc;color:#fff}#xm-fs svg{width:18px;height:18px}";document.head.appendChild(s)})();
function xmFin(){var t=sbTabs();if(!t)return;var A=null,F=null;[].forEach.call(t.children,function(b){var k=tabKey(b);if(k==='adv')A=b;else if(k==='fin')F=b});
 if(!A)return;A.setAttribute('data-xm','adv');
 var aOn=/\bis-on\b/.test(A.className),fOn=F&&/\bis-on\b/.test(F.className);
 if(F){if(aOn){var cs=getComputedStyle(A.style.display==='none'?F:A);F.setAttribute('data-xm-on','1');F.style.background='#31accc';F.style.color='#fff';F.style.borderColor='#31accc';F.style.boxShadow='0 6px 14px rgba(49,172,204,.3)'}else if(F.getAttribute('data-xm-on')){F.removeAttribute('data-xm-on');['background','color','borderColor','boxShadow'].forEach(function(p){F.style[p]=''})}}
 var bar=document.getElementById('xm-fs');
 if(!(aOn||fOn)||!F||!permFor('adv')){if(bar)bar.remove();return}
 if(!bar){bar=document.createElement('div');bar.id='xm-fs';bar.dir=dirOf();
  bar.innerHTML='<button type="button" data-g="fin">'+sbIc('fin')+'<span>'+esc((F.textContent||'').trim())+'</span></button><button type="button" data-g="adv">'+sbIc('adv')+'<span>'+esc((A.textContent||'').trim())+'</span></button>';
  [].forEach.call(bar.querySelectorAll('button'),function(b){b.onclick=function(){var T=b.getAttribute('data-g')==='adv'?A:F;if(!/\bis-on\b/.test(T.className))T.click()}});
  t.insertAdjacentElement('afterend',bar)}
 else if(bar.previousElementSibling!==t)t.insertAdjacentElement('afterend',bar);
 [].forEach.call(bar.querySelectorAll('button'),function(b){b.classList.toggle('on',(b.getAttribute('data-g')==='adv')===aOn)})}
/* ---------- v8.5-8: tabs entrance-animation fix + real card lift ---------- */
(function(){
 var s=document.createElement('style');s.id='xm-motion2-css';
 s.textContent=
 /* gicon/gpop entrance animations replay on every bar re-render; while playing they override hover transforms and leave icons looking stuck-tilted. Off everywhere so icons rest straight and hover/press transforms always apply. */
 '.att-seg,.att-seg .gi{animation:none!important}'+
 /* card lift: transform only, no layout shift, click targets stable */
 '.xt-card,.gt-card,.att-card,.xt-rq,.fin-card,.gc-card,.set-card,.xt-kpi,.att-stat>div.xm-go,.gt-c{transition:transform .22s cubic-bezier(.34,1.4,.5,1),box-shadow .2s ease,border-color .2s ease,filter .2s ease}'+
 '@media (hover:hover){.xt-card:hover,.gt-card:hover,.att-card:hover,.xt-rq:hover,.fin-card:hover,.gc-card:hover,.set-card:hover,.xt-kpi:hover,.att-stat>div.xm-go:hover,.gt-c:hover}'+
 '.xt-card:active,.gt-card:active,.att-card:active,.xt-rq:active,.fin-card:active,.gc-card:active,.set-card:active,.xt-kpi:active,.att-stat>div.xm-go:active,.gt-c:active{transform:none;transition-duration:.09s}'+
 /* settings-card icon wrapper + task-row icons: beat pre-existing equal/higher specificity hovers */
 '.set-card .set-ic,.set-card :is(svg,.gi){transition:transform .22s cubic-bezier(.34,1.6,.5,1)}'+
 '@media (hover:hover){.set-card:hover .set-ic,.set-card:hover :is(svg,.gi){transform:none}.att-btn.task-row:hover .task-ic{transform:none}}'+
 '.att-btn.task-row:active .task-ic{transform:none;transition-duration:.08s}'+
 /* reduced motion: nothing moves */
 '@media (prefers-reduced-motion:reduce){.xt-card,.gt-card,.att-card,.xt-rq,.fin-card,.gc-card,.set-card,.xt-kpi,.att-stat>div.xm-go,.gt-c,.xt-card:hover,.gt-card:hover,.att-card:hover,.xt-rq:hover,.fin-card:hover,.gc-card:hover,.set-card:hover,.xt-kpi:hover,.att-stat>div.xm-go:hover,.gt-c:hover,.xt-card:active,.gt-card:active,.att-card:active,.xt-rq:active,.fin-card:active,.gc-card:active,.set-card:active,.xt-kpi:active,.att-stat>div.xm-go:active,.gt-c:active,.set-card:hover .set-ic,.set-card:hover :is(svg,.gi),.att-btn.task-row:hover .task-ic,.att-btn.task-row:active .task-ic{transform:none!important;transition:none!important}}'+
 '';
 document.head.appendChild(s);
})();

/* ---------- v7.9: quick attendance cards + today-open clinic filter ----------
   A compact panel pinned at the top of the attendance screen (follows the viewed day, past or today):
   one-tap "present" cards for every employee due today, a "mark all" button,
   and clinic chips limited to clinics working today (with an "All" option,
   remembered per device). All writes go through the app's own UI (native
   chips/rows) so React state, localStorage buckets, logs and cloud sync stay
   consistent; a direct bucket write is only a rare fallback. */
var QC_LSK='attapp:xm.qc',QC_EL=null,QC_SIG='',QC_BUSY=false;
function qcP2(x){return('0'+x).slice(-2)}
function qcToday(){var d=new Date();return d.getFullYear()+'-'+qcP2(d.getMonth()+1)+'-'+qcP2(d.getDate())}
function qcViewDate(){var b=document.querySelectorAll('.att-date strong bdi');for(var i=0;i<b.length;i++){var t=(b[i].textContent||'').trim();if(/^\d{4}-\d{2}-\d{2}$/.test(t))return t}return qcToday()}
function qcDowOf(td){var p=td.split('-');return new Date(+p[0],+p[1]-1,+p[2]).getDay()}
function qcLSg(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function qcEn(){try{return typeof lang==='function'&&lang()==='en'}catch(e){return false}}
function qcT(a,e){return qcEn()?e:a}
var QC_IC={all:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',cl:'<path d="M5 21V5a1 1 0 011-1h12a1 1 0 011 1v16M3 21h18M12 8v5M9.5 10.5h5M10 21v-3h4v3"/>'};
function qcIcon(k){return '<svg class="gi" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(QC_IC[k]||'')+'</svg>'}
var QC_DOW=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],QC_DOWE=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function qcCfg(){var c=qcLSg('attapp:cfg.v2',{});return(c&&c.clinics)||[]}
function qcEmpList(){var e=qcLSg('attapp:emp.v2',{});return(e&&e.list)||[]}
function qcClosedMap(){var c=qcLSg('attapp:cl.v2',{});return(c&&c.m)||{}}
function qcIsClosed(cn){var m=qcClosedMap()[qcViewDate().slice(0,7)];if(!m)return false;return m.cc?!!m.cc[cn]:m.st==='closed'}
function qcIsOpenOn(cn,td){var cl=(qcCfg()[cn-1]||{});if(!cl||cl.active===false)return false;
 var days=(cl.days&&cl.days.length?cl.days:[6,0,1,2,3,4]);if(days.indexOf(qcDowOf(td))<0)return false;
 if((cl.hol||[]).some(function(h){return h&&h.d===td}))return false;return true}
function qcOpenClinics(td0){var td=td0||qcViewDate(),dow=qcDowOf(td),out=[];
 qcCfg().forEach(function(cl,i){var cn=i+1;if(cl.active===false)return;
  var days=(cl.days&&cl.days.length?cl.days:[6,0,1,2,3,4]);if(days.indexOf(dow)<0)return;
  if((cl.hol||[]).some(function(h){return h.d===td}))return;
  out.push(cn)});return out}
function qcLink(e,cn){return((e&&e.links)||[]).filter(function(l){return l.c===cn})[0]||null}
function qcDue(e,cl,link){var td=qcViewDate(),dow=qcDowOf(td);
 if(!e||e.status!=='A')return false;if(e.start&&e.start>td)return false;if(link&&link.end&&td>link.end)return false;
 if(cl&&(cl.hol||[]).some(function(h){return h&&h.d===td}))return false;
 var days=(link.days&&link.days.length?link.days:(cl.days||[]));return days.indexOf(dow)>=0}
function qcRecOf(cn,e,link){var vd=qcViewDate(),b=qcLSg('attapp:a.'+vd.slice(0,7)+'.'+cn,{}),day=+vd.slice(8);
 for(var s=0;s<4;s++){var r=b[e.id+'.'+day+'.'+(s===0?(link.shift||0):s)];if(r&&/^[PHAULS]/.test(String(r)))return r}
 return null}
function qcStOf(cn,e,link){try{var vd=qcViewDate(),b=qcLSg('attapp:a.'+vd.slice(0,7)+'.'+cn,{}),r=b[e.id+'.'+(+vd.slice(8))+'.'+(link.shift||0)];return r?String(r).split(',')[0]:''}catch(x){return ''}}
function qcDefSel(){var o=qcOpenClinics();return o.length===1?o[0]:'all'}
function qcSel(){
 /* one scope with the attendance screen; the boot rule has already moved a stale pick to the branch open today */
 if(!window.__qcExplicit&&window.__qcDefault!=null)return window.__qcDefault;
 var shared=null;try{var w=window.__attClin;if(w!=null&&w!=='')shared=(w==='all'?'all':(+w||0))}catch(e){}
 if(shared!=null)return (shared==='all'||!(+shared>0))?'all':+shared;
 var open=qcOpenClinics(qcToday());
 var s=qcLSg(QC_LSK,{c:null}),saved=(s&&s.c!=null)?s.c:null;
 if(saved!=null&&saved!=='all'&&+saved>0&&open.indexOf(+saved)>=0)return +saved;
 if(open.length===1)return open[0];
 return 'all'}
function qcSetScope(k){
 try{if(k==='all'){window.__attClin='all';window.dispatchEvent(new CustomEvent('att:scope',{detail:'all'}))}
  else{window.__attClin=+k;window.dispatchEvent(new CustomEvent('att:scope',{detail:+k}))}}catch(e){}
 try{var nav=qcLSg('attnav:v1',{});if(k!=='all'){nav['att.c']=+k;localStorage.setItem('attnav:v1',JSON.stringify(nav))}}catch(e){}
}
function qcSetSel(c){try{localStorage.setItem(QC_LSK,JSON.stringify({c:c}))}catch(e){}}
function qcNavC(){var n=qcLSg('attnav:v1',{});return n['att.c']||1}
function qcChipEl(cn){var cls=qcCfg(),cur=qcNavC(),nums=cls.map(function(_,i){return i+1}).filter(function(p){return cls[p-1].active!==false||p===cur});
 var chips=[].slice.call(document.querySelectorAll('.att-office .att-seg')),nm=String((cls[cn-1]||{}).name||'').trim();
 if(nm){var hit=chips.filter(function(b){return (b.textContent||'').trim()===nm})[0];if(hit)return hit}
 if(chips.length!==nums.length)return null;
 var k=nums.indexOf(cn);return k<0?null:chips[k]}
function qcNativeList(cn){var td=qcViewDate();return qcEmpList().filter(function(e){var l=qcLink(e,cn);
 if(!l)return false;if(l.end&&td>l.end)return false;
 return e.status!=='S'&&!((e.status==='E'||e.status==='D')&&e.end&&td>e.end)}).map(function(e){return{e:e,l:qcLink(e,cn)}})}
function qcWait(ms){return new Promise(function(r){setTimeout(r,ms)})}
async function qcSyncClinic(cn){
 if(qcNavC()===cn){var y0=qcNativeList(cn).length,r0=document.querySelectorAll('.att-list > .att-card').length;if(r0===y0)return true}
 var ch=qcChipEl(cn);if(!ch)return false;ch.click();
 for(var i=0;i<18;i++){await qcWait(90);
  if(qcNavC()===cn&&document.querySelectorAll('.att-list > .att-card').length===qcNativeList(cn).length)return true}
 return false}
function qcDirectWrite(cn,e,link,st){ // fallback only: native row not reachable
 var vd=qcViewDate(),ym=vd.slice(0,7),key='attapp:a.'+ym+'.'+cn,b=qcLSg(key,{}),cl=qcCfg()[cn-1]||{},sh=(cl.shifts||[])[link.shift||0]||{};
 var _cd=String(st||'P');b[e.id+'.'+(+vd.slice(8))+'.'+(link.shift||0)]=((_cd==='A'||_cd==='U'||_cd==='L'||_cd==='S'||_cd==='H')?_cd:('P,'+(sh.s||'')+','+(sh.e||'')).replace(/,+$/,''));
 try{localStorage.setItem(key,JSON.stringify(b))}catch(x){}
 try{window.dispatchEvent(new CustomEvent('attapp:store',{detail:{cn:cn,day:+vd.slice(8),shift:(link.shift||0),st:String(st||'P'),emp:String(e&&e.id)}}))}catch(x){}}
async function qcMark(cn,e,link){return qcMarkSt(cn,e,link,'P')}
async function qcMarkSt(cn,e,link,st){
 if(QC_BUSY||qcIsClosed(cn)){try{qcRender(true)}catch(x){}return}
 var oth0=qcRecOther(e,cn);
 if(oth0){QC_MSG=(e&&e.name?e.name+' ':'')+'مسجل في '+((qcCfg()[oth0-1]||{}).name||('فرع '+oth0))+' النهارده — مش هيتكتب تاني';try{qcRender(true)}catch(x){}return}
 QC_BUSY=true;
 try{
  var ok=await qcSyncClinic(cn),done=false;
  if(ok){var y=qcNativeList(cn),idx=-1;for(var i=0;i<y.length;i++)if(y[i].e.id===e.id){idx=i;break}
   var rows=[].slice.call(document.querySelectorAll('.att-list > .att-card'));
   var card=rows.filter(function(x){return String(x.getAttribute('data-id')||'')===String(e.id)&&String(x.getAttribute('data-c')||'')===String(cn)})[0];
   if(card){var chip=card.querySelector('.att-seg.k-'+st);
    if(chip&&!chip.disabled){chip.click();await qcWait(320);
     done=!!qcRecOf(cn,e,link)}}}
  if(!done&&qcStOf(cn,e,link)!==String(st||'P')){qcDirectWrite(cn,e,link,st)}
 }catch(x){}
 QC_BUSY=false;qcRender(true)}
async function qcMarkAll(){
 /* marks exactly the cards shown: the branch in view, on the day in the date bar, and never re-stamps a recorded row */
 if(QC_BULK)return;QC_BULK=true;
 var done=0,al=0,ot=0,sh=0,cl=0,fa=0;
 try{
  var view=qcViewClinics(),td=qcViewDate();
  for(var i=0;i<view.length;i++){
   var cn=view[i],cl0=qcCfg()[cn-1]||{};
   if(qcIsClosed(cn)){cl++;continue}
   if(!qcIsOpenOn(cn,td)){sh++;continue}
   var list=qcEmpList().filter(function(e){var l=qcLink(e,cn);return l&&qcDue(e,cl0,l)});
   if(!list.length){sh++;continue}
   if(!(await qcSyncClinic(cn))){fa++;continue}
   for(var j=0;j<list.length;j++){
    var e=list[j],link=qcLink(e,cn);
    if(qcRecOf(cn,e,link)){al++;continue}
    if(qcRecOther(e,cn)){ot++;continue}
    await qcMarkSt(cn,e,link,'P');
    if(qcRecOf(cn,e,link))done++;else fa++;
   }
  }
 }catch(x){fa++}
 QC_BULK=false;
 var parts=[];
 if(done)parts.push('اتحضّر '+done);
 if(al)parts.push(al+' مسجل قبل كده (مش اتغيّر)');
 if(ot)parts.push(ot+' مسجل في فرع تاني (مش اتكرر)');
 if(sh)parts.push(sh+' مفيش وردية في اليوم ده');
 if(cl)parts.push(cl+' الشهر مقفول');
 if(fa)parts.push(fa+' ماقدرتش أسجله');
 QC_MSG=done?parts.join(' · '):(parts.length?('مفيش حد اتسجل — '+parts.join(' · ')):'مفيش حد في القائمة النهارده.');
 qcRender(true)}
var QC_BULK=false,QC_MSG='';
function qcRecOther(e,cn){var td=qcViewDate(),cls=qcCfg().map(function(_,i){return i+1});
 for(var i=0;i<cls.length;i++){var c=cls[i];if(c===cn)continue;var l=qcLink(e,c);if(!l)continue;
  if(l.end&&td>l.end)continue;if(qcRecOf(c,e,l))return c}
 return 0}
function qcAllClinics(){var cls=qcCfg();return cls.map(function(_,i){return i+1}).filter(function(p){return cls[p-1].active!==false})}
function qcViewClinics(){var all=qcAllClinics();if(all.length<=1)return all;
 var s=qcSel();if(s!=='all'&&all.indexOf(+s)>=0)return[+s];return all}
function qcEsc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function qcStLabel(st,rec){var p=String(rec||'').split(','),tm=p[1]?(' · '+p[1]):'';
 if(st==='P')return{cls:'ok',tx:qcT('حاضر','Present')+tm};
 if(st==='A')return{cls:'bad',tx:qcT('غائب','Absent')};
 if(st==='L')return{cls:'inf',tx:qcT('إجازة','Leave')};
 if(st==='S')return{cls:'inf',tx:qcT('مرضي','Sick')};
 if(st==='H')return{cls:'ok',tx:qcT('عمل في عطلة','Holiday work')+tm};
 if(st==='U')return{cls:'bad',tx:qcT('بدون أجر','Unpaid')};
 return{cls:'inf',tx:st}}
function qcRender(force){
 var panel=document.getElementById('xm-qc');if(!panel)return;
 var open=qcOpenClinics(),view=qcViewClinics(),td=qcViewDate(),dow=qcDowOf(td),multi=view.length>1;
 var sig=open.join('.')+'|'+view.join('.')+'|'+td+'|'+qcSel()+'|'+qcNavC()+'|'+(qcEn()?'e':'a');
 var cards='';
 view.forEach(function(cn){var cl=qcCfg()[cn-1]||{},closed=qcIsClosed(cn),list=qcEmpList().filter(function(e){var l=qcLink(e,cn);return l&&qcDue(e,cl,l)});
  list.forEach(function(e){var link=qcLink(e,cn),rec=qcRecOf(cn,e,link);sig+='#'+cn+'.'+e.id+'.'+(rec||'-');
   var sh=(cl.shifts||[])[link.shift||0]||{};
   cards+='<div class="xm-qc-c"><div class="xm-qc-n">'+qcEsc(e.name)+'</div>'+
    '<div class="xm-qc-s">'+(multi?qcEsc(cl.name||'')+' · ':'')+qcEsc(sh.n||'')+'</div>'+
    (rec?'<div class="xm-qc-st '+qcStLabel(rec.split(",")[0],rec).cls+'">'+qcEsc(qcStLabel(rec.split(",")[0],rec).tx)+'</div>'
        :closed?'<div class="xm-qc-st inf">'+qcT('الشهر مغلق','Month closed')+'</div>'
        :'<div class="xm-qc-btns">'+[['P','p','حاضر','Present'],['A','a','غائب','Absent'],['L','l','إجازة','Leave'],['S','s','مرضي','Sick'],['H','h','عمل في عطلة','Holiday work'],['U','u','بدون أجر','Unpaid']].map(function(q0){return '<button type="button" class="xm-qc-b '+q0[1]+'" data-c="'+cn+'" data-e="'+e.id+'" data-st="'+q0[0]+'">'+qcT(q0[2],q0[3])+'</button>'}).join('')+'</div>')+'</div>'})});
 if(!cards){
  var shut=view.filter(function(cn){return !qcIsOpenOn(cn,td)}).map(function(cn){return qcEsc((qcCfg()[cn-1]||{}).name||('منشأة '+cn))});
  if(shut.length&&shut.length===view.length)cards='<div class="xm-qc-none">'+shut.map(function(nm){return nm+' '+qcT('مقفلة اليوم','closed today')}).join(' · ')+'</div>';
  else cards='<div class="xm-qc-none">'+qcT('لا يوجد موظفون يعملون اليوم.','No employees due today.')+'</div>'}
 if(!force&&sig===QC_SIG)return;QC_SIG=sig;
 var chips='';
 var allc=qcAllClinics();
 if(allc.length>1){chips='<div class="xm-qc-cl"><button type="button" data-k="all" class="xm-qc-chip'+(view.length>1?' on':'')+'">'+qcIcon('all')+qcT('كل المنشآت','All facilities')+'</button>'+
  allc.map(function(cn){return'<button type="button" data-k="'+cn+'" class="xm-qc-chip'+(view.length===1&&view[0]===cn?' on':'')+'">'+qcIcon('cl')+qcEsc((qcCfg()[cn-1]||{}).name||cn)+'</button>'}).join('')+'</div>'}
 panel.innerHTML='<div class="xm-qc-h"><b>⚡ '+qcT('تحضير سريع','Quick check-in')+'</b><span class="xm-qc-d">'+qcEsc(qcEn()?QC_DOWE[dow]:QC_DOW[dow])+' <bdi dir="ltr">'+td+'</bdi></span>'+
  '<button type="button" class="xm-qc-all" id="xm-qc-all"'+(cards.indexOf('xm-qc-none')>=0?' disabled':'')+'>'+qcT('تحضير الكل','Mark all')+(view.length===1?(' · '+qcEsc((qcCfg()[view[0]-1]||{}).name||('منشأة '+view[0]))):'')+'</button></div>'+chips+
  (QC_MSG?'<div class="xm-qc-msg">'+qcEsc(QC_MSG)+'</div>':'')+
  '<div class="xm-qc-grid">'+cards+'</div>'}
try{window.addEventListener('att:scope',function(ev){try{if(window.__qcMine)return;window.__qcExplicit=true;QC_MSG='';var v=(ev&&ev.detail!=null)?ev.detail:window.__attClin;
 qcSetSel(v==='all'?'all':(+v||'all'));QC_SIG='';qcRender(true)}catch(e){}})}catch(e){}
function qcBootScope(){
 try{
  var open=qcOpenClinics(qcToday());
  var a=null;try{a=window.__attClinics&&window.__attClinics()}catch(e){a=null}
  if(a&&a.length)open=open.filter(function(c){return a.indexOf(+c)>=0});
  /* one branch working today -> it is the default; several or none -> «all»; a saved pick never beats today */
  window.__qcDefault=(open.length===1?open[0]:'all');
  if(open.length===1){
   var nav=qcLSg('attnav:v1',{}),cur=+nav['att.c']||1;
   if(cur!==open[0]){nav['att.c']=open[0];localStorage.setItem('attnav:v1',JSON.stringify(nav))}
   try{window.__attClin=open[0]}catch(e){}
  }else{
   var put=function(){try{if(window.__qcExplicit)return;window.__qcMine=true;window.__attClin='all';window.dispatchEvent(new CustomEvent('att:scope',{detail:'all'}));window.__qcMine=false}catch(e){}};
   put();setTimeout(put,1200);
  }
 }catch(e){}
}
try{qcBootScope()}catch(e){}
function qcTick(){
 var on=false;
 try{
  var seg=document.querySelector('.att-tabs8 .att-seg.is-on,.att-tabs8 .att-seg.on');
  var bdis=[].slice.call(document.querySelectorAll('.att-date strong bdi')),dtxt='';
  for(var bi=0;bi<bdis.length;bi++){var bt=bdis[bi].textContent.trim();if(/^\d{4}-\d{2}-\d{2}$/.test(bt)){dtxt=bt;break}}
  on=!!(seg&&/الحضور|Attendance/.test(seg.textContent)&&dtxt&&dtxt<=qcToday());
  if(on){if(document.documentElement.classList.contains('att-guest'))on=false;
   if(typeof sbCtx==='function'&&sbCtx()==='adm')on=false;
   if(typeof canWrite==='function'&&!canWrite())on=false}
 }catch(e){on=false}
 var panel=document.getElementById('xm-qc');
 if(!on){if(panel)panel.remove();QC_SIG='';document.body.classList.remove('xm-qc');return}
 if(!panel){panel=document.createElement('div');panel.id='xm-qc';panel.dir=qcEn()?'ltr':'rtl';
  var anchor=document.querySelector('.att-office')||document.querySelector('.att-tabs8');
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(panel,anchor.nextSibling);else return;
  panel.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;
   if(b.id==='xm-qc-all'){qcMarkAll();return}
   if(b.classList.contains('xm-qc-chip')){var k=b.getAttribute('data-k');
    window.__qcExplicit=true;QC_MSG='';
    if(k==='all'){qcSetSel('all');qcSetScope('all')}else{qcSetSel(+k);qcSyncClinic(+k)}
    QC_SIG='';qcRender(true);return}
   if(b.classList.contains('xm-qc-b')){var cn=+b.getAttribute('data-c'),id=String(b.getAttribute('data-e'));
    var e=qcEmpList().filter(function(x){return String(x.id)===id})[0],link=qcLink(e,cn);
    if(e&&link){if(QC_BUSY||qcIsClosed(cn)){try{qcRender(true)}catch(x){}return}b.disabled=true;qcMarkSt(cn,e,link,b.getAttribute('data-st')||(b.getAttribute('data-x')?'A':'P')).then(function(){try{qcRender(true)}catch(x){}})}return}
  })}
 document.body.classList.add('xm-qc');qcRender(false)}
function qcCss(){var st=document.createElement('style');st.textContent=
'#xm-qc{background:#fff;border:1px solid #e1edf3;border-radius:16px;padding:10px 12px;margin:10px 0;box-shadow:0 2px 10px rgba(23,68,84,.06)}\n'+
'.xm-qc-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n'+
'.xm-qc-h b{font-size:15px;color:#17505f}\n'+
'.xm-qc-d{font-size:12px;color:#7b8b95;flex:1}\n'+
'.xm-qc-all{background:#fdbb5a;color:#5a3c00;border:0;border-radius:12px;padding:8px 14px;font:700 13px Alexandria,sans-serif;cursor:pointer;min-height:38px}\n'+
'.xm-qc-all:active{filter:brightness(.95)}\n'+'.xm-qc-all:disabled{opacity:.55}\n'+'.xm-qc-msg{margin:8px 0 0;font:600 12.5px Alexandria,sans-serif;color:#1c7f96;background:#eef9fc;border:1px solid #cfe9f1;border-radius:11px;padding:7px 10px}\n'+
'.xm-qc-cl{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 2px}\n'+
'.xm-qc-chip{border:1.5px solid #cfe3ec;background:#f6fbfd;color:#17505f;border-radius:999px;padding:5px 13px;font:600 12.5px Alexandria,sans-serif;cursor:pointer;min-height:34px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}\n'+
'.xm-qc-chip{display:inline-flex;align-items:center;gap:5px}\n'+
'.xm-qc-chip .gi{width:16px;height:16px;flex:0 0 auto}\n'+
'.xm-qc-chip.on{background:#31accc;border-color:#31accc;color:#fff}\n'+
'.xm-qc-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:8px}\n'+'.xm-qc-c{min-width:0}\n'+'@media(min-width:900px){.xm-qc-grid{grid-template-columns:repeat(6,minmax(0,1fr))}}\n'+
'.xm-qc-c{border:1px solid #e5eef3;border-radius:13px;padding:7px 9px 8px;background:#fcfeff}\n'+
'.xm-qc-n{font-weight:700;font-size:13.5px;color:#23414e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n'+
'.xm-qc-s{font-size:12px;color:#4f6672;margin:1px 0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n'+
'.xm-qc-btns{display:flex;flex-wrap:wrap;gap:6px}\n'+
'.xm-qc-b{flex:1 1 calc(33.333% - 6px);min-width:0;background:#31accc;color:#fff;border:0;border-radius:11px;padding:5px 2px;font:700 12.5px Alexandria,sans-serif;line-height:1.2;cursor:pointer;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center;box-sizing:border-box}\n'+
'.xm-qc-b.l,.xm-qc-b.s,.xm-qc-b.h,.xm-qc-b.u{background:#fff;color:#1c7f96;border:1.5px solid #bfe3ec}\n'+
'.xm-qc-b.h{color:#8a5a00;border-color:#f0dcb4}\n'+
'.xm-qc-b.a{background:#fff;color:#b3261e;border:1.5px solid #f0c9c5}\n'+
'.xm-qc-b.p:active{background:#2795b3}\n'+'.xm-qc-b.a:active{background:#fdeeee}\n'+
'.xm-qc-b:disabled{opacity:.55}\n'+
'.xm-qc-st{text-align:center;font-size:12.5px;font-weight:700;border-radius:11px;padding:7px 4px;min-height:38px;box-sizing:border-box;display:flex;align-items:center;justify-content:center}\n'+
'.xm-qc-st.ok{background:#e8f8ef;color:#0c7a4b;border:1px solid #bfe9d4}\n'+
'.xm-qc-st.bad{background:#fdeeee;color:#b3261e;border:1px solid #f3cfcc}\n'+
'.xm-qc-st.inf{background:#eef4fb;color:#31597a;border:1px solid #d3e2f0}\n'+
'.xm-qc-none{grid-column:1/-1;text-align:center;color:#4f6672;font-size:12.5px;padding:10px 0}\n'+
'body.xm-qc .att-office{display:none}\n'+
'html.att-guest #xm-qc{display:none}';
document.head.appendChild(st)}
qcCss();setInterval(qcTick,700);

/* ---------- v8.0: mascot screensaver on idle ----------
   After the chosen idle time (Settings, per device, default 2 min, can be
   turned off) a mixed crew of mascot tiles, polygon icons and plain colored
   balls bounces around a full-screen dark stage, regrouping into 7 different
   formations, with random pops. Optional soft ambient sound (Settings
   toggle, per device) plays only when the browser allows it after prior
   interaction, and stops on exit. Any input exits the screensaver. */
var SS_T0=Date.now(),SS_ON=false,SS_EL=null,SS_RA=0,SS_B=[],SS_M=0,SS_M0=0,
 SS_NM=41,SS_F=33,SS_F2=34,SS_F3=35,SS_FT=0,SS_FY=0,SS_WORDM=8; // formations: 0 free bounce + 20 patterns in a shuffled cycle (circle, grid wave, spiral, double ring, star, sine wave, ring drift, heart, check, clock, crescent, lightning, diamond, star outline, infinity, arrow, drop, triangle, smiley, square)
var SS_LSK='attapp:xm.ss';
var SS_STK='attapp:xm.ss.st';
function ssStateSave(){try{var o={m:SS_M,bag:(SS_BAG||[]).slice(),lq:(SS_LQ||[]).slice(),wm:SS_WORDM,b:(SS_B||[]).map(function(q){return[Math.round(q.x),Math.round(q.y),Math.round(q.vx),Math.round(q.vy),Math.round(q.r)]}),w:innerWidth,h:innerHeight,at:Date.now()};localStorage.setItem(SS_STK,JSON.stringify(o))}catch(e){}}
function ssStateGet(){try{var v=JSON.parse(localStorage.getItem(SS_STK)||'null');if(v&&typeof v.m==='number'&&v.m>=0){if(!ssAllowed(v.m))v.m=10;if(v.lq&&v.lq.filter)v.lq=v.lq.filter(ssAllowed);if(v.bag&&v.bag.filter)v.bag=v.bag.filter(ssAllowed);return v}}catch(e){}return null}

function ssCfg(){var d={idle:1,snd:true};try{var v=JSON.parse(localStorage.getItem(SS_LSK)||'null');if(v&&typeof v==='object'){if(+v.idle>=0)d.idle=+v.idle;d.snd=(v.snd==null?true:!!v.snd)}}catch(e){}return d}
function ssSetCfg(c){try{localStorage.setItem(SS_LSK,JSON.stringify(c))}catch(e){}}
function ssIdleMs(){var o=(typeof window!=='undefined'&&window.XM_SS_IDLE);if(o)return o;return ssCfg().idle*60000}
function ssEn(){try{return typeof lang==='function'&&lang()==='en'}catch(e){return false}}
function ssReduce(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}}
function ssImg(){try{if(typeof LOGO_B!=='undefined'&&LOGO_B)return LOGO_B;if(typeof LOGO_A!=='undefined'&&LOGO_A)return LOGO_A}catch(e){}return''}
/* --- motion-synced soft sounds (WebAudio, no files) --- */
var SS_AC=null,SS_LAST_B=0,SS_LAST_P=0;
function ssSndEnsure(){try{
 if(!SS_AC){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;SS_AC=new AC()}
 if(SS_AC.state==='suspended')SS_AC.resume();
 return true}catch(e){return false}}
function ssSndOK(){return ssCfg().snd&&SS_AC&&SS_AC.state==='running'}
function ssTone(f0,f1,dur,vol,type){ // one short enveloped tone
 if(!ssSndOK())return;try{
  var t=SS_AC.currentTime,o=SS_AC.createOscillator(),g=SS_AC.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(40,f1),t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0004,t+dur);
  o.connect(g);g.connect(SS_AC.destination);o.start(t);o.stop(t+dur+.05)}catch(e){}}
function ssBlip(v){var now=performance.now();if(now-SS_LAST_B<90)return;SS_LAST_B=now;
 ssTone(300+Math.min(300,v*1.6)+Math.random()*60,120,.09,.028+Math.min(.02,v/9000),'triangle')}
function ssPopSnd(){var now=performance.now();if(now-SS_LAST_P<140)return;SS_LAST_P=now;
 ssTone(420,760,.11,.05,'square')}
function ssSndEv(kind,ix){try{if(window.__xmDbg){(window.__xmSndN=window.__xmSndN||0);window.__xmSndN++;window.__xmSndL=(window.__xmSndL||[]);if(window.__xmSndL.length<60)window.__xmSndL.push(kind+(ix==null?"":ix))}}catch(e){}if(!ssSndOK())return;var now=performance.now();if(now-SS_LAST_E<60)return;SS_LAST_E=now;
 if(kind==="gather"){ssTone(260,430,.20,.030,"sine")}
 else if(kind==="settle"){ssTone(520,660,.16,.034,"sine");setTimeout(function(){ssTone(660,790,.22,.030,"sine")},120)}
 else if(kind==="letter"){var sc8=[392,440,494,523,587,659];var f8=sc8[(ix||0)%6];ssTone(f8,f8*1.5,.18,.038,"triangle")}
 else if(kind==="fountain"){ssTone(180,900,.30,.045,"triangle")}
 else if(kind==="corner"){ssTone(240,700,.18,.040,"triangle");setTimeout(function(){ssTone(300,860,.20,.036,"triangle")},140)}}
function ssSndStop(){/* one-shot tones decay alone; nothing sustained */}
var SS_EX=41,SS_EXS=null;
/* v63: global screensaver panel — app_settings k='screensaver' stores disabled mode ids */
var SS_EXL=[42,43,44],SS_EXV=41,SS_EXC='#31accc',SS_EXN=30,SS_PAL=['#31accc','#fdbb5a','#e5533d','#7b5ea7','#2fa36b','#2b6cb0'];
function ssHex(c){c=String(c).replace('#','');return [parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)]}
function ssMix(a,b,f){var A=ssHex(a),B=ssHex(b),o='#';for(var i=0;i<3;i++){var v=Math.round(A[i]+(B[i]-A[i])*f);o+=('0'+v.toString(16)).slice(-2)}return o}
function ssTints(c){return [ssMix(c,'#ffffff',.4),c,ssMix(c,'#ffffff',.62),ssMix(c,'#000000',.28)]}
var SS_OFF=[],SS_GLK='attapp:xm.ss.g',SS_GK='screensaver';
var SS_GRP=[{k:'shapes',ids:(function(){var a=[];for(var i=0;i<36;i++)if(i!==32)a.push(i);return a})()},{k:'mosaed',ids:[32,36,37,38,39,40]},{k:'boom',ids:[41,42,43,44]}];
function ssIsEx(m){return +m===41||(+m>=42&&+m<=44)}
function ssAllowed(m){return SS_OFF.indexOf(+m)<0}
function ssAnyOn(){for(var g=0;g<SS_GRP.length;g++){for(var i=0;i<SS_GRP[g].ids.length;i++){var m=SS_GRP[g].ids[i];if(+m!==10&&ssAllowed(m))return!0}}return!1}
function ssGrpOff(g){var ids=SS_GRP[g].ids.filter(function(m){return +m!==10});if(!ids.length)return!0;return ids.every(function(m){return !ssAllowed(m)})}
function ssGlobSet(off){off=off.filter(function(m){return +m!==10});if(off.some(function(m){return +m===32||(+m>=36&&+m<=40)}))[32,36,37,38,39,40].forEach(function(m){if(off.indexOf(m)<0)off.push(m)});SS_OFF=off.slice();try{localStorage.setItem(SS_GLK,JSON.stringify(SS_OFF))}catch(e){}}
function ssGlobLoad(){try{var v=JSON.parse(localStorage.getItem(SS_GLK)||'null');if(v&&v.length!=null){SS_OFF=v.map(Number).filter(function(x){return x>=0&&x!==10});if(SS_OFF.some(function(m){return m===32||(m>=36&&m<=40)}))[32,36,37,38,39,40].forEach(function(m){if(SS_OFF.indexOf(m)<0)SS_OFF.push(m)})}}catch(e){}}
function ssSb(){try{if(typeof sb!=='undefined'&&sb)return sb;return window.sb||null}catch(e){return null}}
function ssGlobFetch(){var c=ssSb();if(!c)return;try{c.from('app_settings').select('*').eq('k',SS_GK).limit(1).then(function(r){if(r&&r.data&&r.data[0]){var v=r.data[0].v,a=null;if(Array.isArray(v))a=v;else if(typeof v==='string'){try{a=JSON.parse(v)}catch(e){a=null}}if(a&&a.off!=null)a=a.off;if(Array.isArray(a)){ssGlobSet(a.map(Number));ssGPaint()}}})}catch(e){}}
function ssGlobSave(){try{localStorage.setItem(SS_GLK,JSON.stringify(SS_OFF))}catch(e){}var c=ssSb();if(!c)return;
 try{c.from('app_settings').update({v:SS_OFF,updated_at:new Date().toISOString()}).eq('k',SS_GK).select('k').then(function(r){
  if(r&&!r.error&&(!r.data||!r.data.length)){try{c.from('app_settings').insert({k:SS_GK,v:SS_OFF,updated_at:new Date().toISOString()}).then(function(){})}catch(e2){}}
 }).catch(function(){try{c.from('app_settings').insert({k:SS_GK,v:SS_OFF,updated_at:new Date().toISOString()}).then(function(){})}catch(e3){}})}catch(e){}}
function ssExSet(m){SS_EXV=+m;var i=+m-41;SS_EXC=SS_PAL[(i<0?0:i)%SS_PAL.length];SS_TINT=ssTints(SS_EXC);SS_EXN=(+m===42?46:+m===43?18:+m===44?62:30)}
var SS_SHN=['ارتداد حر','دايرة','شبكة متموجة','حلزون','حلقتين','نجمة','موجة جيبية','انزلاق حلقي','قلب','علامة صح','ساعة','هلال','برق','معيّن','حدود نجمة','لانهاية','سهم','قطرة','مثلث','وش مبتسم','مربع'];
var SS_SHNE=['Free bounce','Circle','Grid wave','Spiral','Double ring','Star','Sine wave','Ring drift','Heart','Check','Clock','Crescent','Lightning','Diamond','Star outline','Infinity','Arrow','Drop','Triangle','Smiley','Square'];
function ssName(m,ar){var i=+m;
 if(i<=20)return (ar?SS_SHN[i]:SS_SHNE[i])||('#'+i);
 if(i===32)return 'MOSAED M';
 if(i>=36&&i<=40)return 'MOSAED '+'OSAED'.charAt(i-36);
 if(i>=41&&i<=44)return (ar?'انفجار ':'Blast ')+(i-40);
 return (ar?'شكل ':'Shape ')+i}
function ssGPaint(){var p=document.getElementById('xm-ss-g');if(!p)return;var ar=!ssEn();
 var secs=[[0,ar?'الأشكال':'Shapes'],[1,'MOSAED'],[2,ar?'الانفجارات':'Explosions']];
 var h='<b>'+(ar?'أشكال شاشة التوقف':'Screensaver shapes')+'</b><div class="xm-qc-s">'+(ar?'اختيار عام لكل المشتركين — يطبّق على كل الأجهزة. اضغط أي شكل لوحده، أو مفتاح القسم لتشغيل/إيقاف القسم كله.':'Global choice for all subscribers. Tap a single shape, or use the section switch for the whole group.')+'</div>';
 secs.forEach(function(sc){var gi=sc[0],on=!ssGrpOff(gi);
  var ids=SS_GRP[gi].ids.filter(function(m){return +m!==10}),offc=ids.filter(function(m){return !ssAllowed(m)}).length;
  if(gi===1){ids=[36];offc=ssGrpOff(1)?1:0}
  h+='<div class="xm-qc-cl" style="justify-content:space-between;margin-top:10px"><strong>'+sc[1]+' <span style="font-weight:400;opacity:.65">'+offc+'/'+ids.length+'</span></strong><button type="button" class="xm-qc-chip'+(on?' on':'')+'" data-g="'+gi+'">'+(on?(ar?'مفعّل':'On'):(ar?'موقوف':'Off'))+'</button></div>';
  if(gi===1){h+='<div class="xm-qc-cl" style="flex-wrap:wrap;gap:6px">'+'MOSAED'.split('').map(function(L){return '<span class="xm-qc-chip'+(on?' on':'')+'" style="pointer-events:none;opacity:'+(on?1:.4)+'">'+L+'</span>'}).join('')+'</div><div class="xm-qc-s" style="white-space:normal;line-height:1.5">'+(ar?'بيتعرضوا واحد ورا التاني، ومفتاحهم واحد — مفيش مفتاح لحرف لوحده.':'They play one after another and share one switch — no per-letter switch.')+'</div>';return}
  h+='<div class="xm-qc-cl" style="flex-wrap:wrap;gap:6px">'+SS_GRP[gi].ids.map(function(m){var ok=ssAllowed(m),lock=(+m===10);
   var st=(gi===2?'background:'+SS_PAL[m-41]+';border-color:'+SS_PAL[m-41]+';color:#fff;':'')+'opacity:'+(ok?1:.4)+';';
   return '<button type="button" class="xm-qc-chip'+(ok?' on':'')+'" data-m="'+m+'" style="'+st+'"'+(lock?' title="'+(ar?'دايمًا متاح كساعة احتياطية':'Always available as the fallback clock')+'"':'')+'>'+ssName(m,ar)+(lock?(ar?' · احتياطي':' · fallback'):'')+'</button>'}).join('')+'</div>'});
 h+='<div class="xm-qc-s" style="margin-top:8px">'+(ar?'لو كل الأشكال موقوفة، شاشة التوقف بتعرض ساعة بسيطة.':'If every shape is off, the screensaver shows a plain clock.')+'</div>';
 p.innerHTML=h;p.__lg=ssEn()?'en':'ar'}
function ssGWire(g){if(!g||g.__w)return;g.__w=1;g.addEventListener('click',function(ev){var b=ev.target.closest?ev.target.closest('button'):null;if(!b)return;
   var off=SS_OFF.slice();
   if(b.dataset.g!=null){var gi=+b.dataset.g,grp=SS_GRP[gi],wasOn=!ssGrpOff(gi);
    grp.ids.forEach(function(m){var i=off.indexOf(m);if(wasOn){if(i<0&&+m!==10)off.push(m)}else if(i>=0)off.splice(i,1)})}
   else if(b.dataset.m!=null){var m2=+b.dataset.m;if(m2===10)return;var i2=off.indexOf(m2);if(i2>=0)off.splice(i2,1);else off.push(m2)}
   else return;
   ssGlobSet(off);ssGlobSave();ssGPaint()})}
/* v8-5-69: the shapes control lives only in the admin dashboard; the facility app only reads the global choice */
(function(){ssGlobLoad();setTimeout(ssGlobFetch,4000)})();
function ssBoom(){try{window.__BOOMN=(window.__BOOMN||0)+1}catch(e){}if(!ssSndOK())return;try{
 var t=SS_AC.currentTime,dur=.9,sr=SS_AC.sampleRate,n=Math.floor(sr*dur);
 var buf=SS_AC.createBuffer(1,n,sr),d=buf.getChannelData(0);
 for(var i=0;i<n;i++){var p=i/n;d[i]=(Math.random()*2-1)*Math.pow(1-p,2.4)}
 var src=SS_AC.createBufferSource();src.buffer=buf;
 var lp=SS_AC.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(1800,t);lp.frequency.exponentialRampToValueAtTime(170,t+dur);
 var g=SS_AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.30,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+dur);
 src.connect(lp);lp.connect(g);g.connect(SS_AC.destination);src.start(t);src.stop(t+dur);
 var o=SS_AC.createOscillator(),og=SS_AC.createGain();
 o.type='sine';o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(36,t+.55);
 og.gain.setValueAtTime(.0001,t);og.gain.exponentialRampToValueAtTime(.24,t+.02);og.gain.exponentialRampToValueAtTime(.0005,t+.62);
 o.connect(og);og.connect(SS_AC.destination);o.start(t);o.stop(t+.66);
}catch(e){}}
function ssExClean(){try{
 if(SS_EXS&&SS_EXS.p)for(var i=0;i<SS_EXS.p.length;i++){var e=SS_EXS.p[i].el;if(e&&e.parentNode)e.parentNode.removeChild(e)}
 if(SS_EXS&&SS_EXS.cards)for(var ci=0;ci<SS_EXS.cards.length;ci++){var e2=SS_EXS.cards[ci].el;if(e2&&e2.parentNode)e2.parentNode.removeChild(e2)}
 for(var j=0;j<SS_B.length;j++){SS_B[j].el.style.display='';SS_B[j].el.style.opacity=''}
}catch(e){}SS_EXS=null}
function ssBurst(cx,cy,w,h){
 var n=SS_EXN,src=ssImg(),arr=[];
 for(var i=0;i<n;i++){
  var sz=Math.round((Math.min(w,h)<600?34:48)*(.8+Math.random()*.5));
  var d=document.createElement('div');d.className='xmex-card';
  d.style.cssText='position:absolute;left:0;top:0;width:'+sz+'px;height:'+sz+'px;border-radius:22%;background:'+SS_TINT[i%SS_TINT.length]+';box-shadow:0 6px 16px rgba(0,0,0,.35);padding:'+Math.round(sz*.12)+'px;box-sizing:border-box;will-change:transform,opacity';
  var im=document.createElement('img');im.alt='';im.src=src;im.style.cssText='width:100%;height:100%;object-fit:contain;display:block';d.appendChild(im);
  SS_EL.appendChild(d);
  var a=(i/n)*Math.PI*2+Math.random()*.3,sp=(.28+Math.random()*.5)*Math.min(w,h)*1.15;
  d.style.transform='translate3d('+(cx-sz/2)+'px,'+(cy-sz/2)+'px,0) scale(.35)';d.style.opacity='1';
  arr.push({el:d,s:sz,x:cx,y:cy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-h*.22,r:Math.random()*360,vr:(Math.random()-.5)*900,life:0,max:2.1+Math.random()*.9})}
 SS_EXS.p=SS_EXS.p.concat(arr)}
function ssExInit(w,h){
 var cn=[1,2,3,5],q=cn.slice();for(var i=q.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=q[i];q[i]=q[j];q[j]=t}
 var beats=[],sides=['R','L','R','L'];
 for(var b=0;b<4;b++)beats.push({side:sides[b],n:q[b]});
 beats.push({side:'B',n:2});
 if(SS_EXV===42){beats=[];for(var b2=0;b2<3;b2++)beats.push({side:(b2%2?'L':'R'),n:[5,3,6][b2]});beats.push({side:'B',n:2})}
 else if(SS_EXV===43){beats=[];for(var b3=0;b3<6;b3++)beats.push({side:(b3%2?'L':'R'),n:1});beats.push({side:'B',n:2})}
 else if(SS_EXV===44){beats=[];for(var b4=0;b4<2;b4++)beats.push({side:(b4?'L':'R'),n:4});beats.push({side:'B',n:2})}
 return {t:0,burst:!1,p:[],cards:[],beats:beats,bi:-1,gap:.25,live:0,spawned:0,lastBurst:0}}
function ssExCard(w,h,fromL,y,delay,left){
 var small=Math.min(w,h)<600,sz=small?104:150;
 var d=document.createElement('div');d.className='xmex-card xmex-fly';
 d.style.cssText='position:absolute;left:0;top:0;width:'+sz+'px;height:'+sz+'px;border-radius:22%;background:'+SS_EXC+';box-shadow:0 10px 26px rgba(0,0,0,.35);padding:'+Math.round(sz*.12)+'px;box-sizing:border-box;will-change:transform,opacity;opacity:0';
 var im=document.createElement('img');im.alt='';im.src=ssImg();im.style.cssText='width:100%;height:100%;object-fit:contain;display:block';d.appendChild(im);
 SS_EL.appendChild(d);
 return {el:d,sz:sz,x:fromL?-sz*1.4:w+sz*.4,y:y,vx:(fromL?1:-1)*w*.9,r:fromL?25:-25,delay:delay,done:!1,beat:0}}
function ssExplodeTick(now,dt,w,h){
 var S=SS_EXS;if(!S)return;
 S.t+=dt;
 // start the next beat when the current one has finished bursting
 var flying=S.cards.filter(function(c){return !c.done}).length;
 if(S.bi<S.beats.length-1&&!flying){
  S.gap-=dt;
  if(S.gap<=0){S.bi++;var B=S.beats[S.bi],n=B.n;S.gap=.5;S.boomed=!1;
   if(B.side==='B'){
    S.cards.push(ssExCard(w,h,!1,h*.34,0));S.cards.push(ssExCard(w,h,!0,h*.56,0))
   }else{
    for(var i=0;i<n;i++){var y=h*(.2+.5*(n===1?.5:i/(n-1)))+(Math.random()-.5)*h*.04;S.cards.push(ssExCard(w,h,B.side==='L',y,i*.14))}}
   for(var m=S.cards.length-(B.side==='B'?2:n);m<S.cards.length;m++)S.cards[m].beat=S.bi}}
 // move cards
 var cx=w/2;
 for(var k=0;k<S.cards.length;k++){var c=S.cards[k];if(c.done)continue;
  if(c.delay>0){c.delay-=dt;continue}
  c.el.style.opacity='1';c.x+=c.vx*dt;c.r+=dt*320*(c.vx>0?1:-1);
  c.el.style.transform='translate3d('+c.x+'px,'+(c.y-c.sz/2)+'px,0) rotate('+c.r+'deg) scale(1.2)';
  var mid=c.x+c.sz/2;
  if((c.vx>0&&mid>=cx)||(c.vx<0&&mid<=cx)){
   c.done=!0;if(c.el.parentNode)c.el.parentNode.removeChild(c.el);
   S.burst=!0;S.lastBurst=S.t;
   ssBurst(mid,c.y,w,h);
   if(!S.boomed){S.boomed=!0;ssBoom()}}}
 // pieces
 var keep=[];
 for(var i2=0;i2<S.p.length;i2++){var p=S.p[i2];p.life+=dt;p.vy+=h*.5*dt;p.vx*=(1-1.25*dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;
  var f=1-p.life/p.max;if(f<0)f=0;
  p.el.style.transform='translate3d('+(p.x-p.s/2)+'px,'+(p.y-p.s/2)+'px,0) rotate('+p.r+'deg) scale('+(.4+.6*f)+')';
  p.el.style.opacity=String(f);
  if(f>0)keep.push(p);else if(p.el.parentNode)p.el.parentNode.removeChild(p.el)}
 S.p=keep;
 if(S.bi===S.beats.length-1&&!S.cards.some(function(c){return !c.done})&&S.t-S.lastBurst>3.2){ssExClean();SS_M0=performance.now();SS_M=ssNextMode()}}

/* --- balls --- */
function ssLogo(white){try{
 if(white&&typeof LOGO_A!=='undefined'&&LOGO_A)return LOGO_A;
 if(!white&&typeof LOGO_B!=='undefined'&&LOGO_B)return LOGO_B}catch(e){}
 return ssImg()}
function ssG(w){try{
 if(w==='LOGO_SS_W'){if(typeof LOGO_SS_W!=='undefined'&&LOGO_SS_W)return LOGO_SS_W;return ssLogo(true)}
 if(w==='LOGO_SS_Y'){if(typeof LOGO_SS_Y!=='undefined'&&LOGO_SS_Y)return LOGO_SS_Y;return ssImg()}
}catch(e){}return''}
/* --- background themes: dark blue / white / yellow / turquoise --- */
var SS_TH=0,SS_TH0=0;
var SS_THEMES=[
 {bg:'#0d2c38',hint:'rgba(255,255,255,.55)',ring:'rgba(253,187,90,.35)',moL:'#ffffff',wd:['#ffffff','#fdbb5a','#31accc'],
  tile:['#ffffff','B'],sq:['#fdbb5a','W'],ball:['#fdbb5a','W'],tur:['#31accc','Y']},
 {bg:'#f4f8fa',hint:'#4a6572',ring:'rgba(23,80,95,.3)',moL:'#1a7f9c',wd:['#1a7f9c','#eda42e','#31accc'],
  tile:['#ffffff','B'],sq:['#fdbb5a','T'],ball:['#fdbb5a','T'],tur:['#31accc','W']},
 {bg:'#fdbb5a',hint:'#6b4a00',ring:'rgba(255,255,255,.55)',moL:'#0d2c38',wd:['#ffffff','#31accc','#0d2c38'],
  tile:['#ffffff','B'],sq:['#31accc','W'],ball:['#31accc','W'],tur:['#ffffff','Y']},
 {bg:'#31accc',hint:'rgba(255,255,255,.85)',ring:'rgba(255,255,255,.4)',moL:'#ffffff',wd:['#ffffff','#fdbb5a','#0d2c38'],
  tile:['#ffffff','B'],sq:['#fdbb5a','W'],ball:['#fdbb5a','W'],tur:['#ffffff','Y']}
];
function ssLg(k){return k==='B'?ssImg():(k==='W'?ssG('LOGO_SS_W'):(k==='Y'?ssG('LOGO_SS_Y'):(ssG('LOGO_SS_T')||ssImg())))}
function ssTheme(k){var ni=((k%SS_THEMES.length)+SS_THEMES.length)%SS_THEMES.length;if(ni!==SS_TH){SS_TH=ni;SS_TH0=performance.now()}
 var t=SS_THEMES[SS_TH],el=SS_EL;if(!el)return;
 el.style.backgroundColor=t.bg;
 var h=el.querySelector('.xm-ss-hint');if(h)h.style.color=t.hint;
 for(var i=0;i<SS_B.length;i++){var b=SS_B[i],m=t[b.shape]||t.tile;
  if(b.shape==='mo'){if(SS_M>=8){b.el.style.background=t.tile[0];b.el.style.boxShadow='0 4px 12px rgba(0,0,0,.3)';if(b.img){b.img.style.display='block';b.img.src=ssLg(t.tile[1])}}else{b.el.style.background='transparent';b.el.style.boxShadow='none';if(b.img)b.img.style.display='none'}b.el.style.color=t.moL;continue}
  b.el.style.background=m[0];b.el.style.boxShadow='0 10px 26px rgba(0,0,0,.35),0 0 0 2px '+t.ring;
  if(b.img)b.img.src=ssLg(m[1])}
 for(var j=0;j<SS_WD.length;j++){var pal=[t.tile,t.sq,t.tur],m2=pal[j%3],wd3=SS_WD[j];wd3.el.style.background=m2[0];if(wd3.img)wd3.img.src=ssLg(m2[1])}}
function ssMakeBall(i,w,h,slow,src){
 // brand shapes only: white rounded tiles with the colored logo, fully
 // yellow rounded squares and balls, and turquoise tiles. Background and
 // logo colors adapt to the cycling stage theme for contrast.
 var small=Math.min(w,h)<600;
 var mo=(i%7===6);
 var d=document.createElement('div'),sz=(mo?(small?40+Math.random()*26:56+Math.random()*40):(small?45+Math.random()*7:65+Math.random()*19))*1.38*.8,shape=i%4;
 d.style.width=d.style.height=sz+'px';
 var sn=mo?'mo':(shape===0?'tile':shape===1?'sq':shape===2?'ball':'tur');
 d.className='xm-ssb xm-ss-'+sn;
 var im=document.createElement('img');im.alt='';
 if(mo){var sp=document.createElement('span');sp.textContent='MO';sp.style.fontSize=Math.round(sz*.52)+'px';d.appendChild(sp);
  im.src=ssImg();im.style.display='block';d.appendChild(im);
  if(!slow)d.classList.add('xm-ss-mo-p'),d.style.animationDelay=(Math.random()*3.8).toFixed(2)+'s'}
 else{d.appendChild(im)}
 return{el:d,img:im,shape:sn,sz:sz,x:Math.random()*(w-sz),y:Math.random()*(h-sz),
  vx:(Math.random()<.5?-1:1)*(40+Math.random()*70)*(slow?.3:1),vy:(Math.random()<.5?-1:1)*(40+Math.random()*70)*(slow?.3:1),
  r:Math.random()*360,vr:(Math.random()<.5?-1:1)*(20+Math.random()*40)*(slow?0:1),
  pop:performance.now()+2500+Math.random()*6000,pp:false,ph:0}}
var SS_WP=null,SS_WK='',SS_WD=[],SS_CELL=0,SS_LASTM=-1,SS_WMAP=null,SS_VC={},SS_LASTW=-1,SS_WSC=1,SS_WSC_A=-1,SS_JIT=1,SS_SNDT=0,SS_SNDD=false,SS_LAST_E=0;
function ssWordPts(w,h,mode){mode=mode||8;if(mode!==SS_LASTW){SS_LASTW=mode;SS_VC[mode]=(SS_VC[mode]||0)+1}
 var k=w+'x'+h+'m'+mode+'v'+((SS_VC[mode]||1));if(SS_WK===k&&SS_WP)return SS_WP;SS_WK=k;
 function ell(cx,cy,rx,ry,a0,a1,n){var p=[];for(var i=0;i<=n;i++){var a=(a0+(a1-a0)*i/n)*Math.PI/180;p.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}return p}
 function cr(p,n){var o=[];for(var i=0;i<p.length-1;i++){var p0=p[Math.max(0,i-1)],p1=p[i],p2=p[i+1],p3=p[Math.min(p.length-1,i+2)];
  for(var j=0;j<n;j++){var t=j/n,t2=t*t,t3=t2*t;
   o.push([.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
           .5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)])}}
  o.push(p[p.length-1].slice());return o}
 function sample(sp,step,out){var px=sp[0][0],py=sp[0][1],d=0;out.push([px,py]);
  for(var i=1;i<sp.length;i++){var x=sp[i][0],y=sp[i][1],dx=x-px,dy=y-py,seg=Math.hypot(dx,dy);
   while(d+seg>=step){var need=step-d,f=need/seg;px+=dx*f;py+=dy*f;out.push([px,py]);dx=x-px;dy=y-py;seg=Math.hypot(dx,dy);d=0}
   d+=seg;px=x;py=y}}
 var pts=[],cell,ox,oy;
 cell=Math.min(w,h)*.88/10;ox=(w-10*cell)/2;oy=(h-10*cell)/2;
 var paths=[];
 if(mode===8){var hp=[];for(var a2=0;a2<=64;a2++){var tt=a2/64*Math.PI*2;
   hp.push([5+16*Math.pow(Math.sin(tt),3)*.29,5-(13*Math.cos(tt)-5*Math.cos(2*tt)-2*Math.cos(3*tt)-Math.cos(4*tt))*.29])}
  paths=[hp]}
 else if(mode===9){paths=[[[1.2,5.4],[3.9,7.9],[8.8,1.6]]]}
 else if(mode===10){paths=[ell(5,5,3.9,3.9,0,360,44),[[5,5],[5,2.3]],[[5,5],[7.1,5]]]}
 else if(mode===11){paths=[ell(4.7,5,3.7,3.7,52,308,44),ell(6.9,5,2.7,2.7,118,242,26)]}
 else if(mode===12){paths=[[[5.6,1],[2.9,5.6],[4.9,5.6],[4.2,9],[7.4,4.4],[5.3,4.4],[5.6,1]]]}
 else if(mode===13){paths=[[[5,1.1],[8.9,5],[5,8.9],[1.1,5],[5,1.1]]]}
 else if(mode===14){var st=[[]];for(var sp2=0;sp2<5;sp2++){var aO=-Math.PI/2+sp2*2*Math.PI/5,aI=aO+Math.PI/5;
   st[0].push([5+4*Math.cos(aO),5+4*Math.sin(aO)],[5+1.7*Math.cos(aI),5+1.7*Math.sin(aI)])}
  st[0].push(st[0][0].slice());paths=st}
 else if(mode===15){var inf=[[]];for(var q3=0;q3<=56;q3++){var th=q3/56*Math.PI*2;inf[0].push([5+3.9*Math.sin(th),5+1.95*Math.sin(2*th)])}paths=inf}
 else if(mode===16){paths=[[[5,1],[8.6,5.2],[6.4,5.2],[6.4,9],[3.6,9],[3.6,5.2],[1.4,5.2],[5,1]]]}
 else if(mode===17){var dr=[[5,1.1]].concat(ell(5,5.9,2.9,2.9,-38,218,26));dr.push([5,1.1]);paths=[dr]}
 else if(mode===18){paths=[[[5,1.2],[8.8,8.6],[1.2,8.6],[5,1.2]]]}
 else if(mode===19){paths=[ell(5,5,3.9,3.9,0,360,40),ell(5,5.6,2.1,2.1,30,150,18),ell(3.7,3.8,.45,.45,0,360,8),ell(6.3,3.8,.45,.45,0,360,8)]}
 else if(mode===21){paths=[ell(5,5,3.9,3.9,0,360,46),[[5,5],[5,2.3]],[[5,5],[6.7,5.9]]]}else if(mode===22){paths=[ell(5,5,3.9,3.9,0,360,44),[[3.1,5.2],[4.5,6.7],[7,3.4]]]}else if(mode===23){paths=[[[1.3,3],[8.7,3],[8.7,7.7],[1.3,7.7],[1.3,3]],[[2.3,5.3],[4.6,5.3]],[[5.3,5.9],[6.7,7.1],[8.4,4.2]]]}else if(mode===24){paths=[[[1.4,2.4],[8.6,2.4],[8.6,8.5],[1.4,8.5],[1.4,2.4]],[[1.4,4],[8.6,4]],[[3.2,1.2],[3.2,2.8]],[[6.8,1.2],[6.8,2.8]]]}else if(mode===25){paths=[ell(5,3.9,2.5,2.5,0,360,30),[[3.5,5.8],[5,9.1],[6.5,5.8]]]}else if(mode===26){paths=[[[1.5,2.1],[8.5,2.1],[8.5,5],[5,9.2],[1.5,5],[1.5,2.1]]]}else if(mode===27){paths=[[[2.6,1.3],[7.4,1.3],[7.4,8.7],[2.6,8.7],[2.6,1.3]],[[3.4,2.9],[6.6,2.9]],[[3.4,4.1],[6.6,4.1]],[[3.4,5.3],[5.8,5.3]],ell(4.9,7.3,1.1,.5,0,360,12)]}else if(mode===28){paths=[ell(5,6.4,3.4,3.4,180,360,26),[[5,2.6],[5,1.2]],[[2.4,3.4],[1.5,2.5]],[[7.6,3.4],[8.5,2.5]]]}else if(mode===29){paths=[[[2.4,4.2],[7,4.2],[6.6,8.6],[2.8,8.6],[2.4,4.2]],ell(7.6,6,1.5,1.5,-60,60,12),[[3.6,2.6],[4.2,1.8],[3.6,1]],[[5.6,2.6],[6.2,1.8],[5.6,1]]]}else if(mode===30){paths=[ell(3,5,1.8,1.8,0,360,22),[[4.8,5],[8.8,5]],[[7.4,5],[7.4,6.6]],[[8.4,5],[8.4,6.4]]]}else if(mode===31){var sp3=[];for(var q4=0;q4<=560;q4+=8){var ra=.55+q4/560*3.1;sp3.push([5+Math.cos((q4-90)*Math.PI/180)*ra,5.7+Math.sin((q4-90)*Math.PI/180)*ra*1.06])}paths=[sp3]}else if(mode===32){paths=[[[1.2,9],[1.2,1.4],[5,5.68],[8.8,1.4],[8.8,9]]]}else if(mode===36){paths=[ell(5,5,3.6,3.6,0,360,44)]}else if(mode===37){paths=[cr([[7.7,2.6],[6.5,1.5],[4.5,1.3],[3.1,2.2],[2.9,3.5],[3.9,4.4],[5.6,4.9],[7,5.5],[7.6,6.5],[7.2,8],[5.7,8.9],[3.7,8.7],[2.6,7.8]],10)]}else if(mode===38){paths=[[[2.1,9],[5,1.4],[7.9,9]],[[3.3,6.3],[6.7,6.3]]]}else if(mode===39){paths=[[[7.9,1.5],[3,1.5],[3,9],[7.9,9]],[[3,5.2],[6.9,5.2]]]}else if(mode===40){paths=[[[2.6,1.5],[2.6,9]],ell(2.6,5.25,4.9,3.75,-90,90,26)]}else{paths=[[[1.4,1.4],[8.6,1.4],[8.6,8.6],[1.4,8.6],[1.4,1.4]]]}
 if(mode!==10&&mode!==19)SS_WSC=1;
 for(var pi2=0;pi2<paths.length;pi2++){var fp=[];sample(paths[pi2],.5,fp);
  for(var qi2=0;qi2<fp.length;qi2++)pts.push([ox+fp[qi2][0]*cell,oy+fp[qi2][1]*cell])}
 if(mode===10||mode===19){var arr=(mode===10)?[1,1.45,1.9]:[1.35,1.75];
  var f=arr[((SS_VC[mode]||1)-1)%arr.length];
  var bx0=1e9,by0=1e9,bx1=-1e9,by1=-1e9;
  for(var bi=0;bi<pts.length;bi++){if(pts[bi][0]<bx0)bx0=pts[bi][0];if(pts[bi][0]>bx1)bx1=pts[bi][0];if(pts[bi][1]<by0)by0=pts[bi][1];if(pts[bi][1]>by1)by1=pts[bi][1]}
  var span=Math.max(bx1-bx0,by1-by0)||1;var mf=(Math.min(w,h)*0.92)/span;if(f>mf)f=Math.max(1,mf);
  if(f!==1){var cx2=w/2,cy2=h/2;for(var zi=0;zi<pts.length;zi++)pts[zi]=[cx2+(pts[zi][0]-cx2)*f,cy2+(pts[zi][1]-cy2)*f]}
  SS_WSC=f;try{window.__xmDotScale=f}catch(e){}}
 SS_CELL=cell;SS_WP=pts;try{if(window.__xmDbg)window.__xmPts=pts}catch(e){}return pts}
function ssTarget(i,n,mode,w,h,now,b){
 var cx=w/2,cy=h/2,R=Math.min(w,h)*.41,t=now/1000;
 if(mode>=8){var pts=ssWordPts(w,h,mode),p=pts[Math.round(i*pts.length/SS_B.length)%pts.length],wb=SS_CELL*.12*SS_JIT;return[p[0]+Math.sin(t*1.15+b.ph)*wb-b.sz/2,p[1]+Math.cos(t*1.05+b.ph)*wb-b.sz/2]}
 if(mode===1){var a=b.ph+t*.38;return[cx+Math.cos(a)*R-b.sz/2,cy+Math.sin(a)*R*.82-b.sz/2]}
 if(mode===2){var cols=Math.ceil(Math.sqrt(n*w/h)),row=Math.floor(i/cols),col=i%cols,rows=Math.ceil(n/cols);
  return[(col+.5)*(w/cols)-b.sz/2,(row+.5)*(h/(rows+.4))-b.sz/2+Math.sin(now/700+b.ph)*14]}
 if(mode===3){var sp=b.ph*1.9+t*.5,rr=20+b.ph/(Math.PI*2)*R;return[cx+Math.cos(sp)*rr-b.sz/2,cy+Math.sin(sp)*rr*.85-b.sz/2]}
 if(mode===4){var inner=i%2,a2=b.ph+(inner?-1:1)*t*.45,rr=inner?R*.45:R;
  return[cx+Math.cos(a2)*rr-b.sz/2,cy+Math.sin(a2)*rr*.85-b.sz/2]}
 if(mode===5){var k=i%10,pts=[];
  for(var p=0;p<5;p++){var aO=-Math.PI/2+p*2*Math.PI/5+t*.25,aI=aO+Math.PI/5;
   pts.push([Math.cos(aO)*R,Math.sin(aO)*R]);pts.push([Math.cos(aI)*R*.42,Math.sin(aI)*R*.42])}
  var pt=pts[k];return[cx+pt[0]-b.sz/2,cy+pt[1]*.9-b.sz/2]}
 if(mode===6){var x=(i+.5)*(w/n);return[x-b.sz/2,cy+Math.sin(x/w*6.28+t*2.2)*h*.24-b.sz/2]}
 var a3=b.ph+t*.3;return[cx+Math.cos(a3)*R-b.sz/2,cy+Math.sin(a3)*R*.85-b.sz/2]} // 7: outer ring drift
var SS_BAG=[];
var SS_LQ=[];
function ssNextMode(){if(!ssAnyOn())return 10;
 while(SS_LQ.length&&!ssAllowed(SS_LQ[0]))SS_LQ.shift();
 if(SS_LQ.length)return SS_LQ.shift();if(!SS_BAG.length){SS_LQ=[32,36,37,38,39,40,41,42,43,44].filter(ssAllowed);for(var i=0;i<SS_NM;i++)if(i<36&&i!==32&&ssAllowed(i))SS_BAG.push(i);
  for(var j=SS_BAG.length-1;j>0;j--){var k=(Math.random()*(j+1))|0,t2=SS_BAG[j];SS_BAG[j]=SS_BAG[k];SS_BAG[k]=t2}
  if(SS_BAG.length>1&&SS_BAG[SS_BAG.length-1]===SS_M){var t3=SS_BAG[0];SS_BAG[0]=SS_BAG[SS_BAG.length-1];SS_BAG[SS_BAG.length-1]=t3}
  if(SS_LQ.length)return SS_LQ.shift();if(!SS_BAG.length)return 10;return SS_BAG.pop()}
 return SS_BAG.pop()}
function ssStart(){
 if(SS_ON)return;SS_ON=true;SS_B=[];SS_M=0;SS_M0=performance.now();SS_BAG=[];
 var w=innerWidth,h=innerHeight,n=(Math.min(w,h)<600?46:56),src=ssImg(),slow=ssReduce();
 var el=document.createElement('div');el.id='xm-ss';el.setAttribute('aria-hidden','true');
 var hint=document.createElement('div');hint.className='xm-ss-hint';hint.textContent=ssEn()?'Move the mouse or tap to come back':'حرّك الماوس أو المس الشاشة للعودة';
 el.appendChild(hint);
 for(var i=0;i<n;i++){var b=ssMakeBall(i,w,h,slow,src);b.ph=(i/n)*Math.PI*2;SS_B.push(b);el.appendChild(b.el)}
 SS_WD=[];var pts0=ssWordPts(w,h,19);
 SS_WMAP={m:[],e:[]};var taken={},LN=pts0.length,NB=SS_B.length;
 for(var mi=0;mi<NB;mi++){var midx=(mi*LN/NB)|0;SS_WMAP.m.push(midx);taken[midx]=1}
 for(var ei=0;ei<LN&&SS_WMAP.e.length<LN-NB;ei++)if(!taken[ei])SS_WMAP.e.push(ei);
 for(var j=SS_B.length;j<pts0.length;j++){var wd=document.createElement('div'),ds=SS_CELL*.76;wd.className='xm-ss-wd';
  wd.style.cssText='position:absolute;left:0;top:0;width:'+ds+'px;height:'+ds+'px;border-radius:26%;display:none;will-change:transform;box-shadow:0 2px 6px rgba(0,0,0,.25);padding:'+Math.max(1,Math.round(ds*.13))+'px;box-sizing:border-box';
  var wi=document.createElement('img');wi.alt='';wi.style.cssText='width:100%;height:100%;object-fit:contain;display:block';wd.appendChild(wi);
  el.appendChild(wd);SS_WD.push({el:wd,img:wi,x:w/2,y:h/2,hs:ds/2})}
 var SV=ssStateGet();
 if(SV){SS_M=SV.m;if(SV.bag&&SV.bag.length)SS_BAG=SV.bag.slice();if(SV.lq&&SV.lq.length)SS_LQ=SV.lq.slice();if(typeof SV.wm==='number')SS_WORDM=SV.wm;var sx=(SV.w>0)?innerWidth/SV.w:1,sy=(SV.h>0)?innerHeight/SV.h:1;if(SV.b)for(var svi=0;svi<SS_B.length&&svi<SV.b.length;svi++){var sb=SS_B[svi],sv=SV.b[svi];sb.x=Math.max(-sb.sz,Math.min(innerWidth,sv[0]*sx));sb.y=Math.max(-sb.sz,Math.min(innerHeight,sv[1]*sy));sb.vx=sv[2];sb.vy=sv[3];sb.r=sv[4]}SS_M0=performance.now();SS_LASTM=-1}
 document.body.appendChild(el);SS_EL=el;
 requestAnimationFrame(function(){el.style.opacity='1'});
 ssTheme(0);
 if(ssCfg().snd)ssSndEnsure();
 var last=performance.now();
 (function fr(now){if(!SS_ON)return;SS_RA=requestAnimationFrame(fr);
  var dt=Math.min(.05,(now-last)/1000);last=now;
  SS_JIT=(SS_SNDT&&(now-SS_SNDT)<1700)?1:.12;
  if(!SS_SNDD&&SS_SNDT&&(now-SS_SNDT)>1700&&SS_M>=8){SS_SNDD=true;var LI=[32,36,37,38,39,40].indexOf(SS_M);ssSndEv(LI>=0?'letter':'settle',LI)}
  if(SS_WSC!==SS_WSC_A){SS_WSC_A=SS_WSC;
   for(var mw3=0;mw3<SS_WD.length;mw3++){var wo=SS_WD[mw3],ds3=SS_CELL*.76*SS_WSC;
    wo.el.style.width=ds3+'px';wo.el.style.height=ds3+'px';wo.el.style.padding=Math.max(1,Math.round(ds3*.13))+'px';wo.hs=ds3/2}}
  if(!slow&&(now-SS_M0)/1000>13){SS_M0=now;SS_M=ssNextMode()}
  if(SS_M!==SS_LASTM){SS_LASTM=SS_M;SS_VC[SS_M]=(SS_VC[SS_M]||0)+1;SS_WK='';SS_SNDT=now;SS_SNDD=false;
   if(SS_M===SS_F)ssSndEv("fountain");else if(SS_M===SS_F3)ssSndEv("corner");else if(SS_M>=8)ssSndEv("gather");for(var mo2=0;mo2<SS_B.length;mo2++){var bB=SS_B[mo2];if(bB&&bB.el)bB.el.style.opacity=''}
   if(SS_M===SS_F){for(var mf=0;mf<SS_B.length;mf++){var bf=SS_B[mf];bf.x=w/2+(Math.random()-.5)*w*.26;bf.y=h*(.2+Math.random()*.8);bf.vy=-h*(.05+Math.random()*1.4);bf.vx=(Math.random()-.5)*w*.38}}
   if(SS_M===SS_F3){for(var m3=0;m3<SS_B.length;m3++){var b3=SS_B[m3],sL3=(m3%2===0);b3.x=sL3?w*(.02+Math.random()*.16):w*(1-(.02+Math.random()*.16));b3.y=h*(.25+Math.random()*.85);b3.vy=-h*(.4+Math.random()*1.3);b3.vx=(sL3?1:-1)*w*(.22+Math.random()*.22)}}
   if(SS_M===SS_F2){SS_FT=0;SS_FY=h*.95;for(var mg=0;mg<SS_B.length;mg++){var tgg=ssTarget(mg,SS_B.length,SS_WORDM,w,h,now,SS_B[mg]);SS_B[mg].x=tgg[0];SS_B[mg].y=tgg[1]+SS_FY}}
   if(ssIsEx(SS_M)){ssExSet(SS_M);ssExClean();SS_EXS=ssExInit(w,h);for(var ex0=0;ex0<SS_B.length;ex0++){SS_B[ex0].el.style.display="none";SS_B[ex0].el.style.opacity="0"}}
   for(var mj=0;mj<SS_WD.length;mj++){var mw=SS_WD[mj];mw.el.style.display=(SS_M>=8&&SS_M!==SS_EX&&SS_M!==SS_F&&SS_M!==SS_F2&&SS_M!==SS_F3)?'block':'none';if(SS_M>=8){mw.x=w/2;mw.y=h/2}}
   el.classList.toggle('xm-ss-word',SS_M>=8&&SS_M!==SS_EX&&SS_M!==SS_F&&SS_M!==SS_F3);ssTheme(SS_TH)}
  if(SS_M===SS_F2){SS_FT+=dt;var fp2=SS_FT/6.2;
   if(fp2>=1){SS_FT=0;fp2=0;var fpool=[8,9,10,11,12,13,14,15,16,17,18,19,21,22,23,24,25,26,27,28,29,30,31,32,36];
    var fp3=fpool[(Math.random()*fpool.length)|0];if(fp3===SS_WORDM)fp3=fpool[(Math.random()*fpool.length)|0];SS_WORDM=fp3;
    SS_FY=h*.95;for(var ms=0;ms<SS_B.length;ms++){var tgs=ssTarget(ms,SS_B.length,SS_WORDM,w,h,now,SS_B[ms]);SS_B[ms].x=tgs[0];SS_B[ms].y=tgs[1]+SS_FY}}
   SS_FY=h*.95-4*fp2*(1-fp2)*(h*1.1)}
  if(now-SS_TH0>18000)ssTheme(SS_TH+1)
  if(ssIsEx(SS_M))ssExplodeTick(now,dt,w,h);
  for(var i=0;i<SS_B.length;i++){var b=SS_B[i];if(SS_M===SS_EX)continue;
   if(SS_M===SS_F){b.vy+=h*1.55*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y>h+b.sz*.6||b.x<-b.sz||b.x>w+b.sz||b.y<-h){var fsp=w*.16;b.x=w/2+(Math.random()-.5)*fsp;b.y=h+b.sz*.35;b.vx=(Math.random()-.5)*w*.38;b.vy=-h*(1.6+Math.random()*.25)}var fdp=(b.y+b.sz)/(h+2*b.sz);b.el.style.opacity=fdp>.8?String(Math.max(0,Math.min(1,(1-fdp)/.2))):''}else if(SS_M===SS_F3){b.vy+=h*1.55*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y>h+b.sz*.6||b.x<-b.sz*2||b.x>w+b.sz*2||b.y<-h){var sL=(i%2===0);b.x=sL?w*(.02+Math.random()*.16):w*(1-(.02+Math.random()*.16));b.y=h+b.sz*.35;b.vy=-h*(1.55+Math.random()*.3);b.vx=(sL?1:-1)*w*(.22+Math.random()*.22)}var fdp3=(b.y+b.sz)/(h+2*b.sz);b.el.style.opacity=fdp3>.8?String(Math.max(0,Math.min(1,(1-fdp3)/.2))):''}else if(SS_M===0){b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.x<0){b.x=0;b.vx=Math.abs(b.vx);ssBlip(Math.abs(b.vy)+Math.abs(b.vx))}if(b.x>w-b.sz){b.x=w-b.sz;b.vx=-Math.abs(b.vx);ssBlip(Math.abs(b.vx)+Math.abs(b.vy))}
    if(b.y<0){b.y=0;b.vy=Math.abs(b.vy);ssBlip(Math.abs(b.vy)+Math.abs(b.vx))}if(b.y>h-b.sz){b.y=h-b.sz;b.vy=-Math.abs(b.vy);ssBlip(Math.abs(b.vy)+Math.abs(b.vx))}}
   else if(SS_M===SS_F2){var tgf=ssTarget(i,SS_B.length,SS_WORDM,w,h,now,b);
    b.x+=(tgf[0]-b.x)*Math.min(1,dt*16);b.y+=(tgf[1]+SS_FY-b.y)*Math.min(1,dt*16);
    var fop=SS_FY>h*.72?Math.max(0,Math.min(1,(h*1.05-SS_FY)/(h*.33))):1;
    b.el.style.opacity=fop>=.99?'':String(fop)}
   else{var tg=ssTarget(i,SS_B.length,SS_M,w,h,now,b);
    var kn=SS_JIT<.5?6.5:3.2;b.x+=(tg[0]-b.x)*Math.min(1,dt*kn);b.y+=(tg[1]-b.y)*Math.min(1,dt*kn)}
   b.r=(b.r+b.vr*dt)%360;
   if(SS_M!==SS_F&&SS_M!==SS_F2&&SS_M!==SS_F3&&b.el.style.opacity)b.el.style.opacity='';
   var sc=1;
   if(SS_M>=8&&SS_M!==SS_F&&SS_M!==SS_F3&&SS_CELL){var refC=Math.min(w,h)*.676/10;sc=Math.max(.12,Math.min(1.35,1.625*Math.max(refC*.76*SS_WSC,(Math.min(w,h)<600?12:18))/b.sz));}
   if(SS_M<8&&now>b.pop){var p=(now-b.pop)/600;
    if(p>=1){b.pop=now+3000+Math.random()*6000;b.pp=false}
    else{if(!b.pp){b.pp=true;ssPopSnd()}sc*=1+.35*Math.sin(p*Math.PI)}}
   b.el.style.transform='translate3d('+b.x+'px,'+b.y+'px,0) rotate('+(((SS_M>=8&&SS_M!==SS_F&&SS_M!==SS_F3)||b.el.classList.contains('xm-ss-ball'))?0:b.r)+'deg) scale('+sc+')'}
  try{if(window.__xmDbg)window.__xmBalls=SS_B.map(function(q){var m8=/scale\(([-\d.]+)\)/.exec(q.el.style.transform||'');return[q.x+q.sz/2,q.y+q.sz/2,q.sz*(m8?+m8[1]:1)]})}catch(e){}
  if(SS_M>=8&&SS_M!==SS_EX&&SS_M!==SS_F&&SS_M!==SS_F3){var pts2=ssWordPts(w,h,(SS_M===SS_F2?SS_WORDM:SS_M));
   var free2=[],used2={};for(var u2=0;u2<SS_WMAP.m.length;u2++)used2[SS_WMAP.m[u2]]=1;
   for(var f2=0;f2<pts2.length;f2++)if(!used2[f2])free2.push(f2);
   for(var j2=0;j2<SS_WD.length;j2++){var wd2=SS_WD[j2],pi=null;if(wd2.el.style.display!=='none')wd2.el.style.display='none';continue;
    wd2.x+=(pts2[pi][0]-wd2.x)*Math.min(1,dt*3.2);wd2.y+=(pts2[pi][1]+(SS_M===SS_F2?SS_FY:0)-wd2.y)*Math.min(1,dt*3.2);
    wd2.el.style.transform='translate3d('+(wd2.x-wd2.hs)+'px,'+(wd2.y-wd2.hs)+'px,0)'}}
 })(last)}
function ssStop(){if(!SS_ON)return;ssStateSave();SS_EXS=null;SS_ON=false;cancelAnimationFrame(SS_RA);
 var el=SS_EL;SS_EL=null;SS_B=[];
 if(el){el.style.opacity='0';setTimeout(function(){el.remove()},320)}}
(function ssCss(){var st=document.createElement('style');st.textContent=
'#xm-ss{position:fixed;inset:0;z-index:2147483300;overflow:hidden;opacity:0;transition:opacity .3s,background-color 1.6s;background-color:#0d2c38}\n'+
'.xm-ssb{position:absolute;left:0;top:0;padding:7px;box-sizing:border-box;will-change:transform;transition:background-color 1.6s,box-shadow 1.6s}\n'+
'.xm-ss-tile,.xm-ss-sq,.xm-ss-tur{border-radius:22%}\n'+
'.xm-ss-ball{border-radius:50%}\n'+
'.xm-ss-word .xm-ssb img{display:block}\n'+
'.xm-ss-word .xm-ss-mo span{display:none}\n'+
'.xm-ss-word .xm-ssb{box-shadow:0 2px 6px rgba(0,0,0,.18),0 0 0 1.5px rgba(20,60,75,.16)!important}\n'+
'.xm-ssb img{width:100%;height:100%;object-fit:contain;display:block}\n'+
'.xm-ss-mo{display:grid;place-items:center;padding:0;background:transparent;box-shadow:none;transition:color 1.6s}\n'+
'.xm-ss-mo span{font-family:Alexandria,sans-serif;font-weight:800;line-height:1;letter-spacing:.02em;color:inherit;text-shadow:0 2px 10px rgba(0,0,0,.18)}\n'+
'@keyframes xmssmo{0%,100%{opacity:.28}50%{opacity:1}}\n'+
'.xm-ss-mo-p{animation:xmssmo 3.8s ease-in-out infinite}\n'+
'@media (prefers-reduced-motion:reduce){.xm-ss-mo-p{animation:none}}\n'+
'.xm-ss-hint{position:absolute;left:0;right:0;bottom:26px;text-align:center;color:rgba(255,255,255,.55);font:500 13px Alexandria,sans-serif;pointer-events:none}\n'+
'#xm-ss-cfg{max-width:100%;box-sizing:border-box}#xm-ss-cfg .xm-qc-cl{max-width:100%}\n'+
'#xm-ss-cfg .xm-qc-chip{touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}\n'+
'#xm-ss-cfg{user-select:none;-webkit-user-select:none}';
document.head.appendChild(st)})();
['pointermove','pointerdown','keydown','touchstart','wheel','scroll'].forEach(function(n){
 addEventListener(n,function(){SS_T0=Date.now();if(SS_ON)ssStop();if(ssCfg().snd)ssSndEnsure()},{passive:true,capture:true})});
addEventListener('pagehide',function(){if(SS_ON)ssStateSave()},{passive:true});
addEventListener('visibilitychange',function(){if(SS_ON&&document.visibilityState==='hidden')ssStateSave()});
(function(){var un=!1;function go(){if(un)return;un=!0;try{ssSndEnsure();if(SS_AC&&SS_AC.state!=='running')SS_AC.resume();if(SS_AC){var bb=SS_AC.createBuffer(1,1,22050),s2=SS_AC.createBufferSource();s2.buffer=bb;s2.connect(SS_AC.destination);s2.start(0)}}catch(e){}}['pointerdown','touchstart','click','keydown'].forEach(function(n){addEventListener(n,go,{passive:!0,capture:!0})})})();

setInterval(function(){
 if(SS_ON||document.visibilityState!=='visible')return;
 var ms=ssIdleMs();if(ms<=0)return;
 if(Date.now()-SS_T0<ms)return;
 try{
  if(document.documentElement.classList.contains('att-guest'))return;
  if(!document.querySelector('.att-tabs8'))return;
 }catch(e){return}
 ssStart()},4000);
/* --- settings card (per device): idle minutes + sound toggle --- */
var SS_OPT=[[0,'إيقاف','Off'],[1,'دقيقة','1 min'],[2,'دقيقتان','2 min'],[5,'5 دقائق','5 min'],[10,'10 دقائق','10 min']];
function ssCfgSig(){var c=ssCfg();return(ssEn()?'en':'ar')+'|'+c.idle+'|'+(c.snd?1:0)}
function ssCfgRender(){var p=document.getElementById('xm-ss-cfg');if(!p)return;var c=ssCfg();
 p.innerHTML='<b>'+(ssEn()?'Screensaver':'شاشة التوقف')+'</b><div class="xm-qc-s">'+(ssEn()?'Starts after this idle time on this device only.':'تعمل بعد مدة الخمول هذه على هذا الجهاز فقط.')+'</div>'+
 '<div class="xm-qc-cl">'+SS_OPT.map(function(o){return'<button type="button" class="xm-qc-chip'+(c.idle===o[0]?' on':'')+'" data-i="'+o[0]+'">'+(ssEn()?o[2]:o[1])+'</button>'}).join('')+'</div>'+
 '<div class="xm-qc-cl"><span class="xm-qc-s" style="align-self:center">'+(ssEn()?'Soft motion sounds':'أصوات ناعمة مع الحركة')+'</span>'+
 '<button type="button" class="xm-qc-chip'+(!c.snd?' on':'')+'" data-s="0">'+(ssEn()?'Off':'إيقاف')+'</button>'+
 '<button type="button" class="xm-qc-chip'+(c.snd?' on':'')+'" data-s="1">'+(ssEn()?'On':'تشغيل')+'</button></div>';
 p.__sig=ssCfgSig();p.__lg=ssEn()?'en':'ar'}
function ssCfgPaint(p){var c=ssCfg();
 p.querySelectorAll('.xm-qc-chip[data-i]').forEach(function(b){b.classList.toggle('on',+b.dataset.i===c.idle)});
 p.querySelectorAll('.xm-qc-chip[data-s]').forEach(function(b){b.classList.toggle('on',(b.dataset.s==='1')===!!c.snd)});
 p.__sig=ssCfgSig()}
setInterval(function(){
 var on=false,seg=document.querySelector('.att-tabs8 .att-seg.is-on,.att-tabs8 .att-seg.on');
 try{on=!!(seg&&/الإعدادات|Settings/.test(seg.textContent)&&!document.documentElement.classList.contains('att-guest'))}catch(e){}
 var slot=document.getElementById('xm-ss-slot');
 var p=document.getElementById('xm-ss-cfg');
 if(!slot){if(p)p.remove();return}
 if(!p){p=document.createElement('div');p.id='xm-ss-cfg';p.className='att-card';p.dir='rtl';
  slot.appendChild(p);
  p.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;var c=ssCfg();
   if(b.dataset.i!=null){c.idle=+b.dataset.i;ssSetCfg(c);ssCfgPaint(p)}
   else if(b.dataset.s!=null){c.snd=b.dataset.s==='1';ssSetCfg(c);ssCfgPaint(p);if(c.snd)ssSndEnsure()}});
  ssCfgRender()}
 else {if(p.parentNode!==slot)slot.appendChild(p);
  if(p.__sig!==ssCfgSig()){var l2=ssEn()?'en':'ar';if(p.__lg!==l2){p.__lg=l2;ssCfgRender()}else ssCfgPaint(p)}}},800);
try{window.__xmSsStart=ssStart;window.__xmSsStop=ssStop;window.__xmSsMode=function(m){SS_M=m;SS_M0=performance.now()};window.__xmSsModeGet=function(){return SS_M};window.__xmSsSt=function(){return ssStateGet()};window.__xmSsBurst=function(){return !!(SS_EXS&&SS_EXS.burst)};window.__xmSsP=function(){return SS_EXS&&SS_EXS.p?SS_EXS.p.length:0};window.__xmSsAudio=function(){try{return SS_AC?SS_AC.state:"none"}catch(e){return "err"}};window.__xmBoomN=function(){return window.__BOOMN||0};window.__xmSsTheme=ssTheme}catch(e){}

/* ===== v8.2 legal & compliance module =====
   Owns key attapp:legal.v2 (synced automatically through app_data like every attapp:* key).
   {emp:{id:{nid,ins,prob}}, consent:{cid:1}, restUsed:{id:n}, leaves:{"empid.ym.d":type}, audit:[{t,a}]}
   Read-only access to app stores (cfg/emp/buckets/adv). Never writes to them. */
(function(){
if(window.__xmLegal)return;window.__xmLegal=1;
var LGK='attapp:legal.v2';
function lgGet(){try{var g=JSON.parse(LS.getItem(LGK)||'{}');return g&&typeof g==='object'?g:{}}catch(e){return{}}}
function lgSet(g){try{LS.setItem(LGK,JSON.stringify(g))}catch(e){}}
function lgEn(){try{return (JSON.parse(LS.getItem('attapp:cfg.v2')||'{}').lang==='en')}catch(e){return false}}
function lgT(a,b){return lgEn()?b:a}
function lgCfg(){try{return JSON.parse(LS.getItem('attapp:cfg.v2')||'{}')}catch(e){return{}}}
function lgEmps(){try{return (JSON.parse(LS.getItem('attapp:emp.v2')||'{}').list)||[]}catch(e){return[]}}
function lgAdvs(){try{return (JSON.parse(LS.getItem('attapp:adv.v2')||'{}').list)||[]}catch(e){return[]}}
function lgNum(v){var n=parseFloat(String(v==null?'':v).replace(/[٠-٩]/g,function(d){return String(d.charCodeAt(0)-1632)}).replace(/[^0-9.\-]/g,''));return isNaN(n)?0:n}
function lgAudit(a){var g=lgGet();g.audit=g.audit||[];g.audit.push({t:new Date().toLocaleString('en-CA',{hour12:false}),a:a});g.audit=g.audit.slice(-400);lgSet(g)}
function lgEmp(id){var g=lgGet();return ((g.emp||{})[id])||{}}
function lgSetEmp(id,patch){var g=lgGet();g.emp=g.emp||{};g.emp[id]=Object.assign({},g.emp[id]||{},patch);lgSet(g)}
function lgEsc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function lgBucket(ym,c){try{return JSON.parse(LS.getItem('attapp:a.'+ym+'.'+c)||'{}')}catch(e){return{}}}
function lgRec(v){if(!v)return null;if(typeof v==='string'){try{return JSON.parse(v)}catch(e){}var n=v.split(','),sk=/^S[01]$/.test(n[0]);return{st:sk?'S':n[0]||'',sp:sk?n[0][1]:'','in':n[1]||'',out:n[2]||'',late:+n[3]||0,early:+n[4]||0,note:n.slice(5).join(',')}}return v}
// iterate attendance records of a month across facilities -> [{emp,day,shift,st,in,out,late,early,note,c}]
function lgMonth(ym){var out=[],cfg=lgCfg(),cl=cfg.clinics||[];
 for(var c=1;c<=cl.length;c++){var b=lgBucket(ym,c);
  for(var k in b){var parts=k.split('.');if(parts.length<3)continue;var r=lgRec(b[k]);if(!r||!r.st)continue;
   out.push({emp:+parts[0],day:+parts[1],shift:+parts[2],st:r.st,inn:r['in']||r.inn||'',out:r.out||'',late:r.late||0,early:r.early||0,note:r.note||'',c:c})}}
 return out}
function lgCats(){return lgCfg().cats||[]}
function lgCatName(e){var c=lgCats().filter(function(x){return String(x.id)===String(e.cat)})[0];return c?c.name:''}
function lgIsTrainee(e){return /تدريب|متدرب|تمرين|train|prob/i.test(lgCatName(e))}
function lgPermCat(){var cs=lgCats();return cs.filter(function(x){return /دائم|permanent/i.test(x.name)})[0]||cs.filter(function(x){return /نشط|active/i.test(x.name)})[0]||null}
function lgSetCat(e,catId){try{var raw=JSON.parse(LS.getItem('attapp:emp.v2')||'{}');var t=(raw.list||[]).filter(function(x){return String(x.id)===String(e.id)})[0];if(!t)return false;t.cat=catId;LS.setItem('attapp:emp.v2',JSON.stringify(raw));return true}catch(e){return false}}
function lgEntitle(emp){var K=lgCfg().late||{},lv=K.lv||{},base=lgNum(lv.base)||21,lon=lgNum(lv.long)||30,yrs=lgNum(lv.yrs)||10;
 var y=0;if(emp.start){y=(Date.now()-new Date(emp.start+'T00:00:00').getTime())/(365.25*864e5)}
 return {days:y>=yrs?lon:base,dv:(window.__dayDiv?window.__dayDiv():26)}}
function lgSal(emp){var l=(emp.links||[])[0]||{},h=l.hist||[],today=new Date().toLocaleDateString('en-CA'),s=0;
 h.forEach(function(x){if((x.from||'')<=today)s=lgNum(x.amt)||s});return s||lgNum(l.sal)}
function lgDayVal(emp){var l=(emp.links||[])[0]||{},s=lgSal(emp);if(!s)return 0;
 if(l.type==='D')return s;var e=lgEntitle(emp);return s/e.dv}
function lgMoney(n){return (Math.round(n*100)/100).toLocaleString('en-US')}

/* ---------- settings card ---------- */
var LG_SEL={emp:'',ym:new Date().toLocaleDateString('en-CA').slice(0,7)},LG_OPEN=false;
function lgCard(){
 var old=document.getElementById('xm-legal');if(!old)LG_OPEN=false;if(old)old.remove();
 var cfg=lgCfg(),cl=cfg.clinics||[],emps=lgEmps().filter(function(e){return e.status!=='x'}),g=lgGet(),en=lgEn();
 var p=document.createElement('div');p.id='xm-legal';p.className='att-card';p.dir='rtl';
 var hTitle=lgT('الامتثال القانوني والموارد البشرية','Legal & HR compliance');var hSub=lgT('أدوات استرشادية تساعد على الالتزام بقانون العمل 14 لسنة 2025 — ليست بديلًا عن محاسب أو محامٍ.','Indicative tools aligned with Labor Law 14/2025 — not a substitute for an accountant or lawyer.');var h='';
 // 2 (employee legal data moved into each employee file; company-wide insurance CSV stays here)
 var ce=emps.filter(function(e){return String(e.id)===String(LG_SEL.emp)})[0]||emps[0];
 h+='<div class="xm-qc-cl"><button type="button" class="xm-qc-chip" id="xm-lg-csv">'+lgT('تصدير بيانات التأمينات CSV','Export insurance data CSV')+'</button></div>';
 // 3 training-period alerts (tied to the existing trainee category)
 var soon=[],today=new Date().toLocaleDateString('en-CA'),in7=new Date(Date.now()+7*864e5).toLocaleDateString('en-CA'),pc=lgPermCat();
 emps.forEach(function(e){if(!lgIsTrainee(e))return;var le=lgEmp(e.id),pr=le.prob||(e.start?lgPlus3(e.start):'');
  if(pr&&pr<=in7)soon.push({id:e.id,n:e.name,pr:pr,late:pr<today})});
 h+='<div class="xm-lg-sec"><b>'+lgT('تنبيهات نهاية التدريب','Training-end alerts')+'</b>'+(soon.length?soon.map(function(s){return'<div class="xm-qc-s">'+(s.late?'⚠️ ':'🕐 ')+lgEsc(s.n)+' — '+(s.late?lgT('انتهت في','ended'):lgT('تنتهي في','ends'))+' <bdi dir="ltr">'+s.pr+'</bdi>'+(pc?' <button type="button" class="xm-qc-chip xm-lg-perm" data-e="'+s.id+'">'+lgT('تحويل إلى «','Switch to «')+lgEsc(pc.name)+'»</button>':'')+'</div>'}).join(''):'<div class="xm-qc-s">'+lgT('لا متدربين تنتهي فترتهم خلال 7 أيام.','No trainees ending within 7 days.')+'</div>')+(pc?'':'<div class="xm-qc-s">'+lgT('لتفعيل زر التحويل السريع أضف فئة باسم «دائم» من الإعدادات.','To enable quick switching, add a category named «permanent» in Settings.')+'</div>')+'</div>';
 // 5 twelve-hour alerts (current month)
 var recs5=lgMonth(LG_SEL.ym),over=[];
 recs5.forEach(function(r){if(!r.inn||!r.out)return;var a=r.inn.split(':'),b2=r.out.split(':');if(a.length<2||b2.length<2)return;
  var d=(+b2[0]*60 + +b2[1])-(+a[0]*60 + +a[1]);if(d<0)d+=1440;if(d>720){var e2=emps.filter(function(x){return String(x.id)===String(r.emp)})[0];over.push((e2?e2.name:'#'+r.emp)+' ('+Math.floor(d/60)+':'+('0'+d%60).slice(-2)+' '+lgT('يوم','day')+' '+r.day+')')}});
 h+='<div class="xm-lg-sec"><b>'+lgT('تجاوز 12 ساعة في اليوم','Over 12 hours in a day')+' — '+LG_SEL.ym+'</b>'+(over.length?over.slice(0,20).map(function(o){return'<div class="xm-qc-s">⚠️ '+lgEsc(o)+'</div>'}).join('')+ (over.length>20?'<div class="xm-qc-s">+'+(over.length-20)+'</div>':''):'<div class="xm-qc-s">'+lgT('لا تجاوزات هذا الشهر.','No violations this month.')+'</div>')+'<div class="xm-qc-s">'+lgT('الحد القانوني لوجود العامل في المنشأة 12 ساعة يوميًا (م121).','Legal on-site cap is 12 hours/day (Art. 121).')+'</div></div>';
 // 6 end-of-service wizard
 h+='<div class="xm-lg-sec"><b>'+lgT('معالج نهاية الخدمة (استرشادي)','End-of-service wizard (indicative)')+'</b>';
 h+='<select id="xm-lg-emp" class="xm-lg-in">'+emps.map(function(e){return'<option value="'+e.id+'"'+(String(e.id)===String(LG_SEL.emp)?' selected':'')+'>'+lgEsc(e.name)+'</option>'}).join('')+'</select>';
 if(ce){var yr2=LG_SEL.ym.slice(0,4),usedL=0;for(var mm2=1;mm2<=12;mm2++){lgMonth(yr2+'-'+(mm2<10?'0':'')+mm2).forEach(function(r){if(String(r.emp)===String(ce.id)&&r.st==='L'){var t2=(g.leaves||{})[ce.id+'.'+yr2+'.'+r.day+'.'+r.c]||'annual';if(t2==='annual'||t2==='casual')usedL++}})}
  var ent2=lgEntitle(ce),remL=Math.max(0,ent2.days-usedL),dv=lgDayVal(ce),payout=remL*dv;
  var advs=lgAdvs().filter(function(a){return String(a.emp)===String(ce.id)});
  h+='<div class="xm-qc-s">'+lgT('رصيد الإجازات المتبقي','Remaining leave')+': '+remL+' '+lgT('يوم','day(s)')+' × '+lgMoney(dv)+' = <b>'+lgMoney(payout)+' '+lgT('ج.م','EGP')+'</b></div>';
  h+='<div class="xm-qc-s">'+lgT('السلف المسجلة (تحقق من المتبقي):','Recorded advances (verify remaining):')+' '+(advs.length?advs.map(function(a){return lgMoney(lgNum(a.amt))}).join(' + '):lgT('لا سلف','none'))+'</div>';
  h+='<label class="xm-lg-lbl">'+lgT('إجمالي السلف المتبقية للخصم','Total outstanding advances to deduct')+'<input id="xm-lg-eos-adv" class="xm-lg-in" dir="ltr" inputmode="decimal" value="0"></label>';
  h+='<div class="xm-qc-s" id="xm-lg-eos-sum"></div>';
  h+='<div class="xm-qc-cl"><button type="button" class="xm-qc-chip" id="xm-lg-eos-copy">'+lgT('نسخ الملخص','Copy summary')+'</button></div>';
  h+='<div class="xm-qc-s">'+lgT('تقدير استرشادي لرصيد الإجازات والسلف فقط؛ لا يشمل تعويضات قانونية أخرى. راجع محاسبك/محاميك قبل الصرف.','Indicative estimate of leave balance and advances only; other statutory compensations not included. Review with your accountant/lawyer before paying.')+'</div>'}
 h+='</div>';
 // 7 privacy consent per facility
 h+='<div class="xm-lg-sec"><b>'+lgT('خصوصية الموظفين وموافقة تسجيل الموقع','Employee privacy & location consent')+'</b><div class="xm-qc-s">'+lgT('عند التفعيل لمنشأة، يظهر لموظفيها تنبيه أن الموقع الجغرافي يُسجَّل لحظة تسجيل الحضور فقط لغرض إثبات الحضور (قانون حماية البيانات 151/2018).','When enabled for a facility, its employees see a notice that GPS location is recorded only at check-in time, for attendance proof (Data Protection Law 151/2020).')+'</div>';
 h+=cl.map(function(c2){var on=!!((g.consent||{})[c2.id]);return'<button type="button" class="xm-qc-chip xm-lg-cons'+(on?' on':'')+'" data-c="'+c2.id+'">'+(on?'✓ ':'')+lgEsc(c2.name)+'</button>'}).join('');
 h+='</div>';
 // 7b checkout requirement per facility
 h+='<div class="xm-lg-sec"><b>'+lgT('تسجيل الانصراف لاحتساب اليوم','Check-out to count the day')+'</b><div class="xm-qc-s">'+lgT('الحضور إجباري دائمًا لاحتساب اليوم. أما الانصراف فهو اختيارك لكل منشأة: «ضروري» = اليوم الذي فيه حضور بلا انصراف يظهر «غير مكتمل» ولا يُحتسب يوم عمل في الرواتب حتى تصلحه يدويًا. «غير ضروري» = اليوم يُحتسب بالحضور فقط. الافتراضي: غير ضروري (لا يتغير شيء).','Check-in is always required for the day to count. Check-out is your choice per facility: Required = a day with check-in but no check-out shows as Incomplete and is not counted as a worked day in payroll until you fix it manually. Not required = the day counts with check-in only. Default: not required (nothing changes).')+'</div>';
 h+=cl.map(function(c2){var on=!!((g.reqout||{})[c2.id]);return'<button type="button" class="xm-qc-chip xm-lg-reqout'+(on?' on':'')+'" data-c="'+c2.id+'">'+(on?'✓ ':'')+lgEsc(c2.name)+' — '+(on?lgT('تسجيل الانصراف ضروري لاحتساب اليوم','Check-out required to count the day'):lgT('تسجيل الانصراف غير ضروري لاحتساب اليوم','Check-out not required to count the day'))+'</button>'}).join('')+'</div>';
 // 8 audit log
 var au=(g.audit||[]).slice(-30).reverse();
 h+='<div class="xm-lg-sec"><b>'+lgT('سجل التدقيق (آخر 30)','Audit log (last 30)')+'</b>'+(au.length?au.map(function(x){return'<div class="xm-qc-s"><bdi dir="ltr">'+lgEsc(x.t)+'</bdi> · '+lgEsc(x.a)+'</div>'}).join(''):'<div class="xm-qc-s">'+lgT('لا إدخالات بعد. تُسجَّل تعديلات الحضور اليدوية وتعديلات هذه البطاقة.','No entries yet. Manual attendance edits and this card\'s edits are logged.')+'</div>')+'</div>';
 var nAl=(soon.length||0)+(over.length||0);
 p.innerHTML='<div class="xm-lg-hd" id="xm-lg-hd"><b>'+hTitle+'</b>'+(nAl>0?'<span class="xm-lg-bd" id="xm-lg-bd">'+nAl+'</span>':'')+'<span class="xm-lg-cv" aria-hidden="true">▾</span></div><div class="xm-qc-s">'+hSub+'</div><div class="xm-lg-body" id="xm-lg-body"'+(LG_OPEN?'':' hidden')+'>'+h+'</div>';
 // wiring
 var sel=p.querySelector('#xm-lg-emp');if(sel)sel.onchange=function(){LG_SEL.emp=sel.value;lgCard()};
 var csv=p.querySelector('#xm-lg-csv');if(csv)csv.onclick=function(){
  var rows=[[lgT('الاسم','Name'),lgT('الرقم القومي','National ID'),lgT('رقم التأمين','Insurance no.'),lgT('المنشأة','Facility'),lgT('المرتب','Salary'),lgT('التعيين','Hire date')]];
  emps.forEach(function(e){var le=lgEmp(e.id),l=(e.links||[])[0]||{};rows.push([e.name,le.nid||'',le.ins||'',(cl[(l.c||1)-1]||{}).name||'',lgSal(e)||'',e.start||''])});
  var txt=rows.map(function(r){return r.map(function(x){return'"'+String(x).replace(/"/g,'""')+'"'}).join(',')}).join('\r\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+txt],{type:'text/csv'}));a.download='insurance-data.csv';a.click();lgAudit(lgT('تصدير بيانات التأمينات CSV','Exported insurance CSV'))};
 var sum=p.querySelector('#xm-lg-eos-sum'),advIn=p.querySelector('#xm-lg-eos-adv');
 function eosSum(){if(!sum||!ce)return;var yr3=LG_SEL.ym.slice(0,4),usedL2=0,gg=lgGet();for(var mm3=1;mm3<=12;mm3++){lgMonth(yr3+'-'+(mm3<10?'0':'')+mm3).forEach(function(r){if(String(r.emp)===String(ce.id)&&r.st==='L'){var t3=(gg.leaves||{})[ce.id+'.'+yr3+'.'+r.day+'.'+r.c]||'annual';if(t3==='annual'||t3==='casual')usedL2++}})}
  var rem2=Math.max(0,lgEntitle(ce).days-usedL2),net=rem2*lgDayVal(ce)-lgNum(advIn.value);
  sum.innerHTML='<b>'+lgT('الإجمالي الاسترشادي:','Indicative total:')+' '+lgMoney(net)+' '+lgT('ج.م','EGP')+'</b>'}
 if(advIn){advIn.oninput=eosSum;eosSum()}
 var cp=p.querySelector('#xm-lg-eos-copy');if(cp)cp.onclick=function(){var gg=lgGet();var txt=(ce?ce.name:'')+' — '+lgT('تصفية نهاية خدمة استرشادية','Indicative EOS settlement')+': '+(sum?sum.textContent:'')+' | '+lgT('راجع المحاسب قبل الصرف','Review with accountant before paying');
  if(navigator.clipboard)navigator.clipboard.writeText(txt);lgAudit(lgT('نسخ ملخص نهاية خدمة: ','EOS summary copied: ')+(ce?ce.name:''))};
 p.querySelectorAll('.xm-lg-perm').forEach(function(b){b.onclick=function(){var e2=emps.filter(function(x){return String(x.id)===String(b.dataset.e)})[0];var pc2=lgPermCat();if(!e2||!pc2)return;
  if(lgSetCat(e2,pc2.id)){lgAudit(lgT('تحويل إلى «','Switched to «')+pc2.name+'»: '+e2.name);if(confirm(e2.name+' ← «'+pc2.name+'». '+lgT('سيُعاد تحميل التطبيق لتثبيت التغيير.','The app will reload to apply the change.')))location.reload()}
  else alert(lgT('تعذّر الحفظ — غيّر الفئة من بطاقة الموظف.','Save failed — change the category from the employee card.'))}});
 p.querySelectorAll('.xm-lg-cons').forEach(function(b){b.onclick=function(){var gg=lgGet();gg.consent=gg.consent||{};var cid=b.dataset.c;if(gg.consent[cid])delete gg.consent[cid];else gg.consent[cid]=1;lgSet(gg);lgAudit(lgT('موافقة تسجيل الموقع: ','Location consent: ')+b.textContent.replace('✓ ','')+(gg.consent[cid]?lgT(' تفعيل',' on'):lgT(' إيقاف',' off')));lgCard()}});
 p.querySelectorAll('.xm-lg-reqout').forEach(function(b){b.onclick=function(){var gg=lgGet();gg.reqout=gg.reqout||{};var cid=b.dataset.c;if(gg.reqout[cid])delete gg.reqout[cid];else gg.reqout[cid]=1;lgSet(gg);lgAudit(lgT('إلزامية الانصراف: ','Check-out required: ')+b.textContent.replace('✓ ','')+(gg.reqout[cid]?lgT(' ضروري',' required'):lgT(' غير ضروري',' not required')));lgCard();if(window.__mpFeedPush)window.__mpFeedPush()}});
 // mount
 var anchor=document.querySelector('.att-tabs8');
 if(anchor&&anchor.parentNode){var ref=document.getElementById('xm-ss-cfg');if(ref&&ref.parentNode===anchor.parentNode)anchor.parentNode.insertBefore(p,ref);else anchor.parentNode.insertBefore(p,anchor.nextSibling)}
 var hd=p.querySelector('#xm-lg-hd'),bd=p.querySelector('#xm-lg-body');
 if(hd&&bd){if(LG_OPEN)hd.classList.add('is-open');hd.onclick=function(){LG_OPEN=!LG_OPEN;if(LG_OPEN){bd.removeAttribute('hidden');hd.classList.add('is-open')}else{bd.setAttribute('hidden','');hd.classList.remove('is-open')}}}
}
function lgPlus3(d){var t=new Date(d+'T00:00:00');if(isNaN(t))return'';t.setMonth(t.getMonth()+3);return t.toLocaleDateString('en-CA')}
setInterval(function(){
 var on=false,seg=document.querySelector('.att-tabs8 .att-seg.is-on,.att-tabs8 .att-seg.on');
 try{on=!!(seg&&/الإعدادات|Settings/.test(seg.textContent)&&!document.documentElement.classList.contains('att-guest'))}catch(e){}
 var p=document.getElementById('xm-legal');
 if(!on){if(p)p.remove();return}
 var sig='';try{sig=(LS.getItem('attapp:emp.v2')||'').length+'.'+(LS.getItem('attapp:cfg.v2')||'').length+'.'+(LS.getItem('attapp:legal.v2')||'').length;for(var si=0;si<LS.length;si++){var sk=LS.key(si);if(sk&&sk.indexOf('attapp:a.')===0)sig+='.'+(LS.getItem(sk)||'').length}}catch(e){}
 if(!p||p.dataset.emp!==String(LG_SEL.emp)||p.dataset.lang!==(lgEn()?'en':'ar')||p.dataset.sig!==sig){var keep=LG_SEL.emp;lgCard();var np=document.getElementById('xm-legal');if(np){np.dataset.emp=String(keep);np.dataset.lang=lgEn()?'en':'ar';np.dataset.sig=sig}}
},900);
/* ---------- privacy consent notice (chk overlay + app) ---------- */
function lgConsentNames(){var g=lgGet(),cfg=lgCfg();return (cfg.clinics||[]).filter(function(c){return (g.consent||{})[c.id]}).map(function(c){return c.name})}
function lgConsentText(){var n=lgConsentNames();if(!n.length)return'';
 return lgT('خصوصية: عند تسجيل حضورك في ','Privacy: when checking in at ')+n.join(lgT('، ',' , '))+lgT(' يُسجَّل موقعك الجغرافي لحظة التسجيل فقط لإثبات الحضور، ولا يُتتبَّع موقعك في أي وقت آخر.',' your GPS location is recorded only at the moment of check-in as attendance proof, and is never tracked at any other time.')}
setInterval(function(){
 var txt=lgConsentText();
 // chk overlay
 try{var chk=document.querySelector('.chk-s');var box=chk&&chk.closest('div[class*="chk"]');
  var ex=document.getElementById('xm-consent-chk');
  if(chk&&box){if(txt&&!ex){var d=document.createElement('div');d.id='xm-consent-chk';d.className='chk-s';d.style.cssText='color:#6b4a00;background:#fff7e8;border:1px solid #fdbb5a;border-radius:10px;padding:6px 10px;margin:6px 0;font-size:12px';d.textContent=txt;chk.parentNode.insertBefore(d,chk)}}
  else if(ex)ex.remove()}catch(e){}
 // in-app note (employee view): inject above tabs bar, once
 try{var ex2=document.getElementById('xm-consent-app');
  if(txt&&!document.documentElement.classList.contains('att-guest')){var a=document.querySelector('.att-tabs8');
   if(a&&a.parentNode&&!ex2){var d2=document.createElement('div');d2.id='xm-consent-app';d2.dir='rtl';d2.style.cssText='max-width:100%;box-sizing:border-box;color:#6b4a00;background:#fff7e8;border:1px solid #fdbb5a;border-radius:12px;padding:6px 12px;margin:0 0 10px;font:500 12px Alexandria,sans-serif';d2.textContent=txt;a.parentNode.insertBefore(d2,a)}}
  else if(ex2&&!txt)ex2.remove()}catch(e){}
},1500);
/* ---------- audit: manual attendance edits ---------- */
document.addEventListener('click',function(ev){
 try{
  var seg=document.querySelector('.att-tabs8 .att-seg.is-on,.att-tabs8 .att-seg.on');
  if(!seg||!/الحضور|Attendance/.test(seg.textContent))return;
  var b=ev.target.closest('button');if(!b)return;
  var lbl=(b.textContent||'').trim();
  if(!/^(حاضر|غائب|إجازة|مرضي|عمل في عطلة|Present|Absent|Leave|Sick|Holiday work)$/.test(lbl))return;
  var card=b.closest('.att-card');var nm='?';
  if(card){var r=card.querySelector('.att-row strong,.att-row b,strong');if(r)nm=r.textContent.trim()}
  var dayEl=document.querySelector('.att-date strong bdi');var day=dayEl?dayEl.textContent.trim():'';
  setTimeout(function(){lgAudit(lgT('حضور يدوي: ','Manual attendance: ')+nm+' ← '+lbl+(day?' ('+day+')':''))},600)
 }catch(e){}
},true);
/* ---------- css ---------- */
var st=document.createElement('style');st.textContent=
'#xm-legal{max-width:100%;box-sizing:border-box}\n'+
'.xm-lg-sec{margin-top:10px;border-top:1px dashed #d8e6ec;padding-top:8px}\n'+
'#xm-legal .xm-qc-s{white-space:normal!important;overflow:visible!important;text-overflow:clip!important}\n'+
'#xm-legal .xm-lg-hd{display:flex;align-items:center;gap:8px;cursor:pointer;user-select:none;-webkit-user-select:none;padding:2px 0}\n'+
'#xm-legal .xm-lg-hd b{font-size:15px;color:#17505f}\n'+
'#xm-legal .xm-lg-bd{display:inline-block;min-width:22px;text-align:center;padding:1px 7px;border-radius:999px;background:#fdbb5a;color:#5a3d00;font:700 12px Alexandria,sans-serif}\n'+
'#xm-legal .xm-lg-cv{margin-inline-start:auto;display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:999px;background:#eef7fa;color:#17505f;font-size:14px;line-height:1;transition:transform .18s ease}\n'+
'#xm-legal .xm-lg-hd.is-open .xm-lg-cv{transform:rotate(180deg)}\n'+
'#xm-legal .xm-lg-body[hidden]{display:none}\n'+
'@media (prefers-reduced-motion:reduce){#xm-legal .xm-lg-cv{transition:none!important}}\n'+
'.xm-lg-in{border:1.5px solid #cfe3ec;border-radius:10px;padding:6px 10px;font:500 12.5px Alexandria,sans-serif;background:#fff;color:#17505f;max-width:100%;box-sizing:border-box}\n'+
'.xm-lg-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px}\n'+
'.xm-lg-grid label,.xm-lg-lbl{display:flex;flex-direction:column;gap:3px;font:600 12px Alexandria,sans-serif;color:#17505f}\n'+
'.xm-lg-lvs{max-height:180px;overflow:auto;display:flex;flex-direction:column;gap:4px;margin-top:6px}\n'+
'.xm-lg-lv{display:flex;align-items:center;gap:8px;justify-content:space-between}\n'+
'@media (max-width:420px){.xm-lg-grid{grid-template-columns:1fr}}';
document.head.appendChild(st);
try{window.__lgAPI={lgEmps:lgEmps,lgEmp:lgEmp,lgGet:lgGet,lgSet:lgSet,lgSetEmp:lgSetEmp,lgT:lgT,lgEsc:lgEsc,lgNum:lgNum,lgMoney:lgMoney,lgEntitle:lgEntitle,lgDayVal:lgDayVal,lgMonth:lgMonth,lgAudit:lgAudit,lgIsTrainee:lgIsTrainee,lgPlus3:lgPlus3,lgEn:lgEn,lgCfg:lgCfg,lgSal:lgSal,lgCard:lgCard};window.__lgAPI.__n=Object.keys(window.__lgAPI).length}catch(e){window.__lgAPIerr=String(e)}
})();


/* ---------------- password show/hide eye on all auth (gate) password fields ---------------- */
(function(){
 var EYE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>';
 var EYEOFF='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/><path d="M4 4l16 16"/></svg>';
 function decor(inp){if(!inp||inp.dataset.xtEye)return;inp.dataset.xtEye='1';
  var w=document.createElement('span');w.className='xt-pw';inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
  var b=document.createElement('button');b.type='button';b.className='xt-eye';b.tabIndex=-1;
  b.setAttribute('aria-label','إظهار كلمة المرور');b.innerHTML=EYE;
  b.onclick=function(){var t=inp.type==='password';inp.type=t?'text':'password';b.innerHTML=t?EYEOFF:EYE;b.classList.toggle('on',t);b.setAttribute('aria-label',t?'إخفاء كلمة المرور':'إظهار كلمة المرور')};
  w.appendChild(b)}
 setInterval(function(){try{var g=document.getElementById('mp-gate');if(!g||g.hidden)return;
  [].forEach.call(g.querySelectorAll('input[type=password]'),decor)}catch(e){}},700);
 var st=document.createElement('style');st.textContent='.xt-pw{position:relative;display:block}.xt-pw input{width:100%;box-sizing:border-box;padding-left:14px!important;padding-right:46px!important}.xt-eye{position:absolute;top:50%;transform:translateY(-50%);right:6px;left:auto;background:none;border:none;cursor:pointer;padding:6px;display:flex;align-items:center;justify-content:center;color:#4f6672;border-radius:10px}.xt-eye:hover{color:#31accc}.xt-eye.on{color:#31accc}';
 document.head.appendChild(st);
})();
(function(){var st=document.createElement('style');st.textContent='.xt-err{border-color:#cf3439!important;box-shadow:0 0 0 1px #cf343933}.xt-errm{color:#cf3439;font-size:12.5px;margin:2px 4px 6px;font-weight:600}';document.head.appendChild(st)})();
(function(){var st=document.createElement('style');st.textContent='.xt-errl{display:inline-block;margin-inline-start:8px;color:#0d7d99;background:none;border:none;text-decoration:underline;cursor:pointer;font:inherit;font-size:12.5px;padding:0;font-weight:700}';document.head.appendChild(st)})();

/* ---------------- governorate -> areas/districts cascade (signup) ---------------- */
var AREAS={
'القاهرة':['مدينة نصر','مصر الجديدة','القاهرة الجديدة (التجمع)','الرحاب','مدينتي','الشروق','بدر','المستقبل سيتي','المعادي','زهراء المعادي','حلوان','المعصرة','التبين','15 مايو','القطامية','المقطم','عين شمس','المرج','المرج الجديدة','السلام','النزهة','الزيتون','حدائق القبة','المطرية','عزبة النخل','الأميرية','شبرا','روض الفرج','الساحل','الشرابية','الزاوية الحمراء','وسط البلد','الزمالك','جاردن سيتي','المنيل','قصر النيل','بولاق','الأزبكية','العتبة','الموسكي','باب الشعرية','الوايلي','الظاهر','السيدة زينب','الخليفة','مصر القديمة','البساتين','دار السلام','عين الصيرة','طرة'],
'الجيزة':['المهندسين','الدقي','العجوزة','إمبابة','الوراق','كيت كات','بين السرايات','بولاق الدكرور','صفط اللبن','العمرانية','الطالبية','فيصل','الهرم','حدائق الأهرام','6 أكتوبر','الشيخ زايد','المنيب','الحوامدية','البدرشين','العياط','الصف','أطفيح','أوسيم','كرداسة','أبو رواش','الواحات البحرية','منشأة القناطر'],
'الإسكندرية':['محطة الرمل','محطة مصر','سيدي جابر','سموحة','جناكليس','مصطفى كامل','الأزاريطة','ثروت','الإقبال','العجمي','العجمي ستار','الهانوفيل','البيطاش','الدخيلة','المكس','العامرية','برج العرب','برج العرب الجديدة','أبو قير','المعمورة','المنتزه','المندرة','ميامي','السيوف','عصافرة','باكوس','فلمنج','سان ستيفانو','ستانلي','سيدي بشر','فيكتوريا','لوران','الثورة','جليم','زيزينيا','بولكلي','شاطئ النخيل','كفر عبده','روضة','سابا باشا','سبورتنج','كليوباترا','رشدي','إبراهيمية','كامب شيزار','الشاطبي','المنشية','الأنفوشي','بحري','رأس التين','الجمرك','العطارين','محرم بك','الحضرة','غيط العنب','باب شرقي','كرموز','اللبان','غبريال','مينا البصل','القباري','الورديان','كوم الدكة','الظاهرية','أبو سليمان','سيدي كرير','العوايد','كينج مريوط','النهضة','السرايا'],
'القليوبية':['بنها','قليوب','شبرا الخيمة','القناطر الخيرية','طوخ','قها','كفر شكر','الخانكة','العبور','الخصوص','شبين القناطر','مسطرد','السلام (القليوبية)'],
'الشرقية':['الزقازيق','العاشر من رمضان','بلبيس','منيا القمح','أبو حماد','فاقوس','ههيا','الإبراهيمية','ديرب نجم','كفر صقر','أولاد صقر','الحسينية','صان الحجر','مشتول السوق','القنايات','الصالحية الجديدة','القرين','الزقازيق الجديدة'],
'الدقهلية':['المنصورة','طلخا','ميت غمر','دكرنس','أجا','السنبلاوين','بلقاس','شربين','الجمالية','المنزلة','المطرية','نبروه','جمصة','محلة دمنة','تمي الأمديد','بني عبيد','منية النصر','الكردي','المنصورة الجديدة'],
'البحيرة':['دمنهور','كفر الدوار','رشيد','إدكو','أبو المطامير','أبو حمص','حوش عيسى','الدلنجات','كوم حمادة','المحمودية','الرحمانية','النوبارية الجديدة','وادي النطرون','بدر','إيتاي البارود','شبراخيت'],
'المنوفية':['شبين الكوم','منوف','سرس الليان','أشمون','الباجور','قويسنا','بركة السبع','تلا','الشهداء','مدينة السادات'],
'الغربية':['طنطا','المحلة الكبرى','كفر الزيات','زفتى','السنطة','سمنود','بسيون','قطور'],
'كفر الشيخ':['كفر الشيخ','دسوق','فوه','مطوبس','بلطيم','البرلس','بيلا','الحامول','سيدي سالم','قلين','الرياض'],
'دمياط':['دمياط','دمياط الجديدة','فارسكور','الزرقا','السرو','كفر سعد','كفر البطيخ','عزبة البرج','رأس البر'],
'بورسعيد':['بورسعيد','بورفؤاد','حي الشرق','حي الجنوب','حي المناخ','حي العرب','حي الزهور','حي الضواحي'],
'الإسماعيلية':['الإسماعيلية','فايد','القنطرة شرق','القنطرة غرب','التل الكبير','أبو صوير','قصاصين'],
'السويس':['السويس','حي الأربعين','حي عتاقة','حي الجناين','حي فيصل','حي السلام'],
'شمال سيناء':['العريش','الشيخ زويد','رفح','بئر العبد','الحسنة','نخل'],
'جنوب سيناء':['شرم الشيخ','دهب','نويبع','طابا','سانت كاترين','الطور','رأس سدر','أبو زنيمة','أبو رديس'],
'الفيوم':['الفيوم','الفيوم الجديدة','طامية','سنورس','إطسا','إبشواي','يوسف الصديق'],
'بني سويف':['بني سويف','بني سويف الجديدة','الواسطى','ناصر','إهناسيا','ببا','سمسطا','الفشن'],
'المنيا':['المنيا','المنيا الجديدة','ملوي','دير مواس','مغاغة','بني مزار','مطاي','سمالوط','أبو قرقاص','العدوة'],
'أسيوط':['أسيوط','أسيوط الجديدة','ديروط','القوصية','منفلوط','أبنوب','أبو تيج','الفتح','صدفا','الغنايم','ساحل سليم','البداري'],
'سوهاج':['سوهاج','سوهاج الجديدة','أخميم','البلينا','المراغة','المنشأة','جرجا','جهينة','ساقلته','طما','طهطا','العسيرات','دار السلام','الكوثر'],
'قنا':['قنا','قنا الجديدة','نجع حمادي','دشنا','الوقف','قفط','قوص','فرشوط','أبو تشت','المعنا'],
'الأقصر':['الأقصر','الأقصر الجديدة','إسنا','أرمنت','القرنة','الطود','البياضية','الزينية'],
'أسوان':['أسوان','أسوان الجديدة','دراو','كوم أمبو','نصر النوبة','إدفو','الرديسية','البصيلية','السباعية','أبو سمبل'],
'البحر الأحمر':['الغردقة','الجونة','سهل حشيش','رأس غارب','سفاجا','القصير','مرسى علم','الشلاتين','حلايب'],
'الوادي الجديد':['الخارجة','الداخلة','الفرافرة','باريس','بلاط','موط'],
'مطروح':['مرسى مطروح','الحمام','الضبعة','العلمين','العلمين الجديدة','السلوم','سيدي براني','النجيلة','سيوة']};
function areaOpts(gov,sel){var L=AREAS[gov]||[];var h='<option value="">'+esc(x('e_sel'))+'</option>';
 h+=L.map(function(a){return '<option value="'+esc(a)+'"'+(sel===a?' selected':'')+'>'+esc(a)+'</option>'}).join('');
 return h+'<option value="أخرى"'+(sel==='أخرى'?' selected':'')+'>'+esc(x('a_other'))+'</option>'}

/* ---------------- self-repair for incomplete (legacy) accounts ---------------- */
X.fix_t=['حسابك غير مكتمل','Your account is incomplete'];
X.fix_d=['أنشأت هذا الحساب من قبل بدون حفظ بياناتك، لذلك لا تظهر منشأتك ولا لوحة التحكم. أكمل بياناتك مرة واحدة الآن: صاحب المنشأة تظهر له لوحة التحكم، والموظف يطلب الانضمام لمنشأته.','This account was created before without saving your details, so your facility and dashboard are missing. Complete them once now: owners get their dashboard, employees send a join request to their facility.'];
X.fix_b=['إكمال البيانات الآن','Complete my details'];
X.fix_go=['حفظ وفتح حسابي','Save and open my account'];
X.fix_back=['ليس الآن','Not now'];
(function(){
 setInterval(function(){try{
  var mb=document.querySelector('#mp-gate .xt-me b');if(!mb)return;
  if(mb.textContent.indexOf('@')===-1)return;
  if(document.getElementById('fix-card'))return;
  var host=document.querySelector('#mp-gate .xt-me');if(!host||!host.parentNode)return;
  var card=document.createElement('div');card.id='fix-card';card.className='gt-c';
  card.style.cssText='border:1.5px solid #fdbb5a;background:#fff8ec';
  card.innerHTML='<h2 style="display:flex;align-items:center;gap:8px">'+IC2.user+esc(x('fix_t'))+'</h2><p class="gt-hint" style="margin:0 0 10px">'+esc(x('fix_d'))+'</p><button class="gt-big" id="fix-b" type="button">'+esc(x('fix_b'))+'</button>';
  host.parentNode.insertBefore(card,host.nextSibling);
  document.getElementById('fix-b').onclick=function(){vLogin2.fix=true;vLogin2.mode='up';gate.hidden=false;show(function(){vLogin2()})};
 }catch(e){}},700);
})();

/* ---------------- checkout-required option + employee portal finance columns ---------------- */
X.ded_c=['خصومات','Deductions'];
X.bon_c=['مكافآت','Bonuses'];
X.inc_d=['غير مكتمل','Incomplete'];
X.noday=['بنود بلا يوم محدد','Items with no specific day'];
X.inc_t=['أيام غير مكتملة (بدون انصراف)','Incomplete days (no check-out)'];
X.inc_d2=['هذه الأيام فيها حضور بلا انصراف ولا تُحتسب أيام عمل. افتح صفحة الموظفين وأضف الانصراف يدويًا لاعتمادها.','These days have check-in without check-out and are not counted as worked days. Open the employees page and add the check-out manually to count them.'];
X.inc_fix=['فتح صفحة الموظفين للإصلاح','Open employees page to fix'];
var LGK='attapp:legal.v2';
function lgGet(){try{return JSON.parse(LS.getItem(LGK)||'{}')}catch(e){return{}}}
window.__mpReqOut=function(cid){try{var g=lgGet();return !!(g.reqout&&g.reqout[cid])}catch(e){return false}};
/* feed push: stamp per-employee portal data (adjustments + reqout flag) into their server row */
var FEED_T=null;
async function feedPush(){
 try{
  if(!ORG||!ORG.id||(ORG.role!=='owner'&&ORG.role!=='manager'))return;
  var E=emps(),em=emails(),g=lgGet(),rq=g.reqout||{},adj={};
  var bd=bonData(),pd=String(Math.min(28,Math.max(1,+bd.day||15))).padStart(2,'0');
  Object.keys(bd.m||{}).forEach(function(ym){(bd.m[ym].items||[]).forEach(function(it){(adj[it.e]=adj[it.e]||[]).push({d:ym+'-'+pd,k:'bon',a:+it.a||0,n:String(it.n||'')})})});
  try{if(typeof commCalc==='function'&&typeof commMonths==='function'){commMonths().forEach(function(ym){E.forEach(function(e2){var v=commCalc(e2.id,ym);if(v>0)(adj[e2.id]=adj[e2.id]||[]).push({d:ym+'-'+pd,k:'bon',a:v,n:(typeof LL==='function'?LL('عمولة','Commission'):'عمولة')})})})}}catch(e){}
  for(var i=0;i<LS.length;i++){var key=LS.key(i);if(!key||key.indexOf('attapp:f.')!==0)continue;
   var bl=null;try{bl=JSON.parse(LS.getItem(key))}catch(e){}
   if(bl&&typeof bl.s==='string'){try{bl=JSON.parse(bl.s)}catch(e2){}}
   var fin=bl&&(bl.fin||bl.f);if(!fin||!fin.length)continue;
   fin.forEach(function(it){if(!it||it.kind!=='ded')return;if(it.st&&it.st!=='a')return;
    var d=null,m=/(\d{4}-\d{2}-\d{2})/.exec(String(it.sub||'')+' '+String(it.why||''));
    if(m)d=m[1];else if(it.d)d=String(it.d).slice(0,10);else if(it.at)d=String(it.at).slice(0,10);
    (adj[it.emp]=adj[it.emp]||[]).push({d:d,k:'ded',a:parseFloat(it.amt)||0,n:String(it.why||it.sub||'')})})}
  var re=await sb.from('employees').select('id,email,data').eq('org_id',ORG.id);
  if(re.error||!re.data)return;
  var byEm={};re.data.forEach(function(r){if(r.email)byEm[String(r.email).toLowerCase()]=r});
  for(var j=0;j<E.length;j++){var e2=E[j],mail=String(em[e2.id]||'').toLowerCase();if(!mail||!byEm[mail])continue;
   var on=false;(e2.links||[]).forEach(function(l){if(rq[l.c])on=true});
   var list=(adj[e2.id]||[]).slice(-120),srv=byEm[mail],data=(srv.data&&typeof srv.data==='object')?srv.data:{};
   if(JSON.stringify(data.portal_adj||null)===JSON.stringify(list)&&String(data.reqout?1:0)===String(on?1:0))continue;
   var nd=Object.assign({},data,{portal_adj:list,reqout:on?1:0});
   await sb.from('employees').update({data:nd}).eq('id',srv.id)}
 }catch(e){}}
window.__mpFeedPush=function(){clearTimeout(FEED_T);FEED_T=setTimeout(feedPush,1500)};
var _rawSet44t=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){_rawSet44t.call(this,k,v);try{if(this===LS&&(k==='attapp:bon.v1'||k.indexOf('attapp:f.')===0||k===LGK))window.__mpFeedPush()}catch(e){}};
var _me44t=managerEnter;managerEnter=async function(){var r=await _me44t.apply(this,arguments);try{window.__mpFeedPush()}catch(e){}return r};
/* owner home: incomplete-days warning card */
function incDays(){var g=lgGet(),rq=g.reqout||{},out=[];if(!Object.keys(rq).length)return out;
 var E=emps(),ym=ymNow();
 E.forEach(function(e2){(e2.links||[]).forEach(function(l){if(!rq[l.c])return;
  var a=null;try{a=JSON.parse(LS.getItem('attapp:a.'+ym+'.'+l.c)||'{}')}catch(e){}if(!a)return;
  Object.keys(a).forEach(function(k){var p=k.split('.');if(String(p[0])!==String(e2.id))return;
   var r=String(a[k]).split(',');if((r[0]==='P'||r[0]==='H')&&r[1]&&!r[2])out.push({n:e2.name,d:ym+'-'+String(p[1]).padStart(2,'0')})})})});
 return out.slice(0,50)}
var _hx44t=homeX;homeX=function(f){_hx44t(f);try{injectInc()}catch(e){}};
function injectInc(){var h=document.getElementById('mp-hx');if(!h)return;var old=document.getElementById('xm-inc'),list=incDays();
 if(!list.length){if(old)old.remove();return}
 var sig=list.map(function(z){return z.n+z.d}).join('|');
 if(old&&old.getAttribute('data-s')===sig)return;if(old)old.remove();
 var c=document.createElement('div');c.id='xm-inc';c.className='gt-c';c.setAttribute('data-s',sig);
 c.style.cssText='border:1.5px solid #fdbb5a;background:#fff8ec;margin-bottom:12px';
 c.innerHTML='<b>'+esc(x('inc_t'))+'</b><div class="gt-hint">'+esc(x('inc_d2'))+'</div>'+list.slice(0,5).map(function(z){return '<div class="gt-kv"><span>'+esc(z.n)+'</span><bdi dir="ltr">'+esc(z.d)+'</bdi></div>'}).join('')+(list.length>5?'<div class="gt-hint">+'+(list.length-5)+'</div>':'')+'<button class="gt-big" id="xm-inc-b" type="button">'+esc(x('inc_fix'))+'</button>';
 h.appendChild(c);
 c.querySelector('#xm-inc-b').onclick=function(){try{sessionStorage.setItem('mp.reopen','1')}catch(e){}openPanel().then(function(){var x2=document.getElementById('emp-sec');if(x2)x2.scrollIntoView()})}}
/* portal table + toggle styles */
(function(){var st=document.createElement('style');st.textContent=
 '.xt-myt{font-size:11.5px;width:100%;table-layout:auto}.xt-myt th,.xt-myt td{padding:4px 2px;white-space:nowrap;text-align:center}'+
 '.xt-myt th.xt-thd,.xt-myt td.xt-ded{color:#b42318;background:#fef3f2;font-weight:700}'+
 '.xt-myt th.xt-thb,.xt-myt td.xt-bon{color:#067647;background:#ecfdf3;font-weight:700}'+
 '.xt-inc{display:inline-block;background:#fff1d6;color:#9a6a00;border-radius:8px;padding:1px 5px;font-size:10px;font-weight:700;white-space:nowrap}'+
 '.xm-lg-reqout{display:block!important;width:100%;text-align:start!important;margin:4px 0!important;line-height:1.6!important}'+
 '#mine .gt-tw{overflow-x:auto}';
 document.head.appendChild(st)})();

/* ---------------- animated brand logo: 15 light animations cycling ----------------
   Applies to every top-bar logo (img.xt-lg / img.xt-lg-in) and the manager banner logo (.att-banner img.xt-bl).
   One animation at a time, ~1s run every ~5s, transform/opacity only. Silent, no layout work. */
(function(){
var LGA=['lga-pulse','lga-bounce','lga-swing','lga-flipy','lga-spin','lga-float','lga-shake','lga-zoom','lga-beat','lga-wobble','lga-flipx','lga-glow','lga-slide','lga-jello','lga-tada'];
var st=document.createElement('style');st.id='lga-css';st.textContent=
'img.xt-lg,img.xt-lg-in,.att-banner img.xt-bl{transform-origin:50% 50%}'+
'@keyframes lgaPulse{0%,100%{transform:scale(1)}45%{transform:scale(1.14)}}'+
'@keyframes lgaBounce{0%,100%{transform:translateY(0)}35%{transform:translateY(-7px)}65%{transform:translateY(1px)}}'+
'@keyframes lgaSwing{0%,100%{transform:rotate(0)}25%{transform:rotate(9deg)}60%{transform:rotate(-7deg)}}'+
'@keyframes lgaFlipY{0%{transform:rotateY(0)}100%{transform:rotateY(360deg)}}'+
'@keyframes lgaSpin{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}'+
'@keyframes lgaFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}'+
'@keyframes lgaShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}55%{transform:translateX(4px)}80%{transform:translateX(-2px)}}'+
'@keyframes lgaZoom{0%{transform:scale(.55);opacity:.2}100%{transform:scale(1);opacity:1}}'+
'@keyframes lgaBeat{0%,100%{transform:scale(1)}25%{transform:scale(1.16)}45%{transform:scale(1)}70%{transform:scale(1.12)}}'+
'@keyframes lgaWobble{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(-3px) rotate(-4deg)}60%{transform:translateX(3px) rotate(3deg)}}'+
'@keyframes lgaFlipX{0%{transform:rotateX(0)}100%{transform:rotateX(360deg)}}'+
'@keyframes lgaGlow{0%,100%{filter:drop-shadow(0 0 0 rgba(255,255,255,0))}50%{filter:drop-shadow(0 0 7px rgba(255,255,255,.95))}}'+
'@keyframes lgaSlide{0%{transform:translateX(9px);opacity:.15}100%{transform:translateX(0);opacity:1}}'+
'@keyframes lgaJello{0%,100%{transform:skewX(0) scale(1)}30%{transform:skewX(-9deg) scale(1.06)}60%{transform:skewX(6deg) scale(1.03)}}'+
'@keyframes lgaTada{0%,100%{transform:scale(1) rotate(0)}20%{transform:scale(.9) rotate(-4deg)}50%{transform:scale(1.12) rotate(4deg)}80%{transform:scale(1.05) rotate(-2deg)}}'+
'.lga-pulse{animation:lgaPulse .9s ease both}.lga-bounce{animation:lgaBounce .9s cubic-bezier(.3,1.6,.5,1) both}.lga-swing{animation:lgaSwing .95s ease both}.lga-flipy{animation:lgaFlipY 1s ease both}.lga-spin{animation:lgaSpin 1s ease both}.lga-float{animation:lgaFloat 1.1s ease-in-out both}.lga-shake{animation:lgaShake .7s ease both}.lga-zoom{animation:lgaZoom .8s ease-out both}.lga-beat{animation:lgaBeat 1s ease both}.lga-wobble{animation:lgaWobble .9s ease both}.lga-flipx{animation:lgaFlipX 1s ease both}.lga-glow{animation:lgaGlow 1.1s ease both}.lga-slide{animation:lgaSlide .8s ease-out both}.lga-jello{animation:lgaJello .9s ease both}.lga-tada{animation:lgaTada 1s ease both}'+
'@media (prefers-reduced-motion:reduce){img.xt-lg,img.xt-lg-in,.att-banner img.xt-bl{animation:none!important}}';
document.head.appendChild(st);
var i=0;
setInterval(function(){
 if(document.hidden)return;
 var els=document.querySelectorAll('img.xt-lg,img.xt-lg-in,.att-banner img.xt-bl');if(!els.length)return;
 var cls=LGA[i%LGA.length];i++;
 [].forEach.call(els,function(el){LGA.forEach(function(c){el.classList.remove(c)});void el.offsetWidth;el.classList.add(cls)})
},5000);
})();

/* ---------- v8.4: mobile header re-layout, readable ticker, floating-logo gate, soft bar edge ---------- */
(function(){
 var s=document.createElement('style');s.id='xv-mob-css';
 s.textContent=
 /* soft curved bottom edge on the top bar (mobile + desktop), replaces the hard 2px line */
 '#mp-bar,.gt-top{border-bottom:0!important;border-radius:0 0 18px 18px!important;box-shadow:0 8px 16px -10px rgba(30,86,104,.28)!important}'+
 '@media (max-width:700px){'+
  '#mp-bar,.gt-top{flex-wrap:wrap!important;min-height:54px!important;padding:6px 10px!important;gap:6px!important}'+
  '#mp-bar{justify-content:flex-start!important}'+
  '#mp-bar::before,.gt-top::before{display:none!important}'+
  '#mp-bar .xl-brand{display:block!important;order:10!important;flex:1 1 100%;max-width:none;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px!important;font-weight:700;color:#1e5668;padding:2px 0 0}.gt-top .gt-brand{display:none!important}'+
  '#mp-bar .mp-who{display:none!important}'+
  '.gt-top .xt-lg{order:1!important;height:32px!important;margin:0!important;margin-inline-end:auto!important}'+
  '#xa-dd{order:1!important;margin-inline-end:auto!important}'+
  '#mp-bar .xt-lg{order:2!important;height:32px!important;margin:0!important}'+
  '#mp-bar .xt-bell,.gt-top .xt-bell{order:3!important}'+
  '#mp-lang,#gt-lng{order:4!important}'+
  '#mp-bar .mp-b.out,#gt-out{order:5!important}'+
  '#mp-bar button,.gt-top button{min-height:36px!important;padding:5px 9px!important;font-size:12.5px!important}'+
  '#mp-bar button .gi,.gt-top button .gi{margin-inline-end:4px!important;width:15px!important;height:15px!important}'+
  /* v8.5-8: phone ticker = desktop: slim single-line marquee (v8.4 static overrides removed) */
  /* floating logo: smaller, higher, and page content scrolls clear of it */
  '.xt-fl.xm-on{width:44px!important;height:44px!important;left:10px!important;bottom:64px!important}'+
  '.xt-fl .f,.xt-fl .b,.xt-fl .e{border-radius:14px!important}'+
  '.xt-fl img{width:30px!important}'+
  '#root{padding-bottom:120px!important}'+
 '}'+
 '';
 document.head.appendChild(s);
})();

/* ---------------- v8.5: commissions system (العمولات) ---------------- */
X.cm_t=['العمولات','Commissions'];
X.cm_d=['نظام العمولات والأهداف','Commissions and targets'];
X.cm_mode=['طريقة الحساب','Calculation mode'];
X.cm_m1=['أهداف فردية','Individual targets'];
X.cm_m1d=['لكل موظف هدف ونسبة خاصة به، وتُحسب عمولته من تحقيقه هو','Each employee has his own target and rate; his commission comes from his own achievement'];
X.cm_m2=['هدف جماعي بنسبة موحدة','Team target, one rate'];
X.cm_m2d=['إجمالي العمولة = النسبة × تحقيق الفريق، وتُقسم بالتساوي على الموظفين المفعّلين','Total commission = rate × team achievement, split equally among enabled employees'];
X.cm_m3=['هدف جماعي بنسب مختلفة','Team target, different rates'];
X.cm_m3d=['كل موظف يأخذ نسبته الخاصة من إجمالي تحقيق الفريق','Each employee takes his own rate of the total team achievement'];
X.cm_adv=['خيارات متقدمة','Advanced options'];
X.cm_gate=['لا تُحسب العمولة إلا عند تحقيق الهدف','Commission only counts when the target is met'];
X.cm_acc=['نسبة إضافية فوق الهدف %','Extra rate above target %'];
X.cm_cap=['حد أقصى للعمولة (0 = بدون)','Commission cap (0 = none)'];
X.cm_fix=['مكافأة ثابتة عند تحقيق الهدف (0 = بدون)','Fixed bonus when target is met (0 = none)'];
X.cm_pt=['هدف الفريق','Team target'];
X.cm_pp=['النسبة الموحدة %','Unified rate %'];
X.cm_pool=['تحقيق الفريق','Team achievement'];
X.cm_emps=['الموظفون','Employees'];
X.cm_on=['يحصل على عمولات','Gets commissions'];
X.cm_target=['الهدف','Target'];
X.cm_pct=['النسبة %','Rate %'];
X.cm_act=['التحقيق','Achievement'];
X.cm_comm=['العمولة','Commission'];
X.cm_tot=['إجمالي العمولات','Total commissions'];
X.cm_note=['بعد قفل الشهر تظهر العمولات تلقائيًا في عمود المكافآت وصافي الشهر في الرواتب، وفي سجلي الموظف.','After the month is closed, commissions appear automatically in the payroll bonus column and month net, and in the employee record.'];
X.cm_old=['البدلات المتكررة (السابقة)','Recurring allowances (previous)'];
X.cm_share=['نصيبه من العمولة','His share'];
X.cm_noemp=['لا يوجد موظفون بعد.','No employees yet.'];
X.cm_prog=['نسبة التحقيق','Achievement %'];
X.cm_achd=['المُحقق','Achieved'];
X.cm_close=['قفل الشهر وترحيل العمولات للرواتب','Close month and post commissions to payroll'];
X.cm_reopen=['إعادة فتح الشهر','Reopen month'];
X.cm_closed=['الشهر مقفل: العمولات مرحّلة في مكافآت الرواتب ومجمّدة، وأي تصحيح يتعمل في الشهر التالي','Month closed: commissions are posted to payroll bonuses and frozen; corrections go in the next month'];
X.cm_tier=['شرائح حسب نسبة التحقيق (اختياري)','Achievement tiers (optional)'];
X.cm_st0=['محسوب','Calculated'];X.cm_st1=['مُراجع','Reviewed'];X.cm_st2=['مقفل','Closed'];
X.cm_rev=['تحديد كمُراجع','Mark as reviewed'];
X.cm_unrev=['رجوع إلى محسوب','Back to calculated'];
X.cm_rule=['قاعدة التقسيم لهذا الشهر','Split rule for this month'];
X.cm_tierat=['عند تحقيق %','At achievement %'];
X.cm_tierd=['شرائح هامشية: كل جزء من التحقيق يتحسب بنسبة شريحته، مثلًا ما فوق 100% يأخذ نسبة الشريحة الأعلى على الجزء الزائد فقط','Marginal tiers: each slice of achievement earns its own band rate, e.g. only the part above 100% earns the top rate'];
X.cm_ach=['تحقيق العمولات','Commission achievement'];
X.cm_per=['الفترة','Period'];
X.cm_pm=['شهري','Monthly'];X.cm_pq=['ربع سنوي','Quarterly'];X.cm_py=['سنوي','Annual'];
X.cm_mt=['هدف الشهر','Month target'];
X.cm_qt=['هدف الربع','Quarter target'];
X.cm_yt=['هدف السنة','Year target'];
X.cm_tsum=['الهدف (مجموع الشهور)','Target (sum of months)'];
X.cm_asum=['التحقيق (مجموع الشهور)','Achievement (sum of months)'];
X.cm_pcomm=['عمولة الفترة','Period commission'];
X.cm_track=['عمولة الربع والسنة هنا للمتابعة؛ اللي بينزل في الرواتب هو عمولة الشهر.','Quarterly and annual commissions here are for tracking; payroll uses the monthly commission.'];
var CMK='attapp:comm.v1';
function commData(){try{var o=JSON.parse(LS.getItem(CMK)||'null');if(o&&o.cfg)return o}catch(e){}return{cfg:{mode:'ind',gate:false,acc:'',cap:'',fixed:'',pt:'',pp:''},emp:{},mo:{},tq:{},ty:{}}}
function commSave(o){LS.setItem(CMK,JSON.stringify(o));try{window.__mpFeedPush&&window.__mpFeedPush()}catch(e){}}
function commCurve(a,t,pct,c){
 a=+a||0;t=+t||0;pct=+pct||0;var out=0;
 var bands=[[+c.t1a,c.t1r],[+c.t2a,c.t2r]].filter(function(p){return p[0]>0&&p[1]!==''&&p[1]!=null}).sort(function(x2,y2){return x2[0]-y2[0]});
 if(bands.length&&t>0){ /* marginal: each band earns its own rate on its slice of achievement */
  var prev=0,rates=[pct].concat(bands.map(function(p){return +p[1]}));
  for(var bi=0;bi<=bands.length;bi++){
   var edge=bi<bands.length?bands[bi][0]/100*t:Infinity;
   out+=rates[bi]/100*Math.min(Math.max(a-prev,0),Math.max(edge-prev,0));prev=edge}
  if(+c.fixed>0&&a>=t)out+=+c.fixed;
  if(+c.cap>0&&out>+c.cap)out=+c.cap;
  return Math.round(out*100)/100}
 if(+c.fixed>0&&t>0&&a>=t)out+=+c.fixed;
 if(pct>0&&!(c.gate&&t>0&&a<t)){
  if(t>0){out+=pct/100*Math.min(a,t);if(+c.acc>0&&a>t)out+=(pct+(+c.acc))/100*(a-t)}
  else out+=pct/100*a}
 if(+c.cap>0&&out>+c.cap)out=+c.cap;
 return Math.round(out*100)/100}
/* monthly team target: per-month value wins, legacy global cfg.pt is the fallback */
function commMT(d,ym){var m=(d.mo||{})[ym]||{};return(m.pt!=null&&m.pt!=='')?m.pt:(d.cfg.pt||'')}
function commEmpT(d,eid,ym){var m=(d.mo||{})[ym]||{},e=(d.emp||{})[eid]||{};var ov=(m.t||{})[eid];return(ov!=null&&ov!=='')?ov:(e.t||'')}
function commQK(ym){var p=ym.split('-');return p[0]+'Q'+Math.ceil((+p[1])/3)}
function commQMonths(qk){var y=+qk.slice(0,4),q=+qk.slice(5),out=[];for(var i=0;i<3;i++)out.push(y+'-'+('0'+(q*3-2+i)).slice(-2));return out}
function commMonthsOf(per,key){if(per==='m')return[key];if(per==='q')return commQMonths(key);var y=key.slice(0,4),out=[];for(var i=1;i<=12;i++)out.push(y+'-'+('0'+i).slice(-2));return out}
function commPerTarget(d,per,key){if(per==='m')return commMT(d,key);var o=per==='q'?(d.tq||{})[key]:(d.ty||{})[key];return(o&&o.pt!=null)?o.pt:''}
function commPerPool(d,per,key){ /* pool achievement for the period: stored value wins, else sum of months */
 if(per==='m'){var m=(d.mo||{})[key]||{};return m.pl||''}
 var o=per==='q'?(d.tq||{})[key]:(d.ty||{})[key];
 if(o&&o.pl!=null&&o.pl!=='')return o.pl;
 var s=0,any=false;commMonthsOf(per,key).forEach(function(ym){var v=+(((d.mo||{})[ym]||{}).pl)||0;if(v){s+=v;any=true}});return any?s:''}
function commEmpAch(d,eid,per,key){var s=0,any=false;commMonthsOf(per,key).forEach(function(ym){var v=+((((d.mo||{})[ym]||{}).a||{})[eid])||0;if(v){s+=v;any=true}});return any?s:''}
function commEmpTPer(d,eid,per,key){var s=0;commMonthsOf(per,key).forEach(function(ym){s+=+commEmpT(d,eid,ym)||0});return s||''}
function commCalc(eid,ym){ /* monthly — used by payroll */
 var d=commData(),c=d.cfg,e=(d.emp||{})[eid];
 if(!e||!e.on)return 0;
 var m=(d.mo||{})[ym]||{};
 if(m.st===2&&m.snap)return +m.snap[eid]||0;
 if(c.mode==='ind')return commCurve((m.a||{})[eid],commEmpT(d,eid,ym),e.p,c);
 var pool=+m.pl||0,pt=+commMT(d,ym)||0;
 if(c.gate&&pt>0&&pool<pt)return 0;
 if(c.mode==='pool_eq'){
  var n=0;Object.keys(d.emp||{}).forEach(function(k){if(d.emp[k].on)n++});
  if(!n)return 0;
  return Math.round(commCurve(pool,pt,c.pp,c)/n*100)/100}
 return commCurve(pool,pt,e.p,c)}
function commCalcPer(eid,per,key){ /* period (month/quarter/year) — display + q/y tracking */
 if(per==='m')return commCalc(eid,key);
 var d=commData(),c=d.cfg,e=(d.emp||{})[eid];
 if(!e||!e.on)return 0;
 if(c.mode==='ind')return commCurve(commEmpAch(d,eid,per,key),commEmpTPer(d,eid,per,key),e.p,c);
 var pool=+commPerPool(d,per,key)||0,pt=+commPerTarget(d,per,key)||0;
 if(c.gate&&pt>0&&pool<pt)return 0;
 if(c.mode==='pool_eq'){
  var n=0;Object.keys(d.emp||{}).forEach(function(k){if(d.emp[k].on)n++});
  if(!n)return 0;
  return Math.round(commCurve(pool,pt,c.pp,c)/n*100)/100}
 return commCurve(pool,pt,e.p,c)}
window.__mpComm=function(eid,cid,ym){
 try{var E=emps(),e=null;for(var i=0;i<E.length;i++)if(String(E[i].id)===String(eid)){e=E[i];break}
  if(!e)return 0;var l0=(e.links||[])[0];if(!l0||String(l0.c)!==String(cid))return 0;
  return commCalc(eid,ym)}catch(err){return 0}};
function commMonths(){var d=commData(),out=[];Object.keys(d.mo||{}).forEach(function(ym){var m=d.mo[ym];if(m&&m.st===2&&m.snap)out.push(ym)});return out.sort()}
var CM=null,CP='m';
/* v9-0-32: the commissions page uses the same back control as the rest of the app (teal square, left side) */
function commBack(){try{
 var host=document.getElementById('mp-ov');if(!host)return;
 var body=document.getElementById('ov-b');
 var old=document.getElementById('ov-x');if(old){old.style.setProperty('display','none','important');old.setAttribute('aria-hidden','true')}
 var row=document.getElementById('ov-back-row');
 if(!row){row=document.createElement('div');row.id='ov-back-row';row.className='gt-w xt-w';row.dir=host.dir||'rtl';
  var b=document.createElement('button');b.type='button';b.id='ov-back-app';b.className='xback';b.setAttribute('aria-label',t('close'));
  b.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="M20 10 H11 L11 5 L4 12 L11 19 L11 14 H20 Z" fill="#fff"/></svg>';
  b.addEventListener('click',function(){ovClose()});
  row.appendChild(b);
  var st=row.style;st.setProperty('padding-top','12px','important');st.setProperty('padding-bottom','0','important');
  st.setProperty('padding-left','15px','important');st.setProperty('padding-right','15px','important');
  st.setProperty('max-width','none','important');st.setProperty('margin','0','important');
  st.setProperty('display','flex','important');st.setProperty('align-items','center','important');
  st.setProperty('justify-content','flex-start','important');st.setProperty('direction','ltr','important');
  if(body)host.insertBefore(row,body);else host.appendChild(row)}
 var bb=document.getElementById('ov-back-app');
 if(bb){var s2=bb.style;
  s2.setProperty('width','56px','important');s2.setProperty('height','48px','important');
  s2.setProperty('min-width','56px','important');s2.setProperty('min-height','48px','important');
  s2.setProperty('border','0','important');s2.setProperty('border-radius','15px','important');
  s2.setProperty('background','#1c7f96','important');s2.setProperty('color','#fff','important');
  s2.setProperty('display','inline-flex','important');s2.setProperty('align-items','center','important');
  s2.setProperty('justify-content','center','important');
  s2.setProperty('box-shadow','0 4px 12px rgba(28,127,150,.35)','important');
  s2.setProperty('cursor','pointer','important');s2.setProperty('padding','0','important');
  s2.setProperty('flex','0 0 auto','important');
  s2.setProperty('margin-right','auto','important');s2.setProperty('margin-left','0','important')}
}catch(e){}}
function openComm(){CM=CM||ymNow();CP='m';ovOpen(x('cm_t'),'');commBack();drawComm()}
function drawComm(){
 var b=$('#ov-b',ov);if(!b)return;
 var d=commData(),c=d.cfg,E=emps(),ym=CM,per=CP;
 var qk=commQK(ym),yr=ym.slice(0,4),pkey=per==='m'?ym:(per==='q'?qk:yr);
 var plab=per==='m'?ym:(per==='q'?(lang()==='en'?qk.slice(4)+' '+yr:'الربع '+qk.slice(5)+' · '+yr):yr);
 var m=(d.mo||{})[ym]||{a:{},pl:''};
 var bar=function(t,a){t=+t||0;a=+a||0;var pc=t>0?Math.round(1000*a/t)/10:(a>0?100:0);
  return '<div style="margin:10px 0 2px"><div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;color:#17505f"><span>'+esc(x('cm_prog'))+'</span><span dir="ltr">'+pc+'%</span></div>'+
  '<div style="background:#e1edf3;border-radius:999px;height:12px;overflow:hidden;margin-top:4px"><div style="width:'+Math.min(100,pc)+'%;background:'+(t>0&&a>=t?'#31accc':'#fdbb5a')+';height:100%;transition:width .3s"></div></div></div>'};
 /* ---------- card 1: calculation method ---------- */
 var h='<p class="gt-hint">'+esc(x('cm_note'))+'</p>';
 h+='<div class="gt-c"><h2>'+esc(x('cm_mode'))+'</h2><div class="att-chips">'+
  [['ind',x('cm_m1'),x('cm_m1d')],['pool_eq',x('cm_m2'),x('cm_m2d')],['pool_split',x('cm_m3'),x('cm_m3d')]].map(function(p){
   return '<button type="button" class="gt-big '+(c.mode===p[0]?'':'alt')+'" data-m="'+p[0]+'" style="flex:1 1 100%">'+esc(p[1])+'</button><div class="gt-hint" style="margin:-6px 0 6px">'+esc(p[2])+'</div>'}).join('')+'</div>'+
  '<details style="margin-top:4px"><summary style="cursor:pointer;font-weight:700;color:#17505f">'+esc(x('cm_adv'))+'</summary><div style="margin-top:8px">'+
  '<label class="ck" style="display:flex;gap:10px;align-items:flex-start;line-height:1.7"><input type="checkbox" id="cm-g"'+(c.gate?' checked':'')+' style="width:20px;min-height:20px;margin-top:3px"><span>'+esc(x('cm_gate'))+'</span></label>'+
  '<div class="gt-f2" style="margin-top:10px"><div><label for="cm-acc">'+esc(x('cm_acc'))+'</label><input id="cm-acc" dir="ltr" inputmode="decimal" value="'+esc(c.acc)+'"></div>'+
  '<div><label for="cm-cap">'+esc(x('cm_cap'))+'</label><input id="cm-cap" dir="ltr" inputmode="decimal" value="'+esc(c.cap)+'"></div></div>'+
  '<div><label for="cm-fix">'+esc(x('cm_fix'))+'</label><input id="cm-fix" dir="ltr" inputmode="decimal" value="'+esc(c.fixed)+'"></div>'+
  (c.mode==='pool_eq'?'<div><label for="cm-pp">'+esc(x('cm_pp'))+'</label><input id="cm-pp" dir="ltr" inputmode="decimal" value="'+esc(c.pp)+'"></div>':'')+
  '<div style="margin-top:8px;font-weight:700;color:#17505f">'+esc(x('cm_tier'))+'</div>'+
  '<div class="gt-hint">'+esc(x('cm_tierd'))+'</div>'+
  '<div class="gt-f2"><div><label for="cm-t1a">'+esc(x('cm_tierat'))+' 1</label><input id="cm-t1a" dir="ltr" inputmode="decimal" value="'+esc(c.t1a||'')+'"></div>'+
  '<div><label for="cm-t1r">'+esc(x('cm_pct'))+' 1</label><input id="cm-t1r" dir="ltr" inputmode="decimal" value="'+esc(c.t1r||'')+'"></div></div>'+
  '<div class="gt-f2"><div><label for="cm-t2a">'+esc(x('cm_tierat'))+' 2</label><input id="cm-t2a" dir="ltr" inputmode="decimal" value="'+esc(c.t2a||'')+'"></div>'+
  '<div><label for="cm-t2r">'+esc(x('cm_pct'))+' 2</label><input id="cm-t2r" dir="ltr" inputmode="decimal" value="'+esc(c.t2r||'')+'"></div></div>'+
  '</div></details></div>';
 /* ---------- card 2: achievement ---------- */
 h+='<div class="gt-c"><h2>'+esc(x('cm_ach'))+'</h2>';
 h+='<div class="att-chips" style="margin-bottom:8px">'+[['m',x('cm_pm')],['q',x('cm_pq')],['y',x('cm_py')]].map(function(p){
  return '<button type="button" class="xm-qc-chip'+(per===p[0]?' on':'')+'" data-per="'+p[0]+'">'+esc(p[1])+'</button>'}).join('')+'</div>';
 h+='<div class="gt-f2"><div><label for="cm-m">'+esc(x('cm_per'))+' · '+esc(plab)+'</label><input type="date" id="cm-m" dir="ltr" value="'+esc(ym)+'-01"></div>';
 var perT=0,perA=0;
 if(c.mode!=='ind'){
  perT=+commPerTarget(d,per,pkey)||0;perA=+commPerPool(d,per,pkey)||0;
  h+='<div><label for="cm-pt">'+esc(per==='m'?x('cm_mt'):(per==='q'?x('cm_qt'):x('cm_yt')))+'</label><input id="cm-pt" dir="ltr" inputmode="decimal" value="'+esc(commPerTarget(d,per,pkey))+'"'+(m.st===2&&per==='m'?' disabled':'')+'></div></div>'+
   '<label for="cm-pl">'+esc(x('cm_pool'))+' · '+esc(plab)+(per!=='m'?' ('+esc(x('cm_asum'))+')':'')+'</label><input id="cm-pl" dir="ltr" inputmode="decimal" value="'+esc(commPerPool(d,per,pkey))+'"'+(m.st===2&&per==='m'?' disabled':'')+'>'}
 else{
  E.forEach(function(e){var ce=(d.emp||{})[e.id]||{};if(!ce.on)return;
   perT+=per==='m'?(+commEmpT(d,e.id,ym)||0):(+commEmpTPer(d,e.id,per,pkey)||0);
   perA+=per==='m'?(+((m.a||{})[e.id])||0):(+commEmpAch(d,e.id,per,pkey)||0)});
  h+='<div><label>'+esc(x('cm_achd'))+' · '+esc(plab)+(per!=='m'?' ('+esc(x('cm_asum'))+')':'')+'</label><b style="display:block;padding-top:9px">'+esc(fmtMoney(perA))+' / '+esc(fmtMoney(perT))+'</b></div></div>'}
 h+=bar(perT,perA);
 if(per!=='m')h+='<div class="gt-hint" style="margin-top:6px">'+esc(x('cm_track'))+'</div>';
 if(c.mode!=='ind'){var nOn=0,names=[];
  E.forEach(function(e){var ce2=(d.emp||{})[e.id]||{};if(ce2.on){nOn++;if(c.mode==='pool_split')names.push(e.name+' '+(ce2.p||'0')+'%')}});
  var rule=c.mode==='pool_eq'?(x('cm_m2')+' · '+(c.pp||'0')+'% ÷ '+nOn):(x('cm_m3')+(names.length?' · '+names.join('، '):''));
  h+='<div class="gt-hint" style="margin-top:8px"><b>'+esc(x('cm_rule'))+':</b> '+esc(rule)+'</div>'}
 h+='<h2 style="margin-top:14px">'+esc(x('cm_emps'))+'</h2>';
 if(!E.length)h+=emptyState('users',x('cm_noemp'));
 var tot=0;
 E.forEach(function(e){
  var ce=(d.emp||{})[e.id]||{},on=!!ce.on,amt=commCalcPer(e.id,per,pkey);if(on)tot+=amt;
  var mid='';
  if(on){
   if(c.mode==='ind'){
    if(per==='m'){var et=+commEmpT(d,e.id,ym)||0,ea=+((m.a||{})[e.id])||0,epc=et>0?(Math.round(100*ea/et)+'%'):'—';
     mid='<span style="flex:1;min-width:80px"><small>'+esc(x('cm_target'))+'</small><input data-t="'+e.id+'" dir="ltr" inputmode="decimal" value="'+esc(commEmpT(d,e.id,ym))+'" style="width:100%;min-height:38px"'+(m.st===2?' disabled':'')+'></span>'+
     '<span style="flex:1;min-width:80px"><small>'+esc(x('cm_act'))+'</small><input data-a="'+e.id+'" dir="ltr" inputmode="decimal" value="'+esc((m.a||{})[e.id]||'')+'" style="width:100%;min-height:38px"'+(m.st===2?' disabled':'')+'></span>'+
     '<span style="min-width:52px"><small>'+esc(x('cm_prog'))+'</small><b style="display:block;padding-top:8px" dir="ltr">'+epc+'</b></span>'}
    else mid='<span style="flex:1;min-width:100px"><small>'+esc(x('cm_tsum'))+'</small><b style="display:block;padding-top:8px">'+esc(fmtMoney(commEmpTPer(d,e.id,per,pkey)))+'</b></span>'+
     '<span style="flex:1;min-width:100px"><small>'+esc(x('cm_asum'))+'</small><b style="display:block;padding-top:8px">'+esc(fmtMoney(commEmpAch(d,e.id,per,pkey)))+'</b></span>'}
   else{if(c.mode!=='pool_eq')mid='<span style="flex:1;min-width:70px"><small>'+esc(x('cm_pct'))+'</small><input data-p="'+e.id+'" dir="ltr" inputmode="decimal" value="'+esc(ce.p||'')+'" style="width:100%;min-height:38px"></span>'}
  }
  h+='<div class="xt-bi" style="flex-wrap:wrap;gap:8px"><div style="flex:1;min-width:130px"><b>'+esc(e.name)+'</b>'+
   '<label class="ck" style="display:flex;gap:8px;align-items:center;margin-top:4px;font-weight:600"><input type="checkbox" data-on="'+e.id+'"'+(on?' checked':'')+' style="width:18px;min-height:18px"><span>'+esc(x('cm_on'))+'</span></label></div>'+
   (on?'<div style="display:flex;gap:6px;flex-wrap:wrap;flex:2;min-width:200px">'+mid+
    '<span style="flex:1;min-width:80px"><small>'+esc(per==='m'?x('cm_comm'):x('cm_pcomm'))+'</small><b style="display:block;padding-top:8px">'+esc(fmtMoney(amt))+'</b></span></div>':'')+
   '</div>'});
 h+='<div class="xt-tot"><span>'+esc(x('cm_tot'))+' · '+esc(plab)+'</span><b>'+esc(fmtMoney(tot))+' '+esc(x('egp'))+'</b></div>';
 if(per==='m'){
  var mst=m.st||0;
  h+='<div style="margin-top:10px"><span style="display:inline-block;border-radius:999px;padding:4px 12px;font-size:12.5px;font-weight:700;background:'+(mst===2?'#31accc':(mst===1?'#fdbb5a':'#e4f5fa'))+';color:'+(mst===0?'#17505f':(mst===1?'#5a3c00':'#fff'))+'">'+esc(mst===2?x('cm_st2'):(mst===1?x('cm_st1'):x('cm_st0')))+'</span></div>';
  if(mst===2)h+='<div class="gt-hint" style="margin-top:8px;color:#17505f;font-weight:700">'+esc(x('cm_closed'))+'</div>';
  else h+='<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">'+
   '<button class="gt-big alt" id="cm-rev" type="button" style="flex:1">'+esc(mst===1?x('cm_unrev'):x('cm_rev'))+'</button>'+
   '<button class="gt-big" id="cm-close" type="button" style="flex:1">'+esc(x('cm_close'))+'</button></div>'}
 h+='</div>';
 h+='<button class="gt-big alt" id="cm-old" type="button">'+esc(x('cm_old'))+'</button>';
 b.innerHTML=h;
 $('#cm-m',b).onchange=function(){if(/^\d{4}-\d{2}-\d{2}$/.test(this.value)){CM=this.value.slice(0,7);drawComm()}};
 [].forEach.call(b.querySelectorAll('[data-per]'),function(x2){x2.onclick=function(){CP=x2.getAttribute('data-per');drawComm()}});
 function num(id,fn){var el=$(id,b);if(el)el.onchange=function(){var v=digits(el.value).replace(/[^0-9.]/g,'');el.value=v;fn(v)}}
 num('#cm-acc',function(v){c.acc=v;commSave(d)});
 num('#cm-cap',function(v){c.cap=v;commSave(d)});
 num('#cm-fix',function(v){c.fixed=v;commSave(d)});
 num('#cm-pp',function(v){c.pp=v;commSave(d);drawComm()});
 num('#cm-t1a',function(v){c.t1a=v;commSave(d);drawComm()});
 num('#cm-t1r',function(v){c.t1r=v;commSave(d);drawComm()});
 num('#cm-t2a',function(v){c.t2a=v;commSave(d);drawComm()});
 num('#cm-t2r',function(v){c.t2r=v;commSave(d);drawComm()});
 num('#cm-pt',function(v){ /* the period target fixes the team target used by the calc */
  if(per==='m'){(d.mo[ym]=d.mo[ym]||{a:{},pl:''}).pt=v}
  else if(per==='q'){(d.tq=d.tq||{});(d.tq[qk]=d.tq[qk]||{}).pt=v}
  else{(d.ty=d.ty||{});(d.ty[yr]=d.ty[yr]||{}).pt=v}
  commSave(d);drawComm()});
 num('#cm-pl',function(v){
  if(per==='m'){(d.mo[ym]=d.mo[ym]||{a:{},pl:''}).pl=v}
  else if(per==='q'){(d.tq=d.tq||{});(d.tq[qk]=d.tq[qk]||{}).pl=v}
  else{(d.ty=d.ty||{});(d.ty[yr]=d.ty[yr]||{}).pl=v}
  commSave(d);drawComm()});
 var cb=$('#cm-close',b);if(cb)cb.onclick=function(){
  var mm=d.mo[ym]=d.mo[ym]||{a:{},pl:''};
  var sn={};E.forEach(function(e){var ce=(d.emp||{})[e.id]||{};if(ce.on)sn[e.id]=commCalc(e.id,ym)});
  mm.snap=sn;mm.st=2;commSave(d);drawComm()};
 var rv=$('#cm-rev',b);if(rv)rv.onclick=function(){
  var mm=d.mo[ym]=d.mo[ym]||{a:{},pl:''};
  mm.st=(mm.st===1)?0:1;commSave(d);drawComm()};
 var g=$('#cm-g',b);if(g)g.onchange=function(){c.gate=g.checked;commSave(d)};
 [].forEach.call(b.querySelectorAll('[data-m]'),function(x2){x2.onclick=function(){c.mode=x2.getAttribute('data-m');commSave(d);drawComm()}});
 [].forEach.call(b.querySelectorAll('[data-on]'),function(x2){x2.onchange=function(){var id=x2.getAttribute('data-on');(d.emp=d.emp||{});var ce=d.emp[id]=d.emp[id]||{};ce.on=x2.checked?1:0;commSave(d);drawComm()}});
 function empNum(sel,key,isMonth){[].forEach.call(b.querySelectorAll(sel),function(x2){x2.onchange=function(){var id=x2.getAttribute(key===2?'data-a':(key?'data-p':'data-t')),v=digits(x2.value).replace(/[^0-9.]/g,'');x2.value=v;
   if(isMonth===2){var mm=d.mo[ym]=d.mo[ym]||{a:{},pl:''};(mm.a=mm.a||{})[id]=v}
   else if(isMonth===3){var m2=d.mo[ym]=d.mo[ym]||{a:{},pl:''};(m2.t=m2.t||{})[id]=v}
   else{(d.emp=d.emp||{});var ce=d.emp[id]=d.emp[id]||{};ce[key?'p':'t']=v}
   commSave(d);drawComm()}})}
 empNum('[data-t]',0,3);empNum('[data-p]',1,false);empNum('[data-a]',2,2);
 var ob=$('#cm-old',b);if(ob)ob.onclick=function(){
  window.__commPass=true;
  var rows=document.querySelectorAll('button,div,li,a'),row=null;
  for(var i=0;i<rows.length;i++){var t=(rows[i].textContent||'').trim();if(t.length<200&&(t.indexOf(x('cm_t'))===0||t.indexOf('البدلات المتكررة')===0||t.indexOf('Recurring allowances')===0)&&!rows[i].closest('#ov')&&!rows[i].closest('#xa-dlg')){row=rows[i];break}}
  try{ovClose&&ovClose()}catch(e){}
  if(row)row.click();
  setTimeout(function(){window.__commPass=false},400)}}
/* rename the finance item + intercept its click */
function commTick(){
 var els=document.querySelectorAll('button,div,span,li,a,b,small');
 for(var i=0;i<els.length;i++){var el=els[i];if(el.closest('#ov')||el.closest('#xa-dlg'))continue;
  var kids=el.childNodes;
  for(var j=0;j<kids.length;j++){var nd=kids[j];if(nd.nodeType!==3)continue;
   var tx=(nd.nodeValue||'').trim();if(!tx)continue;
   if(tx==='البدلات المتكررة'||tx==='Recurring allowances')nd.nodeValue=x('cm_t');
   else if(tx.indexOf('البدلات التي تتكرر')===0||tx.indexOf('Allowances that repeat')===0)nd.nodeValue=x('cm_d')}}}
document.addEventListener('click',function(ev){
 if(window.__commPass)return;
 var el=ev.target;
 for(var d=0;el&&d<6;d++,el=el.parentElement){
  if(!el.closest||el.closest('#ov')||el.closest('#xa-dlg'))return;
  var t=(el.textContent||'').trim();
  if(t.length<200&&(t.indexOf('البدلات المتكررة')===0||t.indexOf('Recurring allowances')===0||t.indexOf('العمولات')===0||t.indexOf('Commissions')===0)&&(t.indexOf('البدلات التي تتكرر')>=0||t.indexOf('Allowances that repeat')>=0||t.indexOf(x('cm_d'))>=0||t==='البدلات المتكررة'||t==='Recurring allowances')){
   ev.preventDefault();ev.stopImmediatePropagation();openComm();return}}
},true);
setInterval(commTick,800);

/* ---------------- v8.5: restore reliability + legacy offline-backup import ---------------- */
X.bk_start=['جارٍ قراءة الملف…','Reading the file…'];
X.bk_bad2=['هذا الملف ليس نسخة احتياطية من البرنامج. الملف المتوقع: «mosaed-backup-….json» من زر «تنزيل كل بياناتي»، أو ملف النسخة القديمة «attendance-backup-….txt».','This file is not an app backup. Expected: "mosaed-backup-….json" from "Download all my data", or the old version\'s "attendance-backup-….txt".'];
X.bk_bad_csv=['الملف المختار هو تصدير Excel لسجل تسجيل الحضور (checkins-….csv)، وليس نسخة احتياطية. اختر «mosaed-backup-….json» من زر «تنزيل كل بياناتي»، أو ملف النسخة القديمة «attendance-backup-….txt».','The chosen file is the Excel check-in log export (checkins-….csv), not a backup. Pick "mosaed-backup-….json" from "Download all my data", or the old version\'s "attendance-backup-….txt".'];
X.bk_bad_json=['الملف بصيغة JSON لكنه ليس نسخة احتياطية من البرنامج. المتوقع: «mosaed-backup-….json» من زر «تنزيل كل بياناتي»، أو ملف النسخة القديمة «attendance-backup-….txt».','The file is JSON but not an app backup. Expected: "mosaed-backup-….json" from "Download all my data", or the old version\'s "attendance-backup-….txt".'];
X.bk_bad_old=['الملف مشفّر لكنه ليس ملف النسخة القديمة الصحيح. المتوقع: «attendance-backup-….txt» من النظام القديم، أو «mosaed-backup-….json» من زر «تنزيل كل بياناتي».','The file is encoded but not a valid old-version backup. Expected: "attendance-backup-….txt" from the old system, or "mosaed-backup-….json" from "Download all my data".'];
X.bk_readerr=['تعذّرت قراءة الملف. حاول مرة أخرى أو اختر ملفًا آخر.','Could not read the file. Try again or pick another file.'];
X.bk_cancel=['لم يتم اختيار ملف. الملف المتوقع: «mosaed-backup-….json» أو ملف النسخة القديمة «attendance-backup-….txt».','No file chosen. Expected: "mosaed-backup-….json" or the old version\'s "attendance-backup-….txt".'];
X.bk_oldok=['تم التعرف على ملف النسخة القديمة. راجع المعاينة قبل الاستيراد.','Old-version backup recognized. Review the preview before importing.'];
X.lg_t=['استيراد بيانات من النسخة القديمة','Import data from the old version'];
X.lg_at=['تاريخ النسخة','Backup date'];
X.lg_org=['المنشأة','Organization'];
X.lg_cur=['المتوفرة حاليًا على هذا الجهاز','Currently on this device'];
X.lg_new=['في ملف النسخة القديمة','In the old backup file'];
X.lg_emps=['الموظفون','Employees'];
X.lg_clinics=['العيادات','Clinics'];
X.lg_months=['شهور الحضور','Attendance months'];
X.lg_marks=['سجلات الحضور','Attendance marks'];
X.lg_fin=['البنود المالية','Finance entries'];
X.lg_adv=['السلف','Advances'];
X.lg_log=['سجل العمليات','Audit log entries'];
X.lg_closed=['الشهور المغلقة','Closed months'];
X.lg_warn=['سيتم استبدال بيانات الموظفين والحضور والرواتب والإعدادات الحالية ببيانات النسخة القديمة. يُحفظ تلقائيًا نسخة أمان من البيانات الحالية قبل الاستبدال، ولا يتأثر حسابك أو اشتراكك أو ربط هذا الجهاز.','This replaces the current employees, attendance, payroll and settings data with the old backup data. A safety copy of the current data is saved first. Your account, subscription and this device\'s link are not affected.'];
X.lg_kept=['لن يتغير: الاشتراك، حسابات الدخول، ربط جهاز الحضور، بيانات «أموالي» الحالية، ومواقع العيادات المسجلة على هذا الجهاز.','Unchanged: subscription, login accounts, the check-in device link, current "My money" data, and clinic locations saved on this device.'];
X.lg_noph=['ملاحظة: ملف النسخة القديمة لا يتضمن صور الموظفين ولا بيانات «أموالي» — تبقى بيانات «أموالي» الحالية كما هي.','Note: the old backup does not include employee photos or "My money" data - current "My money" data stays as is.'];
X.lg_gps=['تم دمج موقع GPS المحفوظ للعيادات داخل بياناتها.','Saved clinic GPS locations were merged into the clinic data.'];
X.lg_go=['استيراد البيانات','Import data'];
X.lg_done=['تم استيراد بيانات النسخة القديمة بنجاح. جارٍ إعادة التحميل…','Old-version data imported successfully. Reloading…'];
X.lg_fail=['تعذّر الاستيراد: ','Import failed: '];

function bkSay(c,txt){
 var st=document.getElementById('bk-m');
 if(st&&st.isConnected){st.innerHTML=msg(c,txt);return}
 var d=document.getElementById('bk-fl');
 if(!d){d=document.createElement('div');d.id='bk-fl';d.dir=dirOf();
  d.style.cssText='position:fixed;z-index:2147483050;bottom:16px;left:12px;right:12px;margin:auto;max-width:440px';
  document.body.appendChild(d)}
 d.innerHTML=msg(c,txt);
 clearTimeout(d.__tm);d.__tm=setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},7000)}

function bkDetect(txt){
 txt=String(txt||'');
 if(/^\uFEFF?employee,kind,time/.test(txt))return{f:'badcsv'};
 try{var o=JSON.parse(txt);if(o&&o.kind==='mosaed-full-backup'&&o.local&&typeof o.local==='object')return{f:'cur',o:o};return{f:'badjson'}}catch(e){}
 try{var s=txt.replace(/\s+/g,'');var o2=JSON.parse(decodeURIComponent(escape(atob(s))));
  if(o2&&o2.v===1&&o2.cfg&&o2.cfg.clinics&&o2.emp)return{f:'old',o:o2};return{f:'badold'}}catch(e){}
 return{f:'bad'}}

doRestore=function(file){
 bkSay('nt',x('bk_start'));
 var rd=new FileReader();
 rd.onerror=function(){bkSay('er',x('bk_readerr'))};
 rd.onload=function(){
  var d=bkDetect(String(rd.result||''));
  if(d.f==='bad'&&/\.csv$/i.test(file&&file.name||''))d={f:'badcsv'};
  if(d.f!=='cur'&&d.f!=='old'){bkSay('er',x(d.f==='badcsv'?'bk_bad_csv':d.f==='badjson'?'bk_bad_json':d.f==='badold'?'bk_bad_old':'bk_bad2'));return}
  if(d.f==='old'){bkSay('ok',x('bk_oldok'));openLegacyImport(d.o);return}
  var o=d.o;
  if(!confirm(t('bkcf')))return;
  try{var bk={};localKeys().forEach(function(k){bk[k]=LS.getItem(k)});rawSet.call(LS,'mpcloud:prerestore',JSON.stringify({at:new Date().toISOString(),data:bk}))}catch(e){}
  PULLING=true;
  try{localKeys().forEach(function(k){rawRem.call(LS,k)});
   Object.keys(o.local).forEach(function(k){if(syncable(k)&&typeof o.local[k]==='string')rawSet.call(LS,k,o.local[k])})}
  finally{PULLING=false}
  bkSay('ok',t('bkdone'));
  setTimeout(function(){location.reload()},900)};
 rd.readAsText(file)};

var wireBkBase=wireBk;
wireBk=function(){
 wireBkBase();
 var f=document.getElementById('bk-f');
 if(f&&!f.__bk85){f.__bk85=1;
  f.setAttribute('accept','.json,.txt,application/json,text/plain');
  f.addEventListener('cancel',function(){bkSay('nt',x('bk_cancel'))})}};

/* ---------- legacy import ---------- */
function lgParseLc(o){
 var gps={};
 try{
  var lc=o.lc?(typeof o.lc==='string'?JSON.parse(o.lc):o.lc):null;
  var cc=lc&&lc['chk.cfg']&&lc['chk.cfg'].clinics;
  if(cc)Object.keys(cc).forEach(function(id){var z=cc[id];if(z&&z.lat!=null&&z.lng!=null)gps[id]={lat:z.lat,lng:z.lng,r:z.r||100}});
 }catch(e){}
 return gps}

function lgStats(o){
 var months=o.months||{},yms=Object.keys(months).sort(),marks=0,fin=0;
 yms.forEach(function(ym){var p=months[ym]||{};
  marks+=Object.keys(p.a1||{}).length+Object.keys(p.a2||{}).length;
  if(p.x)Object.keys(p.x).forEach(function(k){marks+=Object.keys(p.x[k]||{}).length});
  fin+=((p.f||{}).list||[]).length});
 var closed=(o.cl&&o.cl.m)?Object.keys(o.cl.m):[];
 return{yms:yms,marks:marks,fin:fin,closed:closed,
  emps:((o.emp||{}).list||[]).length,
  clinics:((o.cfg||{}).clinics||[]).length,
  adv:((o.adv||{}).list||[]).length,
  log:(o.log||[]).length}}

function lgCurStats(){
 var g=function(k,d){try{var v=LS.getItem('attapp:'+k);return v?JSON.parse(v):d}catch(e){return d}};
 var marks=0,fin=0,mset={};
 localKeys().forEach(function(k){
  var b=k.slice(7),m;
  if(m=/^a\.(\d{4}-\d{2})\.\d+$/.exec(b)){try{marks+=Object.keys(JSON.parse(LS.getItem(k))||{}).length;mset[m[1]]=1}catch(e){}}
  else if(m=/^f\.(\d{4}-\d{2})$/.exec(b)){try{fin+=(JSON.parse(LS.getItem(k)).list||[]).length;mset[m[1]]=1}catch(e){}}});
 return{emps:((g('emp.v2',{}).list)||[]).length,
  clinics:((g('cfg.v2',{}).clinics)||[]).length,
  months:Object.keys(mset).sort(),
  marks:marks,fin:fin,
  adv:((g('adv.v2',{}).list)||[]).length,
  log:(g('log.v2',[])||[]).length}}

function openLegacyImport(o){
 var st=lgStats(o),cur=lgCurStats(),gps=lgParseLc(o);
 function row(lb,a,b){return '<tr><td style="padding:6px 8px;border-bottom:1px solid #e8f1f5">'+esc(lb)+'</td><td style="padding:6px 8px;border-bottom:1px solid #e8f1f5;text-align:center">'+a+'</td><td style="padding:6px 8px;border-bottom:1px solid #e8f1f5;text-align:center;font-weight:700;color:#1f7d99">'+b+'</td></tr>'}
 var h='<div style="font-size:13.5px;line-height:1.9;color:#23414e">'+
  '<div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:6px"><span><b>'+esc(x('lg_at'))+':</b> <span dir="ltr">'+esc(o.at||'—')+'</span></span>'+
  (o.cfg&&o.cfg.org?'<span><b>'+esc(x('lg_org'))+':</b> '+esc(o.cfg.org)+'</span>':'')+'</div>'+
  '<table style="width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden">'+
  '<tr style="background:#e6f6fa;color:#17505f"><th style="padding:6px 8px;text-align:start"></th><th style="padding:6px 8px">'+esc(x('lg_cur'))+'</th><th style="padding:6px 8px">'+esc(x('lg_new'))+'</th></tr>'+
  row(x('lg_emps'),cur.emps,st.emps)+
  row(x('lg_clinics'),cur.clinics,st.clinics)+
  row(x('lg_months'),cur.months.length,st.yms.length)+
  row(x('lg_marks'),cur.marks,st.marks)+
  row(x('lg_fin'),cur.fin,st.fin)+
  row(x('lg_adv'),cur.adv,st.adv)+
  row(x('lg_log'),cur.log,st.log)+
  row(x('lg_closed'),'—',st.closed.length)+
  '</table>'+
  '<div style="margin-top:10px;padding:10px 12px;background:#fff7e8;border:1px solid #f5dfa8;border-radius:12px;color:#6b4d00">'+esc(x('lg_warn'))+'</div>'+
  '<div style="margin-top:8px;font-size:12.5px;color:#5b707c">'+esc(x('lg_kept'))+'</div>'+
  '<div style="margin-top:4px;font-size:12.5px;color:#5b707c">'+esc(x('lg_noph'))+'</div>'+
  (Object.keys(gps).length?'<div style="margin-top:4px;font-size:12.5px;color:#0c7a4b">'+esc(x('lg_gps'))+'</div>':'')+
  '<div id="lg-m" style="margin-top:8px"></div>'+
  '<div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap">'+
  '<button type="button" id="lg-go" class="gt-big" style="flex:1;min-width:170px">'+esc(x('lg_go'))+'</button>'+
  '<button type="button" id="lg-no" class="alt" style="min-height:46px;padding:10px 18px">'+esc(x('cm_cancel') in X?x('cm_cancel'):(lang()==='en'?'Cancel':'إلغاء'))+'</button>'+
  '</div></div>';
 ovOpen(x('lg_t'),h);
 $('#lg-no').onclick=function(){ovClose()};
 $('#lg-go').onclick=function(){
  var btn=$('#lg-go');btn.disabled=true;btn.style.opacity=.6;
  try{
   doLegacyImport(o,gps);
   bkSay('ok',x('lg_done'));
   ovClose();
   setTimeout(function(){location.reload()},1200);
  }catch(e){
   btn.disabled=false;btn.style.opacity=1;
   var m=$('#lg-m');if(m)m.innerHTML=msg('er',x('lg_fail')+(e.message||e));
  }}}

function doLegacyImport(o,gps){
 gps=gps||lgParseLc(o);
 /* 1. safety snapshot of current local data */
 try{var bk={};localKeys().forEach(function(k){bk[k]=LS.getItem(k)});
  rawSet.call(LS,'mpcloud:prerestore',JSON.stringify({at:new Date().toISOString(),legacy:true,data:bk}))}catch(e){}
 /* 2. build the new key set */
 var w={},cfg=o.cfg||{};
 (cfg.clinics||[]).forEach(function(c){var z=gps[c.id];
  if(z){c.lat=z.lat;c.lng=z.lng;c.r=z.r}
  else{if(c.lat===undefined)c.lat=null;if(c.lng===undefined)c.lng=null;if(!(c.r>0))c.r=100}});
 w['cfg.v2']=JSON.stringify(cfg);
 w['emp.v2']=JSON.stringify(o.emp||{next:1,list:[]});
 w['adv.v2']=JSON.stringify(o.adv||{next:1,list:[]});
 w['rec.v2']=JSON.stringify(o.rec||{next:1,list:[]});
 w['log.v2']=JSON.stringify(o.log||[]);
 w['cl.v2']=JSON.stringify(o.cl||{m:{}});
 var months=o.months||{},yms=Object.keys(months).sort(),open=[];
 yms.forEach(function(ym){var p=months[ym];if(!p)return;
  w['a.'+ym+'.1']=JSON.stringify(p.a1||{});
  w['a.'+ym+'.2']=JSON.stringify(p.a2||{});
  if(p.x)Object.keys(p.x).forEach(function(k){w['a.'+ym+'.'+k]=JSON.stringify(p.x[k])});
  w['f.'+ym]=JSON.stringify(p.f||{next:1,list:[]});
  if(!(o.cl&&o.cl.m&&o.cl.m[ym]))open.push(ym)});
 w['months.v1']=JSON.stringify(open);
 /* 3. replace data keys (keep account/session/portal/money keys) */
 var kill={'cfg.v2':1,'emp.v2':1,'adv.v2':1,'rec.v2':1,'log.v2':1,'cl.v2':1,'months.v1':1};
 PULLING=true;
 try{
  localKeys().forEach(function(k){var b=k.slice(7);
   if(kill[b]||/^a\.\d{4}-\d{2}\.\d+$/.test(b)||/^f\.\d{4}-\d{2}$/.test(b))rawRem.call(LS,k)});
  Object.keys(w).forEach(function(k){rawSet.call(LS,'attapp:'+k,w[k])});
 }finally{PULLING=false}
}

/* ---------- v8.5: clinic documents (owner uploads later, platform admin reads in details) ---------- */
X.docs_t=['مستندات العيادات','Clinic documents'];
X.docs_opt=['قسم اختياري — ارفع أوراق كل عيادة زي البطاقة الضريبية أو الترخيص أو أي مستند مهم. مش مطلوب عند فتح الحساب.','Optional — upload each clinic papers like the tax card or license. Not required at signup.'];
X.docs_admin_note=['ملحوظة: المستندات دي بتظهر ليك أنت ولإدارة المنصة بس. الموظفون والعيادات الأخرى لا يرونها أبدًا.','Note: documents are visible to you and platform admins only. Employees and other clinics never see them.'];
X.docs_name=['اسم المستند (مثال: البطاقة الضريبية)','Document name (e.g. tax card)'];
X.docs_up=['رفع المستند','Upload'];
X.docs_pick=['اختر ملف (صورة أو PDF حتى 5 ميجا)','Pick a file (image or PDF, up to 5 MB)'];
X.docs_none=['لا مستندات بعد','No documents yet'];
X.docs_view=['عرض','View'];
X.docs_del=['حذف','Delete'];
X.docs_delq=['حذف هذا المستند نهائيًا؟','Delete this document permanently?'];
X.docs_sql=['الميزة تحتاج تشغيل ملف supabase-v8-5-docs.sql مرة واحدة في Supabase SQL Editor.','This needs supabase-v8-5-docs.sql run once in the Supabase SQL Editor.'];
X.docs_sync_first=['زامن العيادات أولًا من القسم اللي فوق عشان تقدر ترفع مستندات.','Sync the clinics from the section above first.'];
X.docs_big=['الملف أكبر من 5 ميجا','The file is over 5 MB'];
X.docs_type=['النوع المسموح: صورة أو PDF فقط','Only images or PDF are allowed'];
X.docs_open_er=['تعذر فتح المستند','Could not open the document'];
function docsErrSql(e){return /could not find|schema cache|does not exist|42P01|relation/i.test(String((e&&e.message)||e))}
async function docsRender(){
 if(!ORG||ORG.role==='employee')return;
 var scb=$('#sc',cl);if(!scb)return;var card=scb.closest('.gt-c');if(!card)return;
 var old=document.getElementById('docs-c');if(old)old.remove();
 var CLr=await sb.from('clinics').select('*').eq('org_id',ORG.id),CL=(CLr.data||[]);
 var L=[],err=null;
 try{var r=await sb.from('clinic_docs').select('*').eq('org_id',ORG.id).order('created_at',{ascending:false});if(r.error)throw r.error;L=r.data||[]}catch(e){err=e}
 var h='<div class="gt-c" id="docs-c"><h2>'+IC2.file+esc(x('docs_t'))+' <span class="gt-s">('+esc(lang()==='en'?'optional':'اختياري')+')</span></h2>';
 if(err&&docsErrSql(err))h+=msg('wn',x('docs_sql'))+'</div>';
 else if(err)h+=msg('er',errText(err))+'</div>';
 else if(!CL.length)h+='<div class="gt-s">'+esc(x('docs_sync_first'))+'</div></div>';
 else{
  h+='<div class="gt-s">'+esc(x('docs_opt'))+'</div><div class="gt-hint">'+esc(x('docs_admin_note'))+'</div>';
  h+=CL.map(function(c){
   var D=L.filter(function(d){return String(d.clinic_id)===String(c.id)});
   return '<div style="border-top:1px solid #e2eff4;padding-top:8px;margin-top:10px"><h3 style="font-size:15px;margin:0 0 6px;color:#1e5668">'+esc(c.name)+'</h3>'+
    (D.length?D.map(function(d){return '<div class="gt-kv"><span>'+esc(d.title||d.file_name||'')+' <small>'+esc(fmtDate(d.created_at))+'</small></span><span style="white-space:nowrap"><button type="button" class="alt" data-dv="'+esc(d.file_path)+'">'+esc(x('docs_view'))+'</button> <button type="button" class="bad" data-dd="'+d.id+'" data-dp="'+esc(d.file_path)+'">'+esc(x('docs_del'))+'</button></span></div>'}).join(''):'<div class="gt-s">'+esc(x('docs_none'))+'</div>')+
    '<label>'+esc(x('docs_name'))+'</label><input data-dt="'+c.id+'" maxlength="80">'+
    '<label class="xt-file-pick" for="df-'+c.id+'"><span>'+IC2.upload+'</span><b id="dfn-'+c.id+'">'+esc(x('docs_pick'))+'</b></label><input id="df-'+c.id+'" type="file" accept="image/*,application/pdf" style="display:none">'+
    '<div style="margin-top:8px"><button type="button" class="gt-big" data-du="'+c.id+'">'+IC.plus+esc(x('docs_up'))+'</button></div><div id="dm-'+c.id+'"></div></div>'}).join('');
  h+='</div>'}
 card.insertAdjacentHTML('afterend',h);
 var box=document.getElementById('docs-c');if(!box)return;
 [].forEach.call(box.querySelectorAll('input[type=file]'),function(f){f.onchange=function(){var lb=document.getElementById(f.id.replace('df-','dfn-'));if(lb)lb.textContent=f.files&&f.files[0]?f.files[0].name:x('docs_pick')}});
 [].forEach.call(box.querySelectorAll('[data-du]'),function(btn){btn.onclick=async function(){
  var cid=btn.getAttribute('data-du'),m=document.getElementById('dm-'+cid),f=document.getElementById('df-'+cid),tI=box.querySelector('[data-dt="'+cid+'"]');
  var file=f&&f.files&&f.files[0];
  if(!file){m.innerHTML=msg('er',x('docs_pick'));return}
  if(!/^image\//.test(file.type||'')&&file.type!=='application/pdf'){m.innerHTML=msg('er',x('docs_type'));return}
  btn.disabled=true;m.innerHTML=msg('nt',t('loading'));
  try{
   var blob,ext2,type;
   if(file.type==='application/pdf'){if(file.size>5242880)throw new Error(x('docs_big'));blob=file;ext2='pdf';type='application/pdf'}
   else{var p=await prepFile(file,1600,0.85);blob=p.blob;ext2=p.ext;type=p.type;if(blob.size>5242880)throw new Error(x('docs_big'))}
   var path='clinic-docs/'+ORG.id+'/'+cid+'/'+rid()+'.'+ext2;
   var up=await sb.storage.from('private-files').upload(path,blob,{contentType:type});if(up.error)throw up.error;
   var ins=await sb.from('clinic_docs').insert({org_id:ORG.id,clinic_id:cid,title:((tI&&tI.value)||'').trim()||file.name,file_name:file.name,file_path:path,mime:type,size:blob.size});if(ins.error)throw ins.error;
   await docsRender();
  }catch(e){m.innerHTML=msg('er',errText(e));btn.disabled=false}}});
 [].forEach.call(box.querySelectorAll('[data-dv]'),function(btn){btn.onclick=async function(){var u=await signed(btn.getAttribute('data-dv'));if(u)window.open(u,'_blank','noopener');else toast(x('docs_open_er'))}});
 [].forEach.call(box.querySelectorAll('[data-dd]'),function(btn){btn.onclick=async function(){if(!confirm(x('docs_delq')))return;btn.disabled=true;
  var r=await sb.from('clinic_docs').delete().eq('id',btn.getAttribute('data-dd'));if(r.error){toast(errText(r.error));btn.disabled=false;return}
  try{await sb.storage.from('private-files').remove([btn.getAttribute('data-dp')])}catch(e){}
  await docsRender()}})}
var _rpDocs=renderPanel;
renderPanel=async function(){await _rpDocs();try{await docsRender()}catch(e){window.__docsErr=String((e&&e.message)||e)}};

/* ---------- v8.5-5: dashboard tab grid fix + phone header re-layout + icon-only logout ---------- */
(function(){
 var s=document.createElement('style');s.id='xz-tabs-css';
 s.textContent=
 /* tab grid: equal columns (override hand-tuned minmax fr tracks that clipped long labels) */
 '.att-tabs8{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px}'+
 '.att-tabs8 .att-seg{min-width:0;max-width:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px 3px;font-size:15px;font-weight:700;line-height:1.2;white-space:normal;text-align:center}'+
 '.att-tabs8 .att-seg .gi{width:22px;height:22px;margin:0;flex:none}'+
 '@media (max-width:430px){.att-tabs8{gap:5px}.att-tabs8 .att-seg{font-size:13px!important;padding:7px 1px;letter-spacing:0}}'+
 '@media (min-width:721px){.att-tabs8 .att-seg{font-size:16px}}'+
 '.att-tabs8>:last-child:nth-child(9){grid-column:1/-1}'+
 /* phone header: one tidy row (logo, bell, lang, logout-icon ... حسابي), facility name on row 2 */
 '@media (max-width:700px){'+
  '#mp-bar,.gt-top{flex-wrap:wrap!important;flex-direction:row!important;gap:6px!important;align-items:center!important;min-height:52px!important;padding-top:6px!important;padding-bottom:6px!important}'+
  '#mp-bar .mp-bar-r,.gt-top .gt-tools{display:contents!important}'+
  '#xa-dd{order:1!important;margin-inline-end:auto!important}'+
  '.gt-top .xt-lg,#mp-bar .xt-lg{order:2!important;height:30px!important;margin:0!important}'+
  '.gt-top .xt-bell,#mp-bar .xt-bell{order:3!important}'+
  '#mp-lang,#gt-lng{order:4!important;min-height:36px!important;height:36px!important;display:inline-flex;align-items:center}'+
  '#mp-bar .mp-b.out,#gt-out{order:5!important}'+
  '#xa-dd{min-height:36px!important}'+
  '#mp-bar .xl-brand,.gt-top .gt-brand{order:10!important;flex:1 1 100%!important;max-width:none!important;text-align:center;margin:0!important}'+
  '#mp-bar::before,.gt-top::before{display:none!important}'+
 '}'+
 /* logout arrow-only icon button, fixed box, all widths */
 '#mp-bar .mp-b.out,#gt-out{width:36px;min-width:36px;height:36px;min-height:36px;padding:0!important;display:inline-flex!important;align-items:center;justify-content:center;flex:none;gap:0;overflow:hidden}'+
 '#mp-bar .mp-b.out .xz-t,#gt-out .xz-t{display:none}'+
 '#mp-bar .mp-b.out svg,#gt-out svg{width:18px!important;height:18px!important;flex:none}'+
 '';
 document.head.appendChild(s);
 /* logout: wrap word, add arrow icon + accessible name; icon-only via CSS on phone */
 var OUT_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>';
 function fixOut(){
  ['#mp-bar .mp-b.out','#gt-out'].forEach(function(sel){
   var b=document.querySelector(sel);if(!b||b.__xz)return;b.__xz=1;
   var txt=b.textContent.trim()||'تسجيل خروج';
   b.setAttribute('aria-label',txt);b.setAttribute('title',txt);
   b.innerHTML=OUT_SVG+'<span class="xz-t"></span>';
   b.querySelector('.xz-t').textContent=txt;
  });
 }
 fixOut();setInterval(fixOut,800);
})();

/* ---------- v8.5-9: tap reliability (floating logo no longer eats taps; no per-frame DOM storm) ---------- */
(function(){
  /* 1) keep the floating logo clear of the bottom tab strip */
  var st=document.createElement('style');st.id='xm-tapfix';
  st.textContent=
   '@media (max-width:760px){.xt-fl,.xt-fl.xm-on{bottom:calc(var(--xm-navh,104px) + 14px)!important;left:10px!important}}'+
   'button,[role=button],.att-card,.att-seg,.att-btn,.xm-go,.att-stat>div,.gt-card,.xt-card{-webkit-tap-highlight-color:transparent;touch-action:manipulation}'+
   '.xt-card:active,.gt-card:active,.att-card:active,.xt-rq:active,.fin-card:active,.gc-card:active,.set-card:active,.xt-kpi:active,.att-stat>div:active,.gt-c:active,.att-seg:active,.att-btn:active,.xm-go:active,.att-trow:active,.att-sumbar:active,.task-row:active,section:active,.att-sec:active{transform:none!important;scale:1!important}'+
   '.att-seg,.att-btn,.att-tabs8 button{transition:background-color .16s ease,color .16s ease,box-shadow .16s ease,filter .16s ease!important}';
  document.head.appendChild(st);

  /* 2) nav height -> css var so the logo always floats above it */
  var lastH=-1;
  function navh(){
    var t=document.querySelector('.att-tabs8')||document.querySelector('.att-datebar');
    var h=104;
    if(t){var q=t.getBoundingClientRect();if(q.height>0&&q.bottom>0)h=Math.max(72,Math.round(window.innerHeight-q.top+8))}
    if(h!==lastH){lastH=h;document.documentElement.style.setProperty('--xm-navh',h+'px')}
  }
  navh();window.addEventListener('resize',navh);window.addEventListener('orientationchange',navh);
  setInterval(navh,1500);

  /* 3) stop the mutation storm: ignore records caused by the logo animation / logo class cycling */
  var MO=window.MutationObserver;
  if(MO&&!MO.__xmf){
    var W=function(cb){
      var o=new MO(function(recs){
        var keep=[];
        for(var i=0;i<recs.length;i++){
          var r=recs[i],t=r.target;
          if(t&&t.nodeType===1){
            try{if(t.closest&&t.closest('.xt-fl'))continue}catch(e){}
            if(r.type==='attributes'&&t.tagName==='IMG'&&/(lga-|xt-lg|xt-bl)/.test(t.className||''))continue;
          }
          keep.push(r);
        }
        if(keep.length)cb(keep,o);
      });
      return o;
    };
    W.prototype=MO.prototype;W.__xmf=1;
    try{window.MutationObserver=W}catch(e){}
  }
})();

/* ---------- v8.5-9 header order (CSS-only: no nodes moved, survives re-render) ---------- */
(function(){
 var st=document.createElement('style');st.id='xm-hdr';
 st.textContent=
 '@media (max-width:760px),(pointer:coarse){'+
  '#mp-bar{display:flex!important;flex-wrap:wrap!important;direction:rtl!important;align-items:center!important;row-gap:2px!important;padding-bottom:2px!important}'+
  '#mp-bar .mp-bar-r{display:contents!important}'+
  '#mp-bar .mp-who{display:none!important}'+
  '#mp-bar .mp-b.sm.mp-hide{display:none!important}'+
  '#mp-bar #xa-dd{order:1!important;flex:none!important;margin-inline-start:0!important}'+
  '#mp-bar .xm-nm{order:2!important;flex:none!important;font-size:12.5px!important;font-weight:800!important;color:#0f5f75!important;max-width:30vw!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;align-self:center!important}'+
  '#mp-bar img.xt-lg,#mp-bar .xt-lg{order:3!important;flex:none!important;margin-inline-start:auto!important}'+
  '#mp-bar .xt-bell{order:4!important;flex:none!important}'+
  '#mp-bar .mp-langbtn{order:5!important;flex:none!important}'+
  '#mp-bar .mp-b.out{order:6!important;flex:none!important}'+
  '#mp-bar .xl-brand{order:9!important;flex:0 0 100%!important;width:100%!important;text-align:center!important;font-size:11.5px!important;margin:0!important;padding:0 0 2px!important;line-height:1.5!important}'+
 '}';
 document.head.appendChild(st);
 var last='';
 function nm(){
  var s='';
  try{var k=Object.keys(localStorage).filter(function(x){return /auth-token|sb-.*-auth/.test(x)});
   k.forEach(function(x){if(s)return;var v=JSON.parse(localStorage.getItem(x)||'null');var u=v&&(v.user||v);if(u&&u.user_metadata&&u.user_metadata.full_name)s=u.user_metadata.full_name;else if(u&&u.email)s=u.email.split('@')[0]})}catch(e){}
  if(!s){try{if(window.__attUser)s=window.__attUser()||''}catch(e){}}
  if(!s){var w=document.querySelector('#mp-bar .mp-who b');s=w?(w.textContent||'').trim():''}
  return s;
 }
 function apply(){
  var b=document.getElementById('xa-dd');if(!b)return;
  var n=nm();
  if(n&&n!==last){last=n;b.setAttribute('data-xmn',n)}
  if(!n&&!b.getAttribute('data-xmn'))b.setAttribute('data-xmn','');
  if(!document.getElementById('xm-nmcss')){var s2=document.createElement('style');s2.id='xm-nmcss';
   s2.textContent='@media (max-width:760px),(pointer:coarse){#xa-dd[data-xmn]:not([data-xmn=""])::after{content:" · " attr(data-xmn);font-size:12px;font-weight:700;opacity:.92}}';
   document.head.appendChild(s2)}
 }
 setInterval(function(){try{apply()}catch(e){}},1500);apply();
})();

/* ---------- v8.5-10: touch devices never tilt on hover, no smooth page scroll on press ---------- */
(function(){
 var st=document.createElement('style');st.id='xm-touchsafe';
 st.textContent=
 '@media (hover:none),(pointer:coarse){'+
  ':is(button,[role=button],.att-card,.att-seg,.att-btn,.xt-card,.gt-card,.fin-card,.gc-card,.gt-c,.set-card,.xt-rq,.xt-kpi,.att-stat>div,.att-trow,.att-sumbar):hover{transform:none!important}'+
  ':is(button,[role=button],.att-card,.att-seg,.att-btn,.xt-card,.gt-card,.fin-card,.gc-card,.gt-c,.set-card,.xt-rq,.xt-kpi,.att-stat>div,.att-trow,.att-sumbar):hover :is(svg,.gi,.task-ic,.set-ic,.set-chev,.chev){transform:none!important}'+
  '#mp-bar button:hover{transform:none!important}'+
  '#mp-bar button:hover :is(svg,.gi){transform:none!important}'+
  '.btt:hover .gi,.att-btn.task-row:hover .task-ic,.set-card:hover .set-ic{transform:none!important}'+
 '}'+
 'html{scroll-behavior:auto!important}'+
 'body,#root,main,section{transform:none!important}';
 document.head.appendChild(st);
 try{
  var orig=window.scrollTo;
  if(!orig.__xmquiet){
   var w=function(a,b){
    try{if(a&&typeof a==='object'&&(a.behavior==='smooth')){a=Object.assign({},a);a.behavior='instant'}}catch(e){}
    return orig.call(window,a,b);
   };
   w.__xmquiet=1;window.scrollTo=w;
  }
 }catch(e){}
})();

/* ---------- v8.5-11: only the element under the pointer moves; tiles/cards never grow or shift on hover ---------- */
(function(){
 var st=document.createElement('style');st.id='xm-nocontainer';
 st.textContent=
 ':is(.att-seg,.att-btn,.att-trow,.att-sumbar,.btt,.task-row,.att-stat>div,#mp-bar button,#mp-psheet button):hover{transform:none!important;translate:none!important}'+
 ':is(.att-seg,.att-btn,.xt-card,.gt-card,.att-card,.xt-rq,.fin-card,.gc-card,.gt-c,.set-card,.xt-kpi,.att-stat>div,.att-trow,.att-sumbar,.btt,.task-row,#mp-bar button,#mp-psheet button):active{transform:none!important;translate:none!important}'+
 ':is(.att-seg,.att-btn,.xt-card,.gt-card,.att-card,.xt-rq,.fin-card,.gc-card,.gt-c,.set-card,.xt-kpi,.att-stat>div,.att-trow,.att-sumbar,.btt,.task-row):focus,:is(.att-seg,.att-btn,.att-card,.gt-card):focus-visible{transform:none!important}';
 document.head.appendChild(st);
})();

/* ---------- v8.5-12: containers never respond; only the icon reacts. header facility line full width on any device ---------- */
(function(){
 var SEL='.att-seg,.att-btn,.xt-card,.gt-card,.att-card,.xt-rq,.fin-card,.gc-card,.gt-c,.set-card,.xt-kpi,.att-stat>div,.att-trow,.att-sumbar,.btt,.task-row,#mp-bar button,#mp-psheet button,.att-tabs8 button,.att-datebar button,.xt-chips button,.xt-tabs button';
 var parts=[];
 ['hover','active','focus','focus-visible'].forEach(function(p){
  parts.push(':is('+SEL+'):'+p+'{transform:none!important;filter:none!important;transition:none!important;outline:none!important;-webkit-tap-highlight-color:transparent!important}');
 });
 parts.push(':is('+SEL+'){-webkit-tap-highlight-color:transparent!important}');
 parts.push('html,body{-webkit-tap-highlight-color:transparent!important}');
 parts.push('#mp-bar span.xl-brand{flex:0 0 100%!important;width:100%!important;max-width:none!important;text-align:center!important;margin:0 auto!important;display:block!important}');
 var st=document.createElement('style');st.id='xm-icononly';st.textContent=parts.join('');
 document.head.appendChild(st);
})();

/* ---------- v8.5-23: screensaver — every shape carries the logo, centred in the shape ---------- */
(function(){
 var st=document.createElement('style');st.id='xm-ss-plus';
 st.textContent=
 '#xm-ss .xm-ssb img{display:block!important;position:absolute!important;inset:0!important;margin:auto!important;width:64%!important;height:64%!important;max-width:64%!important;max-height:64%!important;object-fit:contain!important;object-position:center center!important;transform:none!important}'+
 '#xm-ss .xm-ss-mo{background:#fff!important;box-shadow:0 10px 26px rgba(0,0,0,.35),0 0 0 2px rgba(49,172,204,.35)!important}'+
 '#xm-ss .xm-ss-mo img{width:74%!important;height:74%!important;max-width:74%!important;max-height:74%!important;position:absolute!important;inset:0!important;margin:auto!important}'+
 '#xm-ss .xm-ss-mo span{display:none!important}'+
 '#xm-ss .xm-ss-ball img{width:56%!important;height:56%!important;max-width:56%!important;max-height:56%!important}'+
 '#xm-ss .xm-ss-wd img{width:64%!important;height:64%!important;max-width:64%!important;max-height:64%!important;position:absolute!important;inset:0!important;margin:auto!important}';
 document.head.appendChild(st);
})();

/* ---------- v8.5-13: tapping empty background must do nothing (no text selection, no page drag) ---------- */
(function(){
 var st=document.createElement('style');st.id='xm-noselect';
 st.textContent=
 ''+
 '#root,#root *,#mp-bar,#mp-bar *,.att-sec,.att-card,button,[role=button],label,span,div,p,b,small,i{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}'+
 'input,textarea,select,[contenteditable="true"],.xm-sel,.xm-sel *{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}';
 document.head.appendChild(st);
 try{
  document.addEventListener('selectstart',function(e){
   var t=e.target;
   if(t&&t.closest&&t.closest('input,textarea,select,[contenteditable="true"],.xm-sel'))return;
   e.preventDefault();
  },true);
  document.addEventListener('dragstart',function(e){
   var t=e.target;
   if(t&&t.closest&&t.closest('input,textarea,select,[contenteditable="true"],.xm-sel'))return;
   e.preventDefault();
  },true);
 }catch(e){}
})();

/* ---------- v8-5-13: payroll pending items include/exclude + consolidated print footer ---------- */
(function(){
 var LS=window.localStorage;
 function txt(e){return e?String(e.textContent||'').trim():''}
 function sessionName(){
  try{for(var i=0;i<LS.length;i++){var k=LS.key(i);
   if(/^sb-.*-auth-token$/.test(k)){var o=JSON.parse(LS.getItem(k)||'null');
    var u=o&&(o.user||(o.currentSession&&o.currentSession.user));
    if(u&&u.user_metadata&&u.user_metadata.full_name)return u.user_metadata.full_name;
    if(u&&u.email)return u.email}}}
  catch(e){}
  try{if(window.__attUser&&window.__attUser())return window.__attUser()}catch(e){}
  return '';
 }
 /* ---- phone header: right group (account button, holder name, facility) | left group (logo, logout, EN, bell) ---- */
/* ---- payroll: pending items include/exclude panel ---- */
 var EXK='attapp:xm.fexcl';
 function excl(){try{return JSON.parse(LS.getItem(EXK)||'{}')||{}}catch(e){return{}}}
 function setExcl(o){try{LS.setItem(EXK,JSON.stringify(o))}catch(e){}}
 function stores(){var out=[];try{for(var i=0;i<LS.length;i++){var k=LS.key(i);if(!k||k.indexOf('attapp:f.')!==0)continue;
   var ym=k.slice(9);var o=null;try{o=JSON.parse(LS.getItem(k)||'null')}catch(e){}
   if(o&&o.list)out.push({ym:ym,key:k,data:o})}}catch(e){}return out}
 function emps(){try{var e=JSON.parse(LS.getItem('attapp:emp.v2')||'null');var m={};(e&&e.list||[]).forEach(function(x){m[x.id]=x.name});return m}catch(e){return{}}}
 function kindLbl(k){return {ded:'خصم',allow:'بدل',bonus:'مكافأة',ot:'إضافي'}[k]||k}
 function curYM(){var m=document.body.innerText.match(/20\d\d-\d\d/);return m?m[0]:''}
 function num(v){return +(String(v==null?'':v).replace(/[^\d.-]/g,''))||0}
 function refresh(){
  try{var segs=[...document.querySelectorAll('.att-tabs8 .att-seg')];
   var home=segs.find(function(s){return /الرئيسية|Home/.test(s.textContent)});
   var pay=segs.find(function(s){return /الرواتب|Payroll/.test(s.textContent)});
   if(home&&pay){home.click();setTimeout(function(){pay.click()},120);return}}
  catch(e){}
 }
 function includeItem(st,it){
  var ym=curYM();if(!ym)return;
  var dst=stores().find(function(s){return s.ym===ym});
  var dstData=dst?dst.data:(function(){var d={next:1,list:[]};try{LS.setItem('attapp:f.'+ym,JSON.stringify(d))}catch(e){}return d})();
  var nid=dstData.next||1;
  /* remove from source store */
  if(st.ym!==ym){
   st.data.list=st.data.list.filter(function(x){return x.id!==it.id});
   try{LS.setItem(st.key,JSON.stringify(st.data))}catch(e){}
  }
  var rec={id:nid,emp:it.emp,c:it.c,kind:it.kind,sub:it.sub||'',amt:String(it.amt),date:'',why:it.why||'',st:'a'};
  if(it.qty!=null)rec.qty=it.qty;if(it.rate!=null)rec.rate=it.rate;
  var list=dstData.list.slice();
  if(st.ym===ym){list=list.map(function(x){return x.id===it.id?Object.assign({},x,{st:'a',applied:ym}):x})}
  else{list.push(rec);dstData.next=nid+1}
  dstData.list=list;
  try{LS.setItem('attapp:f.'+ym,JSON.stringify(dstData))}catch(e){}
  refresh();
 }
 function buildPanel(){
  var ym=curYM();if(!ym)return null;
  var all=[];stores().forEach(function(s){(s.data.list||[]).forEach(function(it){
   if(it.st!=='p')return;if(num(it.amt)<=0)return;
   var ex=excl();if(ex[ym+':'+s.ym+':'+it.id])return;
   all.push({st:s,it:it})})});
  if(!all.length)return null;
  var names=emps();
  var box=document.createElement('div');box.className='att-card xm-fp';box.id='xm-fpend';box.dir='rtl';
  var h=document.createElement('div');h.className='set-head';h.textContent='بنود مالية بانتظار الشهر '+ym;
  box.appendChild(h);
  var note=document.createElement('div');note.className='xm-qc-s';note.textContent='اختر لكل بند: يتحسب في هذا الشهر، أو يستبعد ويفضل معلقًا لشهر آخر.';
  box.appendChild(note);
  all.forEach(function(o){
   var row=document.createElement('div');row.className='xm-fp-r';
   var inf=document.createElement('div');inf.className='xm-fp-i';
   var nm=names[o.it.emp]||('#'+o.it.emp);
   inf.textContent=nm+' · '+kindLbl(o.it.kind)+' '+num(o.it.amt).toLocaleString('en-US')+(o.it.why?' · '+o.it.why:'')+(o.st.ym!==ym?' ('+o.st.ym+')':'');
   var inc=document.createElement('button');inc.type='button';inc.className='xm-qc-chip';inc.textContent='تحسب هذا الشهر';
   inc.onclick=function(){includeItem(o.st,o.it)};
   var exc=document.createElement('button');exc.type='button';exc.className='xm-qc-chip';exc.textContent='استبعاد';
   exc.onclick=function(){var e=excl();e[ym+':'+o.st.ym+':'+o.it.id]=1;setExcl(e);row.remove();if(!box.querySelector('.xm-fp-r'))box.remove()};
   var acts=document.createElement('div');acts.className='xm-fp-a';acts.appendChild(inc);acts.appendChild(exc);
   row.appendChild(inf);row.appendChild(acts);box.appendChild(row);
  });
  return box;
 }
 function placePanel(){
  if(innerWidth>700){/* phone: same panel is useful too */}
  var payBtn=[...document.querySelectorAll('#root button')].find(function(b){return /عرض قسيمة الراتب|Pay slip/.test(b.textContent)});
  if(!payBtn)return;
  var card=payBtn.closest('.att-card');if(!card)return;
  var p=document.getElementById('xm-fpend');
  var fresh=buildPanel();
  if(!fresh){if(p)p.remove();return}
  var sig=(fresh.textContent||'').length+'|'+(fresh.querySelectorAll('.xm-fp-r').length);
  if(p){if(p.__sig===sig)return;p.__sig=sig;p.replaceWith(fresh);return}
  fresh.__sig=sig;
  card.parentNode.insertBefore(fresh,card);
 }
 /* ---- consolidated pay sheet footer: facility+owner (left), issuer (right) ---- */
 function placeFooter(){
  var slips=[...document.querySelectorAll('div.att-slip')];
  var sheet=slips.find(function(s){return /شيت القبض المجمع|Consolidated pay sheet/.test(s.textContent)});
  if(!sheet)return;
  if(sheet.querySelector('.xm-sf'))return;
  var cfg=null;try{cfg=JSON.parse(LS.getItem('attapp:cfg.v2'))}catch(e){}
  var fac=(cfg&&cfg.org)||'';
  if(!fac&&cfg&&cfg.clinics&&cfg.clinics.length)fac=cfg.clinics.filter(function(c){return c.active!==false}).map(function(c){return c.name}).join(' · ');
  if(!fac)fac=txt(sheet.querySelector('.att-row strong'))||'';
  var nm=sessionName();
  var issuer=nm||'';
  var owner=nm||'';
  var f=document.createElement('div');f.className='xm-sf';f.dir='ltr';
  var L=document.createElement('div');L.className='xm-sf-l';
  var f1=document.createElement('b');f1.textContent=fac;L.appendChild(f1);
  if(owner){var f2=document.createElement('span');f2.textContent=owner;L.appendChild(f2)}
  var R2=document.createElement('div');R2.className='xm-sf-r';
  var t1=document.createElement('small');t1.textContent='أصدره / Issued by';R2.appendChild(t1);
  var t2=document.createElement('b');t2.textContent=issuer||'—';R2.appendChild(t2);
  f.appendChild(L);f.appendChild(R2);
  sheet.appendChild(f);
 }
 setInterval(function(){try{placePanel();placeFooter()}catch(e){}},1500);
 var st=document.createElement('style');st.id='xm-pay-css';
 st.textContent=
 '.xm-fp{display:flex;flex-direction:column;gap:8px}'+
 '.xm-fp-r{display:flex;align-items:center;gap:8px;justify-content:space-between;border-top:1px dashed #d5e4ea;padding-top:8px;flex-wrap:wrap}'+
 '.xm-fp-i{font-size:14px;font-weight:700;color:#1e5668;flex:1 1 60%;min-width:0}'+
 '.xm-fp-a{display:flex;gap:6px}'+
 '.xm-sf{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;border-top:2px solid #31accc;margin-top:14px;padding-top:10px}'+
 '.xm-sf-l{display:flex;flex-direction:column;text-align:left;gap:2px}.xm-sf-l b{font-size:15px;color:#1e5668}.xm-sf-l span{font-size:12.5px;color:#4a6572}'+
 '.xm-sf-r{display:flex;flex-direction:column;text-align:right;gap:2px}.xm-sf-r small{font-size:12px;color:#4a6572}.xm-sf-r b{font-size:14px;color:#1e5668}'+
 '@media print{.xm-sf{break-inside:avoid}}'+
 '';
 document.head.appendChild(st);
})();

/* ---------- v8.5-20: header one line at every width (left group + right group) ---------- */
(function(){
 var st=document.createElement('style');st.id='xm-hdr15';
 st.textContent=
 '#mp-bar{display:flex!important;flex-wrap:nowrap!important;flex-direction:row!important;direction:ltr!important;align-items:center!important;justify-content:flex-start!important;column-gap:6px!important;row-gap:0!important;overflow:hidden!important;padding-block:4px!important}'+
 '#mp-bar .mp-bar-r{display:contents!important}'+
 '#mp-bar .mp-who{display:none!important}'+
 '#mp-bar .mp-b.sm.mp-hide{display:none!important}'+
 '#mp-bar .xl-brand{display:none!important;max-width:100%!important;overflow:hidden!important}'+
 '#mp-bar img.xt-lg,#mp-bar .xt-lg{order:1!important;flex:none!important;margin:0!important;margin-inline-start:0!important}'+
 '#mp-bar .mp-b.out{order:2!important;flex:none!important;width:30px!important;min-width:30px!important;height:30px!important;padding:0!important}'+
 '#mp-bar .mp-langbtn{order:3!important;flex:none!important;width:32px!important;min-width:32px!important;max-width:32px!important;height:32px!important;padding:0!important;padding-inline:0!important;margin:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;line-height:1!important;letter-spacing:0!important;text-indent:0!important;text-align:center!important;font-size:11.2px!important;box-sizing:border-box!important;overflow:visible!important;white-space:nowrap!important}'+
 '#mp-bar .xt-bell{order:4!important;flex:none!important;width:30px!important;min-width:30px!important;height:30px!important;padding:0!important}'+
 '#mp-bar #xa-dd{order:9!important;flex:none!important;direction:rtl!important;margin-left:auto!important;margin-inline-start:auto!important;margin-right:0!important;margin-inline-end:0!important;max-width:calc(100% - 152px)!important;white-space:nowrap!important;overflow:hidden!important;font-size:12px!important;padding:4px 8px!important;min-height:32px!important;height:32px!important;gap:4px!important;box-sizing:border-box!important}'+
 '#xa-dd[data-xmf]:not([data-xmf=""])::after{content:" \u00b7 " attr(data-xmf)!important;font-size:12px!important;font-weight:700!important;opacity:.92!important}'+
 '@media (max-width:520px){'+
  '#mp-bar #xa-dd{flex-wrap:wrap!important;align-items:center!important;justify-content:center!important;height:auto!important;min-height:40px!important;max-width:124px!important;padding:3px 7px!important;font-size:11.5px!important;gap:0 4px!important;line-height:1.2!important}'+
  '#xa-dd[data-xmf]:not([data-xmf=""])::after{content:attr(data-xmf)!important;flex:0 0 100%!important;display:block!important;width:100%!important;text-align:center!important;font-size:9.5px!important;font-weight:600!important;opacity:.85!important;line-height:1.15!important;margin-top:1px!important;overflow:hidden!important;text-overflow:ellipsis!important}'+
 '}'+
 '@media (min-width:761px){'+
  '#mp-bar{column-gap:10px!important;padding-block:6px!important}'+
  '#mp-bar img.xt-lg,#mp-bar .xt-lg{height:38px!important}'+
  '#mp-bar .mp-b.out,#mp-bar .xt-bell{width:36px!important;min-width:36px!important;height:36px!important}'+
  '#mp-bar .mp-langbtn{width:40px!important;min-width:40px!important;max-width:40px!important;height:36px!important;font-size:12.5px!important}'+
  '#mp-bar #xa-dd{font-size:14px!important}'+
  '#xa-dd[data-xmf]:not([data-xmf=""])::after{font-size:13px!important}'+
 '}';
 document.head.appendChild(st);
 function cut(s,n){s=String(s||'').trim();return s.length>n?s.slice(0,n-1)+'\u2026':s}
 function apply(){
  var bar=document.getElementById('mp-bar');if(!bar)return;
  var dd=document.getElementById('xa-dd');if(!dd)return;
  try{dd.style.setProperty('margin-right','0','important');dd.style.setProperty('margin-inline-end','0','important');dd.style.setProperty('margin-left','auto','important');}catch(e){}
  var nm=dd.getAttribute('data-xmn')||'';
  var brs=bar.querySelectorAll('.xl-brand');
  for(var i=0;i<brs.length;i++){try{brs[i].style.setProperty('display','none','important')}catch(e){}}
  var br=brs[0];
  var fac=br?(br.textContent||'').split('\u00b7')[0].trim():'';
  var t=cut(nm,innerWidth>=420?16:13)+(fac?' · '+cut(fac,14):'');
  if(dd.getAttribute('data-xmf')!==t)dd.setAttribute('data-xmf',t);
 }
 setInterval(function(){try{apply()}catch(e){}},1500);apply();
 setTimeout(apply,300);setTimeout(apply,1200);setTimeout(apply,3000);
})();


/* v9-0-91-w: the card that wraps the pinned header must never lift on hover (a transform on
   an ancestor reparents the fixed banner, which drops the strip and opens a white gap) */
(function(){try{
 function tag(){var bn=document.querySelector('.att-banner');if(!bn)return;var e=bn.parentElement;
  while(e&&e!==document.documentElement){try{if(e.classList&&!e.classList.contains('mp-nohov'))e.classList.add('mp-nohov')}catch(x){}e=e.parentElement}}
 tag();setInterval(tag,800);
}catch(e){}})();

/* v9-0-91-w: back to top (app-wide) */
(function(){
 try{
  if(document.getElementById('mp-totop'))return;
  var st=document.createElement('style');st.id='mp-totop-css';
  st.textContent='#mp-totop{position:fixed!important;right:14px!important;bottom:96px!important;z-index:2147482999!important;width:46px;height:46px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;background:#fff;color:#2892af;box-shadow:0 8px 20px rgba(30,86,104,.22),0 2px 6px rgba(30,86,104,.12);opacity:0;pointer-events:none;transform:translateY(10px);transition:opacity .28s ease,transform .28s ease;cursor:pointer}'
   +'#mp-totop.on{opacity:1;pointer-events:auto;transform:none!important}'
   +'#mp-totop svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
   +'@media (prefers-reduced-motion:reduce){#mp-totop{transition:none}}';
  document.head.appendChild(st);
  var b=document.createElement('button');b.type='button';b.id='mp-totop';
  b.setAttribute('aria-label','\u0627\u0644\u0639\u0648\u062f\u0629 \u0644\u0623\u0639\u0644\u0649 \u0627\u0644\u0635\u0641\u062d\u0629');
  b.title='\u0627\u0644\u0639\u0648\u062f\u0629 \u0644\u0623\u0639\u0644\u0649 \u0627\u0644\u0635\u0641\u062d\u0629';
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V6"></path><path d="M5.5 12.5 12 6l6.5 6.5"></path></svg>';
  document.body.appendChild(b);
  function scr(){var ov=document.getElementById('mp-ov');if(ov&&ov.scrollHeight>ov.clientHeight+40)return ov;return document.scrollingElement||document.documentElement}
  function tick(){var e=scr();if(!e)return;var range=e.scrollHeight-e.clientHeight;var on=range>160&&e.scrollTop>range/2;if(on!==b.__on){b.__on=on;if(on)b.classList.add('on');else b.classList.remove('on')}}
  b.onclick=function(){var e=scr();try{e.scrollTo({top:0,behavior:'smooth'})}catch(x){e.scrollTop=0}};
  document.addEventListener('scroll',tick,{passive:true,capture:true});
  window.addEventListener('resize',tick,{passive:true});
  setInterval(tick,700);tick();
 }catch(e){}
})();
/* ---------- v8.5-19: build tag + overlay guard + wheel fallback + ?dbg=1 ---------- */
(function(){
 var BUILD='v9-0-91-w';
/* ترحيل بنود مالية قديمة: موقوف لحد ما يبقى له سطر ظاهر في إعدادات المالية (طلب المراجع). */
 function tag(){
  try{
   var s=document.createElement('style');s.id='xm-ver-css';
   s.textContent='#xm-ver{position:fixed;left:6px;bottom:6px;z-index:2147483000;font:10px/1.2 Alexandria,sans-serif;color:#0f5f75;background:rgba(255,255,255,.72);border:1px solid rgba(49,172,204,.35);border-radius:8px;padding:1px 5px;pointer-events:none;opacity:.85}'+
   '#root{overflow-x:clip!important}';
   document.head.appendChild(s);
   if(!document.getElementById('xm-ver')){
    var d=document.createElement('div');d.id='xm-ver';d.textContent=BUILD;document.body.appendChild(d);
   }
  }catch(e){}
 }
 if(document.body)tag();else addEventListener('DOMContentLoaded',tag);
 function fixOverlay(){
  try{
   var el=document.getElementById('xm-ss');
   if(el){
    var op=parseFloat(getComputedStyle(el).opacity||'0');
    if(op<0.05)el.style.setProperty('pointer-events','none','important');
    else el.style.removeProperty('pointer-events');
   }
   var lk=document.getElementById('mp-lock');
   if(lk){
    var ls=getComputedStyle(lk);
    if(ls.visibility!=='hidden'&&ls.display!=='none'&&parseFloat(ls.opacity||'1')>=0.05)lk.style.removeProperty('pointer-events');
   }
   document.querySelectorAll('body > div, body > section').forEach(function(e){
    var s=getComputedStyle(e);
    if(s.position!=='fixed')return;
    var r=e.getBoundingClientRect();
    if(r.width<innerWidth*0.9||r.height<innerHeight*0.9)return;
    if(e.id==='xm-ss'||e.id==='root'||e.id==='mp-gate'||e.id==='xm-dbg'||e.id==='xm-ver'||e.id==='mp-lock')return;
    if(e.classList&&e.classList.contains('xs-ov'))return;
    var o=parseFloat(s.opacity||'1');
    if(o<0.05||s.visibility==='hidden')e.style.setProperty('pointer-events','none','important');
   });
  }catch(e){}
 }
 setInterval(function(){
  try{
   var d=document.documentElement,b=document.body;
   var OVOPEN=!!document.querySelector('#mp-ov:not([hidden]),#mp-cl:not([hidden]),#mp-cp:not([hidden]),#mp-gate:not([hidden])');
   if(OVOPEN)return;
   var need=(d.scrollHeight-innerHeight)>4;
   var ds=getComputedStyle(d),bs=getComputedStyle(b);
   if(need&&/hidden|clip/.test(ds.overflowY))d.style.setProperty('overflow-y','auto','important');
   if(need&&/hidden|clip/.test(bs.overflowY))b.style.setProperty('overflow-y','auto','important');
  }catch(e){}
 },1200);
 setInterval(fixOverlay,900);setTimeout(fixOverlay,800);setTimeout(fixOverlay,2500);
 var WN=0,WLAST='-',MISS=0;
 addEventListener('wheel',function(e){
  if(e.ctrlKey)return;
  try{if(e.target&&e.target.closest&&e.target.closest('#mp-ov'))return}catch(x){}
  var dd=e.deltaY*(e.deltaMode===1?16:(e.deltaMode===2?innerHeight:1));
  if(!dd)return;
  WN++;
  var y0=window.scrollY;
  WLAST='dy='+Math.round(dd)+' y0='+Math.round(y0)+' miss='+MISS;
  if(MISS>=2){
   e.preventDefault();
   window.scrollBy(0,dd);
   return;
  }
  setTimeout(function(){
   if(Math.abs(window.scrollY-y0)<2)MISS++;else MISS=0;
  },260);
 },{passive:false,capture:true});
 if(!/[?&]dbg=1/.test(location.search))return;
 var d=document.createElement('div');d.id='xm-dbg';
 d.style.cssText='position:fixed;left:6px;top:6px;z-index:2147483600;background:rgba(0,0,0,.86);color:#fff;font:12px/1.45 monospace;padding:8px;border-radius:8px;max-width:96vw;white-space:pre-wrap;direction:ltr;pointer-events:none';
 document.body.appendChild(d);
 var tn=0,mn=0,pn=0,lastT='-';
 ['touchstart','touchmove','pointerdown'].forEach(function(n){addEventListener(n,function(e){if(n==='touchstart')tn++;else if(n==='touchmove')mn++;else pn++;lastT=n+':'+Math.round(e.clientX||0)+','+Math.round(e.clientY||0)},{passive:true,capture:true})});
 function line(){
  var out=['BUILD '+BUILD];
  out.push('vw='+innerWidth+'x'+innerHeight+' scrollY='+Math.round(scrollY)+' docH='+document.documentElement.scrollHeight);
  out.push('touch/pointer = '+tn+'/'+mn+'/'+pn+' last='+lastT);
  out.push('wheel ticks='+WN+' last='+WLAST);
  var cx=Math.round(innerWidth/2),cy=Math.round(innerHeight/2);
  var hit=document.elementFromPoint(cx,cy);
  if(hit){var hs=getComputedStyle(hit);out.push('center: '+hit.tagName+'.'+String(hit.className||'').slice(0,24)+' ta='+hs.touchAction+' pe='+hs.pointerEvents)}
  var fixed=[];
  document.querySelectorAll('body *').forEach(function(e){
   var s=getComputedStyle(e);if(s.position!=='fixed')return;
   var r=e.getBoundingClientRect();if(r.width<innerWidth*0.85||r.height<innerHeight*0.85)return;
   fixed.push((e.id||String(e.className||'').slice(0,14)||e.tagName)+' op='+s.opacity+' pe='+s.pointerEvents+' ov='+s.overflowY+' z='+s.zIndex);
  });
  out.push('fixed fullscreen ('+fixed.length+'):');
  out.push(fixed.slice(0,4).join(' | ')||'-');
  d.textContent=out.join('\n');
 }
 setInterval(line,600);line();
})();

/* ---------- v8.5-24: 3D cards + 3D header logo, reliable scroll (keys + edge drag) ---------- */
(function(){
 var st=document.createElement('style');st.id='xm-3d24';
 st.textContent=
 '#xm-ss{perspective:1100px!important}'+
 '@keyframes xmss3d{0%{rotate:y -19deg}50%{rotate:y 19deg}100%{rotate:y -19deg}}'+
 '#xm-ss .xm-ssb{transform-style:preserve-3d!important;background-image:linear-gradient(155deg,rgba(255,255,255,.62) 0%,rgba(255,255,255,.18) 32%,rgba(255,255,255,0) 52%,rgba(0,0,0,.17) 100%)!important;box-shadow:0 22px 38px rgba(0,0,0,.45),0 8px 14px rgba(0,0,0,.28),inset 0 2px 0 rgba(255,255,255,.7),inset 0 -8px 16px rgba(0,0,0,.16)!important;animation:xmss3d 7.5s ease-in-out infinite}'+
 '#xm-ss .xm-ssb:nth-child(3n){animation-duration:9.5s}'+
 '#xm-ss .xm-ssb:nth-child(3n+1){animation-duration:8.2s;animation-delay:-2.4s}'+
 '#xm-ss .xm-ssb:nth-child(4n+2){animation-duration:10.5s;animation-delay:-4s}'+
 '#xm-ss.xm-ss-word .xm-ssb{animation:none!important;rotate:none!important}'+
 '@keyframes xmbl3d{0%,100%{transform:perspective(150px) rotateY(-30deg) rotateX(11deg)}50%{transform:perspective(150px) rotateY(30deg) rotateX(-11deg)}}'+
 '.att-banner img.xt-bl{transform-style:preserve-3d!important;transform-origin:50% 50%!important;rotate:none!important;animation:xmbl3d 5.6s ease-in-out infinite!important;filter:drop-shadow(0 3px 4px rgba(0,0,0,.38))}'+
 '#xm-ss .xm-ss-ball{background-image:radial-gradient(circle at 32% 26%,rgba(255,255,255,.85) 0%,rgba(255,255,255,.34) 22%,rgba(255,255,255,0) 47%,rgba(0,0,0,.22) 100%)!important;box-shadow:0 22px 38px rgba(0,0,0,.45),0 8px 14px rgba(0,0,0,.28),inset 0 -10px 18px rgba(0,0,0,.22),inset 0 6px 12px rgba(255,255,255,.55)!important}'+
 '#xm-ss .xm-ss-tile{background-image:linear-gradient(160deg,rgba(255,255,255,.95) 0%,rgba(255,255,255,0) 36%,rgba(0,0,0,.05) 64%,rgba(0,0,0,.17) 100%)!important;box-shadow:0 22px 38px rgba(0,0,0,.45),0 8px 14px rgba(0,0,0,.26),inset 0 2px 0 rgba(255,255,255,.95),inset 0 -10px 16px rgba(0,0,0,.15),inset 0 0 0 1px rgba(20,60,75,.12)!important}'+
 '@media (prefers-reduced-motion:reduce){#xm-ss .xm-ssb{animation:none!important}#mp-bar img.xt-lg,.att-banner img.xt-bl{animation:none!important;rotate:none}}';
 document.head.appendChild(st);

 function SC(){return document.scrollingElement||document.documentElement}
 function maxY(){var d=SC();return Math.max(0,d.scrollHeight-d.clientHeight)}
 function goTo(t){var d=SC();t=Math.max(0,Math.min(maxY(),t));try{d.scrollTop=t}catch(e){}try{window.scrollTo(0,t)}catch(e){}}
 function typing(el){if(!el)return false;var t=(el.tagName||'').toLowerCase();return t==='input'||t==='textarea'||t==='select'||el.isContentEditable}
 addEventListener('keydown',function(e){
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(typing(e.target))return;
  if(document.getElementById('xm-ss'))return;
  var step=Math.max(120,Math.round(innerHeight*.86)),k=e.key,done=true;
  if(k==='PageDown')goTo(SC().scrollTop+step);
  else if(k==='PageUp')goTo(SC().scrollTop-step);
  else if(k==='Home')goTo(0);
  else if(k==='End')goTo(maxY());
  else if(k===' '||k==='Spacebar')goTo(SC().scrollTop+(e.shiftKey?-step:step));
  else if(k==='ArrowDown')goTo(SC().scrollTop+60);
  else if(k==='ArrowUp')goTo(SC().scrollTop-60);
  else done=false;
  if(done)e.preventDefault();
 },true);
 var DRAG=null;
 addEventListener('pointerdown',function(e){
  if(e.pointerType&&e.pointerType!=='mouse')return;
  if(e.button!==0)return;
  if(e.clientX<innerWidth-18)return;
  if(maxY()<=0)return;
  var d=SC();
  DRAG={y:e.clientY,top:d.scrollTop,k:d.scrollHeight/Math.max(1,innerHeight)};
  try{e.preventDefault()}catch(x){}
 },true);
 addEventListener('pointermove',function(e){
  if(!DRAG)return;var dy=e.clientY-DRAG.y;if(!dy)return;
  goTo(DRAG.top+dy*DRAG.k);
  try{e.preventDefault()}catch(x){}
 },true);
 addEventListener('pointerup',function(){DRAG=null},true);
 addEventListener('pointercancel',function(){DRAG=null},true);
 setInterval(function(){
  try{
   var OVOPEN=!!document.querySelector('#mp-ov:not([hidden]),#mp-cl:not([hidden]),#mp-cp:not([hidden]),#mp-gate:not([hidden])');
   if(OVOPEN)return;
   var r=document.getElementById('root');
   if(r&&getComputedStyle(r).overflowY==='clip')r.style.setProperty('overflow-y','visible','important');
   var de=document.documentElement;
   if(de.scrollHeight>innerHeight+4&&/hidden|clip/.test(getComputedStyle(de).overflowY))de.style.setProperty('overflow-y','auto','important');
  }catch(e){}
 },1500);
})();

/* ---------- v8.5-26: every screensaver card variant gets the same 3D lighting ---------- */
(function(){
 var st=document.createElement('style');st.id='xm-3d26';
 st.textContent=
 /* MO white plates: same rounded corners, sheen, depth shading and ring as the tiles */
 '#xm-ss .xm-ss-mo{border-radius:22%!important;overflow:hidden!important;background-color:#fff!important;'+
 'background-image:linear-gradient(158deg,rgba(255,255,255,1) 0%,rgba(255,255,255,.62) 22%,rgba(255,255,255,0) 46%,rgba(0,0,0,.09) 72%,rgba(0,0,0,.26) 100%)!important;'+
 'box-shadow:0 22px 38px rgba(0,0,0,.45),0 8px 14px rgba(0,0,0,.28),inset 0 2px 0 rgba(255,255,255,.95),inset 0 -10px 18px rgba(0,0,0,.20),inset 0 0 0 1px rgba(20,60,75,.10)!important}'+
 /* word dots: same lighting and depth shading (no tilt, the word shape must stay readable) */
 '#xm-ss .xm-ss-wd{background-image:linear-gradient(155deg,rgba(255,255,255,.75) 0%,rgba(255,255,255,.22) 34%,rgba(0,0,0,.06) 66%,rgba(0,0,0,.20) 100%)!important;'+
 'box-shadow:0 6px 14px rgba(0,0,0,.40),inset 0 1px 0 rgba(255,255,255,.85),inset 0 -4px 8px rgba(0,0,0,.18)!important}'+
 '@media (prefers-reduced-motion:reduce){#xm-ss .xm-ss-mo{border-radius:22%!important}}';
 document.head.appendChild(st);
})();

/* ---------- v8.5-28: nav icons straight at rest + small icon-only motion; 3D announcements frame ---------- */
(function(){
 var st=document.createElement('style');st.id='xm-nav28';
 st.textContent=
 /* nav bar: icons rest perfectly straight; the old static -10deg hover tilt is cancelled */
 '.att-tabs8 .att-seg .gi,.att-tabs8 .att-seg svg{transform:none!important;transform-origin:50% 50%!important;transform-box:fill-box;scale:1;rotate:0deg}'+
 '.att-tabs8 .att-seg:not(:disabled):hover .gi,.att-tabs8 .att-seg:not(:disabled):hover svg{transform:none!important}'+
 /* small, soft motion on the ICON only, while hovering with a mouse */
 '@keyframes xmnavic{0%,100%{scale:1;rotate:0deg}35%{scale:1.14;rotate:-6deg}65%{scale:1.05;rotate:3deg}}'+
 '@media (hover:hover){.att-tabs8 .att-seg:not(:disabled):hover .gi,.att-tabs8 .att-seg:not(:disabled):hover svg{animation:xmnavic 1.15s ease-in-out infinite!important}}'+
 /* same small motion while a finger is down (touch) - stops the moment the finger lifts */
 '.att-tabs8 .att-seg:not(:disabled):active .gi,.att-tabs8 .att-seg:not(:disabled):active svg{animation:xmnavic .75s ease-in-out infinite!important}'+
 /* the bar, the tiles and their backgrounds never move or react */
 '.att-tabs8,.att-tabs8 .att-seg,.att-tabs8 .att-seg:hover,.att-tabs8 .att-seg:active,.att-tabs8 .att-seg:focus{transform:none!important;translate:none!important;scale:1!important;rotate:0deg!important}'+
 '@media (prefers-reduced-motion:reduce){.att-tabs8 .att-seg:hover .gi,.att-tabs8 .att-seg:hover svg,.att-tabs8 .att-seg:active .gi,.att-tabs8 .att-seg:active svg{animation:none!important;scale:1!important;rotate:0deg!important}}'+
 /* announcements strip: raised, bevelled 3D frame (text and marquee untouched) */
 '.xt-tk{border-color:#f0a92e!important;box-shadow:'+
  'inset 0 1px 0 rgba(255,255,255,1),'+
  'inset 0 -2px 0 rgba(168,104,0,.28),'+
  'inset 0 0 0 2px rgba(253,187,90,.55),'+
  'inset 2px 0 0 rgba(255,255,255,.55),'+
  'inset -2px 0 0 rgba(168,104,0,.10),'+
  '0 1px 0 rgba(255,255,255,.9),'+
  '0 6px 14px rgba(160,100,0,.20),'+
  '0 2px 4px rgba(0,0,0,.08)!important}';
 document.head.appendChild(st);
})();

/* ===== v8-5-28: legal/HR compliance inside each employee file (insured only) + lateness-cap note in Finance ===== */
(function(){
 if(window.__xmLe28)return; window.__xmLe28=1;
 var A=window.__lgAPI||{};
 var lgEmps=A.lgEmps,lgEmp=A.lgEmp,lgGet=A.lgGet,lgSet=A.lgSet,lgSetEmp=A.lgSetEmp,lgT=A.lgT||function(a){return a},lgEsc=A.lgEsc||function(x){return String(x==null?'':x)},lgNum=A.lgNum||function(x){return +x||0},lgMoney=A.lgMoney||function(x){return String(x)},lgEntitle=A.lgEntitle||function(){return{days:0}},lgDayVal=A.lgDayVal||function(){return 0},lgMonth=A.lgMonth||function(){return[]},lgAudit=A.lgAudit||function(){},lgIsTrainee=A.lgIsTrainee||function(){return false},lgPlus3=A.lgPlus3||function(){return''},lgEn=A.lgEn||function(){return false};
 var ST=document.createElement('style');ST.id='xm-le28-style';
 ST.textContent=
 '#xm-legal-emp{max-width:100%;box-sizing:border-box;margin-top:10px}'+
 '#xm-legal-emp .xm-le-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between}'+
 '#xm-legal-emp .xm-le-on{border-color:#31accc!important;color:#1c7f96!important;font-weight:700}'+
 '#xm-legal-emp .xm-le-off{opacity:.9}'+
 '#xm-legal-emp .xm-lg-in{max-width:100%;box-sizing:border-box}'+
 '#xm-legal-emp .xm-le-badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:12px;background:#fdbb5a;color:#5a3d00;font-weight:700}'+
 '#xm-legal-emp .xm-le-badge.warn{background:#ffd7d7;color:#a11}'+
 '.xm-le-capnote{margin:6px 0 2px;padding:8px 10px;border-radius:10px;background:#f3fafc;border:1px solid #cfeaf1;font-size:13px;line-height:1.6;color:#255}'+
 '@media (prefers-reduced-motion:reduce){#xm-legal-emp *{animation:none!important;transition:none!important}}';
 document.head.appendChild(ST);

 function insOn(e){
  var le=(typeof lgEmp==='function')?lgEmp(e.id):{};
  if(le&&le.ins_on!==undefined&&le.ins_on!==null)return !!le.ins_on;
  return !!(le&&le.ins&&String(le.ins).trim());
 }
 function empIdFromCard(card){
  if(!card)return null;
  var t=(card.innerText||'');
  var m=t.match(/#\s*(\d+)/);
  return m?m[1]:null;
 }
 function buildEmpCard(host,id){
  var emps=lgEmps().filter(function(e){return e.status!=='x'});
  var ce=emps.filter(function(e){return String(e.id)===String(id)})[0];
  if(!ce)return null;
  var en=lgEn(), g=lgGet(), le=lgEmp(ce.id)||{}, on=insOn(ce);
  var d=document.createElement('div');
  d.id='xm-legal-emp'; d.className='att-card'; d.dir='rtl'; d.dataset.eid=String(ce.id);
  var h='<div class="xm-le-h"><b>'+lgT('الامتثال القانوني والتأمينات','Legal & social insurance')+'</b>'+
   '<button type="button" class="xm-qc-chip '+(on?'xm-le-on':'xm-le-off')+'" id="xm-le-toggle">'+(on?'✓ '+lgT('مؤمن عليه','Insured'):lgT('غير مؤمن عليه — تفعيل','Not insured — enable'))+'</button></div>';
  if(!on){
   h+='<div class="xm-qc-s">'+lgT('بيانات الامتثال (الرقم القومي، رقم التأمين، نهاية التدريب، أرصدة الإجازات) تظهر هنا بس لو الموظف «مؤمن عليه». فعّلها من الزر فوق.','Compliance data (national ID, insurance no., training end, leave balances) appears here only when the employee is marked insured. Turn it on with the button above.')+'</div>';
   d.innerHTML=h;
   var t0=d.querySelector('#xm-le-toggle');
   if(t0)t0.onclick=function(){var v=insOn(ce)?0:1;lgSetEmp(ce.id,{ins_on:v});lgAudit(lgT(v?'تأمين اجتماعي: تفعيل — ':'تأمين اجتماعي: إيقاف — ',v?'Insurance on: ':'Insurance off: ')+ce.name);render(1)};
   return d;
  }
  h+='<div class="xm-qc-s">'+lgT('أدوات استرشادية وفق قانون العمل 14 لسنة 2025 — ليست بديلًا عن محاسب أو محامٍ.','Indicative tools aligned with Labor Law 14/2025 — not a substitute for an accountant or lawyer.')+'</div>';
  h+='<div class="xm-lg-grid">'+
   '<label>'+lgT('الرقم القومي','National ID')+'<input id="xm-le-nid" class="xm-lg-in" dir="ltr" inputmode="numeric" maxlength="14" value="'+lgEsc(le.nid||'')+'"></label>'+
   '<label>'+lgT('رقم التأمين الاجتماعي','Social insurance no.')+'<input id="xm-le-ins" class="xm-lg-in" dir="ltr" inputmode="numeric" value="'+lgEsc(le.ins||'')+'"></label>'+
   (lgIsTrainee(ce)?'<label>'+lgT('نهاية فترة التدريب (اختياري)','Training end date (optional)')+'<input id="xm-le-prob" class="xm-lg-in" dir="ltr" type="date" value="'+lgEsc(le.prob||'')+'"></label>':'')+
   '<label>'+lgT('تاريخ التعيين','Hire date')+'<input class="xm-lg-in" dir="ltr" value="'+lgEsc(ce.start||lgT('غير مسجل','not set'))+'" disabled></label>'+
  '</div>';
  // training-end alert for this employee
  if(lgIsTrainee(ce)){
   var today=new Date().toLocaleDateString('en-CA'), pr=le.prob||(ce.start?lgPlus3(ce.start):'');
   if(pr){
    var dl=Math.round((new Date(pr+'T00:00:00')-new Date(today+'T00:00:00'))/864e5);
    var bd=(pr<today)?'<span class="xm-le-badge warn">'+lgT('انتهت في','ended')+' <bdi dir="ltr">'+pr+'</bdi></span>'
      :'<span class="xm-le-badge">'+(dl<=7?lgT('تنتهي خلال ','ends in ')+dl+lgT(' يوم',' day(s)'):lgT('تنتهي في','ends')+' <bdi dir="ltr">'+pr+'</bdi>')+'</span>';
    h+='<div class="xm-qc-s">'+lgT('فترة التدريب','Training period')+': '+bd+'</div>';
   }
   h+='<div class="xm-qc-cl"><button type="button" class="xm-qc-chip" id="xm-le-p3">'+lgT('نهاية التدريب = التعيين + 3 أشهر','Training ends = hire + 3 months')+'</button></div>';
  }
  // leave balances for this employee
  var yr=LG_SEL_YM().slice(0,4),recs=[];
  for(var mm=1;mm<=12;mm++){var ym2=yr+'-'+(mm<10?'0':'')+mm;lgMonth(ym2).forEach(function(r){if(String(r.emp)===String(ce.id)&&(r.st==='L'||r.st==='H'))recs.push(r)})}
  var lv=(g.leaves||{}),used={annual:0,casual:0,maternity:0,unpaid:0},hDays=0;
  recs.forEach(function(r){if(r.st==='H'){hDays++;return}
   var t=lv[ce.id+'.'+yr+'.'+r.day+'.'+r.c]||'annual';used[t]=(used[t]||0)+1});
  var ent=lgEntitle(ce),rem=Math.max(0,ent.days-used.annual-used.casual),rest=Math.max(0,hDays-lgNum((g.restUsed||{})[ce.id]));
  h+='<div class="xm-lg-sec"><b>'+lgT('أرصدة الإجازات','Leave balances')+'</b>'+
   '<div class="xm-qc-s">'+lgT('الاستحقاق السنوي','Annual entitlement')+': '+ent.days+' · '+lgT('المتبقي','Remaining')+': <b>'+rem+'</b> · '+lgT('عارضة المستخدمة (من 7)','Casual used (of 7)')+': '+used.casual+' · '+lgT('أمومة مستخدمة (من 120 يوم)','Maternity used (of 120d)')+': '+used.maternity+'</div>'+
   '<div class="xm-qc-s">'+lgT('عمل في العطلات هذا العام','Holiday-work days this year')+': '+hDays+' · '+lgT('رصيد أيام الراحة البديلة','Substitute rest-day balance')+': <b id="xm-le-restn">'+rest+'</b> <button type="button" class="xm-qc-chip" id="xm-le-restm">−</button> <button type="button" class="xm-qc-chip" id="xm-le-restp">+</button> <small>'+lgT('(الأيام المأخوذة)','(days taken)')+'</small></div>';
  if(used.unpaid)h+='<div class="xm-qc-s">⚠️ '+used.unpaid+' '+lgT('يوم بدون أجر — أضف خصمه يدويًا من المالية.','unpaid day(s) — add the deduction manually in Finance.')+'</div>';
  h+='</div>';
  h+='<div class="xm-qc-s">'+lgT('البيانات محفوظة على هذا الجهاز لكل موظف على حدة.','Data is stored on this device, per employee.')+'</div>';
  d.innerHTML=h;
  // wiring
  var tg=d.querySelector('#xm-le-toggle');
  if(tg)tg.onclick=function(){
   var v=insOn(ce)?0:1;
   lgSetEmp(ce.id,{ins_on:v});
   lgAudit(lgT(v?'تأمين اجتماعي: تفعيل — ':'تأمين اجتماعي: إيقاف — ',v?'Insurance on: ':'Insurance off: ')+ce.name);
   render(1);
  };
  function save(){var patch={nid:(d.querySelector('#xm-le-nid')||{}).value||'',ins:(d.querySelector('#xm-le-ins')||{}).value||''};
   patch.nid=patch.nid.trim();patch.ins=patch.ins.trim();
   var pr=d.querySelector('#xm-le-prob');if(pr)patch.prob=pr.value;
   lgSetEmp(ce.id,patch);lgAudit(lgT('بيانات قانونية: تحديث ','Legal data update: ')+ce.name)}
  ['nid','ins','prob'].forEach(function(f){var el=d.querySelector('#xm-le-'+f);if(el)el.onchange=save});
  var p3=d.querySelector('#xm-le-p3');
  if(p3)p3.onclick=function(){if(!ce.start)return;lgSetEmp(ce.id,{prob:lgPlus3(ce.start)});lgAudit(lgT('فترة تجربة +3 أشهر: ','Probation +3mo: ')+ce.name);render(1)};
  function restAdj(k){var gg=lgGet();gg.restUsed=gg.restUsed||{};gg.restUsed[ce.id]=Math.max(0,lgNum(gg.restUsed[ce.id])+k);lgSet(gg);lgAudit(lgT('راحة بديلة مستهلكة: ','Substitute rest used: ')+ce.name+' = '+gg.restUsed[ce.id]);render(1)}
  var rm=d.querySelector('#xm-le-restm'),rp=d.querySelector('#xm-le-restp');
  if(rm)rm.onclick=function(){restAdj(1)};if(rp)rp.onclick=function(){restAdj(-1)};
  return d;
 }
 function LG_SEL_YM(){return new Date().toLocaleDateString('en-CA').slice(0,7)}
 function render(force){
  // 1) employee file compliance card
  var back=document.querySelector('.gc-back');
  var cur=document.getElementById('xm-legal-emp');
  if(!back){if(cur)cur.remove();return}
  var pa=back.nextElementSibling, card=pa?pa.nextElementSibling:null;
  var id=empIdFromCard(card);
  if(!id){if(cur)cur.remove();return}
  if(!force&&cur&&cur.dataset.eid===String(id))return;
  if(cur)cur.remove();
  var nw=buildEmpCard(card,id);
  if(nw&&card&&card.parentNode)card.parentNode.insertBefore(nw,card.nextSibling);
 }
 function capState(){
  var c={};try{c=JSON.parse(localStorage.getItem('attapp:cfg.v2')||'{}')}catch(e){}
  var L=(c.late&&c.late.lcap)||{};
  return {on:L.on!==false,days:(L.days==null||L.days==='')?'5':String(L.days)};
 }
 function capSet(patch){
  var cur=capState(),next=Object.assign({on:cur.on,days:cur.days},patch);
  try{if(window.__setLate)window.__setLate({lcap:{on:next.on,days:String(next.days)}})}catch(e){}
  try{var c=JSON.parse(localStorage.getItem('attapp:cfg.v2')||'{}');c.late=c.late||{};c.late.lcap={on:next.on,days:String(next.days)};localStorage.setItem('attapp:cfg.v2',JSON.stringify(c))}catch(e){}
  lgAudit(lgT('سقف خصم التأخير: ','Lateness cap: ')+(next.on?lgT('مفعّل','on'):lgT('غير مفعّل','off'))+' — '+next.days);
 }
 window.__xmLe28state={runs:0,err:'',emp:0,fin:0};
 setInterval(function(){window.__xmLe28state.runs++;try{render();window.__xmLe28state.emp++}catch(e){window.__xmLe28state.err='render: '+(e&&e.message)}
  },700);
})();

/* ===== v8-5-29: login eye inside field, floating icon lowered (position only), phone top bar spacing ===== */
(function(){
 if(window.__xmUp29)return;window.__xmUp29=1;
 var st=document.createElement('style');st.id='xm-up29';
 st.textContent=
 '#mp-gate .xt-pw{position:relative!important;display:block!important}'+
 '#mp-gate .xt-pw input{padding-right:46px!important}'+
 '#mp-gate .xt-pw .xt-eye{position:absolute!important;top:50%!important;right:8px!important;left:auto!important;width:34px!important;height:34px!important;min-width:0!important;min-height:0!important;max-width:none!important;padding:0!important;margin:0!important;transform:translateY(-50%)!important;background:transparent!important;border:0!important;box-shadow:none!important;color:#5b7683!important;border-radius:9px!important;display:flex!important;align-items:center!important;justify-content:center!important;line-height:1!important;flex:none!important}'+
 '#mp-gate .xt-pw .xt-eye svg{width:19px!important;height:19px!important}'+
 '#mp-gate .xt-pw .xt-eye.on{color:#31accc!important}'+
 'html.xm-login .xt-fl{top:auto!important;bottom:52px!important}'+
 '@media (max-width:520px){html.xm-login .xt-fl{bottom:48px!important}}'+
 '@media (max-width:520px){'+
 '#mp-bar{flex-wrap:wrap!important;row-gap:6px!important;column-gap:8px!important;padding:8px 12px!important;min-height:0!important;height:auto!important}'+
 '#mp-bar img.xt-lg,#mp-bar .xt-lg{order:1!important;height:32px!important;margin:0!important}'+
 '#mp-bar #xa-dd{order:2!important;margin-left:auto!important;margin-inline-start:auto!important;margin-right:0!important;max-width:min(46vw,158px)!important;height:34px!important;min-height:34px!important;padding:0 10px!important;font-size:12.5px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'+
 '#mp-bar #xa-dd::after{content:none!important;display:none!important}'+
 '#mp-bar #xa-dd{flex-wrap:nowrap!important;align-items:center!important;gap:6px!important}'+
 '#mp-bar #xa-dd .xa-me small,#mp-bar #xa-dd small{display:none!important}'+
 '#mp-bar #xa-dd br{display:none!important}'+
 '#mp-bar .xt-bell{order:3!important;width:34px!important;min-width:34px!important;height:34px!important}'+
 '#mp-bar .mp-langbtn{order:4!important;width:38px!important;min-width:38px!important;max-width:38px!important;height:34px!important}'+
 '#mp-bar .mp-b.out{order:5!important;width:34px!important;min-width:34px!important;height:34px!important}'+
 '}';
 document.head.appendChild(st);
 function lg29(){try{var g=document.getElementById('mp-gate');var on=!!(g&&!g.hidden);document.documentElement.classList.toggle('xm-login',on)}catch(e){}}
 setInterval(lg29,600);lg29();
})();

/* ===== v8-5-31 =====
   1) top-bar logo (far left of the turquoise bar): same 3D look as the banner card logo.
      Transform and layout are untouched here — filter only. The bar logo animation
      was removed in v8-5-87 so the top-bar gaps stay fixed.
   2) scroll safety: no visual change. Releases a leaked body scroll lock and normalises
      a clipped/hidden root scroller only when the page really has content to scroll. */
(function(){
 /* ---------- 1) top-bar logo 3D ---------- */
 try{
  if(!window.__xmTb3d31){
   window.__xmTb3d31=1;
   var st=document.createElement('style');st.id='xm-tb3d31';
   st.textContent=
    'html #mp-bar img.xt-lg,html #mp-bar img.xt-lg-in,html .gt-top img.xt-lg{'+
     'filter:'+
      'drop-shadow(0 -1px 0 rgba(255,255,255,.85))'+
      ' drop-shadow(1px 1px 0 #1a7c94)'+
      ' drop-shadow(2px 2px 0 #146b81)'+
      ' drop-shadow(3px 3px 0 #0f5a6d)'+
      ' drop-shadow(4px 4px 0 #0b4a5b)'+
      ' drop-shadow(0 7px 10px rgba(3,38,49,.5))'+
      ' contrast(1.07) saturate(1.12) brightness(1.03)!important;'+
     'will-change:transform,filter}'+
    '@media (prefers-reduced-motion:reduce){html #mp-bar img.xt-lg,html #mp-bar img.xt-lg-in{animation:none!important}}';
   document.head.appendChild(st);
  }
 }catch(e){}

 /* ---------- 2) scroll safety ---------- */
 try{
  if(!window.__xmScroll31){
   window.__xmScroll31=1;
   var HID=/^(hidden|clip)$/;
   function ovOpenState(){
    var ov=document.getElementById('mp-ov');
    if(!ov)return false;
    if(ov.hidden)return false;
    var cs=getComputedStyle(ov);
    if(cs.display==='none'||cs.visibility==='hidden')return false;
    if(parseFloat(cs.opacity||'1')<0.05)return false;
    return true;
   }
   function fixScroll(){
    try{
     var de=document.documentElement,b=document.body,r=document.getElementById('root');
     if(document.querySelector('#mp-ov:not([hidden]),#mp-cl:not([hidden]),#mp-cp:not([hidden]),#mp-gate:not([hidden])'))return;
     /* a) body scroll lock left behind after an overlay closed */
     if(b&&b.style&&b.style.overflow==='hidden'&&!ovOpenState())b.style.overflow='';
     /* b) the page has content to scroll but the document scroller is clipped/hidden.
        Only the document scroller is touched (html); body is never turned into a second
        scroll container, which is what broke scrolling on his devices before. */
     if(de&&de.scrollHeight>window.innerHeight+4&&HID.test(getComputedStyle(de).overflowY))
      de.style.setProperty('overflow-y','auto','important');
     /* c) #root used as the scroller but clipped */
     if(r&&r.scrollHeight>r.clientHeight+4&&HID.test(getComputedStyle(r).overflowY))
      r.style.setProperty('overflow-y','auto','important');
    }catch(e){}
   }
   var t31=null;
   function sched(){clearTimeout(t31);t31=setTimeout(fixScroll,150)}
   window.addEventListener('resize',sched);
   document.addEventListener('click',sched,true);
   document.addEventListener('keydown',sched,true);
   setInterval(fixScroll,1500);
   fixScroll();
  }
 }catch(e){}
})();

/* ---------- 3) visible message when an automatic restore fails ---------- */
(function(){
 try{
  if(window.__mpRestoreErr)return;
  window.__mpRestoreErr=function(err){
   try{
    var ar=(document.documentElement.lang!=='en');
    var d=document.getElementById('xm-rest-err');
    if(!d){d=document.createElement('div');d.id='xm-rest-err';d.setAttribute('role','status');
     d.style.cssText='position:fixed;z-index:2147483060;left:12px;right:12px;bottom:16px;margin:auto;max-width:460px;background:#fff4e5;border:1px solid #f0c98a;color:#6b4d00;border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.8;box-shadow:0 6px 18px rgba(0,0,0,.12);direction:'+(ar?'rtl':'ltr');
     document.body.appendChild(d)}
    d.textContent=(ar?'تعذّر تنزيل بيانات السحابة لهذا الجهاز. افتح «النسخة الاحتياطية لملفاتي» واضغط «تنزيل بيانات النسخة الاحتياطية لهذا الجهاز».':'Could not download this device\'s cloud data. Open "My files backup" and press "Download this device\'s backup data".');
    clearTimeout(d.__t);d.__t=setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},15000);
   }catch(e){}
  };
 }catch(e){}
})();

/* ===== v8-5-32: show/hide eye on every password field that lacked one =====
   Same markup, icon and behaviour as the cloud-login eye (xt-pw / xt-eye).
   No animation, no other change. */
(function(){
 if(window.__xmEye32)return;window.__xmEye32=1;
 var EYE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>';
 var EYEOFF='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/><path d="M4 4l16 16"/></svg>';
 function decor(inp){
  try{
   if(!inp||inp.dataset.xeye32||inp.dataset.xtEye)return;
   if(inp.closest&&inp.closest('#mp-gate'))return;   /* the cloud login already has its own */
   inp.dataset.xeye32='1';
   var w=document.createElement('span');w.className='xt-pw xt-pw2';
   inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
   var b=document.createElement('button');b.type='button';b.className='xt-eye';b.tabIndex=-1;
   b.setAttribute('aria-label','إظهار كلمة المرور');b.innerHTML=EYE;
   b.onclick=function(ev){
    try{ev.preventDefault();ev.stopPropagation()}catch(e){}
    var t=inp.type==='password';
    inp.type=t?'text':'password';
    b.innerHTML=t?EYEOFF:EYE;b.classList.toggle('on',t);
    b.setAttribute('aria-label',t?'إخفاء كلمة المرور':'إظهار كلمة المرور');
    try{inp.focus()}catch(e){}
   };
   w.appendChild(b);
  }catch(e){}
 }
 function scan(){try{[].forEach.call(document.querySelectorAll('input[type=password]'),decor)}catch(e){}}
 var st=document.createElement('style');st.id='xm-eye32';
 st.textContent=
  '.xt-pw.xt-pw2 input{padding-right:14px!important;padding-left:46px!important}'+
  '.xt-pw.xt-pw2 .xt-eye{right:auto!important;left:6px!important}'+
  'html[dir=ltr] .xt-pw.xt-pw2 input{padding-right:46px!important;padding-left:14px!important}'+
  'html[dir=ltr] .xt-pw.xt-pw2 .xt-eye{right:6px!important;left:auto!important}'+
  '.xt-pw.xt-pw2 .xt-eye svg{width:20px;height:20px}';
 document.head.appendChild(st);
 try{var mo=new MutationObserver(function(){scan()});mo.observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
 setInterval(scan,700);scan();
})();

/* ---------- v8-5-40: top-bar exit button = ONE centered arrow + even spacing ---------- */
(function(){
 var ONE='<path d="M4 12h13"></path><polyline points="13 6 19 12 13 18"></polyline>';
 var st=document.createElement('style');st.id='xt-exit-css';
 st.textContent=
  /* item 1: single arrow, centred, no door bracket, label hidden */
  '#mp-bar .mp-b.out{display:inline-flex!important;align-items:center!important;justify-content:center!important;padding:0!important;width:38px!important;min-width:38px!important;height:36px!important}'+
  '#mp-bar .mp-b.out .gi,#mp-bar .mp-b.out svg{margin:0!important;width:19px!important;height:19px!important;flex:0 0 auto!important}'+
  '#mp-bar .mp-b.out .xz-t{display:none!important}'+
  '';
 document.head.appendChild(st);
 function fix(){
  var b=document.querySelector('#mp-bar .mp-b.out');if(!b)return;
  var s=b.querySelector('svg');
  if(s&&s.getAttribute('data-one')!=='1'){try{s.innerHTML=ONE}catch(e){}s.setAttribute('data-one','1')}
  var t=b.querySelector('.xz-t');if(t&&t.style.display!=='none')t.style.display='none';
  /* item 2: the logo's 3D shadow paints ~10px past its box, so the exit button looked glued to it.
     Desktop only: on mobile the exit sits next to the language button and the gaps are already equal. */
  var lg=document.querySelector('#mp-bar .xt-lg');
  if(lg){
   if(window.innerWidth>700){
    if(lg.style.getPropertyValue('margin-right')!=='18px')lg.style.setProperty('margin-right','18px','important');
   }else if(lg.style.getPropertyValue('margin-right'))lg.style.removeProperty('margin-right');
  }
 }
 setInterval(fix,250);fix();
 try{window.__xtExitOne=ONE}catch(e){}
})();

/* v8-5-42 - phone header: account pinned far right; logo, logout, EN, bell grouped at the far left
   with equal 8px gaps. Phone only (<=700px). Desktop untouched. */
(function(){
try{
 var s=document.createElement('style');
 s.id='xm-bar42';
 s.textContent=[
 '@media (max-width:700px){',
  '#mp-bar{gap:8px!important;align-items:center!important}',
  '#mp-bar img.xt-lg,#mp-bar .xt-lg{order:1!important;flex:0 0 auto!important;position:static!important;left:auto!important;top:auto!important;margin:0!important;height:34px!important;max-height:34px!important;align-self:center!important}',
  '#mp-bar .mp-b.out,#gt-out{order:2!important;flex:0 0 auto!important}',
  '#mp-bar .mp-langbtn{order:3!important;flex:0 0 auto!important}',
  '#mp-bar .xt-bell{order:4!important;flex:0 0 auto!important}',
  '#mp-bar .xl-brand{order:6!important}',
 '}'
 ].join('');
 document.head.appendChild(s);
 /* the account button carries its own inline order on phones: force it to the far right */
 var origs=[];
 function isAcc(e){return e&&e.tagName==='BUTTON'&&!/mp-langbtn|mp-hide/.test(String(e.className||''))&&(e.textContent||'').indexOf('\u062d\u0633\u0627\u0628\u064a')>=0}
 function rec(el){
  for(var i=0;i<origs.length;i++)if(origs[i].el===el)return origs[i];
  var r={el:el,o:el.style.getPropertyValue('order'),op:el.style.getPropertyPriority('order'),ml:el.style.getPropertyValue('margin-left'),mlp:el.style.getPropertyPriority('margin-left')};
  origs.push(r);return r;
 }
 function restore(el){
  var r=null;for(var i=0;i<origs.length;i++)if(origs[i].el===el)r=origs[i];
  if(!r)return;
  if(r.o)el.style.setProperty('order',r.o,r.op||'');else el.style.removeProperty('order');
  if(r.ml)el.style.setProperty('margin-left',r.ml,r.mlp||'');else el.style.removeProperty('margin-left');
 }
 function tick(){
  var bar=document.getElementById('mp-bar');if(!bar)return;
  var r=bar.querySelector('.mp-bar-r');if(!r)return;
  var mob=(window.innerWidth||document.documentElement.clientWidth)<=700;
  var kids=[].slice.call(r.querySelectorAll('button'));
  for(var i=0;i<kids.length;i++){
   var e=kids[i];
   if(mob&&isAcc(e)){rec(e);e.style.setProperty('order','9','important');e.style.setProperty('margin-left','auto','important')}
   else if(!mob)restore(e);
  }
  if(mob){for(var j=0;j<origs.length;j++)if(origs[j].el.parentNode&&!isAcc(origs[j].el))restore(origs[j].el)}
 }
 setInterval(tick,250);
 window.addEventListener('resize',tick);
 tick();
}catch(e){}
})();


(function(){var s=document.createElement('style');s.textContent='.gt-logo{width:auto!important;height:36px!important;background:none!important;border-radius:0!important;padding:0 2px}.gt-logo img{height:34px;width:auto;display:block}.gt-ic{width:auto!important;height:auto!important;min-width:96px;padding:12px 18px;border-radius:22px!important}.gt-ic img{height:60px;width:auto;display:block}#ad-b input:not([type=checkbox]):not([type=file]):not([type=date]){width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #cfe6ee;border-radius:14px;font:inherit;background:#fff;min-height:46px;margin:4px 0 8px}#ad-b input[type=checkbox]{width:20px;height:20px;accent-color:#31accc}';document.head.appendChild(s)})();

logoBoot();pwaBoot();ntBoot();flBoot();bgBoot();sbBoot();amBoot();xmBoot();
window.__mp44={flPlay:flPlay,route:route,vAdmin:vAdmin,vEmployee2:vEmployee2,vLogin2:vLogin2,openPlans:openPlans,openBonus:openBonus,homeX:homeX,startHome:startHome,loadPlan:loadPlan,payrollEntry:payrollEntry,ov:ov,ovOpen:ovOpen,ovClose:ovClose};
window.__mpgOk=1;(function(){var n=0;(function t(){if(window.supabase||window.__SB_MOCK||n>40){try{mount()}catch(e){release()}return}n++;setTimeout(t,125)})()})()
window.addEventListener('error',function(ev){if(H.classList.contains('mpg-pending')&&gate.hidden){release()}});
})();

;
(function(){window.__pgO=function(f){try{document.body.classList.add('pg-open')}catch(e){}try{history.pushState({xmpg:1},'')}catch(e){}window.__pgC=f};window.__pgK=function(){setTimeout(function(){var pe=document.querySelector('.gc-back,.pg-back');var on=!!(pe&&pe.offsetParent!==null);try{document.body.classList.toggle('pg-open',on)}catch(e){}},0)};window.__pgB=function(f){if(window.__pgC&&history.state&&history.state.xmpg){history.back()}else{window.__pgC=null;f();try{window.__pgK()}catch(e){}}};window.addEventListener('popstate',function(){var f=window.__pgC;if(f){window.__pgC=null;try{f()}catch(e){}try{window.__pgK()}catch(e){}}});var gone=0;setInterval(function(){var pe=document.querySelector('.gc-back,.pg-back');var on=!!(pe&&pe.offsetParent!==null);if(document.body.classList.contains('pg-open')!==on)document.body.classList.toggle('pg-open',on);if(on){gone=0;return}if(window.__pgC){if(++gone>=2){window.__pgC=null;gone=0;if(history.state&&history.state.xmpg){try{history.back()}catch(e){}}}}else gone=0},150)})();
;
/* v8.5-57: trash (سلة المحذوفات). Deletes move a copy here. Nothing is ever removed automatically: at 30 days an item is only marked ready, and it is deleted for good only when the owner approves it. Synced key attapp:trash.v1; local files live in the on-device IndexedDB attapp-trash (not synced). */
(function(){
var TK='attapp:trash.v1',DAY=86400000,TTL=30,WARN=5,LS=window.localStorage;
function ar(){try{return JSON.parse(LS.getItem('attapp:cfg.v2')||'{}').lang!=='en'}catch(e){return true}}
function T(a,b){return ar()?a:b}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function rd(){try{var o=JSON.parse(LS.getItem(TK)||'null');return o&&Array.isArray(o.list)?o:{v:1,list:[]}}catch(e){return{v:1,list:[]}}}
function wr(o){LS.setItem(TK,JSON.stringify(o))}
function rid(){return 't'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function left(at){return Math.ceil((at+TTL*DAY-Date.now())/DAY)}
function ready(at){return Date.now()>=at+TTL*DAY}
var KIND={bonus:['بند مكافأة','Bonus item'],rec:['بند ثابت (أموالي)','Fixed item (My Money)'],mytype:['نوع (أموالي)','Type (My Money)'],lawdoc:['مستند قانوني','Legal document'],shift:['وردية','Shift'],renthist:['تغيير إيجار','Rent change'],myitem:['بند (أموالي)','Item (My Money)'],ecat:['فئة موظفين','Employee category'],file:['ملف على الجهاز','File on this device']};
function kn(k){var a=KIND[k]||[k,k];return ar()?a[0]:a[1]}
window.__trashPut=function(e){try{var o=rd();var en={id:rid(),kind:e.kind,label:String(e.label||'').slice(0,120),key:e.key,path:e.path,idx:e.idx<0?0:e.idx,item:e.item,extra:e.extra||null,at:Date.now()};o.list.push(en);wr(o);
 var b=rd();if(!b.list.some(function(x){return x.id===en.id}))throw new Error('verify');return true}catch(x){try{alert(T('تعذّر نقل العنصر لسلة المحذوفات، فلم يتم الحذف.','Could not move the item to the trash, so nothing was deleted.'))}catch(y){}return false}};
/* ---- local files (IndexedDB, this device only) ---- */
function ldb(){return new Promise(function(res,rej){if(!('indexedDB' in window))return rej(new Error('no-idb'));var r=indexedDB.open('attapp-trash',1);r.onupgradeneeded=function(){var d=r.result;if(!d.objectStoreNames.contains('f'))d.createObjectStore('f',{keyPath:'tid'})};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)};r.onblocked=function(){rej(new Error('blocked'))}})}
function ltx(mode,fn){return ldb().then(function(d){return new Promise(function(res,rej){var t=d.transaction('f',mode),q=fn(t.objectStore('f'));t.oncomplete=function(){d.close();res(q&&q.result)};t.onerror=function(){rej(t.error)};t.onabort=function(){rej(t.error)}})})}
window.__trashFile=function(db,store,rec,label){if(!rec)return Promise.resolve(false);return ltx('readwrite',function(s){return s.put({tid:rid(),db:db,store:store,rec:rec,label:String(label||''),at:Date.now(),kind:'file'})}).then(function(){return true}).catch(function(){try{alert(T('تعذّر نقل الملف للسلة، فلم يتم الحذف.','Could not move the file to the trash, so nothing was deleted.'))}catch(x){}return false})};
function lall(){return ltx('readonly',function(s){return s.getAll()}).then(function(a){return a||[]}).catch(function(){return[]})}
function ldel(tid){return ltx('readwrite',function(s){return s.delete(tid)})}
function idbPut(db,store,rec){return new Promise(function(res,rej){var r=indexedDB.open(db);r.onsuccess=function(){var d=r.result;try{var t=d.transaction(store,'readwrite');t.objectStore(store).put(rec);t.oncomplete=function(){d.close();res()};t.onerror=function(){rej(t.error)}}catch(e){d.close();rej(e)}};r.onerror=function(){rej(r.error)}})}
function myPurge(itemId){return new Promise(function(res){try{var r=indexedDB.open('attapp-mymoney');r.onsuccess=function(){var d=r.result;try{if(!d.objectStoreNames.contains('f')){d.close();return res()}var t=d.transaction('f','readwrite'),s=t.objectStore('f'),q=s.getAll();q.onsuccess=function(){(q.result||[]).forEach(function(z){if(z.item===itemId)s.delete(z.id)})};t.oncomplete=function(){d.close();res()};t.onerror=function(){d.close();res()}}catch(e){d.close();res()}};r.onerror=function(){res()}}catch(e){res()}})}
/* ---- restore ---- */
function walk(c,path){for(var i=0;i<path.length;i++){var p=path[i];if(c==null)return null;if(p&&typeof p==='object'&&p.id!=null){if(!Array.isArray(c))return null;c=c.find(function(x){return x&&x.id===p.id})}else c=c[p]}return c==null?null:c}
function restoreSync(en){var raw;try{raw=JSON.parse(LS.getItem(en.key)||'null')}catch(e){raw=null}
 if(!raw||typeof raw!=='object')return T('مكان العنصر الأصلي غير موجود','The original place no longer exists');
 var arr=walk(raw,en.path);if(!Array.isArray(arr))return T('مكان العنصر الأصلي غير موجود','The original place no longer exists');
 if(en.kind==='bonus'){var mo=walk(raw,en.path.slice(0,2));if(mo&&mo.closed)return T('الشهر مقفول. افتح الشهر الأول ثم استرجع.','The month is closed. Reopen it, then restore.')}
 var it=en.item,dup=false;
 if(it&&it.id!=null)dup=arr.some(function(x){return x&&x.id===it.id});
 else if(en.kind==='renthist')dup=arr.some(function(x){return x&&x.from===it.from});
 if(!dup)arr.splice(Math.min(en.idx==null?arr.length:en.idx,arr.length),0,it);
 try{LS.setItem(en.key,JSON.stringify(raw))}catch(e){return T('تعذّر الحفظ','Could not save')}
 if(en.kind==='ecat'&&en.extra&&Array.isArray(en.extra.emps)){try{var E=JSON.parse(LS.getItem('attapp:emp.v2')||'null');if(E&&Array.isArray(E.list)){var ch=0;E.list.forEach(function(z){if(en.extra.emps.indexOf(z.id)>=0&&z.cat==null){z.cat=it.id;ch++}});if(ch)LS.setItem('attapp:emp.v2',JSON.stringify(E))}}catch(e){}}
 return ''}
function drop(id){var o=rd();o.list=o.list.filter(function(x){return x.id!==id});wr(o)}
/* permanent delete happens ONLY from an explicit approval in the trash screen */
function killSync(en){var p=en.extra&&en.extra.myItem!=null?myPurge(en.extra.myItem):Promise.resolve();return p.then(function(){drop(en.id)})}
function killReady(){var o=rd(),now=Date.now(),ex=o.list.filter(function(x){return ready(x.at)});var ps=ex.map(killSync);
 return Promise.all(ps).then(function(){return lall()}).then(function(a){var q=a.filter(function(x){return ready(x.at)});return Promise.all(q.map(function(x){return ldel(x.tid)}))}).then(function(){return ex.length})}
window.__trashPurge=killReady;
/* ---- info for the settings card and the notice ---- */
var LCNT=0,LREADY=0,LNEAR=0;
function refreshLocal(){return lall().then(function(a){LCNT=a.length;LREADY=a.filter(function(x){return ready(x.at)}).length;LNEAR=a.filter(function(x){return !ready(x.at)&&left(x.at)<=WARN}).length;return a})}
window.__trashInfo=function(){var l=rd().list;return{n:l.length+LCNT,ready:l.filter(function(x){return ready(x.at)}).length+LREADY,near:l.filter(function(x){return !ready(x.at)&&left(x.at)<=WARN}).length+LNEAR}};
/* ---- screen ---- */
function card(en,loc){var isR=ready(en.at),d=left(en.at),near=!isR&&d<=WARN,lab=esc(en.label||kn(en.kind));
 var w=isR?'<div class="gt-hint" style="color:#8a5a00;font-weight:700">'+esc(T('جاهز للحذف النهائي. مش هيتحذف غير لما توافق.','Ready for permanent deletion. Nothing is deleted until you approve.'))+'</div>':near?'<div class="gt-hint" style="color:#8a5a00;font-weight:700">'+esc(T('باقي '+Math.max(d,0)+' يوم ويبقى جاهز للحذف النهائي (بموافقتك).','Ready for permanent deletion in '+Math.max(d,0)+' day(s), with your approval.'))+'</div>':'<div class="gt-hint">'+esc(T('باقي '+d+' يوم','Days left: '+d))+'</div>';
 var idk=loc?'data-tf="'+esc(en.tid)+'"':'data-t="'+esc(en.id)+'"';
 return '<div class="gt-c tr-it" style="'+(isR||near?'border-color:#fdbb5a;background:#fffaf0':'')+'"><div style="font-weight:700">'+lab+'</div><div class="gt-hint">'+esc(kn(en.kind))+(loc?' · '+esc(T('على هذا الجهاز فقط ولا يتزامن','This device only, not synced')):'')+'</div>'+w+
 '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="tr-re" '+idk+' style="flex:1">'+esc(T('استرجاع','Restore'))+'</button><button type="button" class="alt tr-del" '+idk+' style="flex:1">'+esc(T('حذف نهائي','Delete forever'))+'</button></div></div>'}
function word(){var v=prompt(T('اكتب كلمة «حذف» للموافقة على الحذف النهائي (مفيش رجوع)','Type "delete" to approve permanent deletion (cannot be undone)'));return v!=null&&/^(حذف|delete)$/i.test(String(v).trim())}
function openT(){var O=window.__mp44&&window.__mp44.ovOpen;if(!O)return;
 refreshLocal().then(function(loc){var l=rd().list.slice().sort(function(a,b){return (ready(b.at)?1:0)-(ready(a.at)?1:0)||a.at-b.at});
  var nR=l.filter(function(x){return ready(x.at)}).length+loc.filter(function(x){return ready(x.at)}).length;
  var h='<div class="gt-c"><div class="gt-hint">'+esc(T('أي حاجة تتحذف بتروح هنا. مفيش حذف تلقائي خالص: بعد 30 يوم العنصر بيتعلّم «جاهز للحذف النهائي» وبيفضل موجود لحد ما توافق انت على حذفه.','Anything you delete comes here. Nothing is ever deleted automatically: after 30 days an item is marked ready and stays until you approve deleting it.'))+'</div></div>';
  if(nR)h+='<div class="gt-c" style="border-color:#fdbb5a"><div style="font-weight:700">'+esc(T(nR+' عنصر جاهز للحذف النهائي','N items ready for permanent deletion').replace('N',nR))+'</div><button type="button" id="tr-all" style="width:100%;min-height:42px;margin-top:8px;border:0;border-radius:12px;background:#c0392b;color:#fff;font:inherit">'+esc(T('حذف نهائي للكل ('+nR+')','Delete all forever ('+nR+')'))+'</button></div>';
  if(!l.length&&!loc.length)h+='<div class="gt-c"><div class="gt-hint">'+esc(T('السلة فاضية','The trash is empty'))+'</div></div>';
  l.forEach(function(en){h+=card(en,false)});
  loc.slice().sort(function(a,b){return (ready(b.at)?1:0)-(ready(a.at)?1:0)||a.at-b.at}).forEach(function(en){h+=card(en,true)});
  O(T('سلة المحذوفات','Trash'),h);
  var b=document.getElementById('ov-b');if(!b)return;
  var ba=document.getElementById('tr-all');if(ba)ba.onclick=function(){if(!word())return;killReady().then(function(n){window.__trashAfter(T('اتحذف نهائيًا: '+n,'Deleted for good: '+n),false)})};
  [].forEach.call(b.querySelectorAll('.tr-re'),function(e){e.onclick=function(){
   var id=e.getAttribute('data-t'),tf=e.getAttribute('data-tf');
   if(tf){var en=loc.filter(function(x){return x.tid===tf})[0];if(!en)return;idbPut(en.db,en.store,en.rec).then(function(){return ldel(tf)}).then(function(){window.__trashAfter(T('اتسترجع الملف','File restored'),false)}).catch(function(){alert(T('تعذّر الاسترجاع','Could not restore'))});return}
   var en2=rd().list.filter(function(x){return x.id===id})[0];if(!en2)return;var er=restoreSync(en2);if(er){alert(er);return}drop(id);window.__trashAfter(T('اتسترجع','Restored'),true)}});
  [].forEach.call(b.querySelectorAll('.tr-del'),function(e){e.onclick=function(){if(!word())return;
   var id=e.getAttribute('data-t'),tf=e.getAttribute('data-tf');
   if(tf){ldel(tf).then(function(){window.__trashAfter(T('اتحذف نهائيًا','Deleted for good'),false)});return}
   var en2=rd().list.filter(function(x){return x.id===id})[0];if(!en2)return;killSync(en2).then(function(){window.__trashAfter(T('اتحذف نهائيًا','Deleted for good'),false)})}})})}
window.__trashAfter=function(msg,reload){try{var c=window.__mp44&&window.__mp44.ovClose;if(c)c()}catch(e){}
 var d=document.createElement('div');d.textContent=msg;d.style.cssText='position:fixed;z-index:2147483300;bottom:20px;left:50%;transform:translateX(-50%);background:#17323b;color:#fff;padding:10px 16px;border-radius:12px;font-family:Alexandria,Tahoma,sans-serif;font-size:14px';document.body.appendChild(d);setTimeout(function(){d.remove()},1800);
 if(reload)setTimeout(function(){try{location.reload()}catch(e){}},700);else setTimeout(openT,200)};
window.__openTrash=openT;
/* ---- notice: in-app only (the app has no push channel). It is the approval surface. ---- */
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function note(){try{if(document.querySelector('#mp-lock:not([hidden]),#mp-gate:not([hidden]),#mp-cl:not([hidden]),#mp-cp:not([hidden])'))return;
 var l=rd().list,r=l.filter(function(x){return ready(x.at)}),nr=l.filter(function(x){return !ready(x.at)&&left(x.at)<=WARN}),n=r.length+LREADY+nr.length;var old=document.getElementById('mp-trashnote');
 if(!n){if(old)old.remove();return}
 if(old)return;if(LS.getItem('mp.trashnote')===today())return;
 var d=document.createElement('div');d.id='mp-trashnote';d.dir=ar()?'rtl':'ltr';
 d.style.cssText='position:fixed;z-index:2147483100;top:10px;left:10px;right:10px;max-width:560px;margin:0 auto;background:#fffaf0;border:2px solid #fdbb5a;border-radius:16px;padding:12px 14px;font-family:Alexandria,Tahoma,sans-serif;color:#17323b;box-shadow:0 6px 20px rgba(0,0,0,.15)';
 var rdN=r.length+LREADY;
 var head=rdN?T(rdN+' عنصر جاهز للحذف النهائي — محتاج موافقتك',rdN+' item(s) ready for permanent deletion, waiting for your approval')
              :T(n+' عنصر قرب ميعاده في سلة المحذوفات',n+' item(s) in the trash are getting close to the end of the 30 days');
 var names=r.concat(nr).slice(0,5).map(function(x){return '<li>'+esc(x.label||kn(x.kind))+' ('+esc(ready(x.at)?T('جاهز','ready'):T('باقي '+Math.max(left(x.at),0)+' يوم','left '+Math.max(left(x.at),0)+'d'))+')</li>'}).join('');
 d.innerHTML='<b>'+esc(head)+'</b><ul style="margin:6px 0 8px;padding-inline-start:20px;font-size:13px">'+names+'</ul><div class="gt-hint" style="margin-bottom:8px;font-size:12px">'+esc(T('مفيش حاجة بتتحذف لوحدها. الحذف النهائي بيحصل بموافقتك بس.','Nothing is deleted on its own. Permanent deletion only happens when you approve it.'))+'</div><div style="display:flex;gap:8px"><button type="button" id="tn-o" style="flex:1;min-height:40px;border:0;border-radius:12px;background:#31accc;color:#fff;font:inherit">'+esc(T('فتح السلة','Open trash'))+'</button><button type="button" id="tn-x" style="flex:1;min-height:40px;border:0;border-radius:12px;background:#e4f3f8;color:#1e5668;font:inherit">'+esc(T('لاحقًا','Later'))+'</button></div>';
 document.body.appendChild(d);
 d.querySelector('#tn-o').onclick=function(){d.remove();openT()};
 d.querySelector('#tn-x').onclick=function(){LS.setItem('mp.trashnote',today());d.remove()}}catch(e){}}
function tick(){refreshLocal().then(note)}
window.__trashTick=tick;
setTimeout(tick,1200);setInterval(tick,3600000);setInterval(function(){try{note()}catch(e){}},15000);
})();

/* v8-5-75: header logo fit inside the 52px facility bar (mobile) */
(function(){var st=document.createElement('style');st.id='xm-lgfit';
 st.textContent='html body #mp-bar img.xt-lg{animation:none!important;rotate:none!important;transform:none!important;scale:1!important;transform-style:flat!important}@media(max-width:600px){html body #mp-bar img.xt-lg{height:30px!important;width:auto!important;position:static!important;order:1!important;margin:0!important;flex:none}}';
 document.head.appendChild(st);})();

/* ---------------- v8-5-77: live monitoring dashboard (additive, read-only) ----------------
   Reads the existing attendance records (attapp:a.<YYYY-MM>.<clinic>) and employees (attapp:emp.v2).
   Adds one button in the facility bar + one overlay. Changes nothing that already exists. */
(function(){
'use strict';
function LSget(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function pad(n){return n<10?'0'+n:''+n}
function ymNow(){var d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)}
function dayNow(){return new Date().getDate()}
function mins(t){var m=String(t||'').match(/^(\d{1,2}):(\d{2})/);return m?(+m[1])*60+(+m[2]):null}
function nowMin(){var d=new Date();return d.getHours()*60+d.getMinutes()}
function cfg(){return LSget('attapp:cfg.v2',{})||{}}
function emps(){return (LSget('attapp:emp.v2',{})||{}).list||[]}
function clinics(){var L=(cfg().clinics||[]).filter(function(c){return c&&c.active!==false});
 var a=null;try{a=window.__attClinics&&window.__attClinics()}catch(e){}
 if(a&&a.length)L=L.filter(function(c){return a.indexOf(+c.id)>-1});
 return L}
function rec(v){if(!v)return null;var n=String(v).split(','),sk=/^S[01]$/.test(n[0]);
 return {st:sk?'S':(n[0]||''),sp:sk?n[0].charAt(1):'','in':n[1]||'',out:n[2]||'',late:+n[3]||0,early:+n[4]||0}}
function shiftEnded(c,sh){var h=((c&&c.shifts)||[])[sh]||{};var e=mins(h.e);if(e==null)return false;
 var tdv='',td0='';try{tdv=qcViewDate();td0=qcToday()}catch(x){}
 if(tdv&&td0){if(tdv<td0)return true;if(tdv>td0)return false}
 return nowMin()>=e}
function stats(){
 var tdv=(function(){try{return qcViewDate()}catch(e){return ymNow()+'-'+('0'+dayNow()).slice(-2)}})(),ym=tdv.slice(0,7),day=+tdv.slice(8),out=[];
 clinics().forEach(function(c){
  var b=LSget('attapp:a.'+ym+'.'+c.id,{})||{};
  var r={id:c.id,name:c.name||('منشأة '+c.id),onSite:0,present:0,late:0,absent:0,out:0,pending:0,total:0,p:0,a:0,l:0,s:0,h:0,u:0};
  emps().forEach(function(e){
   var link=(e.links||[]).filter(function(l){return l.c===c.id})[0];
   if(!link)return;
   if(link.end)return;
   r.total++;
   var x=rec(b[e.id+'.'+day+'.'+(link.shift||0)]),ended=shiftEnded(c,link.shift||0);
   if(!x){ if(ended){r.absent++;r.a++} else r.pending++; return }
   if(x.st==='A'){ if(ended){r.absent++;r.a++} else r.pending++; return }
   r.present++;
   if(x.late>0) r.late++;
   if(x.out) r.out++; else r.onSite++;
   if(x.st==='L')r.l++;else if(x.st==='S')r.s++;else if(x.st==='H')r.h++;else if(x.st==='U')r.u++;else r.p++;
  });
  out.push(r);
 });
 return out;
}
function sum(rows,k){var n=0;rows.forEach(function(r){n+=r[k]||0});return n}
function css(){
 if(document.getElementById('xm-live-css'))return;
 var st=document.createElement('style');st.id='xm-live-css';
 st.textContent='#xm-live{display:block;margin:10px 0 12px;background:#f7fbfd;border:1px solid #cfe9f1;border-radius:18px;padding:10px;font-family:Alexandria,Tahoma,sans-serif;color:#17323b;direction:rtl;box-sizing:border-box}'+
 '#xm-live .lv-hd{display:flex;align-items:baseline;gap:8px;margin:0 2px 8px}'+
 '#xm-live .lv-hd b{font-size:13.5px;color:#1e5668}'+
 '#xm-live .lv-hd .lv-sub{font-size:10.5px;color:#4f6672}'+
 '#xm-live[hidden]{display:none!important}'+
 '#xm-live .lv-top{background:#31accc;color:#fff;padding:12px 14px;padding-top:max(12px,env(safe-area-inset-top));display:flex;align-items:center;gap:10px;box-shadow:0 2px 8px rgba(30,86,104,.18)}'+
 '#xm-live .lv-top b{font-size:16px;flex:1}'+
 '#xm-live .lv-x{background:rgba(255,255,255,.95);color:#1e5668;border:0;border-radius:12px;min-width:38px;min-height:38px;font:700 16px Alexandria,sans-serif;cursor:pointer}'+
 '#xm-live .lv-b{overflow:auto;padding:12px 12px 40px;flex:1}'+
 '#xm-live .lv-in{max-width:860px;margin:0 auto}'+
 '#xm-live .lv-tot{background:#fff;border:1px solid #cfe9f1;border-radius:16px;padding:12px;margin:0 0 12px;box-shadow:0 2px 10px rgba(49,172,204,.08)}'+
 '#xm-live .lv-tot h3{margin:0 0 10px;font-size:14px;color:#1e5668}'+
 '#xm-live .lv-note{font-size:11.5px;color:#4f6672;margin:-4px 0 10px}'+
 '#xm-live .lv-g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}'+
 '#xm-live .lv-k{background:#f2fafd;border-radius:12px;padding:8px 6px;text-align:center}'+
 '#xm-live .lv-k b{display:block;font-size:20px;line-height:1.2}'+
 '#xm-live .lv-k span{font-size:11px;color:#4f6672}'+
 '#xm-live .lv-k.on b{color:#146c3b}#xm-live .lv-k.lt b{color:#b7791f}#xm-live .lv-k.ab b{color:#9b2c2c}#xm-live .lv-k.ou b{color:#1d6f86}#xm-live .lv-k.pd b{color:#7a4b00}'+
 '#xm-live .lv-tw{overflow-x:auto;border-radius:16px}'+
 '#xm-live table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #cfe9f1;border-radius:16px;font-size:13px}'+
 '#xm-live th,#xm-live td{padding:9px 4px;border-bottom:1px solid #eaf3f7;text-align:center;white-space:nowrap}'+
 '#xm-live th{background:#eaf6fa;color:#1e5668;font-size:12px;font-weight:700}'+
 '#xm-live td.f{text-align:start;font-weight:700;white-space:normal}'+
 '#xm-live tr:last-child td{border-bottom:0}'+
 '#xm-live .lv-on{color:#146c3b;font-weight:800}'+
 '#xm-live .lv-ft{font-size:12px;color:#4f6672;text-align:center;margin-top:10px}'+
 '#xm-live .lv-fc{background:#fff;border:1px solid #cfe9f1;border-radius:16px;padding:10px 10px 4px;margin:0 0 10px;box-shadow:0 2px 10px rgba(49,172,204,.06)}'+
 '#xm-live .lv-fc h4{margin:0 0 8px;font-size:13.5px;color:#1e5668;display:flex;align-items:center;gap:6px}'+
 '#xm-live .lv-fc h4 i{width:8px;height:8px;border-radius:50%;background:#31accc;display:inline-block}'+
 '#xm-live .lv-fc .lv-k{padding:7px 4px}'+
 '#xm-live .lv-fc .lv-k b{font-size:17px}'+
 '#xm-live .lv-cards{display:block}'+
 '#xm-live .lv-table{display:none}'+
 '@media(min-width:700px){#xm-live .lv-cards{display:none}#xm-live .lv-table{display:block}}'+
   '@media(max-width:430px){#xm-live table{font-size:11.5px}#xm-live th,#xm-live td{padding:7px 2px}#xm-live td.f{min-width:58px;max-width:82px}}';

 st.textContent+='#xm-live .lv-hero{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #cfe9f1;border-radius:20px;padding:12px}'+
 '#xm-live .lv-gauge{position:relative;width:150px;height:150px;flex:none}'+
 '#xm-live .lv-ring{width:100%;height:100%;display:block}'+
 '#xm-live .lv-gc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}'+
 '#xm-live .lv-gc b{font-size:34px;line-height:1;color:#146c3b}'+
 '#xm-live .lv-gc span{font-size:10.5px;color:#4f6672}'+
 '#xm-live .lv-lg{flex:1;min-width:0;display:grid;grid-template-columns:1fr 1fr;gap:7px 8px}'+
 '#xm-live .lv-lgi{display:flex;align-items:center;gap:5px;font-size:11.5px;min-width:0}'+
 '#xm-live .lv-lgi i{width:9px;height:9px;border-radius:50%;flex:none}'+
 '#xm-live .lv-lgi b{font-size:15px;color:#17323b}'+
 '#xm-live .lv-lgi span{color:#4f6672;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '#xm-live .lv-fl{margin-top:10px}'+
 '#xm-live .lv-frow{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #cfe9f1;border-radius:16px;padding:8px 10px;margin-bottom:8px}'+
 '#xm-live .lv-fr{flex:1;min-width:0}'+
 '#xm-live .lv-fname{font-weight:700;font-size:13px;color:#1e5668;margin-bottom:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
 '#xm-live .lv-fnums{display:flex;flex-wrap:wrap;gap:3px 10px;font-size:11px;color:#4f6672}'+
 '#xm-live .lv-fnums b{color:#17323b;font-size:12.5px}'+
 '#xm-live .lv-fring{position:relative;width:72px;height:72px;flex:none}'+
 '#xm-live .lv-frc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}'+
 '#xm-live .lv-frc b{font-size:17px;color:#146c3b;line-height:1}'+
 '#xm-live .lv-frc span{font-size:8.5px;color:#4f6672}'+
 '#xm-live .lv-empty{padding:16px;color:#4f6672;text-align:center}'+
 '#xm-live .lv-bsum{background:#fff;border:1px solid #cfe9f1;border-radius:20px;padding:12px;margin-bottom:12px}'+
 '#xm-live .lv-bbig{display:flex;align-items:baseline;gap:8px;margin-bottom:9px}'+
 '#xm-live .lv-bbig b{font-size:38px;line-height:1;color:#146c3b}'+
 '#xm-live .lv-bbig span{font-size:12px;color:#4f6672}'+
 '#xm-live .lv-bbar{display:flex;height:12px;border-radius:8px;overflow:hidden;background:#eef6f9;gap:2px}'+
 '#xm-live .lv-bbar i{display:block;min-width:3px}'+
 '#xm-live .lv-b6{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}'+
'#xm-live .lv-b6i{display:flex;align-items:center;gap:5px;background:#f4fafc;border-radius:11px;padding:5px 7px;font-size:11px;color:#4f6672;min-width:0}'+
'#xm-live .lv-b6i i{width:8px;height:8px;border-radius:50%;flex:none}'+
'#xm-live .lv-b6i b{font-size:14px;color:#17323b}'+
'#xm-live .lv-b6i span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '#xm-live .lv-bgrid{display:grid;grid-template-columns:1fr;gap:10px}'+
 '#xm-live .lv-bc{background:#fff;border:1px solid #cfe9f1;border-radius:18px;padding:10px;text-align:center}'+
 '#xm-live .lv-bring{position:relative;width:124px;height:124px;margin:0 auto 6px}'+
 '#xm-live .lv-brc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}'+
 '#xm-live .lv-brc b{font-size:26px;color:#146c3b;line-height:1}'+
 '#xm-live .lv-brc span{font-size:9.5px;color:#4f6672}'+
 '#xm-live .lv-bn{font-weight:700;font-size:12.5px;color:#1e5668;margin-bottom:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
 '#xm-live .lv-bnums{display:flex;flex-wrap:wrap;justify-content:center;gap:3px 8px;font-size:11px;color:#4f6672}'+
 '#xm-live .lv-bnums b{color:#17323b}'+
 '@media(min-width:700px){#xm-live .lv-bgrid{grid-template-columns:repeat(4,1fr)}#xm-live .lv-gauge{width:170px;height:170px}'+
'#xm-live .lv-in{max-width:820px;margin:0 auto}#xm-live .lv-hero{justify-content:center;gap:30px}'+
'#xm-live .lv-lg{flex:0 0 320px;grid-template-columns:1fr 1fr;gap:9px 14px}#xm-live .lv-bgrid{max-width:820px;margin:0 auto}}'+
 '@media(max-width:430px){#xm-live{padding:9px}#xm-live .lv-hero{padding:9px;gap:10px}#xm-live .lv-lg{grid-template-columns:1fr;gap:3px}#xm-live .lv-lgi{font-size:11px}#xm-live .lv-gauge{width:112px;height:112px}#xm-live .lv-gc b{font-size:26px}#xm-live .lv-gc span{font-size:9.5px}'+
 '#xm-live .lv-fring{width:56px;height:56px}#xm-live .lv-frc b{font-size:15px}#xm-live .lv-frc span{display:none}#xm-live .lv-frow{padding:7px 8px;gap:8px}'+
 '#xm-live .lv-fname{font-size:12px}#xm-live .lv-fnums{font-size:10.5px;gap:2px 7px}#xm-live .lv-fnums b{font-size:11.5px}'+
 '#xm-live .lv-bgrid{grid-template-columns:1fr 1fr;gap:8px}#xm-live .lv-bc{padding:8px}#xm-live .lv-bring{width:92px;height:92px}#xm-live .lv-brc b{font-size:20px}'+
 '#xm-live .lv-bn{font-size:11.5px;margin-bottom:5px}#xm-live .lv-bnums{font-size:11px;gap:3px 8px;display:grid;grid-template-columns:1fr 1fr;justify-items:center}#xm-live .lv-bnums b{font-size:12.5px}#xm-live .lv-bbig b{font-size:32px}#xm-live .lv-b6{grid-template-columns:repeat(2,1fr)}}';

 st.textContent+='#xm-live .lv-piew{position:relative;width:100%;max-width:300px;margin:6px auto 10px}'+
 '#xm-live .lv-pie{width:100%;height:auto;display:block}'+
 '#xm-live .lv-sn{font:700 15px Alexandria,sans-serif;fill:#17323b}'+
 '#xm-live .lv-snm{font:700 9.5px Alexandria,sans-serif;fill:#1e5668}'+
 '#xm-live .lv-pc{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:40%;height:40%;border-radius:50%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(30,86,104,.12)}'+
 '#xm-live .lv-pc b{font-size:26px;line-height:1;color:#1e5668}'+
 '#xm-live .lv-pc span{font-size:9px;color:#4f6672;text-align:center;line-height:1.15;margin-top:2px}'+
 '#xm-live .lv-lgcap{font-size:10.5px;color:#4f6672;margin:0 2px 5px}'+
'#xm-live .lv-3d{perspective:820px;perspective-origin:50% 42%}'+
'#xm-live .lv-3d .lv-pie{position:relative;z-index:1;transform-origin:50% 58%;transform:rotateX(20deg);filter:drop-shadow(0 5px 9px rgba(49,172,204,.22))}'+
'#xm-live .lv-3d .lv-floor{position:absolute;left:15%;right:15%;bottom:5%;height:15px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(30,86,104,.20),rgba(30,86,104,0) 72%);filter:blur(1.4px);z-index:0;pointer-events:none}'+
'#xm-live .lv-3d.lv-t1 .lv-pie{transform:rotateX(13deg)}'+
'#xm-live .lv-glow{position:absolute;inset:5% 5% 9%;border-radius:50%;background:radial-gradient(ellipse at 50% 62%,rgba(49,172,204,.20),rgba(49,172,204,0) 68%);z-index:0;pointer-events:none}'+
'@keyframes xmLvPop{from{opacity:0;transform:scale(.62)}to{opacity:1;transform:scale(1)}}'+
'#xm-live.lv-anim .lv-pop{animation:xmLvPop .44s cubic-bezier(.2,.9,.3,1) both;transform-origin:150px 150px}'+
'#xm-live .lv-3d.lv-t2 .lv-pie{transform:rotateX(30deg)}'+
'#xm-live .lv-3d.lv-t3 .lv-pie{transform:rotateY(-16deg) rotateX(8deg);transform-origin:50% 55%}'+
'@keyframes xmLvGrow{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}'+
'@keyframes xmLvIn{from{opacity:0;transform:scale(.86)}to{opacity:1;transform:scale(1)}}'+
'@keyframes xmLvFade{from{opacity:0}to{opacity:1}}'+
'#xm-live.lv-anim .lv-gl{animation:xmLvFade .38s ease both}'+
'#xm-live.lv-anim .lv-grow{animation:xmLvGrow .62s cubic-bezier(.22,.85,.3,1) both}'+
'#xm-live.lv-anim .lv-swp{animation:xmLvGrow .72s cubic-bezier(.22,.85,.3,1) both}'+
'#xm-live.lv-anim .lv-rin{animation:xmLvIn .5s ease-out both;transform-origin:150px 150px}'+
'@media(prefers-reduced-motion:reduce){#xm-live.lv-anim .lv-grow,#xm-live.lv-anim .lv-swp,#xm-live.lv-anim .lv-rin,#xm-live.lv-anim .lv-gl,#xm-live.lv-anim .lv-swpv,#xm-live.lv-anim .lv-pop{animation:none!important}#xm-live .lv-card,#xm-live .lv-chip{animation:none!important;transform:none!important}}'+
'#xm-live .lv-num{font-variant-numeric:tabular-nums}'+
'#xm-live .lv-dsm{font-size:11px}'+
'#xm-live .lv-cards5{display:grid;grid-template-columns:1fr 1fr;gap:7px;perspective:900px;margin:0 0 8px;width:100%}'+
'#xm-live .lv-facs{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px;margin:0 0 8px;width:100%}'+
'@media(max-width:520px){#xm-live .lv-facs{grid-template-columns:1fr}}'+
'#xm-live .lv-closed{font-size:11px;color:#5b7382;background:#f7fbfd;border:1px dashed #cfe9f1;border-radius:10px;padding:6px 10px;margin:0 0 8px}'+
'#xm-live .lv-fac{background:linear-gradient(155deg,#ffffff 0%,#f7fcfe 58%,#eef8fc 100%);border:1px solid rgba(255,255,255,.9);border-radius:14px;padding:8px 9px 7px;box-sizing:border-box;min-width:0;box-shadow:0 6px 14px rgba(49,172,204,.14),inset 0 2px 0 rgba(255,255,255,.95),inset 0 -6px 12px rgba(0,0,0,.035)}'+
'#xm-live .lv-fac-h{display:flex;align-items:baseline;gap:6px;margin:0 1px 6px}'+
'#xm-live .lv-fac-h b{font-size:12.5px;color:#1e5668;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'#xm-live .lv-fac-h span{font-size:10.5px;color:#6b8290;margin-right:auto;flex:none}'+
'#xm-live .lv-chips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;perspective:900px}'+
'#xm-live .lv-chip{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;border:1px solid rgba(255,255,255,.9);border-radius:10px;padding:3px 4px;min-height:46px;box-sizing:border-box;min-width:0;box-shadow:0 5px 12px var(--sc,rgba(49,172,204,.15)),inset 0 2px 0 rgba(255,255,255,.95),inset 0 -5px 10px rgba(0,0,0,.04);animation:xmLvBreathe 4.6s ease-in-out var(--dl,0s) infinite;animation-play-state:paused;will-change:box-shadow}'+
'#xm-live.lv-inview .lv-chip{animation-play-state:running}'+
'#xm-live .lv-chip b{font-size:15.5px;line-height:1;color:#17323b;font-variant-numeric:tabular-nums}'+
'#xm-live .lv-chip span{font-size:9.5px;line-height:1.15;color:#3d5763;text-align:center;max-width:100%;overflow:hidden}'+
'#xm-live .lv-late{font-style:normal;color:#8a5a00;font-size:10.5px}'+
'#xm-live .lv-pend{display:flex;align-items:center;gap:6px;font-size:11px;color:#6b5b2a;background:linear-gradient(155deg,#ffffff 0%,#fdf5e0 100%);border:1px solid #f4e5bb;border-radius:12px;padding:6px 10px;margin:0 0 10px;box-shadow:inset 0 1px 0 #fff}'+
'#xm-live .lv-pend b{font-size:12.5px;color:#7a4b00}'+
'#xm-live .lv-pend i{width:7px;height:7px;border-radius:50%;background:#f0d18a;flex:none}'+

'#xm-live .lv-card{position:relative;border-radius:15px;padding:7px 8px;display:flex;flex-direction:column;gap:2px;align-items:center;justify-content:center;text-align:center;border:1px solid rgba(255,255,255,.9);box-shadow:0 5px 12px rgba(49,172,204,.15),inset 0 2px 0 rgba(255,255,255,.95),inset 0 -5px 10px rgba(0,0,0,.04);animation:xmLvBreathe 4.6s ease-in-out var(--dl,0s) infinite;animation-play-state:paused;will-change:transform,box-shadow}'+
'#xm-live.lv-inview .lv-card{animation-play-state:running}'+
'#xm-live .lv-card.hero{grid-column:1/-1;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:2px;padding:8px 10px}'+
'#xm-live .lv-card b{font-size:23px;line-height:1;color:#17323b;font-variant-numeric:tabular-nums}'+
'#xm-live .lv-card.hero b{font-size:31px;color:#146c3b}'+
'#xm-live .lv-card .lv-cl{display:flex;flex-direction:column;gap:1px;min-width:0;width:100%;align-items:center;text-align:center}'+
'#xm-live .lv-card span{font-size:11px;color:#4f6672;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#xm-live .lv-card .lv-cl>span{width:100%;text-align:center;display:block;white-space:normal;overflow:visible;text-overflow:clip;line-height:1.15;overflow-wrap:break-word}'+
'#xm-live .lv-card .lv-cx{margin-inline-start:auto;text-align:end;font-size:10.5px;color:#7a6a2f;background:rgba(255,255,255,.72);border-radius:9px;padding:4px 7px;white-space:nowrap}'+
'#xm-live .lv-card .lv-cx b{font-size:13px;color:#7a4b00}'+
'#xm-live .lv-cic{width:22px;height:22px;border-radius:8px;display:flex;align-items:center;justify-content:center;align-self:flex-start;background:rgba(255,255,255,.8);box-shadow:inset 0 1px 0 #fff,0 1px 3px rgba(49,172,204,.2);color:#1e5668;flex:none}'+
'#xm-live .lv-cic svg{width:13px;height:13px;display:block}'+
'@keyframes xmLvBreathe{0%,100%{transform:none;box-shadow:0 5px 12px var(--sc,rgba(49,172,204,.15)),inset 0 2px 0 rgba(255,255,255,.95)}50%{transform:none;box-shadow:0 13px 24px var(--sc2,rgba(49,172,204,.3)),inset 0 2px 0 rgba(255,255,255,.95)}}'+
'@media(min-width:900px){#xm-live .lv-cards5{grid-template-columns:repeat(5,1fr)}#xm-live .lv-card.hero{grid-column:auto;flex-direction:column;align-items:center}}'+

'@keyframes xmLvSweepV{from{stroke-dashoffset:var(--sw,100)}to{stroke-dashoffset:0}}'+
'#xm-live.lv-anim .lv-swpv{animation:xmLvSweepV .78s cubic-bezier(.22,.85,.3,1) both}'+
'#xm-live .lv-lgr2 i{width:13px;height:13px;border-radius:3px;flex:none}'+
'#xm-live .lv-lgd.lv-g2{grid-template-columns:minmax(0,1fr)}'+
'@media(min-width:900px){#xm-live .lv-lgd.lv-g2{grid-template-columns:repeat(2,minmax(0,1fr))}}'+
'#xm-live .lv-g2 .lv-lgr{padding:4px 7px;font-size:11px}'+
'#xm-live .lv-distcap{font-size:10.5px;color:#4f6672;margin:2px 2px 5px}'+
'#xm-live .lv-dbar{display:flex;height:9px;border-radius:6px;overflow:hidden;background:#eef6f9;margin:0 0 9px}'+
'#xm-live .lv-dbar i{display:block;height:100%}'+

'#xm-live .lv-dbig{font:700 13px Alexandria,sans-serif;fill:#17323b}'+
'#xm-live .lv-dctr{font:700 24px Alexandria,sans-serif;fill:#1e5668}'+
'#xm-live .lv-dctr2{font:700 30px Alexandria,sans-serif;fill:#1e5668}'+
'#xm-live .lv-dlbl{font:700 8.5px Alexandria,sans-serif;fill:#4f6672}'+
 '#xm-live .lv-lgd{display:grid;grid-template-columns:minmax(0,1fr);gap:4px}'+
 '#xm-live .lv-lgr{display:flex;align-items:center;gap:7px;background:#fff;border:1px solid #e2eff5;border-radius:11px;padding:5px 8px;font-size:11.5px;color:#4f6672;min-width:0}'+
 '#xm-live .lv-lgr i{width:10px;height:10px;border-radius:50%;flex:none}'+
 '#xm-live .lv-lgr span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
 '#xm-live .lv-lgr b{font-size:13px;color:#17323b}'+
 '#xm-live .lv-frame{width:100%;max-width:300px;margin:2px auto 10px;aspect-ratio:1/1;border-radius:50%;border:9px solid #dceff6;display:flex;align-items:center;justify-content:center;box-sizing:border-box}'+
 '#xm-live .lv-fgrid{display:grid;grid-template-columns:1fr 1fr;gap:7px;width:62%;margin:0 auto}'+
 '#xm-live .lv-fc2{border-radius:50%;aspect-ratio:1/1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:2px;text-align:center}'+
 '#xm-live .lv-fc2 b{font-size:17px;line-height:1;color:#17323b}'+
 '#xm-live .lv-fc2 span{font-size:8.5px;color:#1e5668;max-width:92%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
 '#xm-live .lv-frow2{background:#fff;border:1px solid #e2eff5;border-radius:12px;padding:6px 8px;margin-bottom:6px}'+
 '#xm-live .lv-frow2 .lv-fname{font-size:11.5px;margin-bottom:3px}'+
 '@media(min-width:700px){#xm-live .lv-lgd{grid-template-columns:repeat(2,minmax(0,1fr))}#xm-live .lv-frame{max-width:380px}#xm-live .lv-fgrid{gap:10px;width:64%}#xm-live .lv-fc2 b{font-size:20px}#xm-live .lv-fc2 span{font-size:9.5px}#xm-live .lv-piew{max-width:330px}}';
 document.head.appendChild(st);
}
function canSee(){try{return !!(window.__attCan&&window.__attCan('attendance'))}catch(e){return false}}
function grid(){var t=document.querySelector('.att-tabs8');return (t&&t.parentNode)?t:null}
var LIVE_N=null;
function liveOnAtt(){try{var s=document.querySelector('.att-tabs8 .att-seg.on,.att-tabs8 .att-seg.is-on');var a=s?(s.textContent||'').trim():'';return a.indexOf('\u0627\u0644\u062d\u0636\u0648\u0631')>=0||a.indexOf('Attendance')>=0}catch(e){return false}}
function section(){var d=document.getElementById('xm-live');if(!d&&LIVE_N)d=LIVE_N;
 if(d){LIVE_N=d;return d}
 css();d=document.createElement('div');d.id='xm-live';
 d.innerHTML='<div class="lv-hd"><b>متابعة مباشرة</b><span class="lv-sub">حضور اليوم · يتحدث تلقائيًا</span></div><div class="lv-in"></div>';
 LIVE_N=d;return d}
function ensure(){
 /* v9-0-65: the live-follow strip was removed by request — it never inserts and any copy left on the page is dropped */
 try{var _o=document.getElementById('xm-live');if(_o&&_o.parentNode)_o.parentNode.removeChild(_o)}catch(e){}
 return null;
 var g=grid();if(!g)return null;
 /* v9-0-00: the live bar belongs to the attendance page only, so switching tabs never moves it, resizes it or replays its animation */
 if(!canSee()||!liveOnAtt()){var o=document.getElementById('xm-live');if(o&&o.parentNode)o.parentNode.removeChild(o);return null}
 var d=section();
 if(g.nextSibling!==d){if(d.parentNode)d.parentNode.removeChild(d);g.parentNode.insertBefore(d,g.nextSibling)}
 try{var li=d.querySelector('.lv-in');if(li)li.innerHTML=''}catch(e){}
 d.classList.add('lv-inview');
 return d}
var STY='A';
try{STY=(localStorage.getItem('attapp:live.style')||'E')}catch(e){}
window.__liveStyle=function(v){STY=v;try{localStorage.setItem('attapp:live.style',v)}catch(e){};paint()};
var COL={on:'#8fd6a8',out:'#9ecbe8',ab:'#f3aaaa',pd:'#f8d18f',lt:'#f6b26b'};
var FC=['#bfe3ef','#ffe0b8','#d8c7f0','#c9ecd2','#ffd0d6','#fdf0b0','#cfe4ff','#e6d7c4'];
var PA=['#8ecae6','#f7b267','#b39ddb','#7fd1a4','#f49ac1','#e3cf5f','#8fa8f0','#c9a98a'];
function tint(hex,f){var n=parseInt(String(hex).slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;
 r=Math.round(r+(255-r)*f);g=Math.round(g+(255-g)*f);b=Math.round(b+(255-b)*f);
 return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function rgbaOf(hex,a){var n=parseInt(String(hex).slice(1),16);return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'}
function dark(hex,f){var n=parseInt(String(hex).slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;
 r=Math.min(255,Math.round(r*f));g=Math.min(255,Math.round(g*f));b=Math.min(255,Math.round(b*f));
 return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function shortName(n){var t=String(n||'').split('-')[0].trim();return t||String(n||'')}
function ring(segs,size,stroke){
 var r=(size-stroke)/2,C=2*Math.PI*r,tot=0;segs.forEach(function(x){tot+=x.v||0});if(!tot)tot=1;
 var off=0,h='<svg viewBox="0 0 '+size+' '+size+'" class="lv-ring" aria-hidden="true">';
 h+='<circle cx="'+(size/2)+'" cy="'+(size/2)+'" r="'+r+'" fill="none" stroke="#e6f2f7" stroke-width="'+stroke+'"/>';
 segs.forEach(function(x){var v=x.v||0;if(!v)return;var len=C*v/tot;
  h+='<circle cx="'+(size/2)+'" cy="'+(size/2)+'" r="'+r+'" fill="none" stroke="'+x.c+'" stroke-width="'+stroke+'" stroke-dasharray="'+len.toFixed(2)+' '+(C-len).toFixed(2)+'" stroke-dashoffset="'+(-off).toFixed(2)+'" transform="rotate(-90 '+(size/2)+' '+(size/2)+')"/>';
  off+=len});
 return h+'</svg>'}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function segsOf(r){return [{v:r.onSite,c:COL.on},{v:r.out,c:COL.out},{v:r.absent,c:COL.ab},{v:r.pending,c:COL.pd}]}
function paintA(rows,T){
 var h='<div class="lv-hero"><div class="lv-gauge">'+ring(segsOf({onSite:T.onSite,out:T.out,absent:T.absent,pending:T.pending}),150,17)+
  '<div class="lv-gc"><b>'+T.onSite+'</b><span>موجودون الآن</span></div></div>'+
  '<div class="lv-lg">'+
   '<div class="lv-lgi"><i style="background:'+COL.on+'"></i><b>'+T.present+'</b><span>حضروا النهاردة</span></div>'+
   '<div class="lv-lgi"><i style="background:'+COL.lt+'"></i><b>'+T.late+'</b><span>متأخر</span></div>'+
   '<div class="lv-lgi"><i style="background:'+COL.ab+'"></i><b>'+T.absent+'</b><span>غائب</span></div>'+
   '<div class="lv-lgi"><i style="background:'+COL.out+'"></i><b>'+T.out+'</b><span>انصرف</span></div>'+
   '<div class="lv-lgi"><i style="background:'+COL.pd+'"></i><b>'+T.pending+'</b><span>لم يسجل</span></div>'+
  '</div></div>';
 h+='<div class="lv-fl">';
 rows.forEach(function(r){
  h+='<div class="lv-frow"><div class="lv-fr"><div class="lv-fname">'+esc(r.name)+'</div>'+
   '<div class="lv-fnums"><span><b>'+r.present+'</b> حضروا</span><span><b>'+r.late+'</b> متأخر</span><span><b>'+r.absent+'</b> غائب</span><span><b>'+r.out+'</b> انصرف</span><span><b>'+r.pending+'</b> لم يسجل</span></div></div>'+
   '<div class="lv-fring">'+ring(segsOf(r),72,9)+'<div class="lv-frc"><b>'+r.onSite+'</b><span>موجود</span></div></div></div>'});
 if(!rows.length)h+='<div class="lv-empty">لا توجد منشآت.</div>';
 return h+'</div>'}
function paintB(rows,T){
 var h='<div class="lv-bsum"><div class="lv-bbig"><b>'+T.onSite+'</b><span>موجودون الآن</span></div>'+
  '<div class="lv-bbar"><i style="flex:'+(T.onSite||0.01)+';background:'+COL.on+'"></i><i style="flex:'+(T.out||0.01)+';background:'+COL.out+'"></i><i style="flex:'+(T.absent||0.01)+';background:'+COL.ab+'"></i><i style="flex:'+(T.pending||0.01)+';background:'+COL.pd+'"></i></div>'+
  '<div class="lv-b6">'+
   '<div class="lv-b6i"><i style="background:'+COL.on+'"></i><b>'+T.onSite+'</b><span>موجودون الآن</span></div>'+
   '<div class="lv-b6i"><i style="background:'+COL.on+'"></i><b>'+T.present+'</b><span>حضروا النهاردة</span></div>'+
   '<div class="lv-b6i"><i style="background:'+COL.lt+'"></i><b>'+T.late+'</b><span>متأخر</span></div>'+
   '<div class="lv-b6i"><i style="background:'+COL.ab+'"></i><b>'+T.absent+'</b><span>غائب</span></div>'+
   '<div class="lv-b6i"><i style="background:'+COL.out+'"></i><b>'+T.out+'</b><span>انصرف</span></div>'+
   '<div class="lv-b6i"><i style="background:'+COL.pd+'"></i><b>'+T.pending+'</b><span>لم يسجل</span></div>'+
  '</div></div>';
 h+='<div class="lv-bgrid">';
 rows.forEach(function(r){
  h+='<div class="lv-bc"><div class="lv-bring">'+ring(segsOf(r),124,13)+'<div class="lv-brc"><b>'+r.onSite+'</b><span>موجود</span></div></div>'+
   '<div class="lv-bn">'+esc(r.name)+'</div>'+
   '<div class="lv-bnums">'+
    '<span><b>'+r.present+'</b> حضروا</span><span><b>'+r.late+'</b> متأخر</span><span><b>'+r.absent+'</b> غائب</span>'+
    '<span><b>'+r.out+'</b> انصرف</span><span><b>'+r.pending+'</b> لم يسجل</span>'+
   '</div></div>'});
 if(!rows.length)h+='<div class="lv-empty">لا توجد منشآت.</div>';
 return h+'</div>'}
function sectorPath(cx,cy,r,a0,a1){var x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0),x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);
 var large=(a1-a0)>Math.PI?1:0;return 'M'+cx+','+cy+' L'+x0.toFixed(1)+','+y0.toFixed(1)+' A'+r+','+r+' 0 '+large+' 1 '+x1.toFixed(1)+','+y1.toFixed(1)+' Z'}
function six(T){return '<div class="lv-b6">'+
 '<div class="lv-b6i"><i style="background:'+COL.on+'"></i><b>'+T.onSite+'</b><span>موجودون الآن</span></div>'+
 '<div class="lv-b6i"><i style="background:'+COL.on+'"></i><b>'+T.present+'</b><span>حضروا النهاردة</span></div>'+
 '<div class="lv-b6i"><i style="background:'+COL.lt+'"></i><b>'+T.late+'</b><span>متأخر</span></div>'+
 '<div class="lv-b6i"><i style="background:'+COL.ab+'"></i><b>'+T.absent+'</b><span>غائب</span></div>'+
 '<div class="lv-b6i"><i style="background:'+COL.out+'"></i><b>'+T.out+'</b><span>انصرف</span></div>'+
 '<div class="lv-b6i"><i style="background:'+COL.pd+'"></i><b>'+T.pending+'</b><span>لم يسجل</span></div></div>'}
function paintC1(rows,T){
 var n=rows.length||1,sum=0;rows.forEach(function(r){sum+=(r.onSite||0)});
 var minA=Math.PI*2*0.03,a=-Math.PI/2;
 var defs='<clipPath id="xmLvClip"><circle cx="150" cy="150" r="147"/></clipPath>'+
  '<linearGradient id="xmLvGloss" x1="0" y1="0" x2="0.45" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".8"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>';
 var ang=[];
 if(!sum){for(var i=0;i<rows.length;i++)ang.push(Math.PI*2/n)}
 else{rows.forEach(function(r){ang.push(Math.max(minA,Math.PI*2*(r.onSite||0)/sum))});
  var s2=ang.reduce(function(x,y){return x+y},0);ang=ang.map(function(x){return x*Math.PI*2/s2})}
 var depth='',body='',labs='';
 rows.forEach(function(r,i){
  var span=ang[i],col=FC[i%FC.length],dl=(i*0.08).toFixed(2)+'s',d=sectorPath(150,150,148,a,a+span);
  defs+='<radialGradient id="xgC1-'+i+'" gradientUnits="userSpaceOnUse" cx="150" cy="150" r="148"><stop offset="0" stop-color="'+tint(col,0.75)+'"/><stop offset="0.62" stop-color="'+tint(col,0.22)+'"/><stop offset="1" stop-color="'+col+'"/></radialGradient>';
  depth+='<g transform="translate(1.8 4)"><path d="'+d+'" fill="'+dark(col,0.82)+'" class="lv-pop" style="animation-delay:'+dl+'"/></g>';
  body+='<path d="'+d+'" fill="url(#xgC1-'+i+')" stroke="#ffffff" stroke-width="1.6" class="lv-pop" style="animation-delay:'+dl+'"/>';
  var mid=a+span/2,rr=148*0.63,tx=150+rr*Math.cos(mid),ty=150+rr*Math.sin(mid);
  labs+='<text x="'+tx.toFixed(1)+'" y="'+(ty+5).toFixed(1)+'" text-anchor="middle" class="lv-sn lv-num" data-cnt="'+r.onSite+'">'+r.onSite+'</text>';
  if(rows.length<=4)labs+='<text x="'+tx.toFixed(1)+'" y="'+(ty+19).toFixed(1)+'" text-anchor="middle" class="lv-snm">'+esc(shortName(r.name))+'</text>';
  a+=span});
 var h='<div class="lv-piew lv-3d lv-t1"><i class="lv-glow"></i><i class="lv-floor"></i><svg viewBox="0 0 300 300" class="lv-pie">';
 h+='<defs>'+defs+'</defs>'+depth+body;
 h+='<g clip-path="url(#xmLvClip)"><ellipse cx="110" cy="86" rx="88" ry="54" fill="url(#xmLvGloss)" opacity=".36" transform="rotate(-20 110 86)"/></g>';
 h+=labs;
 h+='<circle cx="150" cy="150" r="62" fill="#ffffff" class="lv-pop" style="animation-delay:.36s"/>';
 h+='<text x="150" y="146" text-anchor="middle" class="lv-dctr2 lv-num" data-cnt="'+T.onSite+'">'+T.onSite+'</text>';
 h+='<text x="150" y="164" text-anchor="middle" class="lv-dlbl">موجودون الآن</text>';
 h+='</svg></div>';
 return '<div class="lv-bsum"><div class="lv-bbig"><b>'+T.onSite+'</b><span>موجودون الآن</span></div>'+six(T)+'</div>'+h+legend2(rows,'عدد الموجودين الآن في كل منشأة',FC)}
function paintC2(rows,T){
 var h='<div class="lv-bsum"><div class="lv-bbig"><b>'+T.onSite+'</b><span>موجودون الآن</span></div>'+six(T)+'</div>';
 h+='<div class="lv-frame"><div class="lv-fgrid" style="grid-template-columns:repeat('+(rows.length<=4?2:3)+',1fr)">';
 rows.forEach(function(r,i){h+='<div class="lv-fc2" style="background:'+FC[i%FC.length]+'"><b>'+r.onSite+'</b><span>'+esc(shortName(r.name))+'</span></div>'});
 if(!rows.length)h+='<div class="lv-empty">لا توجد منشآت.</div>';
 h+='</div></div>';
 h+='<div class="lv-fl">';
 rows.forEach(function(r,i){
  h+='<div class="lv-frow2"><div class="lv-fname">'+esc(r.name)+'</div>'+
   '<div class="lv-fnums"><span><b>'+r.present+'</b> حضروا</span><span><b>'+r.late+'</b> متأخر</span><span><b>'+r.absent+'</b> غائب</span><span><b>'+r.out+'</b> انصرف</span><span><b>'+r.pending+'</b> لم يسجل</span></div></div>'});
 h+='</div>';
 return h}
function legend(rows){var h='<div class="lv-lgcap">عدد الموجودين الآن في كل منشأة</div><div class="lv-lgd">';
 rows.forEach(function(r,i){h+='<div class="lv-lgr"><i style="background:'+FC[i%FC.length]+'"></i><span>'+esc(r.name)+'</span><b>'+r.onSite+'</b></div>'});
 if(!rows.length)h+='<div class="lv-empty">لا توجد منشآت.</div>';
 return h+'</div>'}
var LVIC={
 on:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
 present:'<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="m22 4-10 10-3-3"/>',
 late:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 absent:'<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
 out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
 p:'<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="m22 4-10 10-3-3"/>',
 a:'<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
 l:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>',
 s:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
 h:'<path d="m12 3 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 18.3 5.9 21.6l1.4-6.8L2.2 10.1l6.9-.8z"/>',
 u:'<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>'};
var CC={on:'#7fd1a4',present:'#8ecae6',late:'#f7b267',absent:'#f49ac1',out:'#a9b8e8',p:'#7fd1a4',a:'#f49ac1',l:'#8ecae6',s:'#b39ddb',h:'#f7b267',u:'#e08b8b'};
function ic(k){return '<span class="lv-cic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+LVIC[k]+'</svg></span>'}
function cardBg(col){return 'linear-gradient(155deg,#ffffff 0%,rgba(255,255,255,.72) 24%,'+tint(col,0.42)+' 64%,'+tint(col,0.06)+' 100%)'}
function card(k,label,val,d,dl){
 return '<div class="lv-card" style="--d:'+d+'s;--dl:'+dl+'s;background:'+cardBg(CC[k])+'">'+
  ic(k)+'<div class="lv-cl"><b data-cnt="'+val+'">'+val+'</b><span>'+label+'</span></div></div>'}
function chip(k,label,val,dl){var c=CC[k];return '<div class="lv-chip" style="--dl:'+dl+'s;--sc:'+rgbaOf(c,0.15)+';--sc2:'+rgbaOf(c,0.3)+';background:'+cardBg(c)+'"><b>'+val+'</b><span>'+label+'</span></div>'}
function paintE(rows,T){
 var cfgAll=[];try{cfgAll=(LSget('attapp:cfg.v2',{}).clinics)||[]}catch(e){cfgAll=[]}
 var td=(function(){try{return qcViewDate()}catch(e){return ymNow()+'-'+('0'+dayNow()).slice(-2)}})(),dow=new Date(td+'T00:00:00').getDay();
 var isOpenCl=function(cl){if(!cl||cl.active===false)return false;
  var days=(cl.days&&cl.days.length?cl.days:[6,0,1,2,3,4]);if(days.indexOf(dow)<0)return false;
  if((cl.hol||[]).some(function(x){return x.d===td}))return false;return true};
 var scope=null;try{scope=(window.__attClinics&&window.__attClinics())||null}catch(e){scope=null}
 var liveR=rows.filter(function(r){var cl=cfgAll[+r.id-1];return !cfgAll.length||isOpenCl(cl)});
 var closedR=cfgAll.map(function(cl,i){return{cn:i+1,name:cl.name||('منشأة '+(i+1)),op:isOpenCl(cl)}})
  .filter(function(x){return !x.op}).filter(function(x){return !scope||scope.map(Number).indexOf(+x.cn)>=0}).map(function(x){return x.name});
 var h='';
 if(liveR.length)h+='<div class="lv-facs">';
 liveR.forEach(function(r){
  h+='<div class="lv-fac"><div class="lv-fac-h"><b>'+esc(r.name)+'</b><span>إجمالي '+r.total+'</span></div>'+
   '<div class="lv-chips">'+chip('p','حاضر',r.p,0)+chip('a','غائب',r.a,0.15)+chip('l','إجازة',r.l,0.3)+chip('s','مرضي',r.s,0.45)+chip('h','عمل في عطلة',r.h,0.6)+chip('u','بدون أجر',r.u,0.75)+'</div>'+
   '<div class="lv-pend"><i></i>لم يسجل بعد <b>'+r.pending+'</b>'+(r.late?'<em class="lv-late">· متأخر '+r.late+'</em>':'')+'</div>'+
  '</div>'});
 try{window.__liveN=liveR.length}catch(e){}
 if(liveR.length)h+='</div>';
 if(closedR.length)h+='<div class="lv-closed">'+closedR.map(function(nm){return esc(nm)+' مغلقة اليوم'}).join(' · ')+'</div>';
 if(!rows.length)h+='<div class="lv-empty">لا توجد منشآت.</div>';
 return h}
function paintD1(rows,T){
 var n=rows.length||1,max=1;rows.forEach(function(r){if((r.onSite||0)>max)max=r.onSite});
 var bw=n<=4?17:(n<=6?12:9),cx=150,cy=150,r0=40,rmax=104,defs='';
 var h='<div class="lv-piew lv-3d"><i class="lv-floor"></i><svg viewBox="0 0 300 300" class="lv-pie">';
 rows.forEach(function(r,i){
  var a=-Math.PI/2+i*2*Math.PI/n,len=r0+(rmax-r0)*((r.onSite||0)/max),dl=(i*0.07).toFixed(2)+'s';
  var x1=cx+len*Math.cos(a),y1=cy+len*Math.sin(a);
  h+='<line x1="'+(cx+r0*Math.cos(a)).toFixed(1)+'" y1="'+(cy+r0*Math.sin(a)).toFixed(1)+'" x2="'+(cx+rmax*Math.cos(a)).toFixed(1)+'" y2="'+(cy+rmax*Math.sin(a)).toFixed(1)+'" stroke="#eef6f9" stroke-width="'+bw+'" stroke-linecap="round"/>';
  h+='<line x1="'+cx+'" y1="'+(cy+3.2).toFixed(1)+'" x2="'+(x1+1.2).toFixed(1)+'" y2="'+(y1+3.2).toFixed(1)+'" stroke="'+dark(FC[i%FC.length],0.76)+'" stroke-width="'+bw+'" stroke-linecap="round" pathLength="100" stroke-dasharray="100" class="lv-grow" style="animation-delay:'+dl+'"/>';
  var col=FC[i%FC.length];
  defs+='<linearGradient id="xgD1-'+i+'" gradientUnits="userSpaceOnUse" x1="'+cx+'" y1="'+cy+'" x2="'+x1.toFixed(1)+'" y2="'+y1.toFixed(1)+'"><stop offset="0" stop-color="'+tint(col,0.62)+'"/><stop offset="0.5" stop-color="'+tint(col,0.18)+'"/><stop offset="1" stop-color="'+col+'"/></linearGradient>';
  h+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x1.toFixed(1)+'" y2="'+y1.toFixed(1)+'" stroke="url(#xgD1-'+i+')" stroke-width="'+bw+'" stroke-linecap="round" pathLength="100" stroke-dasharray="100" class="lv-grow" style="animation-delay:'+dl+'"/>';
  var px=-Math.sin(a),py=Math.cos(a),gx0=cx+(r0+len)*0.42*Math.cos(a)-px*bw*0.24,gy0=cy+(r0+len)*0.42*Math.sin(a)-py*bw*0.24;
  h+='<line x1="'+gx0.toFixed(1)+'" y1="'+gy0.toFixed(1)+'" x2="'+(x1-px*bw*0.24).toFixed(1)+'" y2="'+(y1-py*bw*0.24).toFixed(1)+'" stroke="#ffffff" stroke-opacity=".6" stroke-width="'+(bw*0.22).toFixed(1)+'" stroke-linecap="round" class="lv-gl" style="animation-delay:'+(parseFloat(dl)+0.34).toFixed(2)+'s"/>';
  var tx=cx+(len+15)*Math.cos(a),ty=cy+(len+15)*Math.sin(a);
  h+='<text x="'+tx.toFixed(1)+'" y="'+(ty+5).toFixed(1)+'" text-anchor="middle" class="lv-dbig lv-num" data-cnt="'+r.onSite+'">'+r.onSite+'</text>';
  if(n<=4){h+='<text x="'+tx.toFixed(1)+'" y="'+(ty+18).toFixed(1)+'" text-anchor="middle" class="lv-dlbl">'+esc(shortName(r.name))+'</text>'}
 });
 h='<defs>'+defs+'</defs>'+h;
 h+='<circle cx="150" cy="150" r="40" fill="#ffffff" stroke="#e2eff5" stroke-width="1"/>';
 h+='<text x="150" y="146" text-anchor="middle" class="lv-dctr lv-num" data-cnt="'+T.onSite+'">'+T.onSite+'</text>';
 h+='<text x="150" y="162" text-anchor="middle" class="lv-dlbl">موجودون الآن</text>';
 h+='</svg></div>';
 return '<div class="lv-bsum"><div class="lv-bbig"><b>'+T.onSite+'</b><span>موجودون الآن</span></div>'+six(T)+'</div>'+h+legend(rows)}
function paintD2(rows,T){
 var n=rows.length||1,max=1;rows.forEach(function(r){if((r.onSite||0)>max)max=r.onSite});
 var th=n<=4?13:(n<=6?11:8),step=n<=6?th+4:12,r0=38,rmax=r0+(n-1)*step;
 var H=Math.round(2*rmax+26),cy=H/2,C0=2*Math.PI,defs='',rings='';
 rows.forEach(function(r,i){
  var rr=r0+i*step,col=PA[i%PA.length],dl=(i*0.08).toFixed(2)+'s';
  var frac=Math.max(0.03,(r.onSite||0)/max),fp=(frac*100).toFixed(2),C=C0*rr;
  defs+='<linearGradient id="xgD2-'+i+'" gradientUnits="userSpaceOnUse" x1="0" y1="'+cy+'" x2="300" y2="'+cy+'"><stop offset="0" stop-color="'+tint(col,0.55)+'"/><stop offset="0.6" stop-color="'+col+'"/><stop offset="1" stop-color="'+dark(col,0.9)+'"/></linearGradient>';
  rings+='<g transform="translate(1.4 2.8)"><circle cx="150" cy="'+cy+'" r="'+rr+'" fill="none" stroke="'+dark(col,0.6)+'" stroke-width="'+th+'" class="lv-gl" style="animation-delay:'+dl+'"/></g>';
  rings+='<circle cx="150" cy="'+cy+'" r="'+rr+'" fill="none" stroke="#eef6f9" stroke-width="'+th+'" class="lv-gl" style="animation-delay:'+dl+'"/>';
  rings+='<circle cx="150" cy="'+cy+'" r="'+rr+'" fill="none" stroke="url(#xgD2-'+i+')" stroke-width="'+th+'" stroke-linecap="round" transform="rotate(-90 150 '+cy+')" pathLength="100" stroke-dasharray="'+fp+' 100" class="lv-swpv" style="--sw:'+fp+';animation-delay:'+(parseFloat(dl)+0.05).toFixed(2)+'s"/>';
 });
 var h='<div class="lv-piew lv-3d lv-t2"><i class="lv-floor"></i><svg viewBox="0 0 300 '+H+'" class="lv-pie">';
 h+='<defs>'+defs+'</defs>'+rings;
 h+='<text x="150" y="'+(cy-1)+'" text-anchor="middle" class="lv-dctr lv-num" data-cnt="'+T.onSite+'">'+T.onSite+'</text>';
 h+='<text x="150" y="'+(cy+13)+'" text-anchor="middle" class="lv-dlbl">موجودون الآن</text>';
 h+='</svg></div>';
 return '<div class="lv-bsum"><div class="lv-bbig"><b>'+T.onSite+'</b><span>موجودون الآن</span></div>'+six(T)+'</div>'+h+legend2(rows,'طول قوس كل منشأة = عدد الموجودين فيها · من الداخل للخارج')}
function arcPath(cx,cy,r,a0,a1){var x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0),x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);
 var large=(a1-a0)>Math.PI?1:0;return 'M'+x0.toFixed(1)+','+y0.toFixed(1)+' A'+r+','+r+' 0 '+large+' 1 '+x1.toFixed(1)+','+y1.toFixed(1)}
function paintD3(rows,T){
 var tot=(T.onSite+T.out+T.absent+T.pending)||1,frac=T.onSite/tot;
 var A0=Math.PI,A1=Math.PI*2,cx=150,cy=160,defs='',h='<div class="lv-piew lv-3d lv-t3"><i class="lv-floor"></i><svg viewBox="0 0 300 190" class="lv-pie">';
 defs+='<linearGradient id="xgD3o" gradientUnits="userSpaceOnUse" x1="22" y1="0" x2="278" y2="0"><stop offset="0" stop-color="'+tint(COL.on,0.6)+'"/><stop offset="0.55" stop-color="'+tint(COL.on,0.12)+'"/><stop offset="1" stop-color="'+COL.on+'"/></linearGradient>';
 h+='<path d="'+arcPath(cx,cy,128,A0,A1)+'" fill="none" stroke="#e8f3f8" stroke-width="13" stroke-linecap="round"/>';
 if(frac>0){
  var e1=A0+(A1-A0)*frac;
  h+='<path d="'+arcPath(cx+1.5,cy+3,128,A0,e1)+'" fill="none" stroke="'+dark(COL.on,0.74)+'" stroke-width="13" stroke-linecap="round"/>';
  h+='<path d="'+arcPath(cx,cy,128,A0,e1)+'" fill="none" stroke="url(#xgD3o)" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="100" class="lv-swp"/>';
  h+='<path d="'+arcPath(cx,cy,128,A0,e1)+'" fill="none" stroke="#ffffff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round" transform="translate(0 -4.1)" pathLength="100" stroke-dasharray="100" class="lv-swp lv-gl"/>';
 }
 h='<defs>'+defs+'</defs>'+h;
 h+='<text x="150" y="130" text-anchor="middle" class="lv-dctr2 lv-num" data-cnt="'+T.onSite+'">'+T.onSite+'</text>';
 h+='<text x="150" y="150" text-anchor="middle" class="lv-dlbl">موجودون الآن من '+tot+' موظف</text>';
 h+='</svg></div>';
 h+='<div class="lv-distcap">توزيع '+T.onSite+' موجودين على المنشآت</div><div class="lv-dbar">';
 rows.forEach(function(r,i){h+='<i style="flex:'+Math.max(0.01,(r.onSite||0))+';background:'+PA[i%PA.length]+'"></i>'});
 h+='</div>';
 return '<div class="lv-bsum"><div class="lv-bbig"><b>'+T.onSite+'</b><span>موجودون الآن</span></div>'+six(T)+'</div>'+h+legend2(rows,'عدد الموجودين الآن في كل منشأة')}
var LAST=0,SEEN={},AIO=null;
function reduceMotion(){try{return !!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
function countUp(root){
 var els=[].slice.call(root.querySelectorAll('[data-cnt]'));if(!els.length)return;
 var t0=performance.now(),dur=680;
 function step(t){
  var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);
  for(var i=0;i<els.length;i++){els[i].textContent=Math.round((+els[i].getAttribute('data-cnt'))*e)}
  if(p<1)requestAnimationFrame(step);
  else for(var j=0;j<els.length;j++){els[j].textContent=els[j].getAttribute('data-cnt')}
 }
 requestAnimationFrame(step);
}
function animOnce(){
 var d=document.getElementById('xm-live');if(!d||SEEN[STY])return;
 SEEN[STY]=1;
 if(reduceMotion())return;
 var b=d.querySelector('.lv-in');if(!b)return;
 d.classList.add('lv-anim');countUp(b);
 setTimeout(function(){d.classList.remove('lv-anim')},1700);
}
var VIO=null;
function watch(){
 var d=document.getElementById('xm-live');
 if(!d)return;
 if(!VIO&&('IntersectionObserver' in window)){
  try{
   VIO=new IntersectionObserver(function(es){
    for(var i=0;i<es.length;i++){d.classList.toggle('lv-inview',!!es[i].isIntersecting)}
   },{threshold:0.05});
   VIO.observe(d);
  }catch(e){d.classList.add('lv-inview')}
 }else if(!VIO){d.classList.add('lv-inview')}
 if(SEEN[STY])return;
 if(AIO){try{AIO.disconnect()}catch(e){};AIO=null}
 if(!('IntersectionObserver' in window)){animOnce();return}
 try{
  AIO=new IntersectionObserver(function(es){
   for(var i=0;i<es.length;i++){if(es[i].isIntersecting){animOnce();if(AIO){AIO.disconnect();AIO=null}break}}
  },{threshold:0.22});
  AIO.observe(d);
 }catch(e){animOnce()}
}
function paint(){
 var d=ensure();if(!d)return;
 var rows=stats(),b=d.querySelector('.lv-in');if(!b)return;
 var T={onSite:sum(rows,'onSite'),present:sum(rows,'present'),late:sum(rows,'late'),absent:sum(rows,'absent'),out:sum(rows,'out'),pending:sum(rows,'pending')};
 var h=paintE(rows,T); /* v9-0-01h23: every live style renders the same per-facility block */
 h+='<div class="lv-ft">'+((typeof window.__liveN==='number')?window.__liveN:rows.length)+' منشأة مفتوحة · آخر تحديث '+new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})+'</div>';
 b.innerHTML=h;LAST=Date.now();try{d.classList.add('lv-inview')}catch(e){}
 watch();
}
window.__liveOpen=function(){paint()};
function tick(){
 var d=ensure();
 if(d&&(Date.now()-LAST>45000||!d.querySelector('.lv-in').innerHTML))paint();
}
var st2=document.createElement('style');st2.id='xm-live-css2';st2.textContent='#xm-live .lv-cards5 .lv-card{position:relative;padding:10px 8px;min-height:74px;justify-content:center}'+'#xm-live .lv-cards5 .lv-card.hero{min-height:88px}'+'#xm-live .lv-cards5 .lv-card .lv-cic{position:absolute;top:5px;inset-inline-start:6px;width:13px;height:13px;margin:0;opacity:.4;pointer-events:none;display:block}'+'#xm-live .lv-cards5 .lv-card .lv-cic svg{width:13px;height:13px;display:block}'+'#xm-live .lv-cards5 .lv-card .lv-cl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:0}'+'#xm-live .lv-cards5 .lv-card .lv-cl>b{font-size:28px;line-height:1;display:block;text-align:center;width:100%}'+'#xm-live .lv-cards5 .lv-card.hero .lv-cl>b{font-size:36px}'+'#xm-live .lv-cards5 .lv-card .lv-cl>span{position:absolute;left:3px;right:3px;bottom:7px;display:block;text-align:center;font-size:10.5px;line-height:1.15;white-space:normal;overflow:visible;text-overflow:clip}'+'#xm-live .lv-cards5 .lv-card.hero .lv-cl>span{font-size:12px;bottom:9px}';(document.head||document.documentElement).appendChild(st2);setInterval(tick,3000);setTimeout(tick,1500);try{document.addEventListener('click',function(ev){var t=ev.target;while(t&&t!==document){if(t.classList&&t.classList.contains('att-seg')){setTimeout(tick,0);setTimeout(tick,140);return}t=t.parentNode}},true)}catch(e){}
})();

/* ---------------- v8-5-77: employee files cloud sync (additive, silent) ----------------
   Uploads each employee photo/document once to private-files under clinic-docs/<org>/empfiles/<emp>/,
   keeps a light 64px thumb + path in a synced record (attapp:efiles.v1), and pulls the full file
   only when it is opened. Any failure stays local and retries quietly: never an error to the user. */
(function(){
'use strict';
var SB_URL='https://lvchyqtlxffoupvwnpuv.supabase.co',SB_KEY='sb_publishable_AAnr22BhFeJChGjmzUfQHQ_ZR21f8oq';
var BUCKET='private-files',REF='lvchyqtlxffoupvwnpuv',KEY='attapp:efiles.v1';
var diag={at:0,ok:null,err:'',path:'',stage:''};
window.__efDiag=function(){return diag};
function ls(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
var IDX=null;
function idx(){IDX=ls(KEY,{v:1,docs:{}})||{v:1,docs:{}};if(!IDX.docs)IDX.docs={};return IDX}
function saveIdx(){try{localStorage.setItem(KEY,JSON.stringify(IDX))}catch(e){}}
function token(){try{var raw=localStorage.getItem('sb-'+REF+'-auth-token');if(!raw)return null;var o=JSON.parse(raw);
 if(Array.isArray(o))o=o[0]||{};return o.access_token||null}catch(e){return null}}
function uid(t){try{var p=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');while(p.length%4)p+='=';
 var o=JSON.parse(atob(p));return o.sub||null}catch(e){return null}}
var ORG=null;
async function orgId(){if(ORG)return ORG;var t=token();if(!t)return null;var u=uid(t);if(!u)return null;
 try{var r=await fetch(SB_URL+'/rest/v1/org_members?select=org_id&user_id=eq.'+u+'&limit=1',{headers:{apikey:SB_KEY,Authorization:'Bearer '+t}});
 if(!r.ok)return null;var a=await r.json();if(!a||!a.length)return null;ORG=a[0].org_id;return ORG}catch(e){return null}}
function idb(){return new Promise(function(res,rej){var q=indexedDB.open('attapp-efiles',1);
 q.onupgradeneeded=function(){var d=q.result;if(!d.objectStoreNames.contains('docs'))d.createObjectStore('docs',{keyPath:'id'})};
 q.onsuccess=function(){res(q.result)};q.onerror=function(){rej(q.error||new Error('idb'))}})}
function store(mode,fn){return idb().then(function(db){return new Promise(function(res,rej){
 var t=db.transaction('docs',mode),s=t.objectStore('docs'),rq=fn(s);
 t.oncomplete=function(){db.close();res(rq?rq.result:null)};t.onerror=function(){db.close();rej(t.error)}})})}
function all(){return store('readonly',function(s){return s.getAll()}).then(function(a){return a||[]})}
function put(r){return store('readwrite',function(s){return s.put(r)})}
function thumbOf(blob,size){return new Promise(function(res){
 if(!blob||!/^image\//.test(blob.type||''))return res(null);
 createImageBitmap(blob).then(function(b){var c=document.createElement('canvas');c.width=c.height=size;
  var g=c.getContext('2d'),m=Math.min(b.width,b.height);
  g.drawImage(b,(b.width-m)/2,(b.height-m)/2,m,m,0,0,size,size);b.close();
  c.toBlob(function(t){res(t)},'image/jpeg',.55)}).catch(function(){res(null)})})}
function toB64(blob){return new Promise(function(res){var f=new FileReader();f.onload=function(){res(String(f.result||''))};f.onerror=function(){res('')};f.readAsDataURL(blob)})}
function fromB64(u){return new Promise(function(res){try{var m=/^data:([^;]+);base64,(.*)$/.exec(u);if(!m)return res(null);
 var s=atob(m[2]),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);res(new Blob([a],{type:m[1]}))}catch(e){res(null)}})}
async function upload(path,blob,mime){var t=token();if(!t){diag={at:Date.now(),ok:false,err:'no-session',path:path,stage:'auth'};return false}
 try{var r=await fetch(SB_URL+'/storage/v1/object/'+BUCKET+'/'+path,{method:'POST',
  headers:{apikey:SB_KEY,Authorization:'Bearer '+t,'Content-Type':mime||blob.type||'application/octet-stream','x-upsert':'true'},body:blob});
  if(r.ok){diag={at:Date.now(),ok:true,err:'',path:path,stage:'upload'};return true}
  var txt='';try{txt=await r.text()}catch(e){}
  diag={at:Date.now(),ok:false,err:('HTTP '+r.status+' '+txt).slice(0,400),path:path,stage:'upload'};return false}catch(e){
  diag={at:Date.now(),ok:false,err:String(e&&e.message||e).slice(0,200),path:path,stage:'upload'};return false}}
async function sign(path){var t=token();if(!t)return null;
 try{var r=await fetch(SB_URL+'/storage/v1/object/sign/'+BUCKET+'/'+path,{method:'POST',
  headers:{apikey:SB_KEY,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({expiresIn:3600})});
  if(!r.ok)return null;var j=await r.json();if(!j||!j.signedURL)return null;return SB_URL+'/storage/v1'+j.signedURL}catch(e){return null}}
function extOf(mime){mime=String(mime||'');if(mime.indexOf('png')>-1)return 'png';if(mime.indexOf('pdf')>-1)return 'pdf';
 if(mime.indexOf('webp')>-1)return 'webp';return 'jpg'}
var busy=false,SEEN=null;
async function delRemote(path){var t=token();if(!t||!path)return;
 try{await fetch(SB_URL+'/storage/v1/object/'+BUCKET+'/'+path,{method:'DELETE',headers:{apikey:SB_KEY,Authorization:'Bearer '+t}})}catch(e){}}
async function syncUp(){if(busy)return;busy=true;
 try{var org=await orgId();if(!org)return;var rows=await all(),ix=idx(),ch=false,cur={};
  rows.forEach(function(r){if(r&&r.id)cur[r.id]=1});
  if(SEEN){for(var k in SEEN){if(!cur[k]&&ix.docs[k]){var p=ix.docs[k].path;delete ix.docs[k];ch=true;delRemote(p)}}}
  SEEN=cur;
  for(var i=0;i<rows.length;i++){var r=rows[i];if(!r||!r.id||!r.blob)continue;
   var e=ix.docs[r.id];if(e&&e.path)continue;
   var path='clinic-docs/'+org+'/empfiles/'+r.emp+'/'+r.id+'.'+extOf(r.mime);
   /* v8-5-79: a thumbnail-only row must never be uploaded: it would overwrite the real file.
      Also: if the object already exists in the cloud, the local copy is only a preview of it. */
   if(r.__cloud||STUBID[r.id]){
    var th0=await thumbOf(r.blob,64);
    ix.docs[r.id]={emp:r.emp,kind:r.kind||'doc',name:r.name||'',mime:r.mime||'',added:r.added||'',
     path:r.__cloud||path,size:0,thumb:th0?await toB64(th0):'',at:Date.now()};
    ch=true;saveIdx();continue}
   if(await sign(path)){
    var th1=await thumbOf(r.blob,64);
    ix.docs[r.id]={emp:r.emp,kind:r.kind||'doc',name:r.name||'',mime:r.mime||'',added:r.added||'',
     path:path,size:0,thumb:th1?await toB64(th1):'',at:Date.now()};
    try{r.__cloud=path}catch(x){};if(r.__thumb){noteStub(r.id,r.blob)}else{try{r.__full=1}catch(x){};try{await put(r)}catch(x){}}
    ch=true;saveIdx();continue}
   var ok=await upload(path,r.blob,r.mime);if(!ok)return;
   var th=await thumbOf(r.blob,64);
   ix.docs[r.id]={emp:r.emp,kind:r.kind||'doc',name:r.name||'',mime:r.mime||'',added:r.added||'',
    path:path,size:r.blob.size||0,thumb:th?await toB64(th):'',at:Date.now()};
   ch=true;saveIdx();}
  if(ch)saveIdx();
 }catch(e){diag={at:Date.now(),ok:false,err:String(e&&e.message||e).slice(0,200),path:'',stage:'index'}}
 finally{busy=false}}
var STUB={},SIZES={},STUBID={};
function noteStub(id,blob){if(id)STUBID[id]=1;if(!blob||!blob.size)return;var k=blob.size+':'+(blob.type||'');
 (SIZES[k]=SIZES[k]||[]).push(id)}
try{var _cuo=URL.createObjectURL;URL.createObjectURL=function(b){var u=_cuo.call(URL,b);
 try{if(b&&b.size){var k=b.size+':'+(b.type||'');var a=SIZES[k];
  if(a&&a.length===1)STUB[u]=a[0]}}catch(e){}return u}}catch(e){}
async function syncDown(){try{var ix=idx(),rows=await all(),have={};
  rows.forEach(function(r){have[r.id]=1});
  var add=0;
  for(var id in ix.docs){var e=ix.docs[id];if(!e||!e.path)continue;
   if(have[id])continue;
   var b=e.thumb?await fromB64(e.thumb):null;if(!b)continue;
   try{b.__efid=id}catch(x){}
   noteStub(id,b);
   await put({id:id,emp:e.emp,kind:e.kind||'doc',name:e.name||'',mime:e.mime||'',blob:b,added:e.added||'',__cloud:e.path,__thumb:1});
   add++}
  if(add)window.dispatchEvent(new Event('attapp-efiles-changed'));
 }catch(e){diag={at:Date.now(),ok:false,err:String(e&&e.message||e).slice(0,200),path:'',stage:'hydrate'}}}
var FULLC={};
async function fullFor(id,path){if(FULLC[id])return FULLC[id];
 var u=await sign(path);if(!u)return null;
 try{var r=await fetch(u);if(!r.ok)return null;var b=await r.blob();if(!b||!b.size)return null;
  FULLC[id]=b;return b}catch(e){return null}}
async function prepExport(){
 var ix=null;try{ix=idx()}catch(x){ix=null}if(!ix||!ix.docs)ix={docs:{}};var rows=await all(),byId={};rows.forEach(function(r){if(r&&r.id)byId[r.id]=r});
 var skipped=0,fixed=0;
 for(var id in ix.docs){var e=ix.docs[id];if(!e||!e.path)continue;
  var r=byId[id];if(!r)continue;
  if(r.__full)continue;
  if(!r.__thumb){r.__full=1;try{delete r.__cloud}catch(x){};await put(r);fixed++;continue}
  var b=await fullFor(id,e.path);
  if(!b){skipped++;continue}
  try{b.__efid=id}catch(x){}
  r.blob=b;r.__full=1;try{delete r.__cloud}catch(x){}
  await put(r);fixed++}
 for(var id2 in byId){var r2=byId[id2];if(!r2||r2.__full||!r2.__thumb)continue;var e2=null;try{e2=(ix.docs||{})[id2]}catch(x){e2=null}if(e2&&e2.path)continue;skipped++}
  if(fixed)window.dispatchEvent(new Event('attapp-efiles-changed'));
 diag={at:Date.now(),ok:!skipped,err:skipped?('export-skipped '+skipped):'',path:'',stage:'prepExport'};
 return {fixed:fixed,skipped:skipped}}
window.__efPrepExport=prepExport;
window.__efStubState=async function(id){  try{   var rows=await all(),r=null;for(var i=0;i<rows.length;i++){if(rows[i]&&rows[i].id===id){r=rows[i];break}}   if(!r)return null;   if(r.__full)return true;   if(r.__thumb)return false;   var e=null;try{e=(idx().docs||{})[id]}catch(x){e=null}   if(!e||!e.path)return null;   return false}catch(x){return null}};
function onView(ev){try{var t=ev.target;if(!t)return;
 var u=t.currentSrc||t.src||'';if(!u||u.indexOf('blob:')!==0)return;
 var id=STUB[u];if(!id)return;var e=idx().docs[id];if(!e||!e.path)return;
 fullFor(id,e.path).then(function(b){if(!b)return;try{b.__efid=id}catch(x){}
  all().then(function(rows){var r=rows.filter(function(x){return x.id===id})[0];
   if(!r||r.__full)return;r.blob=b;r.__full=1;put(r).then(function(){window.dispatchEvent(new Event('attapp-efiles-changed'))})})})
 }catch(e){}}
document.addEventListener('click',onView,true);
var t0=0;
function tick(){var n=Date.now();if(n-t0<80000)return;t0=n;syncUp();syncDown()}
window.addEventListener('attapp-efiles-changed',function(){setTimeout(function(){t0=0;tick()},1200)});
window.addEventListener('online',function(){t0=0;tick()});
setTimeout(function(){tick()},6000);
setInterval(tick,30000);
})();

/* v8-5-99: center value inputs (numbers/amounts/times) app-wide */
(function(){
  var WORDS=/مبلغ|سعر|عدد|أيام|ايام|ساعات|ساعة|نسبة|نسبه|قيمة|قيمه|خصم|راتب|دقيقة|دقائق|يوم|شهر|حد|سلفة|سلفه|مكافأة|مكافاه|إضافي|اضافي|علاوة|ساعات|دخول|خروج|وقت|تاريخ|هاتف|جوال|موبايل|كود|رقم/;
  function numVal(v){return /^[\s\d\u0660-\u0669.,%:\/\-]*$/.test(v||'')}
  function pass(){
    try{
      var ins=document.querySelectorAll('#root input');
      for(var i=0;i<ins.length;i++){
        var el=ins[i],t=(el.getAttribute('type')||'text').toLowerCase();
        if(el.classList.contains('pf-crit-name'))continue;
        if(t==='search'||t==='email'||t==='password'||t==='file'||t==='checkbox'||t==='radio'||t==='range'||t==='color') continue;
        var val=el.value||'', ph=el.getAttribute('placeholder')||'';
        if(el.classList.contains('xm-num')){
          if(!el.classList.contains('pf-crit-number')&&(val.trim()==='' || !numVal(val))) el.classList.remove('xm-num');
          continue;
        }
        var ctx=ph;
        var w=el.closest('label,div,td,li');
        if(w) ctx+=' '+(w.textContent||'');
        if(el.previousElementSibling) ctx+=' '+(el.previousElementSibling.textContent||'');
        if(el.parentElement) ctx+=' '+(el.parentElement.textContent||'');
        ctx=(ctx||'').replace(/\s+/g,' ').slice(0,160);
        var meta=((el.id||'')+' '+(el.name||'')+' '+(typeof el.className==='string'?el.className:'')+' '+(el.getAttribute('data-k')||'')).toLowerCase();
        var ok=false;
        if(['number','tel','date','time','datetime-local','month'].indexOf(t)>=0) ok=true;
        else if(/^(numeric|decimal)$/.test((el.getAttribute('inputmode')||'').toLowerCase())) ok=true;
        else if(numVal(val)&&val.trim()!=='') ok=true;
        else if(WORDS.test(ctx)) ok=numVal(val)||val==='';
        else if(/num|amt|money|price|day|hour|min|qty|count|salary|rate|pct|percent|value/.test(meta)) ok=true;
        if(ok) el.classList.add('xm-num');
      }
    }catch(e){}
  }
  var t=null;
  function q(){ if(t) return; t=setTimeout(function(){t=null;pass()},250); }
  document.addEventListener('input',q,true);
  document.addEventListener('focusin',q,true);
  document.addEventListener('change',q,true);
  try{ new MutationObserver(q).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
  document.addEventListener('DOMContentLoaded',pass);
  setTimeout(pass,1200); setTimeout(pass,3000); setTimeout(pass,6000);
  window.xmNumPass=pass;
})();

/* v8-5-99: frame each block on attendance / finance / performance with a title */
(function(){
  var PAGES=['الحضور','المالية','أداء الموظفين','Attendance','Finance','Performance'];
  function actName(){
    var s=document.querySelector('.att-tabs8 .att-seg.on,.att-tabs8 .att-seg.is-on');
    return s?(s.textContent||'').trim():'';
  }
  function addTitle(b,name,own){
    if(!b)return;
    b.classList.add('xm-blk');
    if(own){b.classList.add('xm-blk-ownh');return}
    var t=b.querySelector(':scope>.xm-blk-h');
    if(!t){t=document.createElement('div');t.className='xm-blk-h';t.textContent=name;b.insertBefore(t,b.firstChild)}
    else if(t.textContent!==name){t.textContent=name}
  }
  function pass(){
    try{
      var a=actName();var hit=false;
      for(var i=0;i<PAGES.length;i++){if(a&&a.indexOf(PAGES[i])>=0){hit=true;break}}
      var bars=document.querySelectorAll('.att-datebar');
      for(var j=0;j<bars.length;j++){
        var tx=(bars[j].textContent||'').trim();
        var nm=/\d{4}-\d{2}-\d{2}/.test(tx)?'اليوم':'الشهر';
        addTitle(bars[j],nm,false);
        try{var bt=bars[j].querySelector(':scope>.xm-blk-h');var fb=bars[j].querySelector('.att-btn');if(bt&&fb&&bt!==fb.nextElementSibling)bars[j].insertBefore(bt,fb.nextElementSibling);var B=bars[j];B.style.setProperty('display','flex','important');B.style.setProperty('align-items','center','important');B.style.setProperty('justify-content','flex-start','important');var AB=B.querySelectorAll('.att-btn');var NB=AB[AB.length-1];if(NB)NB.style.setProperty('margin-inline-start','auto','important');var DD=B.querySelector('.att-date');B.style.setProperty('position','relative','important');if(DD){DD.style.setProperty('position','absolute','important');DD.style.setProperty('left','50%','important');DD.style.setProperty('top','50%','important');DD.style.setProperty('transform','translate(-50%,-50%)','important');DD.style.setProperty('margin','0','important')}B.style.setProperty('gap','10px','important');B.style.setProperty('background','#f4fafc','important');B.style.setProperty('border','1px solid #d7e7ee','important');B.style.setProperty('border-radius','14px','important');B.style.setProperty('padding','10px 10px','important');B.style.setProperty('min-height','80px','important');B.style.setProperty('box-sizing','border-box','important');B.style.setProperty('max-width','100%','important');B.style.setProperty('overflow','hidden','important');B.style.setProperty('box-shadow','0 2px 8px rgba(30,86,104,.06)','important');if(bt){bt.style.setProperty('grid-column','auto','important');bt.style.setProperty('grid-row','auto','important');bt.style.setProperty('order','0','important');bt.style.setProperty('margin','0','important');bt.style.setProperty('width','auto','important');bt.style.setProperty('font-size','15px','important');bt.style.setProperty('white-space','nowrap','important');bt.style.setProperty('align-self','center','important')}}catch(e){}
      }
      if(!hit)return;
      addTitle(document.querySelector('.lv-inview'),'',true);
      addTitle(document.getElementById('fin-hub'),'السلف والمالية',false);
      var pr=document.getElementById('xm-perf');
      if(pr){pr.setAttribute('data-xmblk',(a.indexOf('Performance')>=0)?'Performance & criteria':'الأداء والمعايير')}
    }catch(e){}
  }
  var t=null;
  function q(){if(t)return;t=setTimeout(function(){t=null;pass()},300)}
  document.addEventListener('click',q,true);
  try{new MutationObserver(q).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
  setInterval(pass,2000);
})();
/* v8-5-99: attendance screen split in two columns (attendance right, daily performance left) */
(function(){
  var ACT=['\u0627\u0644\u062d\u0636\u0648\u0631','Attendance'];
  /* v9-0-00: old branch filter back on the attendance column (mirrors the quick-check selection) */
  function bfOff(){var r=document.getElementById('xm-bf');if(r&&r.parentNode)r.parentNode.removeChild(r)}
  function bfCfg(){try{var c=JSON.parse(localStorage.getItem('attapp:cfg.v2')||'{}');var o=(c.clinics||[]).map(function(x,i){return {n:i+1,name:String((x&&x.name)||('\u0639\u064a\u0627\u062f\u0629 '+(i+1))),active:!(x&&x.active===false)}});return o.filter(function(x){return x.active})}catch(e){return []}}
  function bfEsc(v){return String(v==null?'':v).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function bfCur(){try{var o=JSON.parse(localStorage.getItem('attnav:v1')||'{}');return +o['att.c']||1}catch(e){return 1}}
  function bfAll(){try{var o=JSON.parse(localStorage.getItem('attapp:xm.qc')||'{}');return !!(o&&o.c==='all')}catch(e){return false}}
  function bfPick(k){
    try{
      if(k==='all'){var a=document.querySelector('#xm-qc .xm-qc-cl .xm-qc-chip[data-k="all"]');if(a){a.click();return}
        var q=document.querySelector('#xm-qc .xm-qc-cl .xm-qc-chip');if(q)q.click();return}
      var qc=document.querySelector('#xm-qc .xm-qc-cl .xm-qc-chip[data-k="'+k+'"]');
      if(qc){qc.click();return}
      var nm='',cs=bfCfg();for(var i=0;i<cs.length;i++){if(cs[i].n===+k)nm=cs[i].name}
      var chips=[].slice.call(document.querySelectorAll('.att-office .att-seg'));
      for(var j=0;j<chips.length;j++){if((chips[j].textContent||'').trim()===nm){chips[j].click();return}}
    }catch(e){}
  }
  function bf(){
    try{
      var shell=document.querySelector('#root .att-card');if(!shell)return;
      var list=shell.querySelector('.att-list');
      var cs=bfCfg();
      if(!list||cs.length<2){bfOff();return}
      var row=document.getElementById('xm-bf');
      if(!row){row=document.createElement('div');row.id='xm-bf';row.dir='rtl';list.parentNode.insertBefore(row,list)}
      var all=bfAll(),cur=bfCur(),h='';
      h+='<button type="button" class="xm-bf-c'+(all?' on':'')+'" data-k="all">\u0627\u0644\u0643\u0644</button>';
      for(var i=0;i<cs.length;i++){var c=cs[i];h+='<button type="button" class="xm-bf-c'+((!all&&c.n===cur)?' on':'')+'" data-k="'+c.n+'">'+bfEsc(c.name)+'</button>'}
      if(row.getAttribute('data-sig')!==h){row.innerHTML=h;row.setAttribute('data-sig',h)}
      if(!row.__w){row.__w=1;row.addEventListener('click',function(ev){
        var bt=ev.target.closest('button');if(!bt)return;
        bfPick(bt.getAttribute('data-k'));
        setTimeout(bf,80);setTimeout(bf,500);
      })}
    }catch(e){}
  }
  function pass(){
    try{
      var shell=document.querySelector('#root .att-card');if(!shell)return;
      var s=document.querySelector('.att-tabs8 .att-seg.on,.att-tabs8 .att-seg.is-on');
      var a=s?(s.textContent||'').trim():'';var on=false;
      for(var i=0;i<ACT.length;i++){if(a&&a.indexOf(ACT[i])>=0){on=true;break}}
      if(on){shell.classList.add('xm-split');bf()}else{shell.classList.remove('xm-split');bfOff()}
    }catch(e){}
  }
  var tq=null;function q(){if(tq)return;tq=setTimeout(function(){tq=null;pass()},350)}
  document.addEventListener('click',q,true);
  try{new MutationObserver(q).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
  setInterval(pass,2000);setTimeout(pass,1200);
})();
/* v8-5-99: team-indicator settings (per facility) + one team aggregate function */
(function(){
  var K='attapp:teamic.v1';
  function RD(){try{var o=JSON.parse(localStorage.getItem(K)||'null');if(!o||!o.m)o={v:1,m:{},last:1};return o}catch(e){return {v:1,m:{},last:1}}}
  function WR(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
  function clNames(){try{var c=JSON.parse(localStorage.getItem('attapp:cfg.v2')||'{}');return (c.clinics||[]).map(function(x,i){return x.name||('عيادة '+(i+1))})}catch(e){return []}}
  window.XM_TEAMCFG=function(cl){var o=RD(),r=(o.m||{})[String(cl)]||{};return {rule:r.rule||'avg',under:r.under||'in'}};
  window.XM_TEAMSET=function(cl,p){var o=RD();o.m=o.m||{};var k=String(cl);o.m[k]=Object.assign({},o.m[k]||{},p);o.last=+cl||1;WR(o);try{document.dispatchEvent(new CustomEvent('xm-teamic'))}catch(e){}};
  window.XM_TEAMAGG=function(rows,cl,minCov){
    var cfg=window.XM_TEAMCFG(cl),min=(minCov==null?80:+minCov),used=[],exc=[];
    (rows||[]).forEach(function(r){
      if(!r||r.pct==null)return;
      if((+r.cov||0)<min){if(cfg.under==='out'){exc.push(r)}else{used.push(r)}}else{used.push(r)}
    });
    var pct=null;
    if(used.length){
      if(cfg.rule==='wsum'){var a=0,p=0;used.forEach(function(r){a+=(+r.ach||0);p+=(+r.poss||0)});pct=p>0?Math.round(a/p*1000)/10:null}
      else{var s=0;used.forEach(function(r){s+=(+r.pct||0)});pct=Math.round(s/used.length*10)/10}
    }
    return {pct:pct,used:used.length,excluded:exc,rule:cfg.rule,under:cfg.under};
  };
  var OPT={
    rule:[
      ['avg','متوسط نسب الموظفين','كل موظف وزنه زي التاني مهما كان عدد أيامه. الرقم بيتأثر بأي موظف عنده أيام قليلة.'],
      ['wsum','مجموع الدرجات ÷ مجموع المتاح','اللي عنده أيام أكتر وزنه أكبر، والموظف بأيام قليلة مابيغيّرش الرقم كتير.']
    ],
    under:[
      ['in','يدخل الحساب','الموظف اللي تغطيته أقل من الحد الأدنى بيتحسب بنسبته زي أي حد تاني.'],
      ['out','يستبعد من رقم الفريق','بيتشال من رقم الفريق، وبيظهر في بكس «مستبعد» عشان يبقى واضح مين اتشال.']
    ]
  };
  var panel=null,curCl=1;
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function draw(){
    if(!panel)return;
    var names=clNames(),cfg=window.XM_TEAMCFG(curCl);
    var chips='';
    for(var i=0;i<Math.max(names.length,1);i++){
      var n=(i+1);
      chips+='<button type="button" class="xm-ti-chip'+(n===curCl?' on':'')+'" data-cl="'+n+'">'+esc(names[i]||('عيادة '+n))+'</button>';
    }
    function opts(k){return OPT[k].map(function(o){
      return '<button type="button" class="xm-ti-opt'+(cfg[k]===o[0]?' on':'')+'" data-k="'+k+'" data-v="'+o[0]+'">'+
        '<span class="xm-ti-rd"></span><span class="xm-ti-tx"><b>'+esc(o[1])+'</b><small>'+esc(o[2])+'</small></span></button>';
    }).join('')}
    panel.innerHTML='<div class="xm-ti-hd"><button type="button" class="xm-ti-back" id="xm-ti-back" aria-label="رجوع"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10 H11 L11 5 L4 12 L11 19 L11 14 H20 Z" fill="#fff"/></svg></button><b>إعدادات أداء الموظفين</b></div>'+
      '<div class="xm-ti-body"><div class="xm-ti-card">'+
      '<div class="xm-ti-ttl">التحكم في مؤشرات الفريق</div>'+
      '<div class="xm-ti-lbl">المنشأة</div><div class="xm-ti-chips">'+chips+'</div>'+
      '<div class="xm-ti-lbl">قاعدة حساب الأداء العام للفريق</div>'+opts('rule')+
      '<div class="xm-ti-lbl">الموظف اللي تغطيته أقل من الحد الأدنى (80%)</div>'+opts('under')+
      '<div class="xm-ti-note">الإعداد بيتحفظ لكل منشأة لوحدها، ورقم الفريق بيتحدّث فوراً لما تختار.</div>'+
      '</div></div>';
  }
  function closePanel(){try{if(panel)panel.remove()}catch(e){}panel=null;try{alert('تعذر فتح إعدادات أداء الموظفين. اعمل تحديث للصفحة وجرب تاني.')}catch(e){}}
  function open(){
    if(panel){try{draw()}catch(e){closePanel()}return}
    panel=document.createElement('div');panel.id='xm-tiset-p';
    document.body.appendChild(panel);
    panel.addEventListener('click',function(ev){
      var b=ev.target.closest?ev.target.closest('button'):null;if(!b)return;
      if(b.id==='xm-ti-back'){panel.remove();panel=null;return}
      if(b.getAttribute('data-cl')){curCl=+b.getAttribute('data-cl');try{draw()}catch(e){closePanel()}return}
      var k=b.getAttribute('data-k'),v=b.getAttribute('data-v');
      if(k&&v){var p={};p[k]=v;try{window.XM_TEAMSET(curCl,p);draw()}catch(e){closePanel()}return}
    });
    curCl=RD().last||1;
    try{draw()}catch(e){closePanel()}
  }
  function inject(){return;
    try{
      var box=document.getElementById('set-cards');
      if(!box)return;
      if(document.getElementById('xm-tiset'))return;
      var src=box.querySelector('.set-card .set-ic');
      var btn=document.createElement('button');
      btn.type='button';btn.id='xm-tiset';btn.className='att-btn set-card';
      btn.innerHTML='<span class="set-ic">'+(src?src.innerHTML:'')+'</span>'+
        '<span class="set-tx"><b>إعدادات أداء الموظفين</b><small>التحكم في مؤشرات الفريق وقاعدة حساب الأداء العام</small></span>';
      btn.addEventListener('click',open);
      box.appendChild(btn);
      try{if(obs)obs.disconnect()}catch(e){}try{if(tm)clearInterval(tm)}catch(e){}
    }catch(e){}
  }
  var t=null,obs=null,tm=null;function q(){if(t)return;t=setTimeout(function(){t=null;inject()},400)}
  try{obs=new MutationObserver(q);obs.observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
  document.addEventListener('click',q,true);
  window.__xmOpenTiset=open;
})();

/* ---------------- v9-0-01h5: two-column "add financial item" screen (additions right, deductions left) ----------------
   Additive CSS only. Desktop shows the two columns side by side; below 760px they stack with a clear coloured header. */
(function(){try{
  if(document.getElementById('xm-fin-css'))return;
  var st=document.createElement('style');st.id='xm-fin-css';
  st.textContent=
    '.fin-split{display:grid;grid-template-columns:1fr;gap:12px;align-items:start}'+
    '@media(min-width:760px){.fin-split{grid-template-columns:1fr 1fr;gap:14px}}'+
    '.fin-col{background:#fff;border:1px solid #d7e7ee;border-radius:16px;padding:10px 12px 12px;box-shadow:0 2px 10px rgba(30,86,104,.05)}'+
    '.fin-col.add{border-top:3px solid #0f9d8a}'+
    '.fin-col.ded{border-top:3px solid #c0392b}'+
    '.fin-col-hd{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:2px 0 10px}'+
    '.fin-col-hd b{font-size:14.5px}'+
    '.fin-col.add .fin-col-hd b{color:#0b6b5c}'+
    '.fin-col.ded .fin-col-hd b{color:#9b2c2c}'+
    '.fin-col-hd small{font-size:11.5px;color:#5b7480}'+
    '.fin-lbl{font-size:11.5px;font-weight:700;color:#5b7480;margin:12px 0 6px}'+
    '.fin-pick{margin-top:6px}'+
    '.fin-ck{display:flex;align-items:center;gap:8px;font-size:12.5px;padding:5px 2px}'+
    '.fin-ck input{width:16px;height:16px;accent-color:#31accc}';
  (document.head||document.documentElement).appendChild(st);
}catch(e){}})();

/* ---------------- v9-0-01h5: one unified hover rule for every interactive element ----------------
   Additive only: sits inside @media (hover:hover) so touch devices never see it. Cards keep their
   own existing hover (translateY(-3px) scale(1.02)); this covers everything else - buttons, chips,
   tabs, nav icons, list rows - and any new button inherits it automatically. Never remove. */
(function(){try{
  if(document.getElementById('xm-hover-css'))return;
  var st=document.createElement('style');st.id='xm-hover-css';
  st.textContent='@media (hover:hover){'+
    ':is(button:not(:disabled),[role=button],a[href],summary,.att-chip,.att-btn,.att-seg,.btt,.task-row,.xs-l button,.xt-bell,.mp-langbtn,.att-actions button,.att-hd button):not(.set-card):not(.fin-card):not(.gc-card):not(.att-card):not(.xt-card):not(.gt-card):not(.xt-kpi):hover{'+
      'box-shadow:0 6px 14px rgba(30,86,104,.16);border-color:#bfe6f0;filter:brightness(1.03)}'+
    ':is(.att-row,.att-kv,tr):hover{background:#f6fbfd;box-shadow:inset 0 0 0 1px #e3f2f7}'+
  '}';
  (document.head||document.documentElement).appendChild(st);
}catch(e){}})();

/* ---------------- v9-0-02: each home icon opens its own full page, with a back control ----------------
   Additive only: the existing tabs keep working exactly as before; this just hides the icon grid while a
   section page is open and puts a «رجوع» control at the top-left that returns to the home page. */
(function(){
  'use strict';
  var HOME='الرئيسية',BTN=null,LAST='#';
  function bar(){var bs=document.querySelectorAll('.att-tabs8');for(var i=0;i<bs.length;i++){
    var c=' '+(bs[i].className||'')+' ';
    if(c.indexOf('att-subtabs')>=0||c.indexOf('att-office')>=0)continue;
    if((bs[i].textContent||'').indexOf(HOME)>=0)return bs[i]}return null}
  function activeName(){var b=bar();if(!b)return null;var s=b.querySelector('.att-seg.is-on');
    return s?String(s.textContent||'').trim():null}
  function style(){if(document.getElementById('xm-page-css'))return;
    var st=document.createElement('style');st.id='xm-page-css';
    st.textContent='html.att-page .att-tabs8:not(.att-subtabs):not(.att-office){display:none!important}'+
      '#xm-back{display:none;direction:ltr;align-items:center;justify-content:center;gap:0;margin:0;padding:0;'+
      'background:#1c7f96;color:#fff;border:0;border-radius:15px;box-shadow:0 4px 12px rgba(28,127,150,.35);'+
      'cursor:pointer;width:56px;height:48px;min-width:56px;min-height:48px;max-width:none;box-sizing:border-box}'+
      '#xm-back svg{display:block;flex:0 0 auto;margin:0;min-width:24px;min-height:24px}'+
      'html.att-page #xm-back{display:inline-flex}'+
      '#xm-back{transform:none;will-change:auto;box-shadow:0 4px 12px rgba(28,127,150,.35)}'+
      '#xm-back svg{transform:none!important;flex:0 0 auto;min-width:24px;min-height:24px}';
    (document.head||document.documentElement).appendChild(st)}
  function button(){if(BTN&&BTN.parentNode)return BTN;
    var b=document.createElement('button');b.id='xm-back';b.type='button';b.setAttribute('aria-label','رجوع');
    b.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="M20 10 H11 L11 5 L4 12 L11 19 L11 14 H20 Z" fill="#fff"/></svg>';
    b.addEventListener('click',function(){
      var m=bar();if(!m)return;var bs=m.querySelectorAll('.att-seg');
      for(var i=0;i<bs.length;i++){if(String(bs[i].textContent||'').trim().indexOf(HOME)>=0){bs[i].click();break}}
      LAST='#';setTimeout(sync,0);setTimeout(sync,120)});
    BTN=b;return b}
  function sync(){var a=activeName();if(a===LAST)return;LAST=a;
    var on=!!a&&a.indexOf(HOME)<0;style();
    try{document.documentElement.classList.toggle('att-page',on)}catch(e){}
    if(on){var b=button();try{b.style.setProperty('grid-column','1 / -1','important');b.style.setProperty('justify-self','end','important')}catch(e){}try{var hd=document.querySelector('#root>.att-card header.att-h')||document.querySelector('#root header.att-h');if(hd){hd.style.setProperty('position','relative','important');hd.style.setProperty('padding-inline-end','68px','important');b.style.setProperty('position','absolute','important');b.style.setProperty('left','0','important');b.style.setProperty('right','auto','important');b.style.setProperty('top','-3px','important');b.style.setProperty('margin','0','important');b.style.setProperty('order','0','important');if(b.parentNode!==hd)hd.appendChild(b)}else{var host=document.querySelector('#root>.att-card')||document.querySelector('#root');if(host){var ref=null,k=host.children;for(var ci=0;ci<k.length;ci++){var ch=k[ci];if(ch===b)break;var hh=ch.getBoundingClientRect().height;var isTop=(ch.classList.contains('att-banner')||ch.classList.contains('xm-blk-h')||(hh<2&&ch.tagName!=='SECTION'&&!ch.querySelector('button,input,select,textarea')));if(isTop)ref=ch;else break}if(ref){if(ref.nextElementSibling!==b)host.insertBefore(b,ref.nextElementSibling)}else{var bn=document.querySelector('.att-banner');if(bn&&bn.parentNode){if(bn.nextElementSibling!==b)bn.parentNode.insertBefore(b,bn.nextElementSibling)}else if(b.parentNode!==host)host.insertBefore(b,host.firstChild)}}}}catch(e){}}}
  var t=null;function q(){if(t)return;t=setTimeout(function(){t=null;sync()},60)}
  try{new MutationObserver(q).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})}catch(e){}
  document.addEventListener('click',q,true);
  setInterval(sync,1500);setTimeout(sync,800);
})();

/* ---------------- v9-0-01h25: xm-feedback ----------------
   The single source of hover / press feedback.
   Hover: small controls and big cards lift 2px with shadow, border colour and a light brightness lift.
   Press: never any transform anywhere (transform/translate/scale/rotate forced to none on :active).
   Page shell (html, body, #root, main, section, .att-sec, .att-page) can never transform at all.
   The block keeps itself last in <head> so no later style sheet can cancel it. */
(function(){
  var SMALL=':is(#root,html) :is(button:not(:disabled),[role=button],a[href],summary,.att-seg,.att-btn,.att-chip,.att-datebar button,.att-tabs8 button,.xt-chips button,.xt-tabs button,.xs-l button,.xt-bell,.mp-langbtn,.btt,.att-actions button,.att-hd button,.set-card,.fin-card,.pfg-stage,.pfg-bar)';var CARDS=':is(#root,html) :is(.att-card,.gt-card,.xt-card,.fin-card,.gc-card,.set-card,.gt-c,.xt-kpi,.pfg-wrap)';var CSS='@media (hover:hover){'+SMALL+':hover{transform:translateY(-2px)!important;translate:none!important;box-shadow:0 6px 14px rgba(30,86,104,.16)!important;border-color:#bfe6f0!important;filter:brightness(1.03)}'+CARDS+':hover{transform:translateY(-2px)!important;translate:none!important;box-shadow:0 10px 24px rgba(30,86,104,.14)!important;border-color:#cfeaf2!important;filter:brightness(1.01)}'+'}';var CSS2='#root *:active,html *:active,:is(#root,html) *:active{transform:none!important;translate:none!important;scale:none!important;rotate:none!important}';var CSS3='#xm-back{box-shadow:0 4px 12px rgba(28,127,150,.35)}'+'#xm-back:hover{transform:translateY(-2px)!important;box-shadow:0 6px 14px rgba(30,86,104,.16)!important;filter:brightness(1.03)}'+'#xm-back:active{transform:none!important;background:#187488;filter:brightness(.97)}'+'#xm-back svg,#xm-back:hover svg,#xm-back:active svg{transform:none!important;flex:0 0 auto;min-width:24px;min-height:24px}';var CSS4='html,body,#root,main,section,.att-sec,.att-page,.att-wrap{transform:none!important;translate:none!important;scale:none!important;rotate:none!important}';CSS=CSS+CSS2+CSS3+CSS4;
  var st=document.getElementById('xm-feedback');
  if(!st){st=document.createElement('style');st.id='xm-feedback'}
  st.textContent=CSS;
  var put=function(){try{(document.head||document.documentElement).appendChild(st)}catch(e){}};
  put();
  try{
    var mo=new MutationObserver(function(ms){
      for(var i=0;i<ms.length;i++){
        var an=ms[i].addedNodes;
        for(var j=0;j<an.length;j++){
          var n=an[j];
          if(n&&n.nodeType===1&&n.tagName==='STYLE'&&n!==st){put();return}
        }
      }
    });
    mo.observe(document.head||document.documentElement,{childList:true});
  }catch(e){}
})();

/* v8-5-102: top bar - the logo owns its trailing gap in one place, physical right margin so the
   spacing is identical in Arabic and English. Replaces the old #mp-lang margin-inline-end:14px in
   index.html, which landed on the logo side in Arabic and on the bell side in English. */
(function(){
 try{
  if(document.getElementById('xm-hdr16'))return;
  var st=document.createElement('style');st.id='xm-hdr16';
  st.textContent='#mp-bar .xt-lg,#mp-bar img.xt-lg,.gt-top .xt-lg{margin-right:12px!important;margin-inline-end:12px!important;margin-left:0!important;margin-inline-start:0!important}'+
   '#mp-lang,#gt-lng,#mp-bar .mp-langbtn{margin-left:0!important;margin-right:0!important;margin-inline-start:0!important;margin-inline-end:0!important}'+
   '#mp-bar .xt-bell,.gt-top .xt-bell{margin-left:0!important;margin-right:0!important;margin-inline-start:0!important;margin-inline-end:0!important}';
  document.head.appendChild(st);
 }catch(e){}
})();

/* v9-0-28: the loading gate can never stay on top of a rendered page */
(function(){try{
 function appReady(){var r=document.getElementById('root');if(!r)return false;if(r.children&&r.children.length>0)return true;return !!(r.querySelector&&r.querySelector('.att-card,.att-tabs,.att-tabs8,.set-cards,.pg-ttl,.att-h'))}
 function isLogin(g){return !!(g.querySelector&&g.querySelector('input[type=password],input[type=email],#gt-in,#gt-big,.gt-big'))}
 function hide(why){var g=document.getElementById('mp-gate');if(!g||g.hidden)return false;if(isLogin(g))return false;if(g.querySelector('#ad-b,.xt-tabs,#rc-adm'))return false;g.hidden=true;try{document.documentElement.classList.remove('mpg-pending')}catch(e){}try{window.__gateForced=why}catch(e){}try{var l=document.getElementById('mp-loading');if(l&&l.parentNode)l.parentNode.removeChild(l)}catch(e){}return true}
 var t0=Date.now(),iv=setInterval(function(){
   if(!appReady())return;
   if(document.getElementById('mp-loading')){if(hide('loading-after-render'))clearInterval(iv);return}
   if(Date.now()-t0>9000){if(hide('cap-9s'))clearInterval(iv)}
 },400);
}catch(e){}})();
