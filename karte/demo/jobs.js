/* 自己理解タブの「職業」：482職業から、まだ知らない仕事に出会うための画面（お試し版 12/25〜）
   ・データ＝jobs.json（job tag の数値系・解説系データ ver.7.01 を加工。見出しの問い・分野・「知らないかも」はHELMIOが付けたもの）
   ・本人の回答（s.jw 体験希望 / s.jk 知っていたか）と、HELMIOの推定（分野・41項目からの分類）は混ぜない。推定は集計する時に jobs.json から付ける
   ・記録：s.jv 表示［延べ回数, 最初の時刻, 最初の枠］／s.jo 詳細を開いた［回数, 最初の時刻, 入口］／s.jw 体験希望／s.jwx 希望の取り消し履歴
   ・ここに出るのは職業の紹介。応募できる募集とは分ける（会社名・締切・応募ボタン・♥は使わない） */
let JB=null,JB_BUSY=false,JB_ERR=false,JBQ='',JBF=-1,JBN=0,JBD=null,JBFOC=null;
const JB_HOW=['働いている人の話を聞きたい','職場を見てみたい','1日だけやってみたい','何日か続けてやってみたい'];
const JB_KN=[['yes','知っていた'],['name','名前だけ'],['no','はじめて知った']];
/* 学生に聞いている「大切にしたいこと」→ job tag の仕事価値観。「社会的な評価」は意味が一部だけ重なる */
const JB_MV={'達成感':'達成感','成長':'自己成長','専門性':'専門性','社会貢献':'奉仕・社会貢献','自由（自分で決める）':'自律性','プライベートとの両立':'私生活との両立','安定':'雇用や生活の安定性','人間関係':'良好な対人関係','安全・健康':'労働安全衛生','お金':'報酬や収入','社会的な評価':'社会的認知・地位'};
/* 経験を積んでから就く役職。検索と「近い仕事」には出すが、おすすめの3枚には出さない */
const JB_ROLE=new Set([53,55,104,536,537,538,539]);
const JB_SYN={'医者':'外科医 内科医 小児科医 精神科医 産婦人科医 歯科医師','お医者さん':'外科医 内科医 小児科医 精神科医 産婦人科医 歯科医師','医師':'外科医 内科医 小児科医 精神科医 産婦人科医 歯科医師','数字':'経理 会計 アクチュアリー データサイエンティスト','先生':'教員','ca':'客室乗務員','se':'システムエンジニア','エンジニア':'技術者','ナース':'看護師','保母':'保育士','youtuber':'動画制作','ユーチューバー':'動画制作','マーケター':'マーケティング','カメラマン':'カメラマン','cm':'広告','ゲーム':'ソフトウェア','コンサル':'コンサルタント','人事':'人事','学者':'研究者','俳優':'舞台','シェフ':'調理人','料理人':'調理人'};
/* 公式の情報で、job tag の説明を補うもの */
const JB_ADD={90:['実務経験の時期は、試験に合格する前でも後でもかまいません。','金融庁','https://www.fsa.go.jp/ordinary/kouninkaikeisi/']};
function jbLoad(){if(JB||JB_BUSY||JB_ERR)return;JB_BUSY=true;fetch('jobs.json?v=2').then(r=>{if(!r.ok)throw r.status;return r.json()}).then(d=>{
 const K=['id','n','f','rare','uni','v','q','d','how','more','al','lic','near','val','act','t'];
 const L=d.J.map(a=>Object.fromEntries(K.map((k,i)=>[k,a[i]])));L.forEach(j=>{j.f=[...j.f].map(c=>c.charCodeAt(0)-97);j.k=jbNorm([j.n,...j.al].join(' '));j.k2=jbNorm([j.d,j.q,...j.f.map(i=>FIELDS[i])].join(' '))});
 JB={L,M:Object.fromEntries(L.map(j=>[j.id,j])),V:d.V,A:d.A}}).catch(()=>{JB_ERR=true}).finally(()=>{JB_BUSY=false;if(screen==='result'&&s.tab==='self')render()})}
