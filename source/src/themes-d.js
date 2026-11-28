KI.x='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m3.5 5.1 1.4 1.4-3.5 3.5 3.5 3.5-1.4 1.4-3.5-3.5-3.5 3.5-1.4-1.4 3.5-3.5-3.5-3.5 1.4-1.4 3.5 3.5z"/></svg>';
/* ============ "Depth" themes — title sits behind the landmark, colours come from the photo ============ */
const DCUT=(typeof CUTS!=='undefined')?CUTS:{};
const dKey=src=>{const m=String(src||'').match(/^img\/([^/]+)\/(\d+)\.jpg$/);return m?`${m[1]}/${m[2]}`:''};
const dMeta=src=>DCUT[dKey(src)]||null;
const DPREF={madrid:1,sharm:1,zanzibar:2,kandy:2};
const dScore=src=>{const m=dMeta(src);if(!(m&&m.ok&&m.bb))return-1;const b=m.bb;return(b[3]-b[1])+(.45-b[1])-Math.abs(m.area-.12)*2};
const dSrc=()=>{const c0=O.cities[0]||{photos:[]};const own=c0.photos[kHI()]||'';
 if(O.heroAuto===false||O.cities.length<2||dScore(own)>=.55)return own;
 let best=own,bs=dScore(own);O.cities.slice(1).forEach(c=>c.photos.forEach(p=>{const v=dScore(p);if(v>bs+.15&&v>=.7){bs=v;best=p}}));return best};
/* geometry: place hero + cut-out with identical explicit boxes so they line up pixel-perfect */
function dGeo(sz,zoom,src0,hb){const [W,H]=sz==='a4'?[1080,1527]:(SIZES[sz]||SIZES.tall);const src=src0||dSrc(),m=dMeta(src);
 if(!m)return{W,H,src,m:null};const HB=Math.min(H,hb||H);
 const s=Math.max(W/m.w,HB/m.h)*(zoom||1),dw=m.w*s,dh=m.h*s;let ox=(W-dw)/2,oy=(HB-dh)/2;
 if(m.bb){const cx=(m.bb[0]+m.bb[2])/2*dw;ox=Math.min(0,Math.max(W-dw,W*.5-cx));}
 const g={W,H,src,m,dw,dh,ox,oy};
 if(m.ok&&m.bb){g.top=m.bb[1]*dh+oy;g.lh=(m.bb[3]-m.bb[1])*dh;g.lx0=m.bb[0]*dw+ox;g.lx1=m.bb[2]*dw+ox}
 return g};
const dBox=g=>`width:${g.dw.toFixed(1)}px;height:${g.dh.toFixed(1)}px;left:${g.ox.toFixed(1)}px;top:${g.oy.toFixed(1)}px`;
const dHero=g=>`<div class="d-hero">${g.m?`<img class="ph" src="${g.src}" style="${dBox(g)}">`:H.img(g.src,'')}</div>`;
const dCut=g=>g.m&&g.m.ok&&!O.noDepth?`<div class="d-cutw"><img class="d-cut" src="${g.src.replace(/\.jpg$/,'.cut.webp')}" style="${dBox(g)}"></div>`:'';
const dVars=g=>g.m?`--dp:${g.m.deep};--dp2:${g.m.deep2};`:'';
/* how much of a frame-space rectangle the landmark covers (0..1) */
function dOcc(g,x0,y0,x1,y1){const G=g.m&&g.m.g;if(!G)return 0;let t=0,n=0;
 for(let y=y0;y<y1;y+=6)for(let x=x0;x<x1;x+=6){const u=(x-g.ox)/g.dw,v=(y-g.oy)/g.dh;if(u<0||u>=1||v<0||v>=1){n++;continue}
  t+=+G[Math.floor(v*48)*64+Math.floor(u*64)]/9;n++}return n?t/n:0}
