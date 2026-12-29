/* Drawing kit: small helpers that every picture uses. Shapes are plain SVG text. */
const A='var(--a)',B='var(--b)',C='var(--c)',W='var(--w)',K='var(--k)',D='var(--d)',G='var(--g)';
/* real-world materials, the same in every chapter */
const WD='#c58a50',WD2='#9a6333',WD3='#e6b985',MT='#d6dde5',MT2='#9ca8b6',MT3='#66727f',GL='#cdeefa',GL2='#90cfe9',GO='#f8c137',GO2='#d9960d',GO3='#ffe79c',LF='#36a566',LF2='#1f7d48',LF3='#79d39c',BK='#cb6347',BK2='#a64930',PA='#fffaf0',PA2='#e6dcc6',PA3='#cbbfa5',RD='#e5404e',RD2='#b52c3c',BU='#4486dc',BU2='#2c60b0',INK='#1b1622';
const n1=n=>Math.round(n*10)/10;
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,
 R=(x,y,w,h,f,r=0,e='')=>`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}"${r?` rx="${r}"`:''} fill="${f}" ${e}/>`,
 O=(x,y,r,f,e='')=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${f}" ${e}/>`,
 E=(x,y,a,b,f,e='')=>`<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`,
 L=(d,c=K,w=4,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`,
 SH=(d,o=.15)=>`<path d="${d}" fill="#000" opacity="${o}"/>`, HL=(d,o=.4)=>`<path d="${d}" fill="#fff" opacity="${o}"/>`,
 SR=(x,y,w,h,o=.15,r=0)=>`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}"${r?` rx="${r}"`:''} fill="#000" opacity="${o}"/>`,
 HR_=(x,y,w,h,o=.4,r=0)=>`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}"${r?` rx="${r}"`:''} fill="#fff" opacity="${o}"/>`,
 FL=(w=44,y=54,h=6)=>`<ellipse cx="0" cy="${y}" rx="${w}" ry="${h}" fill="#000" opacity=".17"/>`,
 TR=(t,s)=>`<g transform="${t}">${s}</g>`, times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
/* steady pseudo-random numbers, so a picture looks the same every time */
const rng=s=>{let a=s*2654435761>>>0;return()=>{a^=a<<13;a>>>=0;a^=a>>>17;a^=a<<5;a>>>=0;return a/4294967296}};
const hash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h||1};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
function wrap(s,n){const o=[];let l='';for(const w of String(s).split(' ')){if(l&&(l+' '+w).length>n){o.push(l);l=w}else l=l?l+' '+w:w}o.push(l);return o}
function T(x,y,s,z=16,o={}){const ls=wrap(s,o.n||99),h=z*1.12;return `<text x="${n1(x)}" y="${n1(y-(o.top?0:(ls.length-1)*h/2))}" font-size="${z}" font-weight="${o.w||700}" fill="${o.f||K}" text-anchor="${o.a||'middle'}" dominant-baseline="central"${o.e?' '+o.e:''}>`+ls.map((l,i)=>`<tspan x="${n1(x)}" dy="${i?n1(h):0}">${esc(l)}</tspan>`).join('')+'</text>'}
/* rough text width in Gabarito, close enough to size a label */
const TW={' ':.24,'.':.25,',':.25,"'":.22,'’':.22,':':.26,i:.25,l:.25,I:.28,j:.27,t:.36,f:.36,r:.39,'-':.38,m:.86,w:.8,M:.86,W:.98,'%':.86,'$':.6,'@':.95};
const tw=(s,z)=>[...String(s)].reduce((a,c)=>a+(TW[c]||(c>='A'&&c<='Z'?.66:c>='0'&&c<='9'?.58:.56)),0)*z;