const jbNorm=t=>String(t).normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/\s+/g,' ').trim();
const jbNow=()=>new Date().toISOString().slice(0,16);
/* 並べる順は、学生ごとに変わる乱数で決める（毎回同じ職業ばかり出さないため）。同じ学生には、同じ順で出る */
function jbShuf(L,salt){const h=x=>{let a=(x*2654435761+(s.seed||1)+salt*97)>>>0;a^=a>>>15;a=Math.imul(a,2246822519)>>>0;return (a^a>>>13)>>>0};return L.slice().sort((a,b)=>h(a.id)-h(b.id))}
/* 3枚＝①選んだ興味と重なるところが多い ②好きなことを別の分野で ③まだ知らないかも。
   ①②は大卒・院卒が最も多い253職業から。③だけは482職業から、3回に1回は残り229職業から出す */
const jbKind=q=>(q.match(/誰|どうやって|どんな|どう|何|なぜ|いつ|どこ/)||['他'])[0];
let JBC={};
function jbPicks(n){if(!JB)return [];const sc=scores(),me=[...TI].map(t=>sc[t]);if(Math.max(...me)===Math.min(...me))return [];
 if(!s.seed){s.seed=Math.floor(Math.random()*1e9);queueSave()}
 const key=[me,s.field,s.seed].join('|');if(JBC.k!==key)JBC={k:key,v:[]};if(JBC.v[n])return JBC.v[n];
 const old=new Set();for(let i=0;i<n;i++)jbPicks(i).forEach(p=>old.add(p.j.id)); /* 前に出した職業は、一巡するまで出さない */
 const ord=Object.keys(sc).sort((a,b)=>sc[b]-sc[a]),top=ord.filter(hiT).slice(0,3);if(!top.length)top.push(ord[0]);
 const L=JB.L.filter(j=>!JB_ROLE.has(j.id)).map(j=>({j,r:corr(me,j.v)})).sort((a,b)=>b.r-a.r),U=L.filter(x=>x.j.uni),out=[],fs=(s.field||[]).map(f=>FIELDS.indexOf(f)).filter(i=>i>=0&&i<17);
 const used=()=>out.map(o=>o.j.id),rf=new Set([n-1,n-2].filter(i=>i>=0).flatMap(i=>jbPicks(i).flatMap(p=>p.j.f)));
 /* 同じ聞き方（誰が・どうやって等）が3枚の中で重ならず、直前の6枚と同じ分野が続かない職業を先に選ぶ。点が同じなら、もとの順のまま */
 const pt=j=>(out.some(o=>jbKind(o.j.q)===jbKind(j.q))?1:0)+(j.f.some(i=>rf.has(i))?1:0);
 const pk=(P,i)=>{const Q=P.filter(j=>!used().includes(j.id)),F=Q.filter(j=>!old.has(j.id));return F.length?F.reduce((a,b)=>pt(b)<pt(a)?b:a):(Q.length?Q[i%Q.length]:null)};
 const both=j=>[...j.t].filter(t=>top.includes(t));
 const a=pk(jbShuf(U.slice(0,18).map(x=>x.j),1),n);if(a)out.push({j:a,sl:'near',tag:'興味と重なるところが多い仕事',why:both(a).length?`あなたが選んだ${both(a).map(t=>`「${V[t]}」`).join('')}が多い仕事です`:'あなたの12問の答えと、興味の形が似ている仕事です'});
 const T=j=>[...j.t].find(t=>top.includes(t)),far=j=>!j.f.some(i=>fs.includes(i)||(a&&a.f.includes(i)));
 let P=U.filter(x=>x.r>.2&&T(x.j)&&far(x.j)).slice(0,24).map(x=>x.j);if(P.length<3)P=U.filter(x=>T(x.j)&&!(a&&x.j.f.some(i=>a.f.includes(i)))).slice(0,24).map(x=>x.j);
 const b=pk(jbShuf(P,2),n);if(b)out.push({j:b,sl:'field',tag:'好きなことを、別の分野で',why:`「${V[T(b)]}」を、${fs.length&&!b.f.some(i=>fs.includes(i))?'まだ選んでいない':''}「${FIELDS[b.f[0]]}」の分野で使う仕事です`});
 const R=(X,m)=>X.filter(x=>x.j.rare&&x.r>0&&!(s.jk||{})[x.j.id]&&!x.j.f.some(i=>out.some(o=>o.j.f[0]===i))).slice(0,m).map(x=>x.j),alt=n%3===2;
 const c=alt?pk(jbShuf(R(L.filter(x=>!x.j.uni),18),3),n):pk(jbShuf(R(U,24),3),n);
 if(c)out.push({j:c,sl:'rare',tag:'まだ知らないかもしれない仕事',why:`名前を聞く機会が少なそうな仕事として、HELMIOが選びました${both(c).length?`。あなたが選んだ「${V[both(c)[0]]}」も使います`:''}`});
 return JBC.v[n]=out}