/* where the title's vertical centre goes, and whether the landmark may pass in front of it */
function dTitleY(g,lo,hi,ts,tt){const mid=(lo+hi)/2;if(!(g.m&&g.m.ok&&g.top!=null)||O.noDepth)return{y:mid,cut:false};
 const t=tt==null?(O.title||''):tt,tw=Math.min(g.W-80,t.length*ts*(isEN()?.66:.6)),x0=(g.W-tw)/2,x1=x0+tw;
 const want=g.top+ts*.12;let best=null;
 const sw=ts*.5,WL=t.length<=3?.25:.45;
 for(let y=lo;y<=hi;y+=10){const o=dOcc(g,x0,y-ts*.32,x1,y+ts*.32);let worst=0;
  for(let x=x0;x<x1;x+=sw/2)worst=Math.max(worst,dOcc(g,x,y-ts*.34,Math.min(x1,x+sw),y),dOcc(g,x,y-ts*.1,Math.min(x1,x+sw),y+ts*.3)*.6);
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
const KDP={poster(sz,o={}){const inc=H.incl();const P0={sq:{lo:.25,hi:.29,ts:.17,low:.5},pt:{lo:.25,hi:.36,ts:.2,low:.5},tall:{lo:.22,hi:.36,ts:.21,low:.54},st:{lo:.2,hi:.38,ts:.22,low:.56}}[sz]||{lo:.22,hi:.36,ts:.21,low:.54};const P=P0;const g=dGeo(sz,1,null,(sz==='a4'?1527:SIZES[sz][1])*(P.low+.1));const W=g.W,Hh=g.H;
 const tl=(O.title||'').length,two=tl>(isEN()?11:13),ts=W*P.ts*(two?.62:tl>9?.82:1),TY=two?{y:Hh*P.lo+W*P.ts*.35,cut:false}:dTitleY(g,Hh*P.lo,Hh*P.hi,ts),ty=TY.y,hTop=ty-ts*(two?1.2:.62),kTop=hTop+ts*(two?2.45:1.28);const max={sq:4,pt:4,tall:6,st:6}[sz]||6;
 return{cls:'k kd d1',vars:dVars(g)+`--ts:${ts.toFixed(0)}px;--lowp:${(P.low*100).toFixed(0)}%;`,html:`${dHero(g)}<i class="d-shade"></i>
 <div class="d-head${two?' two':''}" style="top:${hTop.toFixed(0)}px"><div class="ttl" data-ft="${two?2:1}">${esc(O.title||'')}</div></div>
 ${TY.cut?dCut(g):''}${dLogo()}${dBadge()}
 <div class="d-sub" style="top:${kTop.toFixed(0)}px">${dKick()}</div>
 <div class="d-low" data-fit style="top:${(Hh*P.low).toFixed(0)}px">${dCities()}${dPrice()}${o.cover?'':dIncl(inc,max)}${dFoot()}</div>`}}};
KDP.slides=function(sz){return P3.slides(this,sz)};KDP.pdf=function(){return P3.pdf(this)};THEMES.kdp=KDP;
Object.assign(SKIN,{kdp:'kn'});
/* pick the photo that best supports the depth effect (keeps the curated first photo when it works) */
function dBestHero(c0){c0=c0||O.cities[0];if(!c0)return 0;const sc=src=>{const m=dMeta(src);if(!(m&&m.ok&&m.bb))return-1;const b=m.bb;return(b[3]-b[1])+(.45-b[1])-Math.abs(m.area-.12)*2};
 const s=c0.photos.map(sc);if(s[0]>=.55)return 0;let bi=0;s.forEach((v,i)=>{if(v>s[bi])bi=i});if(s[bi]>=.7)return bi;const pf=DPREF[c0.key];return pf!=null&&c0.photos[pf]&&String(c0.photos[pf]).startsWith('img/')?pf:0}
const KDL={poster(sz,o){const r=KDP.poster(sz,o);r.cls+=' dl';r.vars=r.vars.replace(/--dp:[^;]+;--dp2:[^;]+;/,'');return r}};
KDL.slides=function(sz){return P3.slides(this,sz)};KDL.pdf=function(){return P3.pdf(this)};THEMES.kdl=KDL;Object.assign(SKIN,{kdl:'kw'});

/* ---- city slide: full photo, city name behind its landmark, sights as photo tiles ---- */
function dCity(sz,i,n,c,ci){const src=c.photos[dBestHero(c)]||c.photos[0]||'',r=H.ranges()[ci]||[1,1];
 const P={sq:{lo:.2,hi:.28,ts:.16,low:.52},pt:{lo:.2,hi:.32,ts:.18,low:.55},tall:{lo:.18,hi:.34,ts:.2,low:.58},st:{lo:.18,hi:.36,ts:.21,low:.6},a4:{lo:.18,hi:.32,ts:.19,low:.56}}[sz]||{lo:.18,hi:.34,ts:.2,low:.58};const g=dGeo(sz,1,src,(sz==='a4'?1527:SIZES[sz][1])*(P.low+.1)),W=g.W,Hh=g.H;
 const tl=(c.ar||'').length,ts=W*P.ts*(tl>12?.6:tl>8?.8:1),TY=tl>12?{y:Hh*P.lo,cut:false}:dTitleY(g,Hh*P.lo,Hh*P.hi,ts,c.ar||''),ty=TY.y,hTop=ty-ts*.62,kTop=hTop+ts*1.28;
 const rest=c.photos.map((p,k)=>({p,k})).filter(x=>x.p!==src).slice(0,3).map(x=>({p:x.p,a:x.k===0?c.ar:((c.spots||[])[x.k-1]||'')}));
 const sp=(c.spots||[]).filter(Boolean).slice(0,4);const multi=O.cities.length>1;
 return{cls:`k kd d1 d-cityf`,vars:dVars(g)+`--ts:${ts.toFixed(0)}px;--lowp:${(P.low*100).toFixed(0)}%;`,html:`${dHero(g)}<i class="d-shade"></i>
 <div class="d-head" style="top:${hTop.toFixed(0)}px"><div class="ttl" data-ft="1">${esc(c.ar||'')}</div></div>
 ${TY.cut?dCut(g):''}${dLogo()}${multi?`<div class="d-badge">${L('المحطة','Stop')} ${ci+1}</div>`:''}
 <div class="d-sub" style="top:${kTop.toFixed(0)}px"><div class="d-kick">${L(`${c.n} ${nWL(+c.n)}`,`${c.n} nights`)}<i></i>${L(`اليوم ${r[0]} – ${r[1]}`,`Day ${r[0]} – ${r[1]}`)}</div></div>
 <div class="d-low" data-fit style="top:${(Hh*P.low).toFixed(0)}px">
  ${rest.length?`<div class="d-tiles n${rest.length}">${rest.map(x=>`<figure><div>${H.img(x.p,x.a)}</div></figure>`).join('')}</div>`:''}
  ${sp.length?`<div class="d-cities">${sp.map(x=>`<span>${esc(x)}</span>`).join('<i></i>')}</div>`:''}
  <div class="d-foot">${H.contacts().map(([t,v])=>`<span class="d-ct">${IC[t]}<bdi>${esc(v)}</bdi></span>`).join('')}<span class="d-pg"><bdi>${i} / ${n}</bdi></span></div></div>`}}
function dTint(f,deep){f.vars=(f.vars||'')+(deep?`--bg:${deep};`:'');return f}
function dSlides(T,sz,light){const deep=light?'':(dMeta(dSrc())||{}).deep;const n=1+O.cities.length+(O.showItin?1:0)+1;let i=1;const out=[];
 const cv=T.poster(sz,{cover:1});out.push(cv);i++;
 O.cities.forEach((c,ci)=>{const f=dCity(sz,i++,n,c,ci);if(light){f.cls+=' dl';f.vars=f.vars.replace(/--dp:[^;]+;--dp2:[^;]+;/,'')}out.push(f)});
 const g=dGeo(sz);const lt=f=>{if(light){f.cls+=' dl';f.vars=f.vars.replace(/--dp:[^;]+;--dp2:[^;]+;/,'')}return f};if(O.showItin)out.push(lt(dItin(sz,i++,n,g)));out.push(lt(dPriceS(sz,i++,n,g)));return out}
function dPdf(T,light){const deep=light?'':(dMeta(dSrc())||{}).deep;const n=1+O.cities.length+2;let i=1;const out=[];
 out.push(T.poster('a4',{}));i++;
 O.cities.forEach((c,ci)=>{const f=dCity('a4',i++,n,c,ci);if(light){f.cls+=' dl';f.vars=f.vars.replace(/--dp:[^;]+;--dp2:[^;]+;/,'')}out.push(f)});
 const g=dGeo('a4');const lt=f=>{if(light){f.cls+=' dl';f.vars=f.vars.replace(/--dp:[^;]+;--dp2:[^;]+;/,'')}return f};out.push(lt(dItin('a4',i++,n,g)));out.push(lt(dPriceS('a4',i++,n,g,1)));return out}
KDP.slides=function(sz){return dSlides(this,sz,false)};KDP.pdf=function(){return dPdf(this,false)};
KDL.slides=function(sz){return dSlides(this,sz,true)};KDL.pdf=function(){return dPdf(this,true)};

/* ---- itinerary + price slides in the same language: photo band on top, clean sheet below ---- */
function dBand(src,title,sub){return`<div class="d-band">${H.img(src,'')}<i></i><div class="d-bt"><h2 class="ttl" data-ft="1">${esc(title)}</h2>${sub?`<div class="d-kick">${sub}</div>`:''}</div></div>${dLogo()}`}
function dPF(i,n){return`<div class="d-foot d-pf">${H.contacts().map(([t,v])=>`<span class="d-ct">${IC[t]}<bdi>${esc(v)}</bdi></span>`).join('')}<span class="d-pg"><bdi>${i} / ${n}</bdi></span></div>`}
function dItin(sz,i,n,g){const D=O.days.length?O.days:genDays(),rs=H.ranges(),tot=H.tot();
 const cityOf=d=>{for(let k=0;k<rs.length;k++)if(d>=rs[k][0]&&d<=rs[k][1])return O.cities[k].ar;return''};
 const last=O.cities[O.cities.length-1]||{photos:[]},src=last.photos[1]||last.photos[0]||dSrc();
 return{cls:'k kd d1 d-sheet',vars:dVars(g),html:`${dBand(src,L('البرنامج اليومي','Day by day'),L(`${tot} ${nWL(tot)}`,`${tot} nights`)+'<i></i>'+esc(H.cityLine().join(L('، ',', '))))}
 <div class="d-body" data-fit><ol class="d-days" style="--k:${D.length<=6?1.25:D.length<=9?1.1:1}">${D.map((d,k)=>{const cn=cityOf(k+1),pv=k?cityOf(k):'';
  return`<li><b><bdi>${L('اليوم','Day')} ${k+1}</bdi></b><div>${O.cities.length>1&&cn&&cn!==pv?`<em>${esc(cn)}</em>`:''}<span>${esc(d)}</span></div></li>`}).join('')}</ol></div>${dPF(i,n)}`}}
function dPriceS(sz,i,n,g,full){const inc=H.incl(),ex=full?H.excl().map(exT):[];const c0=O.cities[0]||{photos:[]},src=c0.photos[c0.photos.length>2?2:0]||dSrc();
 return{cls:'k kd d1 d-sheet',vars:dVars(g),html:`${dBand(src,O.title||'',P2.meta())}
 <div class="d-body" data-fit>${dPrice()}
  <div class="d-lists${ex.length?' two':''}">${inc.length?`<div><h3>${L('البرنامج يشمل','Included')}</h3><ul class="d-inc full">${inc.map(x=>`<li><span>${KIC(x)}</span>${esc(x)}</li>`).join('')}</ul></div>`:''}
  ${ex.length?`<div><h3>${L('لا يشمل','Not included')}</h3><ul class="d-inc full no">${ex.map(x=>`<li><span>${KI.x||'✕'}</span>${esc(x)}</li>`).join('')}</ul></div>`:''}</div>
  ${full&&O.notes?`<p class="d-note">${esc(O.notes)}</p>`:''}
  ${O.dates?`<div class="d-foot"><span class="d-dt">${KI.cal}<bdi>${esc(O.dates)}</bdi></span></div>`:''}</div>${dPF(i,n)}`}}
