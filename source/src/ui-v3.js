/* ============ UI v3 — step-by-step editor ============ */
const U={step:'dest',q:'',reg:''};
const UI={
 dest:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5S14.6 18.7 12 21.5C9.4 18.7 8.1 15.5 8.1 12S9.4 5.3 12 2.5"/></svg>',
 info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3"/><rect x="9" y="2.5" width="6" height="3.5" rx="1"/><path d="M8.5 11h7M8.5 15h5"/></svg>',
 price:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
 design:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5a9.5 9.5 0 1 0 0 19c1.4 0 2-1 2-2 0-1.4-1.3-1.8-1.3-3 0-1.1.9-2 2-2H17a4.5 4.5 0 0 0 4.5-4.5c0-4.4-4.3-7.5-9.5-7.5"/><circle cx="7.5" cy="11" r="1.3"/><circle cx="10.5" cy="7" r="1.3"/><circle cx="15.5" cy="7.5" r="1.3"/></svg>',
 eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12"/><circle cx="12" cy="12" r="3"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/></svg>',
 save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2"/><path d="M7 3v5h8V3M7 21v-7h10v7"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1"/></svg>',
 dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M4 19h16"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>',
 cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 7h3l1.5-2.5h7L17 7h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1"/><circle cx="12" cy="13" r="3.5"/></svg>',
 next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>'
};
const STEPS=[['dest','الوجهة',UI.dest],['info','البرنامج',UI.info],['price','الأسعار',UI.price],['design','التصميم',UI.design],['pv','معاينة',UI.eye]];
const REG=[['','الكل'],['tc','تركيا والقوقاز'],['asia','آسيا'],['eu','أوروبا'],['arab','العربية'],['isl','جزر']];
const isMob=()=>innerWidth<1000;
const sec=(t,body,extra='')=>`<section class="u-sec"><div class="u-sh"><h3>${t}</h3>${extra}</div>${body}</section>`;
const fld=(l,inp,hint='')=>`<label class="u-f"><span>${l}</span>${inp}${hint?`<em>${hint}</em>`:''}</label>`;

function destCards(){const q=U.q.trim();return DESTS.filter(d=>(!U.reg||d.r===U.reg)&&(!q||d.ar.includes(q)||d.en.toLowerCase().includes(q.toLowerCase())||(d.car||'').includes(q))).map(d=>{
  const k=d.cities[0][0],ph=(LIB[k]||[])[0],n=d.cities.reduce((a,c)=>a+c[1],0);
  return`<button class="u-dc ${O.destId===d.id?'on':''}" data-a="pick" data-v="${d.id}">${ph?`<img src="img/${k}/${ph}" loading="lazy" alt="">`:''}<i></i><b>${esc(d.ar)}</b><small>${d.cities.length>1?d.cities.length+' مدن · ':''}${n} ${nW(n)}</small></button>`}).join('')||'<div class="u-empty">مفيش وجهة بالاسم ده</div>'}

function stepDest(){const c0=O.cities[0];
 return sec('اختار الوجهة',`<div class="u-search">${UI.search}<input id="dq" value="${esc(U.q)}" placeholder="ابحث: إسطنبول، المالديف، جورجيا…"></div>
  <div class="u-chips sc">${REG.map(([k,l])=>`<button class="${U.reg===k?'on':''}" data-a="reg" data-v="${k}">${l}</button>`).join('')}</div>
  <div class="u-dg" id="dg">${destCards()}</div>`)+
 (c0&&c0.photos.length>1?sec('الصورة الرئيسية',`<div class="u-hp">${c0.photos.map((p,i)=>`<button class="${(+O.hero||0)===i?'on':''}" data-a="hero" data-v="${i}"><img src="${p}" loading="lazy" alt=""></button>`).join('')}</div>`,'<span class="u-tag">دوس على الصورة اللي تبقى الخلفية</span>'):'')+
 (O.cities.length?sec(`المدن والليالي <span class="u-cnt">${H.tot()} ${nW(H.tot())}</span>`,`<div class="u-cl">${O.cities.map((c,i)=>`<div class="u-cy">
   <div class="u-cyh"><span class="u-no">${i+1}</span><input class="u-in nm" data-c="${i}.ar" value="${esc(c.ar)}">
    <div class="u-stp"><button data-a="st" data-k="c.${i}.n" data-d="1">+</button><b>${c.n}</b><button data-a="st" data-k="c.${i}.n" data-d="-1" data-min="1">−</button></div>
    ${i?`<button class="u-ib" data-a="cmv" data-i="${i}" data-d="-1" title="لفوق">${UI.up}</button>`:''}<button class="u-ib rd" data-a="cdel" data-i="${i}" title="حذف">${UI.x}</button></div>
   <div class="u-ph">${[0,1,2,3].map(k=>{const p=c.photos[k];return p?`<div><img src="${p}" alt=""><button data-a="pdel" data-i="${i}" data-k="${k}">${UI.x}</button></div>`:`<label class="add">${UI.cam}<input type="file" accept="image/*" multiple hidden data-up="${i}"></label>`}).join('')}</div>
   <details class="u-dt"><summary>المعالم (${(c.spots||[]).filter(Boolean).length})</summary><div class="u-g2">${[0,1,2,3].map(k=>`<input class="u-in sm" data-s="${i}.${k}" value="${esc((c.spots||[])[k]||'')}" placeholder="معلم ${k+1}">`).join('')}</div></details>
  </div>`).join('')}</div>
  <select class="u-in" id="addc"><option value="">＋ ضيف مدينة للعرض…</option>${Object.entries(CITIES).map(([k,c])=>`<option value="${k}">${c.ar}</option>`).join('')}</select>`):'')}

