const $=i=>document.getElementById(i),KEY='sie-pictures-1',DAY=864e5,NEXT=[0,1,3,7,16,35];
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const bold=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'),plain=s=>s.replace(/\*\*/g,'');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const byId=Object.fromEntries(COURSE.map(c=>[c.id,c])),POOL={},CODE={};
/* Every question gets an id from its chapter and its first words. */
const pool=(k,c,x)=>{k.id=c.id+'.'+(k.q||k.flip).slice(0,40);k.ch=c;k.extra=x;POOL[k.id]=k;if(k.q)CODE[k.code=hash(k.id).toString(36)]=k};
COURSE.forEach(c=>{c.cards.forEach(k=>{if(k.q||k.flip)pool(k,c,0)});c.more=(BANK[c.id]||[]).map(([q,a,x])=>{const k={q,a,x};pool(k,c,1);return k})});

/* Progress: done{chapter:time} pos{chapter:card} q{question:[level,due,time]} ex: practice exam under way. c is the course version that pos belongs to. */
const blank=()=>({v:1,c:2,done:{},pos:{},q:{},wipe:0,ex:null,last:null});let S=blank();
const up=o=>{if(!o||o.v!==1)return null;o={...blank(),...o,c:o.c||1};if(o.c<2){const p={};for(const k in o.pos)if(byId[k])p[k]=(OLDPOS[k]||[])[o.pos[k]]??0;o.pos=p;o.c=2}
 const tail={};for(const id in POOL)tail[id.slice(id.indexOf('.')+1)]=id;const q={};for(const k in o.q){const id=POOL[k]?k:tail[k.slice(k.indexOf('.')+1)]||k;q[id]=o.q[k]}o.q=q;return o};