const jbRow=(j,sl,tag)=>`<button class="jbr" data-jb="${j.id}" data-jsl="${sl}">${tag?`<small class="jbt">${tag}</small>`:''}<b>${esc(j.q)}</b><span>${esc(j.n)}${(s.jw||{})[j.id]&&sl!=='wish'?'<em>体験してみたい</em>':''}<i>›</i></span></button>`;
const JB_NOTE='<p class="jbn">職業の紹介です。募集ではありません。</p>';
const JB_SRC='<details class="jbo jbs"><summary>出典</summary>独立行政法人労働政策研究・研修機構（JILPT）作成「職業情報データベース」ver.7.01：IPD_DL_Interests_7_01_00、IPD_DL_Education&amp;Training_7_01_00（2026年12月19日取得）、IPD_DL_WorkValues_7_01_00、IPD_DL_WorkActivities_7_01_00、IPD_DL_description_7_01（2026年12月25日取得）。<a href="https://shigoto.mhlw.go.jp/User/download" target="_blank" rel="noopener">job tag（職業情報提供サイト）</a>よりダウンロードし、HELMIOが加工して作成。「どんな仕事？」「実際に、どんなことをする？」「この仕事に就くには」は、job tagの文章（一部は抜粋）です。問いかけの見出し・分野・「まだ知らないかもしれない」は、HELMIOが付けたものです。</details>';
/* 「あなたのこと」の一番下 */
function jbHome(){jbLoad();if(JB_ERR)return `<h2 class="sfh">こんな仕事もあるんだ。</h2><p class="note">仕事の一覧を読み込めませんでした。</p><button class="b sm" data-jbre="1">もう一度読み込む</button>`;
 if(!JB)return `<h2 class="sfh">こんな仕事もあるんだ。</h2><p class="note">読み込んでいます…</p>`;
 const P=jbPicks(JBN),n=Object.keys(s.jw||{}).length;
 return `<h2 class="sfh">${P.length?'こんな仕事もあるんだ。':'まだ知らない仕事、<br>見つかるかも。'}</h2>${JB_NOTE}${P.length?`<div class="jbl">${P.map(p=>jbRow(p.j,p.sl,p.tag)).join('')}</div><button class="b jbm" data-jbn="1">別の3つを見る</button>`:`<button class="b" data-edit="int" style="width:100%;background:var(--lime)">興味の質問に答える（12問）</button>`}
 <button class="jgq" data-ssub="know" data-jbgo="q"><span>知っている仕事から、<br>広げてみる</span><i>探す ›</i></button>${n?`<button class="jgq" data-ssub="know" data-jbgo="w"><span>体験してみたい仕事</span><i>${n}件 ›</i></button>`:''}`}
function jbFind(q){let k=jbNorm(q);if(!k)return [];const y=JB_SYN[k]||JB_SYN[q.trim()];const ks=(y&&y.includes(' ')?[]:[k]).concat(y?jbNorm(y).split(' '):[],y&&y.includes(' ')?[k]:[]);
 return JB.L.map(j=>{let p=0;ks.forEach((w,i)=>{const nm=jbNorm(j.n);const x=nm===w?9:nm.startsWith(w)?6:nm.includes(w)?5:j.k.includes(w)?4:w.length>1&&j.k2.includes(w)?1:0;p=Math.max(p,x-(i?.5:0))});return {j,p}}).filter(x=>x.p>0).sort((a,b)=>b.p-a.p||b.j.uni-a.j.uni).map(x=>x.j)}
