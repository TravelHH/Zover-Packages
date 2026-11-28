/* ============ "Depth" themes — title sits behind the landmark, colours come from the photo ============ */
const DCUT=(typeof CUTS!=='undefined')?CUTS:{};
const dKey=src=>{const m=String(src||'').match(/^img\/([^/]+)\/(\d+)\.jpg$/);return m?`${m[1]}/${m[2]}`:''};
const dMeta=src=>DCUT[dKey(src)]||null;
const dSrc=()=>{const c0=O.cities[0]||{photos:[]};return c0.photos[kHI()]||''};
/* geometry: place hero + cut-out with identical explicit boxes so they line up pixel-perfect */
function dGeo(sz,zoom){const [W,H]=SIZES[sz]||SIZES.tall;const src=dSrc(),m=dMeta(src);
 if(!m)return{W,H,src,m:null};
 const s=Math.max(W/m.w,H/m.h)*(zoom||1),dw=m.w*s,dh=m.h*s;let ox=(W-dw)/2,oy=(H-dh)/2;
 if(m.bb){const cx=(m.bb[0]+m.bb[2])/2*dw;ox=Math.min(0,Math.max(W-dw,W*.5-cx));}
 const g={W,H,src,m,dw,dh,ox,oy};
 if(m.ok&&m.bb){g.top=m.bb[1]*dh+oy;g.lh=(m.bb[3]-m.bb[1])*dh;g.lx0=m.bb[0]*dw+ox;g.lx1=m.bb[2]*dw+ox}
 return g};
const dBox=g=>`width:${g.dw.toFixed(1)}px;height:${g.dh.toFixed(1)}px;left:${g.ox.toFixed(1)}px;top:${g.oy.toFixed(1)}px`;
const dHero=g=>g.m?`<div class="d-hero"><img class="ph" src="${g.src}" style="${dBox(g)}"></div>`:`<div class="d-hero">${H.img(g.src,(O.cities[0]||{}).ar)}</div>`;
const dCut=g=>g.m&&g.m.ok&&!O.noDepth?`<div class="d-cutw"><img class="d-cut" src="${g.src.replace(/\.jpg$/,'.cut.webp')}" style="${dBox(g)}"></div>`:'';
const dVars=g=>g.m?`--dp:${g.m.deep};--dp2:${g.m.deep2};`:'';
/* how much of a frame-space rectangle the landmark covers (0..1) */
function dOcc(g,x0,y0,x1,y1){const G=g.m&&g.m.g;if(!G)return 0;let t=0,n=0;
 for(let y=y0;y<y1;y+=6)for(let x=x0;x<x1;x+=6){const u=(x-g.ox)/g.dw,v=(y-g.oy)/g.dh;if(u<0||u>=1||v<0||v>=1){n++;continue}
  t+=+G[Math.floor(v*48)*64+Math.floor(u*64)]/9;n++}return n?t/n:0}
/* where the title's vertical centre goes, and whether the landmark may pass in front of it */
function dTitleY(g,lo,hi,ts){const mid=(lo+hi)/2;if(!(g.m&&g.m.ok&&g.top!=null)||O.noDepth)return{y:mid,cut:false};
 const t=O.title||'',tw=Math.min(g.W-80,t.length*ts*(isEN()?.66:.6)),x0=(g.W-tw)/2,x1=x0+tw;
 const want=g.top+Math.min(g.lh*.3,ts*1.1);let best=null;
 const sw=ts*.5,WL=t.length<=3?.45:.66;
 for(let y=lo;y<=hi;y+=10){const o=dOcc(g,x0,y-ts*.32,x1,y+ts*.32);let worst=0;
  for(let x=x0;x<x1;x+=sw/2)worst=Math.max(worst,dOcc(g,x,y-ts*.34,Math.min(x1,x+sw),y),dOcc(g,x,y-ts*.1,Math.min(x1,x+sw),y+ts*.3)*.8);
  const inR=o>=.04&&o<=.3&&worst<WL;
  const sc=(inR?0:1000)+Math.abs(y-want)+(worst>=WL?2000:0);if(!best||sc<best.sc)best={y,o,worst,sc}}
 if(best.worst>=WL||best.o>.36)return{y:lo,cut:false};return{y:best.y,cut:best.o>=.03}}
const dKick=()=>{const n=H.tot(),st=kStars(),a=[];if(n)a.push(L(`${n} ${nWL(n)}`,`${n} nights`));if(st)a.push(`<span class="d-st">${'★'.repeat(st)}</span>`);if(O.sub)a.unshift(esc(O.sub));
 return a.length?`<div class="d-kick">${a.join('<i></i>')}</div>`:''};