function stepInfo(){const n=H.tot()||6,st=kStars();const all=INCL(n);const custom=O.incl.filter(x=>!all.includes(x));
 return sec('بيانات العرض',fld('اسم العرض (العنوان الكبير)',`<input class="u-in lg" data-b="title" value="${esc(O.title)}" placeholder="مثال: أذربيجان">`)+
  fld('جملة تسويقية',`<input class="u-in" data-b="sub" value="${esc(O.sub)}" placeholder="مثال: شهر العسل / تجربة لا تُنسى">`,'اختياري – بتطلع في شريط ملوّن')+
  fld('المواعيد',`<input class="u-in" data-b="dates" value="${esc(O.dates)}" placeholder="مثال: من 1 إلى 30 ديسمبر">`)+
  `<div class="u-f"><span>شارة العرض</span><div class="u-chips">${['',...BADGES_()].map(b=>`<button class="${O.badge===b?'on':''}" data-a="badge" data-v="${esc(b)}">${b||'بدون'}</button>`).join('')}</div>
   <input class="u-in sm" data-b="badge" value="${esc(O.badge)}" placeholder="أو اكتب شارة بنفسك"></div>`)+
 sec(`البرنامج يشمل <span class="u-cnt">${O.incl.length}</span>`,`<div class="u-it">${all.map(x=>`<button class="${O.incl.includes(x)?'on':''}" data-a="ich" data-v="${esc(x)}"><span>${KIC(x)}</span><b>${esc(KSHORT(x,st))}</b></button>`).join('')}</div>
  ${custom.length?`<div class="u-cust">${O.incl.map((x,i)=>all.includes(x)?'':`<div class="u-row"><input class="u-in sm" data-l="incl.${i}" value="${esc(x)}"><button class="u-ib rd" data-a="ldel" data-l="incl" data-i="${i}">${UI.x}</button></div>`).join('')}</div>`:''}
  <button class="u-add" data-a="ladd" data-l="incl">${UI.plus} ضيف ميزة بنفسك</button>`)+
 `<details class="u-sec u-col"><summary><h3>البرنامج اليومي</h3><span class="u-tag">للصور المتعددة والـ PDF</span></summary>
  ${(O.days.length?O.days:genDays()).map((d,i)=>`<div class="u-row"><span class="u-no sm">${i+1}</span><input class="u-in sm" data-d="${i}" value="${esc(d)}"></div>`).join('')||'<div class="u-empty">اختار وجهة الأول</div>'}
  ${O.days.length?`<button class="u-add" data-a="dreset">↺ رجّع البرنامج التلقائي</button>`:''}</details>
 <details class="u-sec u-col"><summary><h3>لا يشمل والشروط</h3><span class="u-tag">للـ PDF</span></summary>
  ${O.excl.map((x,i)=>`<div class="u-row"><input class="u-in sm" data-l="excl.${i}" value="${esc(x)}"><button class="u-ib rd" data-a="ldel" data-l="excl" data-i="${i}">${UI.x}</button></div>`).join('')}
  <button class="u-add" data-a="ladd" data-l="excl">${UI.plus} سطر</button>${fld('ملاحظة في الشروط',`<input class="u-in sm" data-b="notes" value="${esc(O.notes)}">`)}</details>`}