/* 1件も無い時だけ、文を言葉に分けて、全部の言葉を含む職業を探す（例：「人の話を聞く」→「話」と「聞」） */
function jbFind2(q){const w=(q.normalize('NFKC').replace(/子供|こども|子ども/g,'コドモ').match(/[一-龠々]+|[ァ-ヶー]{2,}|[a-zA-Z]{2,}/g)||[]).map(x=>x==='コドモ'?'子ども':jbNorm(x)).filter(x=>!['人','働','子','使','作','見','大','好き','事','仕事','方','私','系','的','関','関係','好','職業','時'].includes(x));if(!w.length)return [];
 return JB.L.map(j=>({j,p:w.filter(x=>j.k.includes(x)||j.k2.includes(x)).length})).filter(x=>x.p===w.length).sort((a,b)=>b.j.uni-a.j.uni).map(x=>x.j)}
const JB_TRY=['話','相談','取材','研究','デザイン','海外'];
function jbRes(){if(JBQ.trim()){const A=jbFind(JBQ),R=A.length?A:jbFind2(JBQ);return R.length?`<p class="note jbc">${A.length?'':'近い言葉で探しました。'}${R.length}件${R.length>30?'（近い順に30件）':''}　気になる仕事を開くと、やることが近い仕事も見られます</p><div class="jbl">${R.slice(0,30).map(j=>jbRow(j,'search')).join('')}</div>`:`<p class="note jbc">見つかりませんでした。こんな言葉でも探せます。</p><div class="chips">${JB_TRY.map(w=>`<button class="chip" data-jbtry="${w}">${w}</button>`).join('')}</div>`}
 if(JBF>=0){const R=jbShuf(JB.L.filter(j=>j.f.includes(JBF)),5),A=R.filter(j=>j.uni),B=R.filter(j=>!j.uni);return `<div class="jbl">${A.map(j=>jbRow(j,'browse')).join('')}</div>${B.length?(A.length?`<details class="jbo"><summary>この分野の、ほかの仕事も見る（${B.length}件）</summary><div class="jbl">${B.map(j=>jbRow(j,'browse')).join('')}</div></details>`:`<div class="jbl">${B.map(j=>jbRow(j,'browse')).join('')}</div>`):''}`}
 return ''}
/* 「仕事を知る」 */
function jbKnow(rest){jbLoad();if(!JB)return JB_ERR?jbHome():'<p class="note">読み込んでいます…</p>';const W=Object.keys(s.jw||{}).filter(i=>JB.M[i]);
 return `<h2 class="sfh" style="margin-top:8px">気になる仕事から、広げる</h2>${JB_NOTE}<input type="search" id="jbq" class="jbi" value="${esc(JBQ)}" placeholder="例：会計士、パイロット、編集" aria-label="仕事をさがす" autocomplete="off" enterkeyhint="search"><p class="note" style="margin:8px 0 10px">${JB.L.length}の職業から探せます。分野から見ることもできます。</p><div class="chips jbch">${FIELDS.slice(0,17).map((f,i)=>`<button class="chip" data-jbf="${i}" aria-pressed="${JBF===i&&!JBQ.trim()}">${f}</button>`).join('')}</div><div id="jbres">${jbRes()}</div>
 ${W.length?`<h2 class="sfh" id="jbw">体験してみたい仕事</h2><div class="jbl">${W.map(i=>jbRow(JB.M[i],'wish')).join('')}</div>`:''}${rest}${JB_SRC}`}
