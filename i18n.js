/* =========================================================================
   Bilingual strings — 中文 / English
   Elements opt in with data-i18n="key"; data-i18n-attr="placeholder:key"
   swaps a placeholder instead of the text content.
   Loaded as a classic script so both the page script and the ES modules can
   reach it through window.MochiI18n.
   ========================================================================= */

(function (root) {
  const STRINGS = {
    zh: {
      'pick.title': '挂件形象',
      'pick.sub': '整棵树的挂件都会变成你选的样子',
      'pick.choose': '选择图片',
      'pick.change': '更换图片',
      'pick.undo': '撤销',
      'pick.clear': '清除',
      'pick.hint.empty': '选择你的形象',
      'pick.hint.trace': '用手指沿着主体描一圈',
      'pick.hint.traceDone': '已勾勒 {n} 个点',
      'pick.hint.loading': '读取中…',
      'pick.hint.loaded': '已载入 {name}',
      'pick.hint.failed': '图片读取失败',
      'pick.hint.choose': '选择图片后，用手指沿着主体描一圈',
      'pick.start': '开始布置',
      'pick.skip': '先用默认麻薯',
      'lang.label': 'EN',

      'video.hint.idle': '点「开始录制」捕捉 {s} 秒画面',
      'video.hint.idleFor': '点「开始录制」捕捉 {s} 秒画面',
      'video.hint.recording': '● 录制中… {s} 秒后自动停止',
      'video.hint.countdown': '● 录制中… 剩余 {s} 秒',
      'video.len.6': '6 秒',
      'video.len.15': '15 秒',
      'video.len.30': '30 秒',
      'video.len.60': '60 秒',
      'video.hint.recording': '● 录制中… 6 秒后自动停止',
      'video.hint.done': '录制完成 · {size} MB',
      'video.hint.empty': '画面是空的，请保持页面在前台重新录制',
      'video.hint.background': '页面切到后台，已停止录制（画面可能为空）',
      'video.hint.unsupported': '当前浏览器不支持录制',
      'video.hint.failed': '录制启动失败',
      'video.record': '开始录制',
      'video.stop': '停止录制',
      'video.again': '重新录制',
      'video.download': '下载视频',

      'tip.Toggle Bar': '灵动控制岛',
      'tip.Organic Hang': '自然垂坠',
      'tip.Symmetric Grid': '黄金阵列',
      'tip.Tower Stack': '叠叠高塔',
      'tip.Harmonic Wave': '多米诺音浪',
      'tip.Circle Gathering': '篝火茶会',
      'tip.Compose Note': '书写火漆信',
      'tip.Read Notes': '展读心愿笺',
      'tip.Rheology & Atmosphere': '高级调色与流变学',
      'tip.Breeze': '阵风轻拂',
      'tip.Upload Artwork': '挂载照片',
      'tip.Capture Frame': '录制短视频',
      'tip.Audio': '水晶八音盒音效',
      'tip.Dispense One': '挤出一只软萌挂件',
      'tip.Dispense Cascade': '十连缤纷礼赞',
      'tip.Tree': '高定松塔',
      'tip.Heart': '璀璨心形',
      'tip.Mirror Lake': '黑曜镜湖',
      'tip.Constellation': '璀璨星云',
      'tip.Orbit': '星环轨道',
      'tip.Signature Gaze': '经典坏笑',
      'tip.Joyful Gaze': '治愈笑颜',
      'tip.Serene Gaze': '静谧微醺',
      'tip.Original Mochi': '原味奶黄釉',
      'tip.Celadon Glaze': '青瓷抹茶釉',
      'tip.Amber Glaze': '焦糖琥珀釉',
      'tip.Velvet Glaze': '丝绒莓果釉',
      'tip.Standard': '全景标准镜 · 35mm',
      'tip.Low Angle': '仰视剧场镜 · 24mm',
      'tip.Macro': '微距特写镜 · 85mm',
      'tip.Crystal Dome': '水晶雪球穹顶',
      'tip.Music Box': '自动八音盒演奏',
      'tip.Imperial Emerald & Champagne': '皇家祖母绿',
      'tip.VisionOS Prismatic Aurora': '棱镜极光',
      'tip.Cartier Rouge & Gold': '绯红鎏金',
      'tip.Sakura Rose & Diamond': '冰晶粉钻',
      'tip.Nordic Glacier & Celadon': '冰川青金',
      'tip.Kyoto Sunset & Kinpaku': '京都金箔',
      'tip.Auto Color Symphony': '流光交响',
      'tip.Amber Motes': '光尘',
      'tip.Fireflies': '萤火',
      'tip.Flurry': '暴雪',
      'tip.Snow': '细雪',
      'tip.Imperial Emerald': '皇家祖母绿',
      'tip.Vision Prismatic': '棱镜极光',
      'tip.Cartier Rouge': '绯红鎏金',
      'tip.Sakura Rose': '冰晶粉钻',
      'tip.Nordic Celadon': '冰川青金',
      'tip.Kyoto Kinpaku': '京都金箔',
      'tip.First-Person View': '第一人称视角',
      'tip.Slide to Gather': '收拢滑杆',
      'tip.Extrude Lever': '挤出杆',
      'tip.Elasticity': '弹性',
      'tip.Tempo': '节拍',
      'tip.Prismatic Brilliance': '棱镜光泽',
      'tip.Inspire': '灵感',
      'tip.Hang Note': '挂上便笺',
      'tip.Custard': '蛋奶黄',
      'tip.Blush': '腮红',
      'tip.Mint': '薄荷',
      'tip.Night': '夜色',
    },

    en: {
      'pick.title': 'Your Ornament',
      'pick.sub': 'Every ornament on the tree becomes your picture',
      'pick.choose': 'Choose Image',
      'pick.change': 'Change Image',
      'pick.undo': 'Undo',
      'pick.clear': 'Clear',
      'pick.hint.empty': 'Pick your look',
      'pick.hint.trace': 'Trace around the subject',
      'pick.hint.traceDone': '{n} points traced',
      'pick.hint.loading': 'Loading…',
      'pick.hint.loaded': 'Loaded {name}',
      'pick.hint.failed': 'Could not read the image',
      'pick.hint.choose': 'Choose an image, then trace around the subject',
      'pick.start': 'Start Decorating',
      'pick.skip': 'Use Default Mochi',
      'lang.label': '中文',

      'video.hint.idle': 'Tap record to capture {s} seconds',
      'video.hint.idleFor': 'Tap record to capture {s} seconds',
      'video.hint.recording': '● Recording… stops in {s} seconds',
      'video.hint.countdown': '● Recording… {s} seconds left',
      'video.len.6': '6s',
      'video.len.15': '15s',
      'video.len.30': '30s',
      'video.len.60': '60s',
      'video.hint.recording': '● Recording… stops in 6 seconds',
      'video.hint.done': 'Done · {size} MB',
      'video.hint.empty': 'The clip is empty — keep the page in front and record again',
      'video.hint.background': 'Page went to the background, recording stopped',
      'video.hint.unsupported': 'Recording is not supported in this browser',
      'video.hint.failed': 'Could not start the recorder',
      'video.record': 'Record',
      'video.stop': 'Stop',
      'video.again': 'Record Again',
      'video.download': 'Download Video',

      'tip.Toggle Bar': 'Control Island',
      'tip.Organic Hang': 'Organic Hang',
      'tip.Symmetric Grid': 'Symmetry',
      'tip.Tower Stack': 'Tower',
      'tip.Harmonic Wave': 'Wave',
      'tip.Circle Gathering': 'Gathering',
      'tip.Compose Note': 'Note',
      'tip.Read Notes': 'Read',
      'tip.Rheology & Atmosphere': 'Atelier',
      'tip.Breeze': 'Breeze',
      'tip.Upload Artwork': 'Photo',
      'tip.Capture Frame': 'Video',
      'tip.Audio': 'Audio',
      'tip.Dispense One': 'Dispense',
      'tip.Dispense Cascade': 'Cascade',
      'tip.Tree': 'Couture Tree',
      'tip.Heart': 'Heart',
      'tip.Mirror Lake': 'Mirror Lake',
      'tip.Constellation': 'Nebula',
      'tip.Orbit': 'Orbit',
      'tip.Signature Gaze': 'Signature',
      'tip.Joyful Gaze': 'Joyful',
      'tip.Serene Gaze': 'Serene',
      'tip.Original Mochi': 'Custard',
      'tip.Celadon Glaze': 'Celadon',
      'tip.Amber Glaze': 'Amber',
      'tip.Velvet Glaze': 'Velvet',
      'tip.Standard': 'Standard · 35mm',
      'tip.Low Angle': 'Low Angle · 24mm',
      'tip.Macro': 'Macro · 85mm',
      'tip.Crystal Dome': 'Dome',
      'tip.Music Box': 'Carol',
      'tip.Imperial Emerald & Champagne': 'Imperial Emerald',
      'tip.VisionOS Prismatic Aurora': 'Vision Prismatic',
      'tip.Cartier Rouge & Gold': 'Cartier Rouge',
      'tip.Sakura Rose & Diamond': 'Sakura Rose',
      'tip.Nordic Glacier & Celadon': 'Nordic Celadon',
      'tip.Kyoto Sunset & Kinpaku': 'Kyoto Kinpaku',
      'tip.Auto Color Symphony': 'Auto Symphony',
      'tip.Amber Motes': 'Amber Motes',
      'tip.Fireflies': 'Fireflies',
      'tip.Flurry': 'Flurry',
      'tip.Snow': 'Snow',
      'tip.Imperial Emerald': 'Imperial Emerald',
      'tip.Vision Prismatic': 'Vision Prismatic',
      'tip.Cartier Rouge': 'Cartier Rouge',
      'tip.Sakura Rose': 'Sakura Rose',
      'tip.Nordic Celadon': 'Nordic Celadon',
      'tip.Kyoto Kinpaku': 'Kyoto Kinpaku',
      'tip.First-Person View': 'First-Person View',
      'tip.Slide to Gather': 'Slide to Gather',
      'tip.Extrude Lever': 'Extrude Lever',
      'tip.Elasticity': 'Elasticity',
      'tip.Tempo': 'Tempo',
      'tip.Prismatic Brilliance': 'Prismatic Brilliance',
      'tip.Inspire': 'Inspire',
      'tip.Hang Note': 'Hang Note',
      'tip.Custard': 'Custard',
      'tip.Blush': 'Blush',
      'tip.Mint': 'Mint',
      'tip.Night': 'Night',
    },
  };

  let current = 'zh';

  /* Countries that read English are grouped loosely: any country whose
     official language is not Chinese falls back to English. */
  const CHINESE_REGIONS = new Set([
    'CN', 'TW', 'HK', 'MO', 'SG', 'MY',
  ]);

  function readSaved() {
    try {
      const saved = localStorage.getItem('mochi_tree_lang');
      return saved === 'zh' || saved === 'en' ? saved : null;
    } catch (_) {
      return null;
    }
  }

  /* The browser language wins: it is what the visitor actually chose.
     The IP lookup only fills the gap when the browser reports a language
     that says nothing about Chinese vs English. */
  function detectLang() {
    const saved = readSaved();
    if (saved) return saved;

    const lang = (navigator.language || '').toLowerCase();
    if (lang.startsWith('zh')) return 'zh';
    if (lang.startsWith('en')) return 'en';
    return 'zh';
  }

  /* Fallback for browsers that report an unrelated locale. */
  async function detectLangByIp() {
    const saved = readSaved();
    if (saved) return saved;

    const lang = (navigator.language || '').toLowerCase();
    if (lang.startsWith('zh') || lang.startsWith('en')) return detectLang();

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2500);
      const res = await fetch('https://ipwho.is/', { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) return detectLang();
      const data = await res.json();
      if (!data || data.success === false) return detectLang();
      const code = (data.country_code || '').toUpperCase();
      return CHINESE_REGIONS.has(code) ? 'zh' : 'en';
    } catch (_) {
      return detectLang();
    }
  }

  function t(key, vars) {
    const table = STRINGS[current] || STRINGS.zh;
    let out = table[key] !== undefined ? table[key] : STRINGS.zh[key] !== undefined ? STRINGS.zh[key] : key;
    if (vars) {
      for (const k of Object.keys(vars)) {
        out = out.split('{' + k + '}').join(vars[k]);
      }
    }
    return out;
  }

  function getLang() {
    return current;
  }

  /* Apply every registered string to the page. */
  function applyLang() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(',').forEach((pair) => {
        const bits = pair.split(':');
        const attr = (bits[0] || '').trim();
        const key = (bits[1] || '').trim();
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });
    document.documentElement.lang = current === 'en' ? 'en' : 'zh-CN';
    const btn = document.getElementById('langToggle');
    if (btn) btn.textContent = t('lang.label');
  }

  function setLang(lang) {
    current = lang === 'en' ? 'en' : 'zh';
    try {
      localStorage.setItem('mochi_tree_lang', current);
    } catch (_) {}
    applyLang();
    window.dispatchEvent(new CustomEvent('langchange', { detail: current }));
  }

  function initLang() {
    current = detectLang();
    applyLang();
    const btn = document.getElementById('langToggle');
    if (btn && !btn.dataset.bound) {
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        setLang(current === 'zh' ? 'en' : 'zh');
      });
    }
    return current;
  }

  /* Resolve the language from the visitor's country, then update the page. */
  async function initLangByIp() {
    const lang = await detectLangByIp();
    if (lang !== current) {
      current = lang;
      applyLang();
    }
    return current;
  }

  root.MochiI18n = {
    t, setLang, getLang, applyLang, initLang, initLangByIp, detectLangByIp, STRINGS,
  };
})(typeof window !== 'undefined' ? window : globalThis);
