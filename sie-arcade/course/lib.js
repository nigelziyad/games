/* Course format.
   LS(section, unit, tag, short name, TITLE, who-it-fits or null, beats, extras)
   beat : [board, notebook line, [pages], question, [right, wrong, wrong, wrong], why, source]
   extra: [question, [right, wrong, wrong, wrong], why, source]
   A source starting with * was read in the regulator's own text in Dec 2026. The rest are standard textbook values. */
const COURSE=[];
const cols=(...c)=>({k:'cols',cols:c}),big=(t,s)=>({k:'big',t,s}),stack=(hi,...items)=>({k:'stack',items,hi}),
 line=(...pts)=>({k:'line',pts}),flow=(...rows)=>({k:'flow',rows}),payoff=t=>({k:'payoff',t}),saw=()=>({k:'seesaw'});
function LS(sec,unit,tag,name,title,fit,beats,extras=[]){
 COURSE.push({sec,unit,tag,name,title,fit,
  beats:beats.map((b,i)=>({c:tag+'-'+(i+1),b:b[0],n:b[1],p:b[2],q:b[3],a:b[4],x:b[5],s:b[6]||''})),
  extras:extras.map((e,i)=>({c:tag+'-x'+(i+1),q:e[0],a:e[1],x:e[2],s:e[3]||''}))});}