/* 「実際に、どんなことをする？」＝job tag の説明文から、作業が書かれた文を抜き出したもの（jt/0〜15.json、職業番号÷16の余りで分ける）。開いた時だけ読む */
const JBTX={};
function jbText(id){const k=id%16;if(!JBTX[k])JBTX[k]=fetch(`jt/${k}.json?v=1`).then(r=>{if(!r.ok)throw r.status;return r.json()}).catch(()=>{delete JBTX[k];return null});
 JBTX[k].then(d=>{const e=document.getElementById('jdx');if(!e||!JBD||JBD.id!==id)return;const x=d&&d[id];if(!x){e.innerHTML='';return}
  e.innerHTML=`<h3>実際に、どんなことをする？</h3><p>${esc(x[0])}</p>${x[1].length?`<details class="jbo"><summary>もっとくわしく読む</summary>${x[1].map(p=>`<p>${esc(p)}</p>`).join('')}</details>`:''}`})}
/* 仕事のくわしい画面 */
function jbSame(j){return POSTS.filter(p=>{const x=p.spec||{};return (x.fields||[]).some(f=>j.f.includes(FIELDS.indexOf(f)))&&(x.roles||[]).some(r=>j.t.includes(r))}).slice(0,1)}
function jbVal(j){if(!j.val)return '';const W={h:'全職業平均より高め',m:'全職業平均と同程度',l:'全職業平均より低め'},at=v=>j.val[JB.V.indexOf(v)];
 const mine=(s.must||[]).filter(m=>JB_MV[m]),tr=(a,v)=>`<tr><th>${a}</th><td class="${at(v)}">${W[at(v)]}</td></tr>`,other=JB.V.filter(v=>!mine.some(m=>JB_MV[m]===v)),l1=v=>Object.keys(JB_MV).find(k=>JB_MV[k]===v)||v,lb=v=>v==='報酬や収入'?'お金（収入への満足感）':l1(v);
 return `<h3>この仕事で働く人は、どう感じている？</h3>${mine.length?`<table class="jbv"><thead><tr><th>あなたが大切にしたいこと</th><td>働く人の回答傾向</td></tr></thead><tbody>${mine.map(m=>tr(esc(m==='お金'?'お金（収入への満足感）':m),JB_MV[m])).join('')}</tbody></table>`:''}<details class="jbo"${mine.length?'':' open'}><summary>${mine.length?'ほかの項目も見る':'働く人の回答傾向'}</summary><table class="jbv"><tbody>${other.map(v=>tr(lb(v),v)).join('')}</tbody></table></details><p class="note">この仕事で働く人に「その仕事で、それぞれの満足感が得られやすいか」を聞いた調査の平均です。給料の高さや、あなたがどう感じるかを表すものではありません。同じ仕事でも、勤務先や働き方によって異なります。</p>`}
