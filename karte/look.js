/* 新しい見た目の「絵」と動き。元の画面の中身・記録・計算には触らず、描き終わった画面に絵を足すだけ
   絵の部品は6つ＝HELMIOの6つの動詞。募集に写真がない時も、482の職業も、学生の結果も、同じ6つの形から描く */
(()=>{
const INK='#12140e',LIME='#c7f83d',GREY='#dfe2d7',PALE='#e9f7bd',ORD=['R','I','A','S','E','C'];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* 100×100 の1マスに入る形。f＝形の色、g＝抜きの色 */
const G={
 R:(f,g)=>`<path d="M27 48V31a23 23 0 0 1 46 0v17z" fill="${f}"/><rect x="8" y="52" width="40" height="40" rx="3" fill="${f}"/><rect x="52" y="52" width="40" height="40" rx="3" fill="${f}"/>`,
 I:(f,g)=>`<circle cx="50" cy="50" r="42" fill="${f}"/><circle cx="59" cy="41" r="24" fill="${g}"/><circle cx="59" cy="41" r="9" fill="${f}"/>`,
 A:(f,g)=>`<path d="M50 50C24 50 8 42 8 25a17 17 0 0 1 17-17C42 8 50 24 50 50zM50 50C50 24 58 8 75 8a17 17 0 0 1 17 17C92 42 76 50 50 50zM50 50c26 0 42 8 42 25a17 17 0 0 1-17 17C58 92 50 76 50 50zM50 50c0 26-8 42-25 42A17 17 0 0 1 8 75c0-17 16-25 42-25z" fill="${f}"/>`,
 S:(f,g)=>`<path d="M8 50h84a42 42 0 0 1-84 0z" fill="${f}"/><circle cx="50" cy="27" r="19" fill="${f}"/>`,
 E:(f,g)=>`<path d="M50 50V8H8zM50 50h42V8zM50 50v42h42zM50 50H8v42z" fill="${f}"/>`,
 C:(f,g)=>[19,50,81].map(y=>[19,50,81].map(x=>`<circle cx="${x}" cy="${y}" r="11.5" fill="${f}"/>`).join('')).join('')};
const TONE=[[INK,LIME],[LIME,INK],[GREY,INK],[PALE,INK]];
const num=x=>{let h=2166136261;for(const c of String(x)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return h>>>0};
const tile=(t,n)=>{const [b,f]=TONE[n%4];return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${b}"/><g transform="translate(18 18) scale(.64)">${(G[t]||G.C)(f,b)}</g></svg>`};
/* 表紙：左右どちらかに大きい形1つ、残りに小さい形4つ。募集や職業ごとに決まった絵になる */
function cover(seed,ts,cls){const h=num(seed),L=(ts||[]).filter(t=>G[t]);if(!L.length)L.push('C');const a=L[0],b=L[1]||ORD[(ORD.indexOf(a)+3)%6],c=L[2]||a,k=h%3,big=TONE[k],R=(h>>>3)%2,x0=R?0:200;
 const sm=[[1,2,0],[0,3,2],[0,1,3]][k],r=(h>>>5)%4,cell=[[b,sm[0]],[c,sm[1]],[a,sm[2]],[b,sm[1]]];const pos=[[0,0],[100,0],[0,100],[100,100]];
 return `<svg class="${cls||''}" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-200" y="-100" width="800" height="400" fill="${big[0]}"/><g transform="translate(${R?218:18} 18) scale(1.64)">${G[a](big[1],big[0])}</g>${pos.map(([x,y],i)=>{const [t,n]=cell[(i+r)%4],T=TONE[n];return `<rect x="${x0+x}" y="${y}" width="100.5" height="100.5" fill="${T[0]}"/><g transform="translate(${x0+x+15} ${y+15}) scale(.7)">${G[t](T[1],T[0])}</g>`}).join('')}</svg>`}

/* あなたのかたち：6方向のなめらかな1つの形。黄緑の面＝選んだ募集、点線＝最初の回答 */
const C0=170,CY=150,ang=i=>(-90+60*i)*Math.PI/180,rad=v=>30+78*Math.max(0,Math.min(1,v));
function path(v){const P=v.map((x,i)=>[C0+Math.cos(ang(i))*rad(x),CY+Math.sin(ang(i))*rad(x)]),n=6,k=.21;let d=`M${P[0].map(x=>x.toFixed(1))}`;for(let i=0;i<n;i++){const p0=P[(i+5)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];d+=`C${(p1[0]+(p2[0]-p0[0])*k).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])*k).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])*k).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])*k).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}return d+'Z'}
let LAST=[0,0,0,0,0,0],RAF=0;
function shape(fill,line,idle){const on=i=>(fill&&fill[i]>=.5)||(!fill&&line&&line[i]>=.6);
 const nm=ORD.map((t,i)=>{const a=ang(i),x=C0+Math.cos(a)*149,y=CY+Math.sin(a)*130,o=on(i);return `<g transform="translate(${(x-13).toFixed(1)} ${(y-(i===0?14:21)).toFixed(1)}) scale(.26)" opacity="${o?1:.55}">${G[t](o?LIME:'#a9ae9d',INK)}</g><text x="${x.toFixed(1)}" y="${(y+(i===0?27:21)).toFixed(1)}" text-anchor="middle" class="${o?'on':''}">${V[t]}</text>`}).join('');
 const lab=ORD.filter((t,i)=>on(i)).map(t=>V[t]).join('、');
 return `<svg class="lkshape" viewBox="0 0 340 318" role="img" aria-label="${lab?'多いのは、'+lab:'まだ形は決まっていません'}"><g fill="none" stroke="#fff" stroke-opacity=".11">${[.2,.6,1].map(v=>`<circle cx="${C0}" cy="${CY}" r="${rad(v)}"/>`).join('')}</g>${fill||idle?`<path class="lkf" d="${path(LAST)}" fill="${LIME}" ${idle?'opacity=".16"':''}/>`:''}${line?`<path d="${path(line)}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>`:''}${nm}</svg>`}
function grow(el,to){cancelAnimationFrame(RAF);const p=el.querySelector('.lkf');if(!p)return;const from=LAST.slice(),t0=performance.now();LAST=to.slice();if(RM){p.setAttribute('d',path(to));return}
 const f=t=>{const k=Math.min(1,(t-t0)/1100),e=1-Math.pow(2,-9*k)*Math.cos(k*7);p.setAttribute('d',path(from.map((a,i)=>a+(to[i]-a)*(k===1?1:e))));if(k<1&&p.isConnected)RAF=requestAnimationFrame(f)};RAF=requestAnimationFrame(f)}
function refArt(R){const S=reactStat(),lv=refLv(S),sc=scores(),mx=Math.max(...Object.values(sc)),ans=mx>0?ORD.map(t=>Math.min(1,sc[t]/8)):null;
 const top=Math.max(1,...ORD.map(t=>(S.rc[t]||{}).a||0)),pick=lv?ORD.map(t=>((S.rc[t]||{}).a||0)/top):null,to=pick||ans||[.3,.45,.3,.5,.35,.4];
 const w=document.createElement('div');w.innerHTML=shape(pick||(ans?ans:null),pick?ans:null,!pick&&!ans)+(pick||ans?`<div class="lkleg">${pick?`<span><i></i>選んだ募集の多さ</span>${ans?'<span><i class="o"></i>最初の回答</span>':''}`:'<span><i></i>最初の回答</span>'}</div>`:'');
 R.classList.add('lkh');const at=lv?R.querySelector('.rf1').nextElementSibling:R.querySelector('.rf1');[...w.children].reverse().forEach(x=>at.after(x));grow(R,to)}

/* 線のアイコン（文字の ✕ ？ ♥ ↶ ← を置き換える） */
const I=(d,x)=>`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${x||''}>${d}</svg>`;
const IC={'✕':I('<path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/>'),'？':I('<path d="M8 8.6a4.1 4.1 0 1 1 6.1 3.6c-1.4.8-2.1 1.5-2.1 3"/><path d="M12 19.6v.1"/>'),'♥':I('<path d="M12 20.2S3.6 15.300 3.600 9.300A4.700 4.700 0 0 1 12 6.500a4.700 4.700 0 0 1 8.400 2.800c0 6-8.400 10.900-8.400 10.900z" fill="currentColor" stroke-width="1.500"/>'),'↶':I('<path d="M8.500 5L4 9.500 8.500 14"/><path d="M4.500 9.500H14a5.500 5.500 0 0 1 0 11h-3"/>'),'←':I('<path d="M14.500 5.500L8 12l6.500 6.500"/>',' style="width:20px;height:20px"')};
function icons(root){root.querySelectorAll('.swb.big button,.ic1,.subtabs.tri button,.bk1,.rf2 i,.mex .mx2 i,.coach .ic').forEach(b=>{const n=[...b.childNodes].find(x=>x.nodeType===3&&x.nodeValue.trim());if(!n)return;const t=n.nodeValue.trim(),c=t[0];if(!IC[c])return;const s=document.createElement('span');s.innerHTML=IC[c];n.replaceWith(s.firstChild,t.slice(1).trim())})}
const jt=id=>{const j=typeof JB!=='undefined'&&JB&&JB.M[id];return j?[...j.t].filter(t=>G[t]):[]};
function jobs(root){const pal=[0,2,1,3];let pv="";root.querySelectorAll('.jbr[data-jb]').forEach((b,i)=>{if(b.querySelector('svg'))return;const T=jt(+b.dataset.jb);if(T.length){const t=T[0]===pv&&T[1]?T[1]:T[0];pv=t;b.insertAdjacentHTML('afterbegin',tile(t,pal[i%4]))}})}

let KEY='',CARD='';
function dress(){const st=document.getElementById('stage');if(!st)return;
 const key=[screen,s.tab,s.ssub,s.sub,s.msub,s.lsub,screen==='int'?s.ii:'',screen==='per'?s.bi:''].join('|'),moved=key!==KEY;KEY=key;st.classList.toggle('ent',moved);
 document.body.classList.toggle('introd',screen==='intro');
 if(screen==='intro'){const h=st.querySelector('.hero');if(h){const p=h.previousElementSibling,d=document.createElement('div');d.className='lkin';d.innerHTML=introArt()+`<p>${p.textContent}</p>`+h.innerHTML;p.remove();h.replaceWith(d)}}
 const vb=st.querySelector('.qint .verb');if(vb)vb.insertAdjacentHTML('afterbegin',tile(ITEMS[s.ii][0],1));
 /* 募集カード：写真（なければ表紙）を一番上へ */
 const c=document.getElementById('swc'),b=c&&c.querySelector('.scb');
 if(b&&b.querySelector('.lnk')){const p=c.dataset.sw==='demo'?SAMPLE[DEMO_I%SAMPLE.length]:POSTS.find(x=>x.id===+c.dataset.sw),h3=b.querySelector('h3');let ph=b.querySelector('.cph');
  if(!ph){ph=document.createElement('div');ph.className='cph'}if(p){const sp=p.spec||{},art=cover(p.title,sp.roles);if(!sp.img)ph.innerHTML=art;else{const im=new Image();im.onerror=()=>{ph.style.backgroundImage='none';ph.innerHTML=art};im.src=sp.img}}
  b.prepend(ph,h3);const ck=c.dataset.sw+(p?p.title:'');document.body.classList.toggle('new',CARD!==ck);CARD=ck}
 st.querySelectorAll('.ref').forEach(r=>{if(r.querySelector('.rf2,.rfb'))refArt(r)});
 st.querySelectorAll('.art').forEach(a=>a.insertAdjacentHTML('afterbegin',cover('art',['E','I'],'').replace('viewBox="0 0 400 200"','viewBox="200 0 200 200"')));
 const me=st.querySelector('.me1 summary');if(me){const sc=scores(),T=Object.keys(sc).sort((a,b)=>sc[b]-sc[a]).filter(hiT).slice(0,3);if(T.length)me.insertAdjacentHTML('afterbegin',`<span class="lkg3" style="flex:none">${T.map((t,i)=>tile(t,[1,0,2][i])).join('')}</span>`)}
 /* まだ何もない所にも、絵を1つ置く */
 st.querySelectorAll('.lock').forEach((l,i)=>{if(!l.querySelector('button,svg'))l.insertAdjacentHTML('afterbegin',tile(['S','I','A'][i%3],1))});
 jobs(st);icons(document)}
/* はじめの画面の絵：6つの形が、1マスずつ入れ替わる */
function introArt(){const g=[['E',1],['I',0],['A',2],['S',1],['C',0],['R',3],['A',0],['C',1],['R',0],['E',2],['I',1],['S',0]];
 return `<svg class="lkart" viewBox="0 50 600 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g.map(([t,n],i)=>{const T=TONE[n],x=i%6*100,y=(i/6|0)*100+50;return `<g transform="translate(${x} ${y})" data-i="${i}"><rect width="100.500" height="100.500" fill="${T[0]}"/><g transform="translate(14 14) scale(.72)">${G[t](T[1],T[0])}</g></g>`}).join('')}</svg>`}
if(!RM)setInterval(()=>{const a=document.querySelector('.lkart');if(!a||document.hidden)return;const L=a.querySelectorAll('g[data-i]'),e=L[Math.random()*L.length|0],t=ORD[Math.random()*6|0],T=TONE[Math.random()*4|0],q=e.lastElementChild;
 q.animate([{opacity:1},{opacity:0}],{duration:160}).onfinish=()=>{e.firstElementChild.setAttribute('fill',T[0]);q.innerHTML=G[t](T[1],T[0]);q.animate([{opacity:0,transform:q.style.transform},{opacity:1}],{duration:320,easing:'ease-out'})}},900);

const r0=window.render;window.render=function(){const out=r0.apply(this,arguments);try{dress()}catch(e){console.warn('look',e)}return out};
if(window.jbShow){const j0=window.jbShow;window.jbShow=function(){const had=!!document.getElementById('jd');j0.apply(this,arguments);try{const d=document.getElementById('jd'),j=JB.M[JBD.id];if(!had)d.classList.add('in');d.querySelector('.jdb').insertAdjacentHTML('afterbegin',cover('j'+j.id,jt(j.id),'lkcov'));jobs(d);icons(d)}catch(e){console.warn('look',e)}}}
if(window.jbRes)new MutationObserver(()=>{const r=document.getElementById('jbres');if(r)jobs(r)}).observe(document.getElementById('stage'),{childList:true,subtree:true});
if(typeof ready!=='undefined'&&document.getElementById('stage').firstElementChild)window.render();
})();