function stepPrice(){
 return sec('الأسعار',O.prices.map((p,i)=>`<div class="u-pc">
   <div class="u-pt"><input class="u-in am" data-p="${i}.amt" inputmode="decimal" value="${esc(p.amt)}" placeholder="0">
    <div class="u-seg sm">${CURS_().map(c=>`<button class="${p.cur===c?'on':''}" data-a="pcur" data-i="${i}" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    ${O.prices.length>1?`<button class="u-ib rd" data-a="prm" data-i="${i}">${UI.x}</button>`:''}</div>
   <input class="u-in sm" data-p="${i}.lab" value="${esc(p.lab)}" placeholder="وصف السعر: للشخص / للشخصين…">
   <div class="u-chips xs">${LABELS_().slice(0,4).map(l=>`<button class="${p.lab===l?'on':''}" data-a="plab" data-i="${i}" data-v="${esc(l)}">${esc(l)}</button>`).join('')}</div>
   <div class="u-pr2"><div class="u-seg sm st">${['',3,4,5].map(s=>`<button class="${String(p.stars||'')===String(s)?'on':''}" data-a="pst" data-i="${i}" data-v="${s}">${s?s+' ★':'بدون نجوم'}</button>`).join('')}</div>
    <input class="u-in sm old" data-p="${i}.old" inputmode="decimal" value="${esc(p.old||'')}" placeholder="قبل الخصم"></div>
  </div>`).join('')+(O.prices.length<3?`<button class="u-add" data-a="padd">${UI.plus} ضيف سعر تاني (مثلاً 5 نجوم)</button>`:''))+
 sec('التقسيط',`<div class="u-seg">${[['','بدون'],['tamara','تمارا'],['tabby','تابي'],['both','الاتنين']].map(([k,l])=>`<button class="${(O.inst||'')===k?'on':''}" data-a="inst" data-v="${k}">${l}</button>`).join('')}</div>
  ${O.inst?`<div class="u-seg sm">${[3,4,6].map(m=>`<button class="${(+O.instN||4)===m?'on':''}" data-a="instn" data-v="${m}">${m} دفعات</button>`).join('')}</div>`:''}`,'<span class="u-tag">اختياري</span>')}

function stepDesign(){
 return sec('الشكل',`<div class="u-tg">${THEME_LIST.map(([k,l,d])=>`<button class="u-tc ${O.theme===k?'on':''}" data-a="theme" data-v="${k}"><div class="u-tm" data-tm="${k}"></div><b>${l}</b><small>${d}</small></button>`).join('')}</div>`)+
 sec('المقاس',`<div class="u-sz">${Object.entries(SIZES).map(([k,v])=>`<button class="${O.size===k?'on':''}" data-a="size" data-v="${k}"><i style="aspect-ratio:${v[0]}/${v[1]}"></i><b>${v[2].split(' ')[0]}</b><small>${v[2].split(' ')[1]}</small></button>`).join('')}</div>`)+
 sec('نوع الملف',`<div class="u-seg">${OUTS.map(([k,,l])=>`<button class="${O.out===k?'on':''}" data-a="out" data-v="${k}">${l}</button>`).join('')}</div>`)+
 sec('لغة العرض',`<div class="u-seg"><button class="${!isEN()?'on':''}" data-a="lang" data-v="ar">العربية</button><button class="${isEN()?'on':''}" data-a="lang" data-v="en" style="font-family:Outfit">English</button></div>`)}

function form(){
 const st=U.step==='pv'&&!isMob()?'design':U.step;document.body.dataset.step=U.step;
 $('#steps').innerHTML=STEPS.map(([k,l,ic],i)=>`<button class="${U.step===k?'on':''} ${k==='pv'?'mo':''}" data-a="step" data-v="${k}">${ic}<span>${l}</span></button>`).join('');
 const acts=O.out==='poster'?[['dl','تحميل الصورة'],['share','مشاركة']]:O.out==='slides'?[['zip','تحميل كل الصور'],['shareall','مشاركة']]:[['pdf','تحميل PDF'],['sharepdf','مشاركة']];
 $('#acts').innerHTML=`<button class="u-btn pri" data-a="${acts[0][0]}">${UI.dl}${acts[0][1]}</button><button class="u-btn sec" data-a="${acts[1][0]}">${UI.share}${acts[1][1]}</button>`;
 $('#outs').innerHTML=OUTS.map(([k,,l])=>`<button class="${O.out===k?'on':''}" data-a="out" data-v="${k}">${l}</button>`).join('');
 $('#ttl').textContent=O.title||'عرض جديد';
 const body={dest:stepDest,info:stepInfo,price:stepPrice,design:stepDesign}[st];
 const i=STEPS.findIndex(s=>s[0]===st),nx=STEPS[i+1];
 $('#form').innerHTML=body?body()+(nx&&(nx[0]!=='pv'||isMob())?`<button class="u-next" data-a="step" data-v="${nx[0]}">التالي: ${nx[1]} ${UI.next}</button>`:''):'';
 const dq=$('#dq');if(dq)dq.oninput=()=>{U.q=dq.value;$('#dg').innerHTML=destCards()};
 const ac=$('#addc');if(ac)ac.onchange=e=>{const k=e.target.value;if(!k)return;const c=mkCity(k,3);c.via='air';O.cities.push(c);O.days=[];touch();form()};
 $$('[data-up]').forEach(inp=>inp.onchange=()=>addPhotos(+inp.dataset.up,inp.files));
 if(st==='design')requestAnimationFrame(minis);
 if(U.step==='pv'||!isMob())scale()}

function minis(){$$('[data-tm]').forEach(box=>{const k=box.dataset.tm,T=THEMES[k];if(!T)return;const [w,h]=SIZES[O.size]||SIZES.tall;
 const save=O.theme;O.theme=k;let f;try{f=T.poster(O.size)}catch(e){O.theme=save;return}O.theme=save;
 box.innerHTML=`<div class="fr kz ${f.cls} s-${O.size}" dir="${isEN()?'ltr':'rtl'}" style="width:${w}px;height:${h}px;${f.vars||''}">${f.html}</div>`;
 const fr=box.firstElementChild,s=box.clientWidth/w;box.style.height=h*s+'px';fr.style.transform=`scale(${s})`;fr.style.transformOrigin='top right';
 const go=()=>{fit(fr)};const im=$$('img',fr);Promise.all(im.map(x=>x.complete?0:new Promise(r=>{x.onload=x.onerror=r}))).then(go);go()})}

function scale(){const pv=$('#pv');if(!pv||!pv.clientWidth)return;const W=pv.clientWidth-8,Hh=pv.clientHeight-8;
 $$('.fw',pv).forEach(wr=>{const fr=wr.firstElementChild,w=+fr.style.width.replace('px',''),h=+fr.style.height.replace('px','');
  let s=W/w;if(O.out==='poster')s=Math.min(s,Hh/h);else if(!isMob())s=Math.min(s,(Hh*.92)/h);
  wr.style.width=w*s+'px';wr.style.height=h*s+'px';fr.style.transform=`scale(${s})`})}

Object.assign(A,{
 step:e=>{U.step=e.dataset.v;form();scrollTo(0,0);$('#form').scrollTop=0;if(U.step==='pv')renderFrames()},
 reg:e=>{U.reg=e.dataset.v;form()},
 pick:e=>{const d=DESTS.find(x=>x.id===e.dataset.v);if(d)loadDest(d)},
 badge:e=>{O.badge=e.dataset.v;touch();form()},
 pcur:e=>{O.prices[+e.dataset.i].cur=e.dataset.v;touch();form()},
 plab:e=>{O.prices[+e.dataset.i].lab=e.dataset.v;touch();form()},
 pst:e=>{O.prices[+e.dataset.i].stars=e.dataset.v;touch();form()},
 set:()=>{$('#setBody').innerHTML=`${fld('الهاتف',`<input class="u-in" dir="ltr" data-cs="phone" value="${esc(C.phone)}" placeholder="+966 …">`)}${fld('واتساب',`<input class="u-in" dir="ltr" data-cs="wa" value="${esc(C.wa)}">`)}${fld('الموقع',`<input class="u-in" dir="ltr" data-cs="web" value="${esc(C.web)}" placeholder="www.zuvar.com.sa">`)}${fld('زرار الحجز',`<input class="u-in" data-cs="cta" value="${esc(C.cta)}">`)}<p class="u-note">البيانات دي بتتحفظ على الجهاز وبتطلع في كل العروض.</p>`;$('#mSet').classList.add('on')}
});
addEventListener('resize',()=>{clearTimeout(scale.t);scale.t=setTimeout(()=>{form()},150)});