function jbWant(j){const w=(s.jw||{})[j.id];return `<button class="b jbw" data-jbw="${j.id}" aria-pressed="${!!w}">${w?'✓ 体験してみたい（登録済み）':'この仕事を体験してみたい'}</button>${w?`<div class="jbh"><b>どんな形なら、やってみたい？</b><small>任意・いくつでも</small><div class="chips">${JB_HOW.map((h,i)=>`<button class="chip" data-jbh="${i}" aria-pressed="${w.h.includes(i)}">${h}</button>`).join('')}</div><p class="note">もう一度上のボタンを押すと、取り消せます。</p></div>`:''}<p class="note">応募ではありません。みんなの希望は、HELMIOが仕事体験を企画したり、企業に相談したりする時の参考にします。体験できることが決まっているわけではありません。</p>`}
function jbDetail(){const {id,sl}=JBD,j=JB.M[id],P=jbPicks(JBN).find(p=>p.j.id===id&&p.sl===sl),N=j.near.filter(x=>JB.M[x[0]]),add=JB_ADD[id],kn=(s.jk||{})[id],S=jbSame(j);
 return `<div class="jdt"><button class="bk1" data-jbx="1" aria-label="戻る">←</button><span>職業の紹介です。募集ではありません</span></div><div class="jdb">
 <h2 id="jdh">${esc(j.q)}</h2><p class="jdn">${esc(j.n)}</p>${P?`<p class="note jdw">${P.why}</p>`:''}
 <h3>どんな仕事？</h3><p>${esc(j.d)}</p>
 <div id="jdx" style="min-height:120px"></div>
 ${sl==='rare'?`<div class="jdk"><b>この仕事、知っていましたか？</b><div class="chips">${JB_KN.map(([k,l])=>`<button class="chip" data-jbk="${k}" aria-pressed="${!!kn&&kn.v===k}">${l}</button>`).join('')}</div></div>`:''}
 <div id="jdw">${jbWant(j)}</div>
 ${N.length?`<h3>やることが近い仕事</h3><div class="jbl">${N.map(([i,a])=>`<button class="jbr" data-jb="${i}" data-jsl="link"><b>${esc(JB.M[i].q)}</b><span>${esc(JB.M[i].n)}<i>›</i></span></button>`).join('')}</div><p class="note">働く人に聞いた「仕事の内容」41項目の答えが似ている仕事を、HELMIOが計算して選びました。</p>`:''}
 ${jbVal(j)}
 <h3>この仕事に就くには</h3><p>${esc(j.how)}</p>${add?`<p>${add[0]}<a href="${add[2]}" target="_blank" rel="noopener">${add[1]}のページ ↗</a></p>`:''}${j.lic.length?`<p class="note">関連する資格（必須とは限りません）：${j.lic.map(esc).join('、')}</p>`:''}<p class="note"><a href="https://shigoto.mhlw.go.jp/User/Occupation/Detail/${j.id}" target="_blank" rel="noopener">${j.more?'続きを':'くわしく'} job tag（厚生労働省の職業情報サイト）で見る ↗</a><br>制度は変わることがあります。目指す時は、資格を扱う機関の最新情報も確かめてください。</p>
 ${S.length?`<div class="jdp"><small>ここからは、今応募できる募集です</small><b>${esc(S[0].title)}</b><p>${esc(j.n)}の募集ではありませんが、分野と、使うことが近い募集です。</p><button class="b sm" data-jbp="${S[0].id}">募集を探すで見る ›</button></div>`:''}${JB_SRC}</div>`}
