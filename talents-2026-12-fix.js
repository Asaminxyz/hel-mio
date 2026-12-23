/* =========================================================
   HELMIO 出演者の表記統一・写真更新・モデル枠（2026-12-04）
   ・肩書きは「元NHKキャスター」「元◯◯ アナウンサー」に統一
   ・東條・新島・今井・山北の写真を追加／差し替え
   ・モデル枠（SANA・水城寧々・優ひかる）を最後に追加
   ========================================================= */
(() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* 一覧カードの一言 */
  const CATCH = {
    'asami-niijima': '元NHKキャスター。スポーツとビジネスに強いMC',
    'fumi-murakami': '元NHKキャスター。新卒から15年以上のベテラン',
    'yurie-imai': '石川テレビ5年。報道×イベントの安定進行',
    'maiko-tojo': '経済番組MC6年。経営者の本音を引き出す進行力',
    'asuka-nakashima': '元テレビ岩手 アナウンサー。情報番組MC5年',
    'airi-yamakita': '元NHKキャスター。金融に強い、夕方情報番組を約10年',
    'aoi-tanaka': '元BSN新潟放送・tvkテレビ神奈川 アナウンサー。気象予報士',
    'riho-matsuyama': '元NHKキャスター。5局12年、式典から展示会・マネーセミナーまで',
    'atsushi-ueda': '元宮崎放送・熊本放送 アナウンサー。五輪・パラの実況、全国大会の司会',
    'mikitoshi-yamada': '元山陰放送・文化放送 アナウンサー。プロ野球・箱根駅伝の実況、スタジアムMC',
    'yutaro-yazaki': '元福島テレビ アナウンサー。著名人が登壇する式典・展示会の司会',
    'mika-nakatani': '英語の国際会議から韓国語のイベントまで進行',
    'eri-tanaka': '万博・国際学会のレセプションを日英で進行',
    'riho-takeshita': '取材で培った質問力の日英バイリンガルMC',
    'yuki-endo': '米国MBA・元Hondaスマイル。国際カンファレンス、ビジネス、テック、モビリティの日英MC',
    'akina-kanezawa': '企業の記念式典からホテル披露宴まで対応する日英バイリンガルMC'
  };

  /* 対応領域の先頭タグ（肩書き） */
  const TITLE_TAG = {
    'asami-niijima': '元NHKキャスター',
    'fumi-murakami': '元NHKキャスター',
    'airi-yamakita': '元NHKキャスター',
    'mika-nakatani': '元NHKキャスター',
    'eri-tanaka': '元NHKキャスター',
    'riho-takeshita': '元NHKキャスター',
    'yurie-imai': '元石川テレビ アナウンサー',
    'maiko-tojo': '元テレビせとうち アナウンサー',
    'asuka-nakashima': '元テレビ岩手 アナウンサー',
    'aoi-tanaka': '元BSN新潟放送・tvkテレビ神奈川 アナウンサー',
    'riho-matsuyama': '元NHKキャスター',
    'atsushi-ueda': '元宮崎放送・熊本放送 アナウンサー',
    'mikitoshi-yamada': '元山陰放送・文化放送 アナウンサー',
    'yutaro-yazaki': '元福島テレビ アナウンサー'
  };

  /* 個別の修正 */
  const PATCH = {
    'asami-niijima': t => {
      t.photos = ['niijima-suit.jpg', 'talents/niijima-mx.jpg', 'S__27672581_0.jpg', 'S__27672582_0.jpg'];
      t.careers = (t.careers || []).map(c => c.text.startsWith('NHK地方局アナウンサー')
        ? { category: c.category, text: '元NHKキャスター（熊本・山梨）／朝のニュースキャスター・スポーツキャスター・報道フィールドキャスター' } : c);
      if (!t.careers.some(c => /TOKYO ?MX|東京MX/.test(c.text))) t.careers.push({ category: 'テレビ', text: '東京MX 阪急交通社リポーター' });
      t.careers.unshift({ category: 'ゆかりの地', text: '大阪（出身）／熊本（NHK）／山梨（NHK）／京都（KBS京都）／兵庫（サンテレビ）' });
    },
    'fumi-murakami': t => {
      t.summary = '新卒でFM宮崎のアナウンサーとしてキャリアをスタートし、NHK熊本・広島・鹿児島でキャスターを担当。広島では平日昼の生放送「ひるまえ直送便」を務めた。15年以上にわたり、放送・企業イベント・セミナー・式典・ナレーションなど、多様な現場で経験を重ねてきた。安定した進行力と落ち着き、聞き手に安心感を与える声に定評があり、格式ある式典から親しみやすいステージまで柔軟に対応。保育士資格を活かし、子ども向けイベントでも温かく丁寧な進行を行う。';
      t.careers = [
        { category: 'ゆかりの地', text: '熊本（出身・NHK）／宮崎（FM宮崎）／広島（NHK）／鹿児島（NHK）／福岡（学生時代）' },
        { category: '放送', text: 'NHK広島「ひるまえ直送便」キャスター（平日昼の生放送）' },
        { category: '放送', text: 'NHK熊本・NHK鹿児島 キャスター' },
        { category: '放送', text: 'FM宮崎 アナウンサー（新卒）' }
      ].concat(t.careers || []);
    },
    'yurie-imai': t => {
      t.photos = ['yurie-imai-main.png', 'talents/imai-fmyokohama.jpg', 'talents/imai-recruit.jpg', 'talents/imai-jichitai.jpg', 'yurie-imai-full.png'];
      t.youtube = [
        { title: '大谷翔平選手 新CM発表会を見る', url: 'https://youtu.be/33yYxdIYExU' },
        { title: 'PR TIMES アワードを見る', url: 'https://www.youtube.com/live/iyemT2piL9Y' },
        { title: 'Next DX Leader を見る', url: 'https://www.youtube.com/watch?v=KwhuKxq7ddc' }
      ];
    },
    'maiko-tojo': t => {
      t.cardImage = 'talents/tojo-bust.jpg';
      t.photos = ['talents/tojo-bust.jpg', 'talents/tojo-fagiano.jpg', 'talents/tojo-okashigi.jpg', 'talents/tojo-nanaspa.jpg'];
      t.summary = String(t.summary || '').replace('8年間、局アナウンサーとして', '8年間、アナウンサーとして');
      t.careers = (t.careers || []).map(c => ({ category: c.category, text: c.text.replace('局アナウンサーとして', 'アナウンサーとして') }));
      t.careers.unshift({ category: 'ゆかりの地', text: '東京（在住）／岡山（テレビせとうち）／京都（同志社大学）' });
    },
    'airi-yamakita': t => {
      t.photos = ['airi-yamakita.jpg', 'talents/yamakita-studio.jpg', 'airi-yamakita-2.jpg', 'airi-yamakita-3.jpg'];
    },
    'aoi-tanaka': t => {
      t.summary = String(t.summary || '').replace('2局で局アナウンサーを経験', '2局でアナウンサーを経験');
    }
  };

  /* モデル枠 */
  const MODELS = [
    {
      id: 'sana', name: 'SANA', kana: 'さな', englishName: 'SANA', pdf: '',
      cardImage: 'talents/sana-bust.jpg',
      photos: ['talents/sana-bust.jpg', 'talents/sana-1.jpg', 'talents/sana-2.jpg', 'talents/sana-3.jpg', 'talents/sana-4.jpg'],
      summary: 'カゴメ・ユニクロの広告や、花王・Panasonic・三菱地所のプロモーション映像に出演するモデル。上品で清潔感のある雰囲気で、企業広告・美容・ブライダルの案件に強い。料金は案件によりご相談のうえ、お見積りいたします。',
      profile: { height: '165cm', birthplace: '', bloodType: '', education: '', hobbies: '', skills: '', qualifications: '' },
      tags: ['モデル', '広告', 'CM・映像', 'カタログ', '美容', 'ブライダル'],
      careers: [
        { category: 'テレビ・CM・動画', text: '三菱地所「MARUNOUCHI WORKERS」プロモーションムービー（2026）' },
        { category: 'テレビ・CM・動画', text: 'Panasonic「WELL Cabin Craie」プロモーションムービー（2025・2026）' },
        { category: 'テレビ・CM・動画', text: '花王「ビオレUV」／アクアクララ' },
        { category: 'テレビ・CM・動画', text: 'テレビ朝日「全力坂」／TOKYO MX「内村さまぁ〜ず」／AbemaTV「お願い！ランキング」' },
        { category: '広告・雑誌・EC', text: 'カゴメ／ユニクロ／マイナビ／スタジオアリス' },
        { category: '広告・雑誌・EC', text: 'AXXZIA ヘアアイロン「メデュラックス」モデル（2025）' },
        { category: '広告・雑誌・EC', text: 'リクルート「ゼクシィ」／集英社「ヤングジャンプ」／高島屋ファッションスクエア（EC）' }
      ],
      youtube: [], langs: [],
      catch: 'カゴメ・ユニクロの広告、花王・Panasonicの映像に出演'
    },
    {
      id: 'nene-mizuki', name: '水城 寧々', kana: 'みずき ねね', englishName: 'NENE MIZUKI', pdf: '',
      cardImage: 'talents/mizuki-bust.jpg',
      photos: ['talents/mizuki-bust.jpg', 'talents/mizuki-1.jpg', 'talents/mizuki-2.jpg', 'talents/mizuki-3.jpg', 'talents/mizuki-4.jpg'],
      summary: '大阪出身のモデル。大阪万博の宣伝広告、ワコール・Panasonic・TOYOTAの広告やカタログ、TVCMに出演。着物・振袖のモデルも多く、ウエディングショーにも出演している。料金は案件によりご相談のうえ、お見積りいたします。',
      profile: { height: '', birthplace: '大阪府', bloodType: '', education: '', hobbies: '', skills: '', qualifications: '' },
      tags: ['モデル', '広告', 'カタログ', 'TVCM', '着物・振袖', 'ブライダル'],
      careers: [
        { category: 'ゆかりの地', text: '大阪（出身）／東京（拠点）' },
        { category: '広告・カタログ', text: '大阪万博 宣伝広告' },
        { category: '広告・カタログ', text: 'ワコール／CW-X（ワコールブランド）／Panasonic カタログ／TOYOTA トヨタマリン' },
        { category: '広告・カタログ', text: 'じゃらん／るるぶ／関西ウォーカー／西松屋／ベルメゾン／湯快リゾート' },
        { category: '映像・TVCM', text: 'トヨタ自動車 トヨタマリン／こすると消えるフリクション' },
        { category: '映像・TVCM', text: 'YTV「土曜はナニする!?」／福山臨床検査センター TVCM／着物松葉 TVCM' },
        { category: 'ショー・着物', text: 'ベルクラシック ウエディングショー／近江屋 振袖カタログ' },
        { category: 'ショー・着物', text: '着付け技能検定1級 着付けモデル・振袖 帯結びモデル' }
      ],
      youtube: [], langs: [],
      catch: '大阪万博の宣伝広告に出演。着物・振袖も着こなすモデル'
    },
    {
      id: 'hikaru-yu', name: '優 ひかる', kana: 'ゆう ひかる', englishName: 'HIKARU YU', pdf: '',
      cardImage: 'talents/yu-card.jpg',
      photos: ['talents/yu-bust.jpg', 'talents/yu-1.jpg', 'talents/yu-2.jpg', 'talents/yu-3.jpg'],
      summary: '山梨県甲州市出身。宝塚歌劇団に95期生として入団し、2018年の退団まで月組の男役として『風と共に去りぬ』『ベルサイユのばら』『1789 ―バスティーユの恋人たち―』『ロミオとジュリエット』などに出演。退団後は山梨・東京を拠点に、モデル・タレント、ダンス講師、ラジオパーソナリティとして活動し、イベントMCも務める。やまなし大使・甲州市観光大使。料金は案件によりご相談のうえ、お見積りいたします。',
      profile: { height: '170cm', birthplace: '山梨県甲州市', bloodType: '', education: '', hobbies: '', skills: 'ダンス講師／バレトンインストラクター', qualifications: '' },
      tags: ['元宝塚歌劇団 月組', 'モデル', 'タレント', 'イベントMC', '自治体・観光PR'],
      badge: 'タカラジェンヌ',
      careers: [
        { category: 'ゆかりの地', text: '山梨（出身・やまなし大使・甲州市観光大使）／東京（拠点）' },
        { category: '舞台', text: '宝塚歌劇団 月組 男役（2009〜2018年、95期）' },
        { category: '舞台', text: '『風と共に去りぬ』『ベルサイユのばら』『1789 ―バスティーユの恋人たち―』『ロミオとジュリエット』' },
        { category: 'テレビ・ラジオ', text: 'YBSラジオ『優ひかるのシャイニングタイム』パーソナリティ（約5年半）' },
        { category: 'テレビ・ラジオ', text: 'NHK甲府『かいラジ』公開生放送・『ニュースかいドキ』生出演（2025）' },
        { category: 'イベント', text: '第51回 信玄公祭り 山本勘助役（2025）' },
        { category: 'イベント', text: 'イベントMC／ダンス講師・バレトンインストラクター' }
      ],
      youtube: [], langs: [],
      catch: '元宝塚歌劇団 月組の男役。170cmの長身と凛とした所作'
    }
  ];

  const MODEL_GROUP_ID = 'model-title';
  const patched = new WeakSet();

  const fixData = () => {
    const list = window.HELMIO_TALENTS;
    if (!Array.isArray(list)) return;
    list.forEach(t => {
      if (!t || patched.has(t)) return;
      if (PATCH[t.id]) PATCH[t.id](t);
      if (CATCH[t.id]) t.catch = CATCH[t.id];
      if (TITLE_TAG[t.id]) {
        t.tags = [TITLE_TAG[t.id]].concat((t.tags || []).filter(x => x !== '元局アナウンサー' && x !== 'NHK' && x !== TITLE_TAG[t.id]));
      }
      patched.add(t);
    });
    MODELS.forEach(m => {
      const i = list.findIndex(x => x && x.id === m.id);
      if (i === -1) list.push(m); else if (list[i] !== m) list.splice(i, 1, m);
    });
  };

  const fixCards = () => {
    Object.entries(CATCH).forEach(([id, text]) => {
      document.querySelectorAll(`#talentCards [data-talent-id="${id}"] .talent-catchphrase`).forEach(p => {
        if (p.textContent.trim() !== text) p.textContent = text;
      });
    });
    const tojoImg = document.querySelector('#talentCards [data-talent-id="maiko-tojo"] img');
    if (tojoImg && !tojoImg.getAttribute('src').endsWith('talents/tojo-bust.jpg')) tojoImg.setAttribute('src', 'talents/tojo-bust.jpg');

    const title = document.getElementById('broadcast-professionals-title');
    if (title && title.textContent.trim() !== '放送局で経験を積んだアナウンサー') title.textContent = '放送局で経験を積んだアナウンサー';
  };

  const card = t => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'talent-card';
    b.setAttribute('aria-haspopup', 'dialog');
    b.setAttribute('data-talent-id', t.id);
    b.innerHTML = `
      <div class="talent-card__media">
        <span class="talent-card__fallback">${esc(t.englishName)}</span>
        <img src="${esc(t.cardImage)}" alt="${esc(t.name)}" loading="lazy">
      </div>
      <div class="talent-card-body">
        <p class="talent-name">${esc(t.name)}</p>
        ${t.badge ? `<div class="talent-langs"><span class="talent-langs__badge">${esc(t.badge)}</span></div>` : ''}
        <p class="talent-catchphrase">${esc(t.catch)}</p>
      </div>`;
    b.querySelector('img').addEventListener('error', e => {
      e.currentTarget.closest('.talent-card__media')?.classList.add('is-missing');
    });
    return b;
  };

  const addModels = () => {
    const container = document.getElementById('talentCards');
    if (!container) return;
    const groups = container.querySelectorAll('.talent-group');
    if (!groups.length) return;
    let group = document.getElementById(MODEL_GROUP_ID)?.closest('.talent-group');
    if (!group) {
      group = document.createElement('section');
      group.className = 'talent-group';
      group.setAttribute('aria-labelledby', MODEL_GROUP_ID);
      group.innerHTML = `
        <p class="talent-group__eyebrow">MODEL</p>
        <h3 class="talent-group__title" id="${MODEL_GROUP_ID}">モデル</h3>
        <p class="talent-group__lead">企業広告・CM・カタログ・プロモーション映像に出演するモデルです。料金は案件によりご相談のうえ、お見積りいたします。</p>
        <div class="talent-cards talent-cards--group"></div>`;
    }
    const last = container.querySelectorAll('.talent-group');
    const tail = last[last.length - 1];
    if (tail !== group) tail.insertAdjacentElement('afterend', group);
    const grid = group.querySelector('.talent-cards--group');
    MODELS.forEach(m => { if (!grid.querySelector(`[data-talent-id="${m.id}"]`)) grid.appendChild(card(m)); });
  };

  /* 外国語対応MCのうち局アナ出身の3名：言語タグの横に金のタグ */
  const KYOKUANA = ['mika-nakatani', 'eri-tanaka', 'riho-takeshita', 'kyo-takatsuki'];
  /* 現役の局アナ：金のタグ「局アナ」 */
  const KYOKUANA_NOW = [['minori-fujiwara', '局アナ']];
  /* ミス・ミセス系の受賞歴：同じ金のタグ */
  const PAGEANT = [['mitsuki-tomimoto', 'Mrs. Japan グランプリ'], ['mai-goudo', 'ミス・ユニバース静岡代表'], ['marina-araki', 'ミス慶應SFCコンテスト2015 グランプリ']];
  /* 日本語は当然なので言語タグから外す */
  const dropJapanese = () => {
    (window.HELMIO_TALENTS || []).forEach(t => { if (Array.isArray(t.langs)) t.langs = t.langs.filter(l => l !== '日本語'); });
    document.querySelectorAll('#talentCards .talent-langs span').forEach(sp => { if (sp.textContent.trim() === '日本語') sp.remove(); });
  };

  const addBadges = () => {
    if (!document.getElementById('helmio-kyokuana-style')) {
      const st = document.createElement('style');
      st.id = 'helmio-kyokuana-style';
      st.textContent = '.talent-langs span.talent-langs__badge{background:#b18a43;color:#fff}.talent-card{display:flex;flex-direction:column;justify-content:flex-start}.talent-card>*{width:100%}';
      document.head.appendChild(st);
    }
    const BADGES = KYOKUANA.map(id => [id, '局アナ出身']).concat(PAGEANT, KYOKUANA_NOW);
    BADGES.forEach(([id, label]) => {
      let langs = document.querySelector(`#talentCards [data-talent-id="${id}"] .talent-langs`);
      if (!langs) {
        const name = document.querySelector(`#talentCards [data-talent-id="${id}"] .talent-name`);
        if (!name) return;
        langs = document.createElement('div');
        langs.className = 'talent-langs';
        name.insertAdjacentElement('afterend', langs);
      }
      if (langs.querySelector('.talent-langs__badge')) return;
      const span = document.createElement('span');
      span.className = 'talent-langs__badge';
      span.textContent = label;
      langs.appendChild(span);
    });
  };

  /* 放送局枠の並び：藤原を先頭、女性をまとめ、新島は女性の最後、男性はその後 */
  const BROADCAST_ORDER = ['minori-fujiwara', 'fumi-murakami', 'yurie-imai', 'maiko-tojo', 'asuka-nakashima', 'airi-yamakita', 'aoi-tanaka', 'riho-matsuyama', 'asami-niijima', 'atsushi-ueda', 'mikitoshi-yamada', 'yutaro-yazaki'];
  const orderBroadcast = () => {
    const grid = document.querySelector('#broadcast-professionals-title')?.closest('.talent-group')?.querySelector('.talent-cards--group');
    if (!grid) return;
    const cards = BROADCAST_ORDER.map(id => grid.querySelector(`[data-talent-id="${id}"]`)).filter(Boolean);
    const now = [...grid.querySelectorAll('.talent-card')].filter(c => BROADCAST_ORDER.includes(c.dataset.talentId));
    if (now.every((c, i) => c === cards[i])) return;
    cards.forEach(c => grid.appendChild(c));
    [...grid.querySelectorAll('.talent-card')].filter(c => !BROADCAST_ORDER.includes(c.dataset.talentId)).forEach(c => grid.appendChild(c));
  };

  const apply = () => { fixData(); fixCards(); addModels(); dropJapanese(); addBadges(); orderBroadcast(); };
  const run = () => { apply(); [300, 700, 1200, 2000, 3000, 4000].forEach(ms => setTimeout(apply, ms)); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
})();