const dCities=()=>{const multi=O.cities.length>1,c0=O.cities[0]||{spots:[]};
 const t=multi?O.cities.map(c=>`<span>${esc(c.ar)}${c.n?` <b>${c.n}</b>`:''}</span>`):[c0.ar].concat((c0.spots||[]).filter(Boolean).slice(0,2)).filter(Boolean).map(x=>`<span>${esc(x)}</span>`);
 return t.length?`<div class="d-cities">${t.join('<i></i>')}</div>`:''};
const dPrice=()=>{const P=H.prices().slice(0,3);if(!P.length)return'';
 return`<div class="d-prices n${P.length}">${P.map(p=>`<div class="d-pr"><span class="d-pl">${kLab(p.lab||L('السعر للشخص','Price per person'))}</span>${P2.old(p)}<div class="d-am"><b>${fmtAmt(p.amt)}</b><i>${esc(kCur(p.cur))}</i></div></div>`).join('')}</div>${P2.inst()}`};
const dIncl=(inc,max)=>{const st=kStars(),l=inc.slice(0,max);return l.length?`<ul class="d-inc n${l.length}">${l.map(x=>`<li><span>${KIC(x)}</span>${esc(KSHORT(x,st))}</li>`).join('')}</ul>`:''};
const dFoot=()=>{const c=H.contacts(),a=[];if(O.dates)a.push(`<span class="d-dt">${KI.cal}<bdi>${esc(O.dates)}</bdi></span>`);
 c.forEach(([t,v])=>a.push(`<span class="d-ct">${IC[t]}<bdi>${esc(v)}</bdi></span>`));return a.length?`<div class="d-foot">${a.join('')}</div>`:''};
const dBadge=()=>O.badge?`<div class="d-badge">${esc(O.badge)}</div>`:'';
const dLogo=()=>`<div class="d-logo"><img src="${IMG.logo}"></div>`;

/* ---- Depth · Poster ---- */
const KDP={poster(sz,o={}){const inc=H.incl();const g=dGeo(sz);const W=g.W,Hh=g.H;
 const P={sq:{lo:.25,hi:.29,ts:.17,low:.5},pt:{lo:.25,hi:.36,ts:.2,low:.5},tall:{lo:.22,hi:.36,ts:.21,low:.54},st:{lo:.2,hi:.38,ts:.22,low:.56}}[sz]||{lo:.22,hi:.36,ts:.21,low:.54};
 const tl=(O.title||'').length,two=tl>(isEN()?11:13),ts=W*P.ts*(two?.62:tl>9?.82:1),TY=two?{y:Hh*P.lo+W*P.ts*.35,cut:false}:dTitleY(g,Hh*P.lo,Hh*P.hi,ts),ty=TY.y,hTop=ty-ts*(two?1.2:.62),kTop=hTop+ts*(two?2.45:1.28);const max={sq:4,pt:4,tall:6,st:6}[sz]||6;
 return{cls:'k kd d1',vars:dVars(g)+`--ts:${ts.toFixed(0)}px;--lowp:${(P.low*100).toFixed(0)}%;`,html:`${dHero(g)}<i class="d-shade"></i>
 <div class="d-head${two?' two':''}" style="top:${hTop.toFixed(0)}px"><div class="ttl" data-ft="${two?2:1}">${esc(O.title||'')}</div></div>
 ${TY.cut?dCut(g):''}${dLogo()}${dBadge()}
 <div class="d-sub" style="top:${kTop.toFixed(0)}px">${dKick()}</div>
 <div class="d-low" data-fit style="top:${(Hh*P.low).toFixed(0)}px">${dCities()}${dPrice()}${o.cover?'':dIncl(inc,max)}${dFoot()}</div>`}}};
KDP.slides=function(sz){return P3.slides(this,sz)};KDP.pdf=function(){return P3.pdf(this)};THEMES.kdp=KDP;
Object.assign(SKIN,{kdp:'kn'});
/* pick the photo that best supports the depth effect (keeps the curated first photo when it works) */
function dBestHero(){const c0=O.cities[0];if(!c0)return 0;const sc=src=>{const m=dMeta(src);if(!(m&&m.ok&&m.bb))return-1;const b=m.bb;return(b[3]-b[1])+(.45-b[1])-Math.abs(m.area-.12)*2};
 const s=c0.photos.map(sc);if(s[0]>=.55)return 0;let bi=0;s.forEach((v,i)=>{if(v>s[bi])bi=i});return s[bi]>=.7?bi:0}
const KDL={poster(sz,o){const r=KDP.poster(sz,o);r.cls+=' dl';r.vars=r.vars.replace(/--dp:[^;]+;--dp2:[^;]+;/,'');return r}};
KDL.slides=function(sz){return P3.slides(this,sz)};KDL.pdf=function(){return P3.pdf(this)};THEMES.kdl=KDL;Object.assign(SKIN,{kdl:'kw'});