function jbShow(){let d=document.getElementById('jd');if(!d){d=document.createElement('div');d.id='jd';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','jdh');document.body.appendChild(d);document.body.classList.add('jdo')}d.innerHTML=jbDetail();jbText(JBD.id);d.scrollTop=0;const b=d.querySelector('[data-jbx]');if(b)b.focus({preventScroll:true})}
/* sl＝どこから開いたか：near/field/rare（3枚）・search・browse・link（近い仕事）・wish・mix */
function jbOpen(id,sl){if(!JB||!JB.M[id])return;const first=!JBD;(JBST=first?[]:JBST).push({id,sl});if(first)JBFOC=[id,sl];JBD={id,sl};s.jo=s.jo||{};const o=s.jo[id];s.jo[id]=o?[o[0]+1,o[1],o[2]]:[1,jbNow(),sl];queueSave();try{history.pushState({hm:'jb'},'')}catch(e){}jbShow()}
let JBST=[];
function jbBack(){JBST.pop();const p=JBST[JBST.length-1];if(p){JBD=p;jbShow();return}JBD=null;const d=document.getElementById('jd');if(d)d.remove();document.body.classList.remove('jdo');if(screen==='result'){const y=scrollY,op=[...document.querySelectorAll('#stage details')].map(x=>x.open);render();document.querySelectorAll('#stage details').forEach((x,i)=>{if(op[i])x.open=true});scrollTo(0,y)}
 if(JBFOC){const b=document.querySelector(`#stage [data-jb="${JBFOC[0]}"][data-jsl="${JBFOC[1]}"]`);if(b)b.focus({preventScroll:true});JBFOC=null}}
window.addEventListener('popstate',()=>{if(JBD)jbBack()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&JBD)history.back()});
/* 表示の記録：画面に半分以上・1秒以上出た時だけ1回と数える。戻ってきただけの再表示は数えない */
const JBSEEN=new Set(),JBT=new Map();let JBIO=null;
function jbWatch(){if(!('IntersectionObserver' in window))return;if(JBIO)JBIO.disconnect();JBT.forEach(clearTimeout);JBT.clear();
 JBIO=new IntersectionObserver(E=>E.forEach(e=>{const b=e.target,id=b.dataset.jb,sl=b.dataset.jsl,k=[id,sl,sl==='search'?JBQ.trim():JBN].join('|');if(e.isIntersecting&&!JBSEEN.has(k)){if(!JBT.has(b))JBT.set(b,setTimeout(()=>{if(JBSEEN.has(k)||!b.isConnected)return;JBSEEN.add(k);s.jv=s.jv||{};const o=s.jv[id];s.jv[id]=o?[o[0]+1,o[1],o[2]]:[1,jbNow(),sl];queueSave()},1000))}else if(!e.isIntersecting){clearTimeout(JBT.get(b));JBT.delete(b)}}),{threshold:.5});
 document.querySelectorAll('#stage [data-jb],#jd [data-jb]').forEach(b=>{if(b.dataset.jsl!=='wish')JBIO.observe(b)})}
let jbWT;new MutationObserver(()=>{clearTimeout(jbWT);jbWT=setTimeout(jbWatch,60)}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('input',e=>{if(e.target.id!=='jbq')return;JBQ=e.target.value;JBF=-1;document.querySelectorAll('[data-jbf]').forEach(b=>b.setAttribute('aria-pressed','false'));document.getElementById('jbres').innerHTML=jbRes()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-jb],[data-jbn],[data-jbre],[data-jbf],[data-jbx],[data-jbw],[data-jbh],[data-jbk],[data-jbgo],[data-jbp],[data-jbtry]');if(!b)return;const D=b.dataset;
 if(D.jbgo){setTimeout(()=>{if(D.jbgo==='w'){const h=document.getElementById('jbw');if(h)h.scrollIntoView({block:'center'})}else{scrollTo(0,0);const q=document.getElementById('jbq');if(q)q.focus({preventScroll:true})}},0);return}
 e.stopPropagation();
 if(D.jb)return jbOpen(+D.jb,D.jsl);
 if(D.jbx)return history.back();
 if(D.jbn){JBN++;const y=scrollY;render();scrollTo(0,y);return}
 if(D.jbtry){const q=document.getElementById('jbq');q.value=JBQ=D.jbtry;document.getElementById('jbres').innerHTML=jbRes();return}
 if(D.jbre){JB_ERR=false;render();return}
 if(D.jbf){JBF=JBF===+D.jbf?-1:+D.jbf;JBQ='';document.getElementById('jbq').value='';document.querySelectorAll('[data-jbf]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.jbf===JBF));document.getElementById('jbres').innerHTML=jbRes();return}
 const id=JBD&&JBD.id;
 if(D.jbw){s.jw=s.jw||{};if(s.jw[id]){s.jwx=(s.jwx||[]).concat([[id,s.jw[id].t,jbNow()]]).slice(-100);delete s.jw[id]}else s.jw[id]={t:jbNow(),h:[],sl:JBD.sl};queueSave();document.getElementById('jdw').innerHTML=jbWant(JB.M[id]);document.querySelector('.jbw').focus({preventScroll:true});return}
 if(D.jbh){const w=s.jw[id],i=+D.jbh,x=w.h.indexOf(i);x<0?w.h.push(i):w.h.splice(x,1);b.setAttribute('aria-pressed',x<0);queueSave();return}
 if(D.jbk){s.jk=s.jk||{};if((s.jk[id]||{}).v===D.jbk)delete s.jk[id];else s.jk[id]={v:D.jbk,t:jbNow()};b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',(s.jk[id]||{}).v===x.dataset.jbk));queueSave();return}
 if(D.jbp){const pid=+D.jbp,n=JBST.length;JBST=[];JBD=null;const d=document.getElementById('jd');if(d)d.remove();document.body.classList.remove('jdo');try{history.go(-n)}catch(e){}PIN=pid;s.tab='find';s.sub='swipe';render();scrollTo(0,0)}
},true);