const newer=(a,b)=>!a?b:!b?a:(a.m||0)>=(b.m||0)?a:b;
const merge=(a,b)=>{b=up(b);if(!b)return a;if((b.wipe||0)>(a.wipe||0))return b;if((a.wipe||0)>(b.wipe||0))return a;const o={...blank(),wipe:a.wipe||0};o.done={...b.done,...a.done};for(const s of[a.pos,b.pos])for(const k in s)if(!o.done[k])o.pos[k]=Math.max(o.pos[k]||0,s[k]);for(const s of[a.q,b.q])for(const k in s)if(!o.q[k]||s[k][2]>o.q[k][2])o.q[k]=s[k];o.ex=newer(a.ex,b.ex);o.last=newer(a.last,b.last);return o};
try{S=merge(S,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
/* saved to the account one write at a time, a moment after the last change */
let remote=null,timer=0,writing=0,dirty=0;
const push=()=>{dirty=1;clearTimeout(timer);if(remote&&!writing)timer=setTimeout(flush,1500)};
async function flush(){if(!remote||writing||!dirty)return;clearTimeout(timer);dirty=0;writing=1;try{await remote.set(JSON.parse(JSON.stringify(S)))}catch(e){}writing=0;if(dirty)push()}
const save=quiet=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(!quiet)push()};
(async()=>{try{if(!window.claude?.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const doc=db.doc('data/users/'+id+'/progress'),s=await doc.get();if(!s.exists&&s.metadata?.fromCache)return;if(s.exists)S=merge(S,JSON.parse(JSON.stringify(s.data())));remote=doc;save();$('saved').textContent='Your progress is saved to your account, so it follows you to other devices.';if(!deck)home()}catch(e){}})();
const mark=(id,ok)=>{const o=S.q[id]||[0,0,0],l=ok?Math.min(o[0]+1,5):0;S.q[id]=[l,Date.now()+NEXT[l]*DAY,Date.now()];save()};
const due=()=>Object.keys(S.q).filter(k=>POOL[k]&&S.q[k][1]<=Date.now()).sort((a,b)=>S.q[a][0]-S.q[b][0]);
const mins=c=>Math.max(2,Math.round(c.cards.length/4.5));

/* ---------- Home ---------- */
{const s=(x,w)=>{const q=world('city',x,w);return q.far+q.mid},A0=$('heroArt');
A0.innerHTML=`<svg viewBox="-360 -30 1080 300" style="aspect-ratio:1080/300">${s(-370,730)}<g opacity=".8">${world('city',-370,730).near}</g>${E(180,262,150,8,'#000','opacity=".16"')}${TR('translate(-62 252) scale(1.05)',walker(5))}${TR('translate(424 252) scale(-1.05 1.05)',walker(3))}${TR('translate(-190 200) scale(.96)',ICON.bank())}${TR('translate(552 200) scale(.96)',ICON.factory())}${P('M180 158L222 262H138Z',WD2)+P('M180 158L222 262H190Z','#000','opacity=".16"')+P('M180 180L204 248H156Z',WD)}<g class="tilt" style="transform-origin:180px 156px">${R(30,148,300,14,WD,6)+SR(30,157,300,5,.16,2)+HR_(34,149.500,292,2.500,.35,1)}${TR('translate(82 90) scale(1.06)',person(1))}${TR('translate(280 92) scale(1.02)',ICON.coins())}</g>${O(180,156,10,K)+O(180,156,4.500,MT2)}</svg>`;
const t=h('style');t.textContent='@keyframes tilt{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}.tilt{animation:tilt 5.5s ease-in-out infinite}#heroArt .goR,#heroArt .goL{animation:none}';document.head.append(t)}
const ring=c=>{const n=c.cards.length,d=S.done[c.id],p=d?1:(S.pos[c.id]||0)/n;return `<svg class="done-ring" viewBox="0 0 34 34"><circle cx="17" cy="17" r="14" fill="${d?'var(--k)':'none'}" stroke="var(--d)" stroke-width="5"/>${d?'<path d="M10 17.5L15 22.5L24.5 12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>':p?`<circle cx="17" cy="17" r="14" fill="none" stroke="var(--k)" stroke-width="5" pathLength="100" stroke-dasharray="${p*100} 100" transform="rotate(-90 17 17)"/>`:''}</svg>`};
const nextUp=()=>COURSE.find(c=>S.pos[c.id]&&!S.done[c.id])||COURSE.find(c=>!S.done[c.id]);
const opened=new Set();
/* a strip of scenery on top of each section */
const BAN=['studio pie clap cash target trophy cake camera coins chair book rep mic idea doc clock','capitol globe city bell bank tower crowd balloon mic news flag plane ship sky stamp umb','market bridge basket house umb key car plant stadium roof oil shop cap wave piggy family','bank phone bear scale washer siren bull cal pizza folder couple tape eye cuffs maze runner','court finger gavel clip gift case dl jail rflag mail door lens judge clap shake cash','school scale puzzle clock medal lock cap light chart book coins target crown idea gear bell'].map(x=>x.split(' '));
const banner=i=>{const [w,...ic]=BAN[i],q=world(w,-420,780),X=[42,111,180,249,318,-34,394,-108,468,-182,542,-256,616,-330,690];return `<svg class="ban" viewBox="0 108 360 142" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${q.far+q.mid}<g opacity=".75">${q.near}</g>${X.map((x,j)=>[x,j]).sort((a,b)=>b[1]-a[1]).map(([x,j])=>TR(`translate(${x} ${j%2?210:203}) scale(${j%2?.6:.74})`,ICON[ic[j]]())).join('')}</svg>`};
function home(){const n=COURSE.filter(c=>S.done[c.id]).length,u=nextUp(),r=due().length;
 $('go').textContent=!u?'All done. Review':S.pos[u.id]?'Keep going: '+u.title:n?'Next: '+u.title:'Start: '+u.title;$('prog').textContent=n||Object.keys(S.pos).length?`${n} of ${COURSE.length} chapters done`:`${COURSE.length} chapters, about 3 or 4 minutes each`;
 $('nReview').textContent=r?r+' ready':Object.keys(S.q).length?'All caught up':'Nothing yet';$('nKeep').textContent=n==1?'1 chapter':n+' chapters';$('nExam').textContent=S.ex&&!S.ex.done?`${Object.keys(S.ex.a).length} of 75 answered`:S.last?`Last time: ${S.last.r} of ${S.last.n}`:'75 questions, timed';
 if(!opened.size){opened.add(u?u.sec:0);if(!S.done['what-is-sie'])opened.add(0)}const G=Object.entries(GROUPS);
 $('secs').innerHTML=SECTIONS.map((s,i)=>{const cs=COURSE.filter(c=>c.sec===i),d=cs.filter(c=>S.done[c.id]).length,gs=G.filter(g=>g[1][0]===i),p=GPAL[gs[0][0]];
  return `<details class="sec p${p}" data-s="${i}"${opened.has(i)?' open':''}><summary>${banner(i)}<div class="wrap"><h2>${s[0]}</h2><svg class="chev" viewBox="0 0 34 34"><path d="M8 13L17 22L26 13" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></svg><p>${s[1]}. ${d?`${d} of ${cs.length} chapters done`:cs.length+' chapters'}</p><div class="bar"><i style="width:${100*d/cs.length}%"></i></div></div></summary>${gs.map(([g,[,name]])=>`<div class="grp p${GPAL[g]}"><div class="wrap">${name?`<h3>${name}</h3>`:''}<div class="list">${cs.filter(c=>c.grp===g).map(c=>`<button class="row" data-c="${c.id}"><span class="th"><svg viewBox="-64 -76 128 138" aria-hidden="true">${ICON[c.cover]()}</svg></span><span><h3>${esc(c.title)}</h3><p>${esc(c.blurb)}. ${mins(c)} min</p></span>${ring(c)}</button>`).join('')}</div></div></div>`).join('')}</details>`}).join('');
 document.querySelectorAll('.sec').forEach(d=>d.ontoggle=()=>d.open?opened.add(+d.dataset.s):opened.delete(+d.dataset.s))}
$('secs').onclick=e=>{const b=e.target.closest('[data-c]');if(b)location.hash=b.dataset.c};
$('go').onclick=()=>{const u=nextUp();location.hash=u?u.id:'review'};$('tReview').onclick=()=>location.hash='review';$('tTest').onclick=()=>location.hash='test';$('tKeep').onclick=()=>location.hash='remember';$('tExam').onclick=()=>location.hash='exam';
$('reset').onclick=e=>{const b=e.currentTarget;if(b.dataset.sure){S=blank();S.wipe=Date.now();save();delete b.dataset.sure;b.textContent='Cleared';home()}else{b.dataset.sure=1;b.textContent='Tap again to erase everything'}};
/* Find a word: every card, question and summary line */
let INDEX=null;
const low=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/[–—−]/g,'-');
const index=()=>INDEX||(INDEX=COURSE.flatMap(c=>c.cards.flatMap((k,i)=>{const t=Array.isArray(k)?plain(k[0])+(k[2]?' '+k[2]:''):k.flip?k.flip+': '+k.b:k.q?k.q+' '+k.a[0]+'. '+k.x:'';return t?[{c,i,t,l:low(t),w:Array.isArray(k)?3:k.flip?2:1,b:Array.isArray(k)?low((k[0].match(/\*\*.+?\*\*/g)||[]).join(' ')):''}]:[]})));
function findWord(){const q=low($('q').value.trim()),box=$('hits');box.innerHTML='';if(q.length<2)return;const ws=q.split(/\s+/),hit=index().filter(e=>ws.every(w=>e.l.includes(w)||low(e.c.title).includes(w))&&ws.some(w=>e.l.includes(w))).map(e=>({e,s:e.w+(e.l.includes(q)?3:0)+(e.b.includes(q)?6:0)+(low(e.c.title).includes(q)?2:0)})).sort((a,b)=>b.s-a.s).slice(0,14);
 if(!hit.length){box.append(h('p','',`Nothing for “${$('q').value.trim()}”. Try a shorter word.`));return}
 hit.forEach(({e})=>{const b=h('button'),j=Math.max(0,e.l.indexOf(ws.find(w=>e.l.includes(w)))),a=j>70?e.t.lastIndexOf(' ',j-40)+1:0,cut=e.t.slice(a,a+150),rx=new RegExp('('+ws.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/'/g,"[’']")).join('|')+')','gi');b.append(h('small','',e.c.title));const s=h('span');s.innerHTML=esc((a?'… ':'')+cut+(e.t.length>a+150?' …':'')).replace(rx,'<b>$1</b>');b.append(s);b.onclick=()=>location.hash=e.c.id+'/'+e.i;box.append(b)})}
$('q').oninput=findWord;

/* ---------- Pictures: a background in three layers, the subject in front ---------- */
const OUT=new Set(['city','capitol','town','harbor','park','market','works','sea']),STEP={far:2.4,mid:6,near:12};let geo={s:1,vh:300},wkey='';
const say=k=>`<p class="say"><span>${bold(k[0])}</span></p>${k[2]?`<p class="fine">${bold(k[2])}</p>`:''}<div class="txtend"></div>`;
const sideways=()=>matchMedia('(orientation:landscape) and (max-height:500px)').matches;
function measure(cards){const pl=$('play'),W=$('view').clientWidth,H=pl.clientHeight,box=h('div','in');box.style.cssText='position:absolute;left:0;right:0;visibility:hidden';$('stage').append(box);let m=0,any=0;for(const k of cards)if(Array.isArray(k)){any=1;box.innerHTML=say(k);m=Math.max(m,box.offsetHeight)}box.remove();const foot=$('foot').offsetHeight||82,top=$('top').offsetHeight-4,side=sideways();m=side?0:Math.min(m,H*.46);
 const vh=side?H:any?H-foot-m:Math.max(260,H*.5),s=Math.max(.5,Math.min(W/360,(vh-top)/300,1.9));geo={s,vh,W,H,top,m:any?m:0};$('view').style.setProperty('--s',s);$('body').style.setProperty('--m',geo.m+'px')}
function setWorld(name,n){const {s,W,vh}=geo,key=[name,W,vh|0,s.toFixed(3),n].join();if(key===wkey)return;wkey=key;const half=W/(2*s),T=Math.max(340,vh/s+50),far=Math.min(n-1,20),x0=Math.floor(180-half-16),q=world(name,x0,Math.ceil(180+half+16+far*STEP.near));
 $('world').innerHTML='<div>'+['far','mid','near'].map(l=>{const w=Math.ceil(half*2+32+far*STEP[l]);return `<svg class="${l}" style="left:${((x0-180)*s).toFixed(1)}px;width:${(w*s).toFixed(1)}px;height:${(T*s).toFixed(1)}px" viewBox="${x0} ${300-T} ${w} ${T}" preserveAspectRatio="xMinYMax meet">${q[l]}</svg>`+(l==='far'&&OUT.has(name)&&!calm()?'</div>'+[[46,.9,''],[92,.6,'c2'],[18,.7,'c3']].map(([y,z,c])=>`<svg class="cl ${c}" style="bottom:auto;top:${geo.top+y*s}px;width:${90*z*s}px" viewBox="-40 -26 90 32">${cloud(0,0,1,W_,1)}</svg>`).join('')+'<div>':'')}).join('')+'</div>'}
const W_='#fff';
const drift=i=>['far','mid','near'].forEach(l=>{const e=$('world').querySelector('.'+l);if(e)e.style.transform=`translate3d(${(-Math.min(i,20)*STEP[l]*geo.s).toFixed(1)}px,0,0)`});
let cur=null,curV=null,goT=0;
function draw(v,dir=1){const t=h('div');t.innerHTML=svg(v);const nu=t.firstChild,sc=$('scene');
 if(cur?.isConnected&&glides(curV,v)){morph(cur,nu);cur.setAttribute('class','go');clearTimeout(goT);const c=cur;goT=setTimeout(()=>c.setAttribute('class',''),700)}
 else{const o=cur;cur=nu;nu.setAttribute('class','in '+(dir<0?'rev':'fwd'));sc.append(nu);[...sc.children].forEach(x=>{if(x!==nu){x.setAttribute('class','out'+(dir<0?' rev':''));setTimeout(()=>x.remove(),calm()?0:240)}})}curV=v}
/* the person who sits through the questions with you */
const GLYPH={ask:['?',K],ok:['✓',LF2],no:['!',RD2]};
function host(mode){const c=deck.host,[g,f]=GLYPH[mode]||GLYPH.ask,who=(COURSE.indexOf(c)*3+1)%8,mood=mode==='no'?'sad':'smile';const el=$('host');
 el.innerHTML=`<svg viewBox="0 -14 340 184">${E(96,166,62,6,'#000','opacity=".14"')}${E(258,166,52,6,'#000','opacity=".14"')}<g class="${mode==='ok'?'hop':''}">${TR('translate(96 101) scale(1.2)',person(who,{mood,noShadow:1}))}</g>${TR('translate(258 110) scale(1.02)',ICON[c.cover]())}<g class="popin">${P('M150 18Q150 4 164 4H196Q210 4 210 18V46Q210 60 196 60H172L152 74L157 58Q150 54 150 46Z','#000','opacity=".14" transform="translate(2 4)"')+P('M150 18Q150 4 164 4H196Q210 4 210 18V46Q210 60 196 60H172L152 74L157 58Q150 54 150 46Z',W)}${g==='✓'?L('M165 33L176 44L196 21',f,7):T(180,33,g,38,{f,w:900})}</g></svg>`}
const party=()=>{if(calm())return;const v=$('view'),c=['var(--a)','var(--b)','var(--c)','#fff','var(--k)'];for(let i=0;i<34;i++){const e=h('i','conf');e.style.cssText=`left:${3+94*Math.random()}%;background:${c[i%5]};animation-delay:${Math.random()*.7}s;animation-duration:${1.8+Math.random()*1.3}s;border-radius:${i%3?2:9}px`;v.append(e);setTimeout(()=>e.remove(),4200)}};

/* ---------- Player ---------- */
let deck=null,at_=0,st=[],busy=0,dirn=1;
const body_=()=>$('body'),kind=k=>$('play').dataset.kind=k;
function openDeck(d){deck=d;st=[];cur=curV=null;$('scene').innerHTML='';$('host').innerHTML='';at_=Math.max(0,Math.min(d.start||0,d.cards.length-1));dirn=1;$('home').hidden=true;$('play').hidden=false;$('foot').hidden=false;$('bar').style.visibility='';$('flag').hidden=true;$('back').hidden=false;$('play').className='p'+d.pal;body_().innerHTML='';measure(d.cards);show()}
function closeDeck(){clearTimeout(busy);deck=null;document.querySelectorAll('.conf').forEach(e=>e.remove());$('play').hidden=true;$('home').hidden=false;home()}
const ready=(on,label)=>{$('next').disabled=!on;$('next').textContent=label||'Continue'};
function show(){const n=deck.cards.length,end=at_>=n,k=end?null:deck.cards[at_],c=deck.id?byId[deck.id]:k?.ch||deck.host;clearTimeout(busy);deck.hook=null;if(c)deck.host=c;
 $('play').className='p'+(c?c.pal:deck.pal);$('bar').firstChild.style.width=100*Math.min(at_+(end?0:1),n)/n+'%';$('count').textContent=end?'':`${at_+1} of ${n}`;$('back').disabled=at_===0;$('foot').hidden=end;$('stage').scrollTop=0;body_().style.minHeight='';
 if(deck.id&&!deck.peek&&!end&&!S.done[deck.id]&&at_>(S.pos[deck.id]||0)){S.pos[deck.id]=at_;save()}
 if(c){setWorld(c.world,deck.id?n:1);drift(deck.id?at_:0)}
 if(end)return finish();const b=body_();ready(true);b.innerHTML='';
 if(Array.isArray(k)){kind('text');b.innerHTML=say(k);b.style.minHeight=geo.m+'px';draw(k[1],dirn);fit();return}
 if(k.lab){kind('lab');lab(k,b);fit();return}
 kind('ask');host('ask');(k.q?quiz:k.sort?sort:k.order?order:flip)(k,b);if(!sideways())b.style.minHeight=Math.min(b.offsetHeight,geo.H-140)+'px';tiny()}
/* a picture that would run under the top bar is made a little smaller */
const fit=()=>{const vh=$('view').clientHeight,z=Math.min(1,(vh-geo.top)/(300*geo.s));$('scene').style.transform=z<.995?`scale(${Math.max(.4,z).toFixed(3)})`:''};
const tiny=()=>$('host').classList.toggle('tiny',$('view').clientHeight<132);
const step=d=>{if(!deck)return;const t=at_+d;if(t<0||t>deck.cards.length)return;dirn=d;at_=t;show()};
/* the explanation takes its space from the start, so nothing jumps when it appears */
const why=(b,x)=>{const w=h('p','why hold');w.append(h('strong','','Not quite.'),document.createTextNode(x));w.setAttribute('aria-hidden','true');b.append(w);return(ok,t)=>{w.firstChild.textContent=t||(ok?'Right.':'Not quite.');w.className='why show';w.removeAttribute('aria-hidden');host(ok?'ok':'no');tiny();requestAnimationFrame(()=>w.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'}))}};
function quiz(k,b){const s=st[at_]||(st[at_]={o:mix(k.a),p:null});b.append(h('h2','ask',k.q));const o=h('div','opt');b.append(o);const tell=why(b,k.x);
 const paint=()=>{o.innerHTML='';s.o.forEach(a=>{const e=h('button',s.p==null?'':a===k.a[0]?'ok':a===s.p?'bad':'no');e.append(h('span','',a));const m=h('i');if(s.p!=null&&(a===k.a[0]||a===s.p)){m.innerHTML=`<svg viewBox="0 0 24 24" role="img" aria-label="${a===k.a[0]?'Right answer':'Your pick'}"><path d="${a===k.a[0]?'M4 13L9.500 18.500L20 6':'M5.500 5.500L18.500 18.500M18.500 5.500L5.500 18.500'}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`}e.append(m);e.disabled=s.p!=null;e.onclick=()=>{s.p=a;s.ok=a===k.a[0];mark(k.id,s.ok);paint();if(!s.ok)o.querySelector('.bad').classList.add('shake');tell(s.ok);ready(true)};o.append(e)})};paint();
 if(s.p==null)ready(false,'Pick one');else tell(s.ok)}
function sort(k,b){const s=st[at_]||(st[at_]={o:mix(k.items),i:0,m:0});b.append(h('h2','ask',k.sort));const p=h('div','pile'),n=h('p','note'),t=h('div','two');b.append(p,n,t);let lock=0;
 const draw_=()=>{p.innerHTML='';if(s.i<s.o.length){p.append(h('div','',s.o[s.i][0]));ready(false,`${s.o.length-s.i} to go`)}else{p.remove();n.remove();t.remove();why(b,k.x)(!s.m,s.m?`${s.o.length-s.m} of ${s.o.length} on the first try`:'All of them.');host('ok');ready(true)}};
 [k.L,k.R].forEach((l,i)=>{const e=h('button','',l);e.onclick=()=>{if(lock||s.i>=s.o.length)return;const ok=s.o[s.i][1]===i;if(!ok&&s.miss!==s.i){s.miss=s.i;s.m++}n.textContent=ok?'Yes':'No, try the other side';host(ok?'ok':'no');const c=p.firstChild;if(!ok){c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');return}lock=1;c.className=i?'r':'l';busy=setTimeout(()=>{lock=0;s.i++;n.textContent='';draw_()},calm()?60:360)};t.append(e)});draw_()}
function order(k,b){const s=st[at_]||(st[at_]={o:mix(k.items),i:0});b.append(h('h2','ask',k.order));const o=h('div','ord');b.append(o);const tell=why(b,k.x);
 s.o.forEach(a=>{const e=h('button'),m=h('em');e.append(h('span','',a),m);const set=()=>{const i=k.items.indexOf(a);if(i<s.i){e.className='ok';m.textContent=i+1}};set();e.onclick=()=>{if(k.items.indexOf(a)<s.i)return;if(k.items[s.i]!==a){host('no');e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');return}s.i++;set();if(s.i===k.items.length){tell(true);ready(true)}else{host('ok');ready(false,`Tap number ${s.i+1}`)}};o.append(e)});
 if(s.i<k.items.length)ready(false,`Tap number ${s.i+1}`);else tell(true)}
function flip(k,b){const s=st[at_]||(st[at_]={});b.append(h('h2','ask','What is this number?'));const f=h('button','flip'),i=h('span');i.append(h('b','',k.flip));f.append(i);b.append(f);const t=h('div','two');t.style.cssText='margin-top:16px;min-height:80px';b.append(t);
 const back=()=>{if(i.children.length<2)i.append(h('small','',k.b));if(s.v!=null){t.remove();return ready(true)}t.innerHTML='';[['Knew it',true],['Not yet',false]].forEach(([l,v])=>{const e=h('button','',l);e.onclick=()=>{s.v=v;mark(k.id,v);step(1)};t.append(e)});ready(false,'How did you do?')};
 f.onclick=()=>{s.f=1;back()};if(s.f)back();else{ready(true,'Flip it');deck.hook=()=>{if(!s.f){s.f=1;back();return true}}}}
const usd=n=>(n<0?'−$':'$')+Math.abs(Math.round(n)).toLocaleString('en-US'),cents=n=>'$'+n.toFixed(2);
const LAB={
 bond:{min:1,max:9,step:.25,v:5,l:'Rate on new bonds',f:v=>v+'%',r(v){let p=0,r=v/100;for(let i=1;i<=10;i++)p+=50/(1+r)**i;p+=1000/(1+r)**10;return[['seesaw',Math.abs(v-5)<.01?0:Math.max(-1,Math.min(1,(p-1000)/330)),'New bonds '+v+'%','Yours '+usd(p)],Math.abs(v-5)<.01?'Same rate as yours, so it sells for $1,000.':v>5?`New bonds pay ${usd(v*10)} a year. Yours pays $50, so it sells for about ${usd(p)}.`:`Yours pays $50 a year and new ones pay ${usd(v*10)}. Buyers will pay about ${usd(p)}.`]}},
 yield:{min:800,max:1250,step:10,v:1000,l:'Price of the bond',f:usd,r(v){const y=(50/v*100).toFixed(2)+'%';return[['bars',[['Coupon',5,'5%'],['Current yield',5000/v,y]],1],`$50 ÷ ${usd(v)} = ${y}. ${v<1000?'Discount: you earn more than the coupon.':v>1000?'Premium: you earn less than the coupon.':'At par they match.'}`]}},
 tax:{min:10,max:45,step:1,v:22,l:'Your tax bracket',f:v=>v+'%',r(v){const k=6*(1-v/100),w=k>4.004?0:1;return[['bars',[['Taxable 6%',k,k.toFixed(2)+'% kept'],['Muni 4%',4,'4% kept']],w],Math.abs(k-4)<.03?'About a third is the tipping point. Here they nearly tie.':w?`You keep only ${k.toFixed(2)}% of the taxable bond. The muni wins.`:`You keep ${k.toFixed(2)}% of the taxable bond. It still beats the muni.`]}},
 load:{min:0,max:8.5,step:.5,v:5,l:'Sales charge',f:v=>v+'%',r(v){const p=10/(1-v/100);return[['num',v?`$10 ÷ ${(1-v/100).toFixed(3).replace(/0+$/,'')}`:'$10 ÷ 1',`= ${cents(p)}`,'basket'],v?`You pay ${cents(p)} for $10 worth of fund. ${cents(p-10)} goes to the sales charge${v===8.5?', the legal limit':''}.`:'No sales charge, so you pay exactly NAV.']}},
 infl:{min:0,max:10,step:.5,v:2,l:'Inflation',f:v=>v+'%',r(v){const r=5-v;return[['bars',[['You earn',5,'5%'],['Prices rise',v||.01,v+'%'],[r<0?'You lose':'Real gain',Math.abs(r)||.01,(r<0?'−':'')+Math.abs(r)+'%']],2],r>0?`You’re really ahead by about ${r}%.`:r===0?'You’re standing still. Your money buys exactly what it did.':`You have more dollars, but they buy about ${-r}% less.`]}},
 call:{min:30,max:70,step:1,v:50,l:'Stock price',f:usd,r:v=>bet(v,'call',Math.max(0,v-50)*100-300,53)},put:{min:30,max:70,step:1,v:50,l:'Stock price',f:usd,r:v=>bet(v,'put',Math.max(0,50-v)*100-300,47)},
 protect:{min:30,max:70,step:1,v:50,l:'Stock price',f:usd,r(v){const p=Math.max(v,45)*100-5200;return[['opt',v,'pro'],v<=45?`The put lets you sell at $45, so the loss stops at ${usd(700)}. Without it you’d be down ${usd((50-v)*100)}.`:p<0?`You’re down ${usd(-p)}. The put cost $200.`:p===0?'$52: you’ve earned back the cost of the put.':`You’re up ${usd(p)}. The insurance cost you $200.`]}},
 cover:{min:30,max:70,step:1,v:50,l:'Stock price',f:usd,r(v){const p=Math.min(v,55)*100-4800;return[['opt',v,'cov'],v>=55?`Your shares get bought at $55. You stop at ${usd(700)}, however high it goes.`:p<0?`You’re down ${usd(-p)}. The $200 premium softened it, but there’s no floor.`:p===0?'$48: the premium covers the drop so far.':`You’re up ${usd(p)}, and $200 of that is the premium.`]}},
 margin:{min:10500,max:24000,step:100,v:20000,l:'Your stock is worth',f:usd,r(v){const e=v-10000,q=e/v*100;return[['bars',[['Stock',v,usd(v)],['You owe',10000,'$10,000'],['Your equity',e,usd(e)]],2],q<25?`Your equity is ${q.toFixed(0)}% of the value. Under 25%: margin call.`:`Your equity is ${q.toFixed(0)}% of the value. The loan never shrinks when the stock does.`]}}
};
const bet=(v,c,p,b)=>[['opt',v,c],p===-300?'You let it expire and lose the $300 premium. That’s the worst it gets.':p<0?`Worth something, but you’re still down ${usd(-p)}.`:p===0?`${usd(b)}: breakeven. You’ve earned back the premium.`:`You’re up ${usd(p)}.`];
function lab(k,b){const d=LAB[k.lab],s=st[at_]||(st[at_]={v:d.v}),t=h('p','say sm'),w=h('div','lab'),o=h('output'),l=h('label'),z=h('span'),r=h('input');t.textContent=k.t;r.type='range';r.id='lab-'+k.lab;l.htmlFor=o.htmlFor=r.id;Object.assign(r,{min:d.min,max:d.max,step:d.step});r.value=s.v;l.append(h('span','',d.l),z);w.append(o,l,r);b.append(t,w);let first=1;
 const go=()=>{s.v=+r.value;const[v,m]=d.r(s.v);if(first||v[0]==='num'){if(first)draw(v,dirn);else{const x=h('div');x.innerHTML=svg(v);morph(cur,x.firstChild);curV=v}first=0}else draw(v);o.textContent=m;z.textContent=d.f(s.v)};r.oninput=go;go()}
const button=(w,t,f,c='big')=>{const e=h('button',c,t);e.onclick=f;w.append(e);return e};
function sheet(w,t,lines){const s=h('div','sheet');s.append(h('h3','',t),...lines.map(x=>h('p','',x)));w.append(s);return s}
const practice=(c,n=10)=>{const l=k=>S.q[k.id]?S.q[k.id][0]:-1;return mix(c.more).sort((a,b)=>l(a)-l(b)).slice(0,n)};
function finish(){const b=body_();b.innerHTML='';kind('done');deck.host=deck.host||COURSE[0];host('ok');tiny();const w=h('div','done');b.append(w);
 if(deck.id){const c=byId[deck.id];if(!deck.peek){S.done[c.id]=S.done[c.id]||Date.now();delete S.pos[c.id];save()}const n=COURSE[COURSE.indexOf(c)+1],qs=deck.cards.map((k,i)=>k.q&&st[i]?.p!=null?st[i].ok:null).filter(x=>x!=null);party();
  w.append(h('h2','',c.title),h('p','',qs.length?`Done. ${qs.filter(Boolean).length} of ${qs.length} quiz questions right.${qs.includes(false)?' The ones you missed are waiting in Review.':''}`:'Done.'));sheet(w,'Remember this',c.keep);
  if(n)button(w,'Next: '+n.title,()=>location.hash=n.id);if(c.more.length)button(w,`Practice: ${Math.min(10,c.more.length)} more questions`,()=>location.hash='practice/'+c.id,'big alt');button(w,'All chapters',()=>location.hash='','link')}
 else{const g={};let r=0,n=0;deck.cards.forEach((k,i)=>{const s=st[i],ok=s&&(k.q?s.ok:s.v);if(!s||(k.q&&s.p==null))return;n++;r+=!!ok;const e=g[k.ch.sec]||(g[k.ch.sec]=[0,0]);e[0]+=!!ok;e[1]++});if(n&&r/n>=.8)party();w.append(h('h2','',`${r} of ${n}`),h('p','',deck.test?(n<25?'You skipped some, so this only counts the ones you answered.':r/n>=.8?'Strong. Around 80% on full practice exams is a good sign you’re ready.':'Missed questions are now in Review. Go over those chapters and test again.'):'Right ones come back later. Missed ones come back sooner.'));
  if(deck.test)meters(w,g);if(deck.practice){const c=byId[deck.practice],x=COURSE[COURSE.indexOf(c)+1];if(x)button(w,'Next: '+x.title,()=>location.hash=x.id);if(c.more.length>10)button(w,'Practice again',route,'big alt');button(w,'All chapters',()=>location.hash='','link')}else button(w,'Back to chapters',()=>location.hash='')}}
function meters(w,g){const s=sheet(w,'By section',[]);Object.keys(g).sort().forEach(i=>{const m=h('div','meter'),u=h('u'),f=h('i');f.style.width=100*g[i][0]/g[i][1]+'%';u.append(f);m.append(h('span','',SECTIONS[i][0]),h('span','',`${g[i][0]} of ${g[i][1]}`),u);s.append(m)})}
/* a page of text inside the player: remember, empty review, exam start */
function note(pal,fill){deck={pal,cards:[{}]};st=[];wkey='';$('world').innerHTML='';$('scene').innerHTML='';$('host').innerHTML='';$('home').hidden=true;$('play').hidden=false;$('play').className='p'+pal;$('foot').hidden=true;$('bar').style.visibility='hidden';$('count').textContent='';kind('plain');const w=h('div','done');body_().style.minHeight='';body_().replaceChildren(w);$('stage').scrollTop=0;fill(w)}
function remember(){const cs=COURSE.filter(c=>S.done[c.id]);note(0,w=>{w.append(h('h2','','Remember this'),h('p','',cs.length?'The short version of every chapter you’ve finished.':'Finish a chapter and its key points show up here.'));cs.forEach(c=>sheet(w,c.title,c.keep))})}
function route(){const [id,arg]=location.hash.slice(1).split('/');window.stopExam?.();
 if(byId[id]){const c=byId[id],p=arg!=null;return openDeck({id,peek:p,pal:c.pal,cards:c.cards,start:p?+arg||0:S.done[id]?0:S.pos[id]||0})}
 if(id==='practice'&&byId[arg]&&byId[arg].more.length)return openDeck({practice:arg,host:byId[arg],pal:byId[arg].pal,cards:practice(byId[arg])});
 if(id==='remember')return remember();if(id==='exam')return exam();
 if(id==='review'){const d=due().slice(0,10).map(k=>POOL[k]);if(d.length)return openDeck({pal:0,cards:d});return note(0,w=>{w.append(h('h2','','Nothing to review'),h('p','',Object.keys(S.q).length?'You’re caught up. Questions come back a day or more after you get them right.':'Questions from chapters you’ve started show up here, missed ones first.'));button(w,'Back to chapters',()=>location.hash='')})}
 if(id==='test'){const pick=(s,n)=>mix(Object.values(POOL).filter(k=>k.q&&k.ch.sec===s)).slice(0,n);return openDeck({pal:6,test:1,cards:mix([...pick(1,4),...pick(2,11),...pick(3,8),...pick(4,2)])})}
 if(deck)closeDeck();else home()}
const next=()=>{if($('next').disabled||$('foot').hidden)return;if(deck.next)return deck.next();const f=deck.hook;deck.hook=null;if(f&&f())return;step(1)};
$('next').onclick=next;$('back').onclick=()=>{if(deck.prev)return deck.prev();deck.hook=null;step(-1)};$('close').onclick=()=>location.hash='';
const tapable=()=>deck&&$('play').dataset.kind==='text';
$('play').addEventListener('click',e=>{if(!tapable()||e.target.closest('button,a'))return;e.clientX<innerWidth*.28?step(-1):next()});
{let x=0,y=0,on=0;$('play').addEventListener('touchstart',e=>{on=e.touches.length===1&&!e.target.closest('input');x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
$('play').addEventListener('touchend',e=>{if(!on||!deck||$('foot').hidden)return;const t=e.changedTouches[0],dx=t.clientX-x,dy=t.clientY-y;if(Math.abs(dx)<56||Math.abs(dy)>Math.abs(dx)*.6)return;if(dx<0)next();else if(!$('back').disabled)$('back').click();e.preventDefault()})}
addEventListener('keydown',e=>{if(!deck||e.target.type==='range')return;if(e.key==='Escape')location.hash='';else if(e.key==='ArrowRight')next();else if(e.key==='ArrowLeft'&&!$('foot').hidden&&!$('back').disabled)$('back').click();else if(/^[1-4]$/.test(e.key))body_().querySelectorAll('.opt button,.two button')[e.key-1]?.click()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});
let rs=0;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{if(deck&&!deck.note&&$('play').dataset.kind!=='plain'&&!deck.exam){measure(deck.cards);cur=curV=null;$('scene').innerHTML='';if(at_<deck.cards.length)show()}},160)});
addEventListener('hashchange',()=>{scrollTo(0,0);route()});
