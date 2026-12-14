/* HELMIO 展示会のナレーター・MC手配ページ（exhibition-partner.html）。professionals-mc.js を元に文言だけ差し替え（2026-12-13）
   元: HELMIO 司会・キャスティング専用ページ化（professionals-update.js の後に読み込む） */
(() => {
  'use strict';

  const TITLE = '展示会のナレーター・MC手配｜局アナ出身｜HELMIO';
  const DESC = '元放送局のアナウンサーを中心に、展示会のステージ・ブースのナレーター・MCを全国に手配します。ナレーターだけでも、原稿づくりからでも、制作会社・代理店さまの名義のままお受けします。';
  const H1 = '<span><em class="hero-highlight">全国の展示会に、<i class="hm-h1-l">ナレーター・MCを。</i></em></span><span>手配だけでも、台本からでも。</span>';
  const LEAD = '元放送局のアナウンサーを中心に、展示会のステージ・ブースのナレーター・MCを手配します。ナレーターだけのご依頼も、ステージの原稿づくりからのご依頼も、御社名義のままお受けします。';
  const BADGES = ['Japan Mobility Show 2025', 'CP+ キヤノンブース', '東京オートサロン', '大阪・関西万博', 'TOYOTA 新車発表会', '総裁選候補者のスピーチ指導', '英・中・韓・西語のMC'];

  // [社名, 内容]。強い名前だけに絞る（2026-11-30 あささん「しょぼく見える」）
  const SCENES = [
    ['展示会・ステージ', [['Japan Mobility Show 2025', '主催者ステージMC・ナレーター'], ['CP+ キヤノンブース', 'ステージMC・ブース映像のインタビュアー'], ['東京オートサロン・大阪オートメッセ', 'SUZUKIブースMC'], ['Inter BEE', '池上通信機ブースMC'], ['SEMICON Japan・JIMTOF', '高田工業所・ダイジェット工業ブース'], ['リテールテック・スマート工場EXPO', '東芝テック・エレコムブースMC'], ['BMW・OMRON・大塚商会・リコージャパン', 'ブースMC']]],
    ['公的行事・国際イベント', [['大阪・関西万博', 'ファシリテーター・ステージMC'], ['内閣官房', 'TOKYO 2020 レガシーイベント'], ['経済産業省', 'ピッチコンテスト「アトツギ甲子園」'], ['経団連', '経営層・人事向けセミナー']]],
    ['新製品発表会・記者発表', [['TOYOTA', '新車発表会'], ['いすゞ自動車', '新車発表会'], ['ヤマハ発動機', '新製品発表会'], ['商船三井クルーズ × JTB', '連携協定発表会']]],
    ['カンファレンス・社員総会', [['Google Cloud Next Tokyo', '2024・2025 MC'], ['Gartner', 'CIO Leadership Forum ほか'], ['PwC', 'All Staff Meeting'], ['日経BP', 'Executive Women カンファレンス']]],
    ['入社式・表彰式・審査会', [['JTB', '入社式（2023年〜）'], ['ソニー生命', '社内表彰式'], ['グッドデザイン賞', 'ニューホープ賞 最終審査会'], ['東京ガス', 'テクニカルコンテスト表彰式']]],
    ['オープニング・周年・アワード', [['三菱電機', '「Serendie Street YIMP」オープニング'], ['三菱ケミカル', 'Science & Innovation Center お披露目'], ['dynabook', '35周年イベント'], ['Jリーグ', 'Jリーグアウォーズ']]]
  ];

  const sectionHtml = () => `
<section class="section hm-mc" id="mc-scenes" aria-labelledby="mc-scenes-title">
  <div class="container">
    <header class="section-head">
      <div><p class="section-label">EXHIBITION & STAGE</p><h2 id="mc-scenes-title">展示会から式典まで、<br>現場を担当してきました</h2></div>
      <p>展示会のブース・主催者ステージをはじめ、発表会、式典、カンファレンスまで。代表・参画メンバーの主な担当実績です。</p>
    </header>
    <div class="hm-mc-scenes">
      ${SCENES.map(([title, items, extra], i) => `<article class="hm-mc-scene"><span class="hm-mc-scene__no">${String(i + 1).padStart(2, '0')}</span><h3>${title}</h3><ul>${items.map(([c, e]) => `<li><strong>${c}</strong><span>${e}</span></li>`).join('')}</ul>${extra || ''}</article>`).join('')}
    </div>
    <p class="hm-mc-note">※代表・参画メンバーの担当実績です（HELMIO設立以前を含みます）。</p>

    <div class="hm-mc-script">
      <div class="hm-mc-script__head"><p class="section-label">FROM THE SCRIPT</p><h3>原稿から、整える</h3><p>展示会のステージ原稿は、クライアントの資料待ちで直前まで固まらず、当日に渡されることも少なくありません。HELMIOのアナウンサーは、原稿を読むだけでなく、来場者に伝わる形に整えるところから関わります。</p></div>
      <ol class="hm-mc-points">
        <li><strong>台本をつくる</strong><span>クライアントの資料や取材をもとに、ステージの台本をアナウンサーが書き起こします。</span></li>
        <li><strong>当日渡しの原稿も整える</strong><span>直前の差し替えや時間の変更にも、その場で言葉と尺を合わせます。</span></li>
        <li><strong>製品名と数字を正確に</strong><span>製品名・型番・数字の読み方を事前に確認し、聞き取りやすく伝えます。</span></li>
      </ol>
    </div>

    <div class="hm-mc-cta"><a class="button button--primary" href="#casting-form">手配を相談する <span aria-hidden="true">→</span></a></div>
  </div>
</section>`;

  const FAQ = {
    '出演者のみの依頼も可能ですか？': '可能です。ナレーター・MCの手配だけのご依頼は、1名1日45,000円〜（税別）が目安です。',
    '全国のイベントに対応していますか？': '全国の案件に対応しています。東京・大阪・名古屋・九州・四国・沖縄に司会者がいるため、地方の案件も現地の司会者で手配できます。海外の案件も、日程や会場条件を確認のうえご案内します。',
    '料金はどのように決まりますか？': 'ナレーター・MCの手配は1名1日45,000円〜、原稿づくりからのご依頼はナレーター派遣込みで250,000円〜（いずれも税別）が目安で、会期・拘束時間・会場によって決まります。ご相談内容を確認後、候補者とあわせてお見積もりをお送りします。',
    'バイリンガルMCはどの言語に対応できますか？': '英語・中国語・韓国語・スペイン語に対応できます。必要な言語と進行レベル、逐次通訳の要否を伺ったうえで候補者をご提案します。'
  };
  // 出演者は全員業務提携のため「在籍」「所属」は使わない（2026-12-06）
  const LANGS = '英語・中国語・韓国語・スペイン語で司会できるアナウンサーも手配できます。';

  // 広告・VP：顔出しの出演とナレーションを1人で（2026-12-08 あささん）。「安い」とは書かない
  const AD_DESC = '企業VP・商品紹介動画・WEB広告・採用映像で、顔出しの出演とナレーションを1人のアナウンサーが担当します。手配も収録も1回で済みます。';
  const AD_EM = '知性・清潔感・社会的信頼。アナウンサーは、企業の顔になる広告モデルにも向いています。';
  // 代表・参画メンバーの実績。大手・公的機関を先に（2026-12-08 拾い直し）
  const AD_WORKS = [
    ['出演', [['東京都', 'カスタマーハラスメント防止 啓発動画'], ['日立ソリューションズ', 'タクシー広告'], ['ソフトバンク', '広告モデル'], ['KDDI', 'WEB広告'], ['日産自動車', '「SAKURA」紹介動画'], ['docomo・小林製薬・富士急ハイランド', 'CM'], ['JCB', 'テレビ・インフォマーシャル'], ['アデランス', '広告モデル（アジア6か国・地域）']]],
    ['ナレーション', [['Panasonic', '商品紹介'], ['PayPay', 'WEB広告・キャンペーンVP'], ['Honda', '新車紹介（FREED・N-BOX ほか）'], ['中外製薬・大和ハウス・大林組', '企業VP'], ['ほけんの窓口', 'テレビCM'], ['大和リビング「D-room」', 'CM']]]
  ];
  // CMにアナウンサーを起用するメリット（2026-12-09 あささん）。「安い」とは書かない
  const AD_MERITS = [
    ['信頼を、商品の信頼に', '報道の現場で培った知性・清潔感・社会的信頼が、企業や商品の印象を支えます。金融・医療・BtoB・行政の広告にもなじみます。'],
    ['説明の台詞も、尺どおりに', '商品の特長や数字の入った台詞も、聞き取りやすく正確に。伝える訓練を積んでいるので、撮影が予定どおりに進みます。'],
    ['出演とナレーションを1人で', '顔出しとナレーションを同じ人が担当。手配も収録も1回で済み、映像と声の印象もそろいます。']
  ];
  // サイト掲載の出演者のみ（talents-2026-12.js・出演者資料で確認済み）
  const AD_CONTESTS = [
    ['ミス・ユニバース・ジャパン 静岡代表', 'ミス富士山'],
    ['Mrs. Japan International 2026', 'グランプリ・日本代表'],
    ['ミス慶應SFCコンテスト2015', 'グランプリ'],
    ['ミス・インターナショナル・ジャパン2024', '特別賞'],
    ['Miss University 2024 埼玉代表', 'グランプリ']
  ];
  const AD_STYLE = `
#service .hm-ad-works{margin:32px auto 0;max-width:820px;background:#fff;border:1px solid rgba(20,47,82,.1);padding:36px 40px 28px}
#service .hm-ad-works__head{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 16px;margin:0 0 22px;padding:0 0 16px;border-bottom:1px solid rgba(20,47,82,.12)}
#service .hm-ad-works__head small{color:#a8834a;font-size:11px;letter-spacing:.18em;font-weight:600}
#service .hm-ad-works__head h3{margin:0;color:#142f52;font-family:'Noto Serif JP',serif;font-size:22px;font-weight:600;letter-spacing:.04em}
#service .hm-ad-works__cols{display:grid;grid-template-columns:1fr 1fr;gap:8px 36px}
#service .hm-ad-works__label{display:block;margin:0 0 12px;color:#a8834a;font-size:12px;letter-spacing:.14em;font-weight:600}
#service .hm-ad-works ul{list-style:none;margin:0;padding:0;display:grid;gap:9px}
#service .hm-ad-works li{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;line-height:1.6;color:#142f52}
#service .hm-ad-works li strong{font-family:'Noto Serif JP',serif;font-size:17px;font-weight:600}
#service .hm-ad-works li span{font-size:13px;color:#4a5a70}
#service .hm-ad-merits{list-style:none;margin:0 0 30px;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
#service .hm-ad-merits li{display:block;border-top:2px solid #a8834a;padding:14px 0 0}
#service .hm-ad-merits b{display:block;font-family:'Cormorant Garamond','Noto Serif JP',serif;color:#a8834a;font-size:20px;font-weight:500;line-height:1}
#service .hm-ad-merits strong{display:block;margin:8px 0 6px;white-space:nowrap;color:#142f52;font-family:'Noto Serif JP',serif;font-size:16px;font-weight:600;line-height:1.5}
#service .hm-ad-merits p{margin:0;font-size:13px;line-height:1.8;color:#4a5a70}
#service .hm-ad-sub{margin:0 0 16px;padding:22px 0 0;border-top:1px solid rgba(20,47,82,.12);color:#142f52;font-family:'Noto Serif JP',serif;font-size:18px;font-weight:600}
#service .hm-ad-contests{margin:24px 0 0;padding:20px 0 0;border-top:1px solid rgba(20,47,82,.12)}
#service .hm-ad-contests p{margin:0 0 10px;font-size:13px;color:#4a5a70;line-height:1.7}
#service .hm-ad-contests ul{display:flex;flex-wrap:wrap;gap:8px}
#service .hm-ad-contests li{display:inline-flex;gap:8px;align-items:baseline;border:1px solid rgba(168,131,74,.5);padding:6px 12px;font-size:13px}
#service .hm-ad-contests li strong{font-family:'Noto Serif JP',serif;font-size:14px}
#service .hm-ad-contests li span{font-size:12px;color:#a8834a}
#service .hm-ad-works__note{margin:22px 0 0;font-size:11px;color:#7a8698;line-height:1.6}
@media (max-width:760px){#service .hm-ad-works{padding:26px 22px 22px;margin-top:28px}#service .hm-ad-works__cols{grid-template-columns:1fr;gap:24px}#service .hm-ad-merits{grid-template-columns:1fr;gap:18px}#service .hm-ad-works__head h3{font-size:19px}}`;

  const fixAdCard = card => {
    const desc = card.querySelector('.helmio-service-premium-description');
    if (desc && desc.textContent.trim() !== AD_DESC) desc.textContent = AD_DESC;
    if (!desc) return;
    let em = card.querySelector('.hm-ad-em');
    if (!em) { desc.insertAdjacentHTML('afterend', `<p class="helmio-service-premium-emphasis hm-ad-em">${AD_EM}</p>`); em = card.querySelector('.hm-ad-em'); }
    else if (em.textContent !== AD_EM) em.textContent = AD_EM;
    if (!document.getElementById('hm-ad-style')) document.head.insertAdjacentHTML('beforeend', `<style id="hm-ad-style">${AD_STYLE}</style>`);
  };

  const fixServices = () => {
    const sec = document.getElementById('service');
    if (!sec) return;
    const h2 = sec.querySelector('#service-title');
    if (h2 && h2.textContent !== 'ご依頼いただけること') h2.textContent = 'ご依頼いただけること';
    const lead = sec.querySelector('.helmio-service-premium-head p:not(.section-label)');
    const LEADTXT = 'ナレーター・MCだけのご依頼も、ステージの原稿づくりからのご依頼も。どちらも御社名義のままお受けします。';
    if (lead && lead.textContent !== LEADTXT) lead.textContent = LEADTXT;
    const grid = sec.querySelector('.helmio-service-premium-grid');
    const cards = [...sec.querySelectorAll('.helmio-service-premium-card')];
    if (!grid || cards.length === 0) return;
    let n = 0;
    cards.forEach(card => {
      const h3 = (card.querySelector('h3')?.textContent || '').trim();
      const off = h3 === '広報・PR支援' || h3 === '企業研修';
      if (off) { if (card.style.display !== 'none') card.style.display = 'none'; return; }
      n += 1;
      const num = card.querySelector('.helmio-service-premium-number');
      const label = String(n).padStart(2, '0');
      if (num && num.textContent.trim() !== label) num.textContent = label;
      card.querySelectorAll('.helmio-service-premium-emphasis').forEach(e => {
        if ((e.textContent.includes('英語・中国語・韓国語') || e.textContent.includes('在籍')) && !e.classList.contains('hm-ad-em') && e.textContent.trim() !== LANGS) e.textContent = LANGS;
      });
      if (h3 === '広告・VP・ナレーション') fixAdCard(card);
    });
    if (!grid.classList.contains('hm-two')) grid.classList.add('hm-two');
    if (!document.getElementById('hm-ad-works')) {
      grid.insertAdjacentHTML('afterend', `<div class="hm-ad-works" id="hm-ad-works"><div class="hm-ad-works__head"><small>WHY ANNOUNCER</small><h3>CM・広告にアナウンサーを起用するメリット</h3></div><ol class="hm-ad-merits">${AD_MERITS.map(([t, d], i) => `<li><b>${String(i + 1).padStart(2, '0')}</b><strong>${t}</strong><p>${d}</p></li>`).join('')}</ol><h4 class="hm-ad-sub">広告・VP・ナレーションの主な実績</h4><div class="hm-ad-works__cols">${AD_WORKS.map(([g, items]) => `<div><span class="hm-ad-works__label">${g}</span><ul>${items.map(([c, e]) => `<li><strong>${c}</strong><span>${e}</span></li>`).join('')}</ul></div>`).join('')}</div><div class="hm-ad-contests"><span class="hm-ad-works__label">ミスコンテスト出身の出演者</span><p>アナウンサー・MCとしての実力に加えて、コンテストで選ばれた華やかさも。広告モデルとしてもご提案できます。</p><ul>${AD_CONTESTS.map(([c, e]) => `<li><strong>${c}</strong><span>${e}</span></li>`).join('')}</ul></div><p class="hm-ad-works__note">※代表・参画メンバーの担当実績です（HELMIO設立以前を含みます）。</p></div>`);
    }
    if (!document.getElementById('hm-ad-style')) document.head.insertAdjacentHTML('beforeend', `<style id="hm-ad-style">${AD_STYLE}</style>`);
    if (!document.getElementById('hm-other-services')) {
      (document.getElementById('hm-ad-works') || grid).insertAdjacentHTML('afterend', '<p class="hm-other-services" id="hm-other-services" hidden></p>');
    }
  };

  const fixFaq = () => {
    document.querySelectorAll('#faq details').forEach(d => {
      const q = d.querySelector('summary')?.textContent.trim();
      const a = d.querySelector('.faq-answer');
      if (q && a && FAQ[q] && a.textContent.trim() !== FAQ[q]) a.textContent = FAQ[q];
    });
  };

  const apply = () => {
    fixServices();
    fixFaq();
    if (document.title !== TITLE) document.title = TITLE;
    const desc = document.querySelector('meta[name="description"]');
    if (desc && desc.getAttribute('content') !== DESC) desc.setAttribute('content', DESC);

    const sub = document.querySelector('.site-header .brand__sub');
    if (sub && sub.textContent !== 'Announcer & MC Casting') sub.textContent = 'Announcer & MC Casting';

    const eyebrow = document.querySelector('.pro-hero .eyebrow');
    if (eyebrow && eyebrow.textContent !== 'EXHIBITION NARRATOR / MC') eyebrow.textContent = 'EXHIBITION NARRATOR / MC';

    const title = document.getElementById('professionals-title');
    if (title && title.dataset.hmMc !== '1') { title.innerHTML = H1; title.dataset.hmMc = '1'; }
    if (title && !title.textContent.includes('全国の展示会に')) { title.innerHTML = H1; }

    const lead = document.querySelector('.pro-hero__lead');
    if (lead && lead.textContent !== LEAD) lead.textContent = LEAD;
    if (lead) lead.style.display = 'none';
    if (lead && !document.getElementById('hm-mc-badges')) {
      lead.insertAdjacentHTML('afterend', `<ul class="hm-proof-badges" id="hm-mc-badges">${BADGES.map(b => `<li>${b}</li>`).join('')}</ul>`);
    }

    const cta = document.querySelector('.pro-hero .button--primary');
    if (cta && cta.textContent.trim() !== '手配を相談する') cta.textContent = '手配を相談する';

    // 日本語の途中に入った改行由来の空白（「現時 点で」など）を取り除く
    const CJK = '\u3000-\u30ff\u3400-\u9fff\uff00-\uffef';
    const gap = new RegExp('([' + CJK + '])[ \\t]*\\n\\s*(?=[' + CJK + '])', 'g');
    const walker = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|PRE)$/.test(p.tagName)) continue;
      if (/[\u3000-\u9fff][ \t]*\n/.test(n.data)) { const v = n.data.replace(gap, '$1'); if (v !== n.data) n.data = v; }
    }

    // 実績ロゴ（#selected-clients）の直後、なければサービスの直前に置く
    let mc = document.getElementById('mc-scenes');
    const clients = document.getElementById('selected-clients');
    const service = document.getElementById('service');
    if (!mc && (clients || service)) {
      (clients || service).insertAdjacentHTML(clients ? 'afterend' : 'beforebegin', sectionHtml());
      mc = document.getElementById('mc-scenes');
    }
    if (mc && clients && clients.nextElementSibling !== mc) clients.after(mc);
  };

  const start = () => {
    apply();
    new MutationObserver(apply).observe(document.body, { childList: true, subtree: true, characterData: true });
    [300, 800, 1500, 2500, 3600].forEach(d => setTimeout(apply, d));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
