/* Only in the home screen version. Carries a place over from the Claude version: ?start=chapter.card&missed=code,code
   It never moves anyone backward, and does nothing after "Clear my progress". */
if(!S.wipe){const p=new URLSearchParams(location.search),[c,n]=(p.get('start')||'').split('.');
 if(byId[c]&&!S.done[c]&&+n>(S.pos[c]||0)&&+n<byId[c].cards.length)S.pos[c]=+n;
 (p.get('missed')||'').split(',').forEach(x=>{const k=CODE[x];if(k&&!S.q[k.id])S.q[k.id]=[0,Date.now(),Date.now()]});if(p.has('start'))save()}
/* the phone's status bar follows the chapter's color */
{const m=document.querySelector('meta[name=theme-color]'),f=()=>m.content=getComputedStyle($('play').hidden?$('hero'):$('play')).getPropertyValue('--g').trim();new MutationObserver(f).observe($('play'),{attributes:true,attributeFilter:['class','hidden']});f()}
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
