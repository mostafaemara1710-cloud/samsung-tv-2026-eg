// Samsung TV 2026 (Carrefour Egypt Sales Floor Guide PDF)
// + Verified Egypt Market Competitors: LG, Hisense, Haier, Toshiba

const BRANDS = [
  {
    id: 'lg',
    label: 'Samsung vs LG',
    short: 'LG',
    ar: 'إل جي',
    color: '#A50034',
    soft: '#FFF1F2',
    source: 'lg.com/eg_en & lg.com/eg_ar'
  },
  {
    id: 'hisense',
    label: 'Samsung vs Hisense',
    short: 'Hisense',
    ar: 'هايسنس',
    color: '#008B87',
    soft: '#F0FDFA',
    source: 'hisenseme.com / السوق المصري'
  },
  {
    id: 'haier',
    label: 'Samsung vs Haier',
    short: 'Haier',
    ar: 'هاير',
    color: '#005AAA',
    soft: '#EFF6FF',
    source: 'haier.com/eg / السوق المصري'
  },
  {
    id: 'toshiba',
    label: 'Samsung vs Toshiba',
    short: 'Toshiba',
    ar: 'توشيبا',
    color: '#B91C1C',
    soft: '#FEF2F2',
    source: 'ملاحظة: تعاقد العربي مع توشيبا انتهى بنهاية 2025 — المتاح بالسوق المصري بواقي موديلات ومخزون حالي'
  }
];

const CATEGORIES = [
  { id: 'all', label: 'الكل (15)' },
  { id: 'Micro RGB', label: 'Micro RGB' },
  { id: 'OLED', label: 'OLED' },
  { id: 'Neo QLED', label: 'Neo QLED' },
  { id: 'Mini LED', label: 'Mini LED' },
  { id: 'Crystal UHD', label: 'Crystal UHD' },
  { id: 'FHD & HD', label: 'FHD & HD' },
  { id: 'Lifestyle', label: 'Lifestyle' }
];

const SIZE_FILTERS = [
  { id: 'all', label: 'كل المقاسات' },
  { id: 32, label: '32"' },
  { id: 43, label: '43"' },
  { id: 50, label: '50"' },
  { id: 55, label: '55"' },
  { id: 65, label: '65"' },
  { id: 75, label: '75"' },
  { id: 85, label: '85"' },
  { id: 98, label: '98"+' }
];

const SAMSUNG_MODELS = [
  {
    id: 'R95H',
    name: 'R95H',
    category: 'Micro RGB',
    tier: 'Flagship',
    sizeNums: [65, 75, 85, 115],
    accent: '#6D28D9',
    accentSoft: '#F5F3FF',
    tagline: 'قمة تليفزيونات سامسونج 2026 — الفخامة المطلقة في الصورة والحجم',
    sizes: '115" / 85" / 75" / 65"',
    panel: 'Micro RGB + Glare Free',
    processor: 'Micro RGB AI Engine Pro',
    refresh: '165Hz (115": 144Hz) • 4 HDMI',
    sound: '70W • 4.2.2 (OTS+)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'قمة سامسونج الحقيقية في 2026: عتاد Micro RGB فائق مع محرك ذكاء اصطناعي Pro لتجربة سينمائية استثنائية.',
    ksps: [
      { title: 'Micro RGB Technology', desc: 'وحدات إضاءة RGB متناهية الصغر تمنح ألواناً أغنى وحضوراً مذهلاً.' },
      { title: 'Micro RGB AI Engine Pro', desc: 'يضبط اللون والحركة والعمق إطاراً بإطار في الوقت الحقيقي.' },
      { title: 'Micro RGB Precision Color 100', desc: 'تغطية 100% لمعيار BT.2020 بشهادة VDE الألمانية لألوان طبيعية.' },
      { title: 'Glare Free + Infinity Air Design', desc: 'رؤية واضحة بدون انعكاسات حتى في النهار مع تصميم فائق النحافة.' }
    ],
    extras: 'AI Soccer Mode Pro • AI Sound Controller Pro • WOC Ready • 7 Years OS',
    upsellNote: 'ترقية من R85H: معالج Pro + صوت 70W 4.2.2 + شاشة Glare Free',
    soundbar: 'Q990H (مع 85") • Q930H (مع 75")',
    keywords: 'micro rgb flagship 115 85 75 65 165hz glare free 70w pro كورة سينما',
    competitors: {
      lg: {
        model: 'LG OLED G5 / G6',
        sizes: '83" / 77" / 65" / 55"',
        panel: 'OLED evo (شاشة لامعة)',
        processor: 'Alpha 11 AI Gen2/Gen3',
        refresh: 'حتى 165Hz • 4 HDMI',
        sound: '60W (4.2 Ch تقريباً)',
        os: 'webOS 25 + LG Shield',
        wins: [
          'تقنية Micro RGB الحصرية بتغطية ألوان 100% BT.2020 بشهادة VDE الألمانية.',
          'طبقة Glare Free ضد انعكاس النور والشبابيك في الصالات المضيئة (OLED G-series لامعة).',
          'مقاس عملاق حتى 115" للصالات الفاخرة.',
          'صوت أقوى 70W 4.2.2 OTS+ + 7 سنوات تحديثات OS + AI Soccer Mode Pro.'
        ]
      },
      hisense: {
        model: 'Hisense U8N (ULED Mini-LED)',
        sizes: '85" / 75" / 65"',
        panel: 'Mini-LED Pro + Quantum Dot',
        processor: 'Hi-View Engine Pro',
        refresh: '144Hz Game Mode Pro',
        sound: 'Dolby Atmos متعدد القنوات',
        os: 'VIDAA OS',
        wins: [
          'فرق تقنية واضح: Micro RGB متناهية الصغر بشهادة 100% BT.2020 مقابل Mini-LED تقليدي.',
          'طبقة Glare Free مطفية + تصميم Infinity Air فائق النحافة.',
          'تردد أعلى 165Hz + مقاس حتى 115" + صوت 70W 4.2.2.',
          'معالج AI Engine Pro + 7 سنوات تحديثات One UI Tizen + أمان Knox.'
        ]
      },
      haier: {
        model: 'Haier H100S90FUX (Mini-QLED)',
        sizes: '100" (فئة عملاقة)',
        panel: 'Mini-LED + QLED',
        processor: 'معالج قياسي 4K',
        refresh: '120–144Hz',
        sound: 'Dolby Audio مدمج',
        os: 'Google TV',
        wins: [
          'Micro RGB الفائقة تتفوق جذرياً في دقة الألوان والتباين على Mini-QLED.',
          'معالج Micro RGB AI Engine Pro + طبقة Glare Free + مقاس حتى 115".',
          'صوت 70W 4.2.2 OTS+ + تردد 165Hz + AI Soccer Mode Pro.',
          '7 سنوات تحديثات OS + حماية Knox + ثقة رقم 1 عالمياً 20 سنة.'
        ]
      },
      toshiba: {
        model: 'لا يوجد منافس مباشر (أعلى فئة قديمة: Z570)',
        sizes: '65" / 55"',
        panel: 'QLED / Full Array',
        processor: 'REGZA Engine',
        refresh: '120Hz',
        sound: 'Onkyo',
        os: 'VIDAA / Google TV',
        wins: [
          'فرق أجيال كامل: Micro RGB Flagship مقابل QLED/LED قديم.',
          'تغطية ألوان 100% BT.2020 + Glare Free + مقاس 115".',
          'صوت 70W 4.2.2 + تردد 165Hz + AI Engine Pro.',
          'ضمان تحديثات نظام 7 سنوات واستقرار وتوفر مستمر في مصر.'
        ]
      }
    }
  },
  {
    id: 'R85H',
    name: 'R85H',
    category: 'Micro RGB',
    tier: 'Premium',
    sizeNums: [55, 65, 75, 85, 100],
    accent: '#7C3AED',
    accentSoft: '#F5F3FF',
    tagline: 'بوابة الدخول إلى تقنية Micro RGB الفاخرة حتى مقاس 100 بوصة',
    sizes: '100" / 85" / 75" / 65" / 55"',
    panel: 'Micro RGB (<100 Micron)',
    processor: 'Micro RGB AI Engine',
    refresh: '144Hz VRR • 4 HDMI',
    sound: '30W • 2 Ch (OTS Lite)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'تجمع R85H بين تقنية Micro RGB الجديدة ومعالج الذكاء الاصطناعي لألوان دقيقة 100% BT.2020 بسعر أنسب.',
    ksps: [
      { title: 'Micro RGB Technology', desc: 'إضاءة RGB دقيقة (<100 ميكرون) لتوازن بصري وواقعية أعلى.' },
      { title: 'Micro RGB AI Engine', desc: 'يحسن اللون والحركة في الوقت الحقيقي لتبدو الصورة طبيعية.' },
      { title: 'Micro RGB Precision Color 100', desc: 'ألوان معتمدة 100% BT.2020 تحافظ على ثباتها في كل المشاهد.' },
      { title: 'Vision AI Companion', desc: 'اسأل الشاشة واحصل على إجابات بصرية فورية دون الخروج من المشهد.' }
    ],
    extras: 'AI Soccer Mode • AI Sound Controller • Generative Wallpaper • 7 Years OS',
    upsellNote: 'ترقية إلى R95H: معالج Pro + 165Hz + Glare Free + صوت 70W',
    soundbar: 'Q800H (مع 75") • QS700F / Q600H (مع 65")',
    keywords: 'micro rgb 100 85 75 65 55 144hz vrr vision ai bt2020',
    competitors: {
      lg: {
        model: 'LG QNED85 / QNED86 (Mini-LED)',
        sizes: '86" / 75" / 65" / 55"',
        panel: 'Dynamic QNED Mini-LED',
        processor: 'Alpha AI Processor',
        refresh: '120–144Hz VRR',
        sound: '20W–40W',
        os: 'webOS 25',
        wins: [
          'Micro RGB دقيقة (<100 ميكرون) بتغطية 100% BT.2020 أعلى من QNED العادي.',
          'متوفرة حتى مقاس 100" + 4 منافذ HDMI بتردد 144Hz VRR.',
          'مساعد Vision AI Companion التفاعلي + Generative Wallpaper.',
          '7 سنوات تحديثات OS + AI Soccer Mode + حماية Knox.'
        ]
      },
      hisense: {
        model: 'Hisense U8N / U7N (Mini-LED)',
        sizes: '85" / 75" / 65" / 55"',
        panel: 'Mini-LED ULED + QLED',
        processor: 'Hi-View Engine / Pro',
        refresh: '144Hz Game Mode Pro',
        sound: '30W–50W Dolby Atmos',
        os: 'VIDAA OS',
        wins: [
          'إضاءة RGB متناهية الصغر تعطي دقة ألوان 100% BT.2020 معتمدة.',
          'متوفرة حتى مقاس 100" + معالج سامسونج AI Engine أقوى في البث العادي.',
          'مساعد Vision AI + Generative Wallpaper + قنوات TV Plus مجانية.',
          '7 سنوات تحديثات One UI Tizen + ثقة رقم 1 عالمياً 20 سنة.'
        ]
      },
      haier: {
        model: 'Haier H100S90FUX (Mini-QLED)',
        sizes: '100"',
        panel: 'Mini-LED + QLED',
        processor: 'معالج 4K قياسي',
        refresh: '120–144Hz',
        sound: 'Dolby Audio',
        os: 'Google TV',
        wins: [
          'تقنية Micro RGB الحقيقية تتفوق على Mini-QLED في النقاء ودقة الألوان.',
          'تنوع مقاسات من 55" حتى 100" مع 4 منافذ HDMI 144Hz.',
          'Vision AI Companion + AI Soccer Mode + صوت 30W OTS Lite.',
          '7 سنوات تحديثات نظام + حماية Samsung Knox.'
        ]
      },
      toshiba: {
        model: 'Toshiba Z570 (QLED / FALD)',
        sizes: '65" / 55"',
        panel: 'QLED / Full Array',
        processor: 'REGZA Engine',
        refresh: '120Hz',
        sound: 'Onkyo',
        os: 'VIDAA / Google TV',
        wins: [
          'Micro RGB متقدمة جداً مقارنة بـ QLED/FALD التقليدي.',
          'تردد 144Hz VRR + 4 منافذ HDMI + مقاسات حتى 100".',
          'ألوان معتمدة 100% BT.2020 + Vision AI Companion.',
          '7 سنوات تحديثات نظام + توافر مستمر في السوق المصري.'
        ]
      }
    }
  },
  {
    id: 'S95H',
    name: 'S95H',
    category: 'OLED',
    tier: 'Flagship',
    sizeNums: [55, 65, 77, 83],
    accent: '#0369A1',
    accentSoft: '#F0F9FF',
    tagline: 'أقوى شاشة OLED من سامسونج: سطوع فائق وبدون أي انعكاس',
    sizes: '83" / 77" / 65" / 55"',
    panel: 'OLED HDR Pro + Glare Free',
    processor: 'NQ4 AI Gen3 Processor',
    refresh: '165Hz VRR • 4 HDMI',
    sound: '70W • 4.2.2 (OTS+)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'تجمع S95H بين السواد المطلق وسطوع OLED HDR Pro (أعلى 1.8 مرة من S90H) بدون انعكاس وتصميم FloatLayer.',
    ksps: [
      { title: 'Glare Free + OLED HDR Pro', desc: 'سواد مطلق وألوان نقية في الغرف المضيئة وسطوع أعلى 35% من السابق.' },
      { title: 'FloatLayer Design', desc: 'تصميم عصري فائق الرقي يجعل الشاشة تبدو كأنها تطفو على الحائط.' },
      { title: 'Ultimate Gaming Pack (165Hz)', desc: 'تردد 165Hz + G-SYNC + FreeSync Premium Pro لأداء ألعاب احترافي.' },
      { title: 'NQ4 AI Gen3 + Vision AI', desc: 'أقوى معالج 4K AI من سامسونج مع ترقية 4K AI Pro ومساعد Vision AI.' }
    ],
    extras: 'AI Soccer Mode Pro • AI Sound Controller Pro • WOC Ready • 7 Years OS',
    upsellNote: 'ترقية من S90H: سطوع 1.8x + صوت 70W 4.2.2 + تصميم FloatLayer',
    soundbar: 'QS90H (مع 77") • S800D/S801D (مع 65")',
    keywords: 'oled flagship s95h 83 77 65 55 165hz glare free gaming g-sync 70w',
    competitors: {
      lg: {
        model: 'LG OLED G5 / G6',
        sizes: '83" / 77" / 65" / 55"',
        panel: 'OLED evo (لامعة)',
        processor: 'Alpha 11 AI Gen2/Gen3',
        refresh: 'حتى 165Hz • 4 HDMI',
        sound: '60W',
        os: 'webOS 25 + LG Shield',
        wins: [
          'شاشة Glare Free مطفية تمنع انعكاس النور والشبابيك في الصالات المضيئة (LG G-series لامعة).',
          'سطوع OLED HDR Pro + صوت أقوى 70W 4.2.2 OTS+ يتتبع الحركة.',
          'تصميم FloatLayer يبدو كأنه يطفو على الحائط.',
          '7 سنوات تحديثات OS + AI Soccer Mode Pro + Samsung TV Plus.'
        ]
      },
      hisense: {
        model: 'لا يوجد OLED (أعلى بديل: U8N Mini-LED)',
        sizes: '85" / 75" / 65"',
        panel: 'Mini-LED Pro',
        processor: 'Hi-View Engine Pro',
        refresh: '144Hz',
        sound: 'Dolby Atmos',
        os: 'VIDAA OS',
        wins: [
          'بكسلات OLED ذاتية الإضاءة تعطي سواداً مطلقاً وتبايناً لانهائياً بدون هالات Mini-LED.',
          'طبقة Glare Free ضد الانعكاس + تردد 165Hz للجيمنج مع G-SYNC.',
          'صوت 70W 4.2.2 OTS+ + تصميم FloatLayer الفائق.',
          '7 سنوات تحديثات نظام + حماية Knox + قنوات TV Plus.'
        ]
      },
      haier: {
        model: 'لا يوجد OLED (أعلى بديل: H100S90FUX)',
        sizes: '100"',
        panel: 'Mini-QLED (إضاءة خلفية)',
        processor: 'معالج 4K قياسي',
        refresh: '120–144Hz',
        sound: 'Dolby Audio',
        os: 'Google TV',
        wins: [
          'تقنية OLED HDR Pro ذاتية الإضاءة تتفوق جذرياً في السواد وسرعة الاستجابة.',
          'طبقة Glare Free + تردد 165Hz VRR + G-SYNC.',
          'صوت 70W 4.2.2 + معالج NQ4 AI Gen3 الأقوى.',
          'ثقة رقم 1 عالمياً 20 سنة + 7 سنوات تحديثات نظام.'
        ]
      },
      toshiba: {
        model: 'لا يوجد OLED في السوق المصري',
        sizes: 'غير متوفر',
        panel: 'QLED / LED فقط',
        processor: 'REGZA Engine',
        refresh: 'حتى 120Hz',
        sound: 'Onkyo',
        os: 'VIDAA / Google TV',
        wins: [
          'توشيبا ليس لديها شاشة OLED تنافس S95H — فرق جوهري في السواد والتباين.',
          'تردد 165Hz VRR + G-SYNC + FreeSync Premium Pro.',
          'طبقة Glare Free بدون انعكاس + صوت 70W 4.2.2.',
          'معالج NQ4 AI Gen3 + 7 سنوات تحديثات نظام.'
        ]
      }
    }
  },
  {
    id: 'S90H',
    name: 'S90H',
    category: 'OLED',
    tier: 'Premium',
    sizeNums: [42, 48, 55, 65, 77, 83],
    accent: '#0284C7',
    accentSoft: '#F0F9FF',
    tagline: 'توازن مثالي بين الجيمنج الاحترافي 165Hz والسطوع المضاعف',
    sizes: '83" / 77" / 65" / 55" / 48" / 42"',
    panel: 'OLED HDR+ + Glare Free',
    processor: 'NQ4 AI Gen3 Processor',
    refresh: '165Hz VRR • 4 HDMI',
    sound: '40W • 2.1 (OTS Lite)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'OLED حقيقي للجيمينج والأفلام في الغرف المضيئة: سطوع ضعف S85H مع Glare Free و165Hz وتصميم LaserSlim.',
    ksps: [
      { title: 'Glare Free + OLED HDR+', desc: 'تباين وسواد حقيقي في الإضاءة القوية بسطوع أكثر من ضعف S85H.' },
      { title: 'Ultimate Gaming Pack (165Hz)', desc: '4K@165Hz مع G-SYNC وAI Gaming Optimizer ومقاسات 42"/48".' },
      { title: 'LaserSlim Design', desc: 'تصميم فائق النحافة يندمج بسلاسة تامة مع الحائط.' },
      { title: 'NQ4 AI Gen3 Processor', desc: 'معالج الجيل الثالث مع AI Soccer Mode Pro وAI Sound Controller Pro.' }
    ],
    extras: 'AI Soccer Mode Pro • AI Sound Controller Pro • 4K AI Upscaling Pro • 7 Years OS',
    upsellNote: 'ترقية من S85H: سطوع 2x + Glare Free + 165Hz + معالج Gen3 + صوت 40W',
    soundbar: 'QS90H (مع 77") • QS700F (مع 65")',
    keywords: 'oled s90h 83 77 65 55 48 42 165hz gaming glare free laserslim',
    competitors: {
      lg: {
        model: 'LG OLED C5 / C6',
        sizes: '83" / 77" / 65" / 55" / 48" / 42"',
        panel: 'OLED evo (لامعة)',
        processor: 'Alpha 9 AI Processor',
        refresh: '144Hz • 4 HDMI',
        sound: '40W (2.2 Ch)',
        os: 'webOS 25',
        wins: [
          'تردد أعلى 165Hz VRR مقابل 144Hz في LG C5/C6 (ميزة قوية للجيمنج).',
          'طبقة Glare Free المضادة للانعكاس مثالية للغرف المضيئة مقارنة بشاشة C5 اللامعة.',
          'معالج NQ4 AI Gen3 + AI Soccer Mode Pro + AI Sound Controller Pro.',
          '7 سنوات تحديثات One UI Tizen + حماية Samsung Knox.'
        ]
      },
      hisense: {
        model: 'لا يوجد OLED (أقرب بديل: U7N Mini-LED)',
        sizes: '85" / 75" / 65" / 55"',
        panel: 'Mini-LED ULED',
        processor: 'Hi-View Engine',
        refresh: '144Hz',
        sound: 'Dolby Atmos',
        os: 'VIDAA OS',
        wins: [
          'سواد OLED المطلق وزوايا رؤية مثالية بدون Blooming.',
          'تردد 165Hz مع G-SYNC + طبقة Glare Free ضد انعكاس الضوء.',
          'متوفرة من مقاس 42" لغرف الجيمنج حتى 83" بتصميم LaserSlim.',
          '7 سنوات تحديثات نظام + معالج Gen3 + AI Soccer Mode Pro.'
        ]
      },
      haier: {
        model: 'لا يوجد OLED (أقرب بديل: H65S90EU)',
        sizes: '65"',
        panel: 'QLED 144Hz',
        processor: 'معالج 4K قياسي',
        refresh: '144Hz',
        sound: 'Dolby Audio',
        os: 'Google TV',
        wins: [
          'فارق فئة ضخم: OLED HDR+ ذاتية الإضاءة مقابل QLED التقليدي.',
          'تردد 165Hz + G-SYNC + طبقة Glare Free + تصميم LaserSlim.',
          'صوت 40W 2.1 + معالج NQ4 AI Gen3.',
          '7 سنوات تحديثات + حماية Knox + ريادة عالمية 20 سنة.'
        ]
      },
      toshiba: {
        model: 'لا يوجد OLED (أقرب بديل: Z570)',
        sizes: '65" / 55"',
        panel: 'QLED / LED',
        processor: 'REGZA Engine',
        refresh: '120Hz',
        sound: 'Onkyo',
        os: 'VIDAA / Google TV',
        wins: [
          'سواد OLED المطلق وزمن استجابة لحظي أسرع بكثير من QLED.',
          'تردد 165Hz + G-SYNC + Glare Free + مقاسات 42"/48".',
          'صوت 40W 2.1 + معالج NQ4 AI Gen3.',
          '7 سنوات تحديثات نظام + Samsung TV Plus.'
        ]
      }
    }
  },
  {
    id: 'S85H',
    name: 'S85H',
    category: 'OLED',
    tier: 'Premium Entry',
    sizeNums: [48, 55, 65, 77, 83],
    accent: '#0EA5E9',
    accentSoft: '#F0F9FF',
    tagline: 'نقطة الدخول المثالية لعالم OLED والسواد المطلق',
    sizes: '83" / 77" / 65" / 55" / 48"',
    panel: 'OLED HDR',
    processor: 'NQ4 AI Gen2 Processor',
    refresh: '120Hz VRR • 4 HDMI',
    sound: '20W • 2 Ch (OTS Lite)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'عايز تجربة ألوان OLED الحقيقية والسواد المطلق بسعر أذكى؟ S85H هي بوابتك لعالم OLED مع معالج Gen2 و120Hz.',
    ksps: [
      { title: 'OLED HDR', desc: 'تباين لا نهائي وألوان واقعية تكشف أدق التفاصيل في كل فيلم ولعبة.' },
      { title: 'Premium Gaming Pack (120Hz)', desc: '4K@120Hz + G-SYNC + FreeSync Premium + AI Gaming Optimizer.' },
      { title: 'Contour Design', desc: 'تصميم أنيق وبسيط ينسجم بسهولة مع ديكور أي غرفة.' },
      { title: 'Vision AI Companion', desc: 'ذكاء اصطناعي متكامل مع AI Sound Controller وAI Soccer Mode.' }
    ],
    extras: 'Color Booster Pro • 4K AI Upscaling • AI Soccer Mode • 7 Years OS',
    upsellNote: 'ترقية إلى S90H: سطوع مضاعف + 165Hz + Glare Free + صوت 40W',
    soundbar: 'S60D / S61D (مع 65")',
    keywords: 'oled s85h 83 77 65 55 48 120hz vrr g-sync contour vision ai',
    competitors: {
      lg: {
        model: 'LG OLED B5 / B6',
        sizes: '77" / 65" / 55" / 48"',
        panel: 'OLED قياسي',
        processor: 'Alpha 8 AI Processor',
        refresh: '120Hz • 4 HDMI',
        sound: '20W (2.0 Ch)',
        os: 'webOS 25',
        wins: [
          'Color Booster Pro + Vision AI Companion + AI Soccer Mode للمباريات.',
          'دعم FreeSync Premium وG-SYNC وAI Gaming Optimizer + مقاس حتى 83".',
          '7 سنوات تحديثات One UI Tizen + حماية Samsung Knox + قنوات TV Plus.',
          'تصميم Contour أنيق وبسيط يتناسب مع ديكور أي غرفة.'
        ]
      },
      hisense: {
        model: 'Hisense U7N (Mini-LED)',
        sizes: '85" / 75" / 65" / 55"',
        panel: 'Mini-LED ULED',
        processor: 'Hi-View Engine',
        refresh: '144Hz',
        sound: 'Dolby Atmos',
        os: 'VIDAA OS',
        wins: [
          'تباين OLED اللانهائي وسواد مطلق بدون أي هالات حول الترجمة في الأفلام.',
          'زوايا رؤية ممتازة جداً للصالات العائلية مقارنة بلوحات Mini-LED.',
          'معالج NQ4 AI Gen2 + Vision AI + AI Soccer Mode.',
          '7 سنوات تحديثات OS + نظام Tizen وقنوات TV Plus المجانية.'
        ]
      },
      haier: {
        model: 'Haier H65S90EU (QLED 144Hz)',
        sizes: '65"',
        panel: 'QLED 144Hz',
        processor: 'معالج 4K قياسي',
        refresh: '144Hz',
        sound: 'Dolby Audio',
        os: 'Google TV',
        wins: [
          'OLED HDR ذاتية الإضاءة تتفوق بوضوح على شاشات QLED التقليدية.',
          '4 منافذ HDMI 120Hz VRR + G-SYNC + FreeSync Premium.',
          'معالج NQ4 AI Gen2 + Vision AI Companion + أمان Knox.',
          'ثقة رقم 1 عالمياً لمدة 20 سنة + 7 سنوات تحديثات.'
        ]
      },
      toshiba: {
        model: 'لا يوجد OLED (أقرب بديل: M550 / Z570)',
        sizes: '65" / 55"',
        panel: 'QLED / LED',
        processor: 'REGZA Engine',
        refresh: '60–120Hz',
        sound: 'Onkyo',
        os: 'VIDAA / Google TV',
        wins: [
          'دخول لعالم OLED الحقيقي بالسواد المطلق والتباين اللانهائي.',
          '4 منافذ HDMI 120Hz VRR مع G-SYNC وFreeSync Premium.',
          'Vision AI Companion + AI Soccer Mode + Color Booster Pro.',
          '7 سنوات تحديثات نظام + حماية Samsung Knox.'
        ]
      }
    }
  },
  {
    id: 'QN80H',
    name: 'QN80H',
    category: 'Neo QLED',
    tier: 'Step-up',
    sizeNums: [50, 55, 65, 75, 85, 100],
    accent: '#1D4ED8',
    accentSoft: '#EFF6FF',
    tagline: 'أقوى Neo QLED للغرف المضيئة والمباريات حتى مقاس 100 بوصة',
    sizes: '100" / 85" / 75" / 65" / 55" / 50"',
    panel: 'Quantum Mini LED • Real QLED 100%',
    processor: 'NQ4 AI Gen2 Processor',
    refresh: '144Hz VRR • 4 HDMI',
    sound: '30W • 2 Ch (OTS Lite)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'مثالي للغرف المضيئة وعشاق الكرة والألعاب! Quantum Mini LED مع معالج Gen2 و144Hz وألوان Real QLED 100%.',
    ksps: [
      { title: 'Quantum Mini LED', desc: 'وحدات إضاءة دقيقة بسمك 1/40 لتباين حاد وسطوع ممتاز في النهار.' },
      { title: 'Motion Xcelerator 144Hz', desc: 'حركة سريعة وحادة بدون تشويش في المباريات وألعاب الجيل الجديد.' },
      { title: 'NQ4 AI Gen2 Processor', desc: 'ترقية 4K AI مع Adaptive Sound Pro وActive Voice Amplifier Pro.' },
      { title: 'Vision AI Companion', desc: 'إجابات فورية على الشاشة + AI Sound Controller + AI Soccer Mode.' }
    ],
    extras: 'Real QLED 100% (VDE) • 4 HDMI 144Hz • Built-in Hub • 7 Years OS',
    upsellNote: 'ترقية من QN70H: معالج Gen2 + صوت 30W + 144Hz + 4 منافذ HDMI',
    soundbar: 'Q800H (85") • Q600H (75") • B750F (65")',
    keywords: 'neo qled qn80h 100 85 75 65 55 50 144hz كورة مباريات غرف مضيئة',
    competitors: {
      lg: {
        model: 'LG QNED85 / QNED86 (Mini-LED)',
        sizes: '86" / 75" / 65" / 55"',
        panel: 'Dynamic QNED Mini-LED',
        processor: 'Alpha AI Processor',
        refresh: '120–144Hz VRR',
        sound: '20W',
        os: 'webOS 25',
        wins: [
          'ألوان Real QLED 100% معتمدة بشهادة VDE الألمانية لا تبهت مع السطوع العالي.',
          '4 منافذ HDMI كاملة 144Hz VRR + صوت أقوى 30W مع AVA Pro.',
          'Built-in SmartThings Hub مدمج + Vision AI + AI Soccer Mode.',
          'متوفرة حتى مقاس 100" + 7 سنوات تحديثات One UI Tizen.'
        ]
      },
      hisense: {
        model: 'Hisense U7N (ULED Mini-LED)',
        sizes: '85" / 75" / 65" / 55"',
        panel: 'Mini-LED + Quantum Dot',
        processor: 'Hi-View Engine',
        refresh: '144Hz Game Mode Pro',
        sound: 'Dolby Atmos',
        os: 'VIDAA OS',
        wins: [
          'Real QLED 100% بشهادة VDE + معالج NQ4 AI Gen2 الأقوى في الـ Upscaling.',
          'ميزة Active Voice Amplifier Pro تعلي صوت الحوار تلقائياً وسط دوشة الصالة.',
          'AI Soccer Mode + Vision AI + Built-in SmartThings Hub + مقاس 100".',
          'ريادة سامسونج 20 سنة + 7 سنوات تحديثات نظام.'
        ]
      },
      haier: {
        model: 'Haier H65S90EU (QLED 144Hz)',
        sizes: '65"',
        panel: 'QLED (بدون Mini LED)',
        processor: 'معالج 4K قياسي',
        refresh: '144Hz',
        sound: 'Dolby Audio',
        os: 'Google TV',
        wins: [
          'Quantum Mini LED بسمك 1/40 تتفوق بوضوح على QLED بدون Mini LED.',
          'معالج NQ4 AI Gen2 + 4 منافذ HDMI 144Hz + صوت 30W مع AVA Pro.',
          'مقاسات من 50" حتى 100" + Built-in Hub + AI Soccer Mode.',
          '7 سنوات تحديثات OS + أمان Samsung Knox.'
        ]
      },
      toshiba: {
        model: 'Toshiba Z570 (QLED / FALD)',
        sizes: '65" / 55"',
        panel: 'QLED / Full Array',
        processor: 'REGZA Engine',
        refresh: '120Hz',
        sound: 'Onkyo',
        os: 'VIDAA / Google TV',
        wins: [
          'Quantum Mini LED أدق بمراحل في الإضاءة والتباين من Full Array العادي.',
          '144Hz VRR + 4 منافذ HDMI + مقاسات حتى 100".',
          'معالج NQ4 AI Gen2 + Active Voice Amplifier Pro.',
          '7 سنوات تحديثات نظام + Vision AI + توافر مستمر بمصر.'
        ]
      }
    }
  },
  {
    id: 'QN70H',
    name: 'QN70H',
    category: 'Neo QLED',
    tier: 'Step-up',
    sizeNums: [43, 50, 55, 65, 75, 85],
    accent: '#2563EB',
    accentSoft: '#EFF6FF',
    tagline: 'جودة Real QLED المعتمدة 100% مع تصميم AirSlim الأنيق',
    sizes: '85" / 75" / 65" / 55" / 50" / 43"',
    panel: 'Quantum Mini LED • Real QLED 100%',
    processor: 'NQ4 AI Processor',
    refresh: '60Hz • 3 HDMI',
    sound: '20W • 2 Ch (OTS Lite)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'لو العميل عايز ألوان QLED الحقيقية المعتمدة مع Quantum Mini LED وتصميم فائق النحافة بسعر متوازن، QN70H هو الأنسب.',
    ksps: [
      { title: 'Quantum Mini LED', desc: 'إضاءة خلفية دقيقة تبرز تفاصيل المشاهد المضيئة والداكنة بوضوح.' },
      { title: 'Real QLED (100% Color Volume)', desc: 'ألوان مشبعة لا تبهت مع السطوع (64x ألوان الشاشات العادية).' },
      { title: 'AirSlim Design', desc: 'تصميم فائق النحافة يجعل الشاشة قطعة أنيقة على الحائط.' },
      { title: 'Vision AI Companion', desc: 'يضم AI Soccer Mode وAI Sound Controller وKaraoke وArt Store.' }
    ],
    extras: 'VDE Certified Color • Karaoke • Art Store • SolarCell Remote • 7 Years OS',
    upsellNote: 'ترقية إلى QN80H: تردد 144Hz للألعاب والكرة + معالج Gen2 + صوت 30W',
    soundbar: 'B750F / B650F (مع 65")',
    keywords: 'neo qled qn70h 85 75 65 55 50 43 airslim solarcell karaoke art store',
    competitors: {
      lg: {
        model: 'LG QNED7E / QNED72 / QNED80',
        sizes: '75" / 65" / 55" / 50"',
        panel: 'QNED LED',
        processor: 'Alpha AI Processor',
        refresh: '60Hz • Magic Remote',
        sound: '20W',
        os: 'webOS 25',
        wins: [
          'إضاءة Quantum Mini LED + ألوان Real QLED 100% معتمدة بشهادة VDE.',
          'ريموت SolarCell يشحن بالضوء (وداعاً للبطاريات!).',
          'تصميم AirSlim أنحف على الحائط + Karaoke + Art Store + Vision AI.',
          '7 سنوات تحديثات One UI Tizen + حماية Samsung Knox.'
        ]
      },
      hisense: {
        model: 'Hisense U6N / Q7N',
        sizes: '75" / 65" / 55" / 50"',
        panel: 'Mini-LED / QLED',
        processor: '4K AI Upscaler',
        refresh: '60Hz',
        sound: 'Dolby Atmos 20W',
        os: 'VIDAA OS',
        wins: [
          'ألوان Real QLED 100% معتمدة من VDE + معالج NQ4 AI لمعالجة البث العربي.',
          'ريموت SolarCell بالطاقة الشمسية والضوء الداخلي + تصميم AirSlim.',
          'ميزات عائلية فريدة: Karaoke + Art Store + Vision AI Companion.',
          '7 سنوات تحديثات نظام + حماية Knox.'
        ]
      },
      haier: {
        model: 'Haier S80GUX / S80EU / S80F (QLED)',
        sizes: '85" / 75" / 65" / 55" / 50"',
        panel: 'QLED 4K (بدون Mini LED)',
        processor: 'معالج 4K قياسي',
        refresh: '60Hz',
        sound: 'Dolby Audio',
        os: 'Google TV',
        wins: [
          'Quantum Mini LED يتفوق بوضوح في التباين والسطوع على QLED العادي.',
          'ألوان 100% معتمدة VDE + ريموت SolarCell بدون بطاريات.',
          'Vision AI + AI Soccer Mode + Art Store + تصميم AirSlim.',
          'ثقة رقم 1 عالمياً 20 سنة + 7 سنوات تحديثات نظام.'
        ]
      },
      toshiba: {
        model: 'Toshiba M550 / M450RP (QLED)',
        sizes: '65" / 55" / 50"',
        panel: 'QLED LED',
        processor: 'REGZA Engine',
        refresh: '60Hz',
        sound: 'Onkyo',
        os: 'VIDAA / Google TV',
        wins: [
          'إضاءة Quantum Mini LED حقيقية (أعلى من QLED التقليدي).',
          'شهادة VDE للألوان الحقيقية 100% + ريموت SolarCell.',
          'تصميم AirSlim أنيق + Vision AI + Karaoke + Art Store.',
          '7 سنوات تحديثات نظام + Samsung TV Plus.'
        ]
      }
    }
  },
  {
    id: 'M90H',
    name: 'M90H',
    category: 'Mini LED',
    tier: 'Step-up',
    sizeNums: [100],
    accent: '#0F766E',
    accentSoft: '#F0FDFA',
    tagline: 'شاشة 100 بوصة عملاقة بتقنية Mini LED وتردد 144Hz',
    sizes: '100" فقط',
    panel: 'Mini LED (1/6 Size) • Pure Spectrum',
    processor: 'NQ4 AI Gen2 Processor',
    refresh: '144Hz VRR • 3 HDMI',
    sound: '20W • 2 Ch (OTS Lite)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'قفزة واضحة عن الـ LED التقليدي بمقاس 100 بوصة! إضاءة Mini LED مع معالج Gen2 وتردد 144Hz ووضع الكرة.',
    ksps: [
      { title: 'Mini LED Technology', desc: 'وحدات إضاءة أصغر وأدق (1/6) تمنح سطوعاً أعلى وتبايناً أعمق.' },
      { title: 'Motion Xcelerator 144Hz', desc: 'حركة ثابتة وواضحة جداً في المباريات الحماسية والألعاب السريعة.' },
      { title: 'AI Soccer Mode', desc: 'يضبط الصورة والصوت تلقائياً لأجواء ملعب حقيقية أثناء المباريات.' },
      { title: 'MetalStream Design + VAC', desc: 'تصميم معدني راقٍ مع Vision AI Companion وGenerative Wallpaper.' }
    ],
    extras: 'Pure Spectrum Color • Art Store • AI Sound Controller • 7 Years OS',
    upsellNote: 'ترقية إلى QN80H (100"): طبقة Quantum Dot 100% + صوت 30W + 4 HDMI',
    soundbar: 'Q800H / Q990H (لمقاس 100")',
    keywords: 'mini led m90h 100 عملاقة 144hz كورة مباريات كافيه صالة',
    competitors: {
      lg: {
        model: 'LG 98"/86" QNED / NU Series',
        sizes: '86" – 98"',
        panel: 'LED / QNED',
        processor: 'Alpha AI Processor',
        refresh: '120Hz',
        sound: '20W–40W',
        os: 'webOS 25',
        wins: [
          'إضاءة Mini LED دقيقة بمقاس 100" مع تردد 144Hz VRR للمباريات.',
          'معالج NQ4 AI Gen2 يحافظ على نقاء الصورة على المقاس العملاق.',
          'تصميم MetalStream معدني + AI Soccer Mode + Vision AI.',
          '7 سنوات تحديثات One UI Tizen + أمان Samsung Knox.'
        ]
      },
      hisense: {
        model: 'Hisense 85"/100" U7N / Q7N',
        sizes: '85" / 100"',
        panel: 'Mini-LED / QLED',
        processor: 'Hi-View Engine',
        refresh: '144Hz',
        sound: 'Dolby Atmos',
        os: 'VIDAA OS',
        wins: [
          'معالج NQ4 AI Gen2 أقوى في رفع دقة البث الأرضي والقنوات الفضائية على 100".',
          'تصميم MetalStream المعدني الراقي + Art Store + Generative Wallpaper.',
          'Vision AI Companion + AI Soccer Mode + AI Sound Controller.',
          '7 سنوات تحديثات OS + ثقة رقم 1 عالمياً لمدة 20 سنة.'
        ]
      },
      haier: {
        model: 'Haier H100S90FUX (Mini-QLED)',
        sizes: '100"',
        panel: 'Mini-LED + QLED',
        processor: 'معالج 4K قياسي',
        refresh: '120–144Hz',
        sound: 'Dolby Audio',
        os: 'Google TV',
        wins: [
          'معالج NQ4 AI Gen2 من سامسونج يتفوق في الـ Upscaling وتقليل التشويش على 100".',
          'AI Soccer Mode + Motion Xcelerator 144Hz مخصص للمباريات والكافيهات.',
          'تصميم MetalStream + Vision AI + Art Store.',
          '7 سنوات تحديثات نظام + Samsung Knox Security.'
        ]
      },
      toshiba: {
        model: 'لا يوجد منافس 100" Mini LED في مصر',
        sizes: 'مقاسات أصغر',
        panel: 'LED / QLED',
        processor: 'REGZA Engine',
        refresh: '60–120Hz',
        sound: 'Onkyo',
        os: 'VIDAA / Google TV',
        wins: [
          'مقاس 100 بوصة بتقنية Mini LED حقيقية غير متوفر في توشيبا بمصر.',
          'تردد 144Hz VRR + معالج NQ4 AI Gen2 + AI Soccer Mode.',
          'تصميم MetalStream معدني + Art Store + Generative Wallpaper.',
          '7 سنوات تحديثات نظام + حماية Samsung Knox.'
        ]
      }
    }
  },
  {
    id: 'M80H',
    name: 'M80H',
    category: 'Mini LED',
    tier: 'Step-up',
    sizeNums: [55, 65, 75, 85],
    accent: '#0D9488',
    accentSoft: '#F0FDFA',
    tagline: 'Mini LED بسطوع عالٍ و144Hz لمقاسات 55" حتى 85"',
    sizes: '85" / 75" / 65" / 55"',
    panel: 'Mini LED (1/6 Size) • Pure Spectrum',
    processor: 'NQ4 AI Gen2 Processor',
    refresh: '144Hz VRR • 3 HDMI',
    sound: '20W • 2 Ch (OTS Lite)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'قفزة واضحة عن الـ LED التقليدي! إضاءة Mini LED مع معالج NQ4 AI Gen2 وتردد 144Hz ووضع الكرة AI Soccer Mode.',
    ksps: [
      { title: 'Mini LED Technology', desc: 'وحدات إضاءة أصغر وأدق (1/6) تمنح سطوعاً أعلى وتبايناً أعمق.' },
      { title: 'Motion Xcelerator 144Hz', desc: 'حركة ثابتة وواضحة جداً في المباريات الحماسية والألعاب السريعة.' },
      { title: 'AI Soccer Mode', desc: 'يضبط الصورة والصوت تلقائياً لأجواء ملعب حقيقية أثناء المباريات.' },
      { title: 'MetalStream Design + VAC', desc: 'تصميم معدني راقٍ مع Vision AI Companion وGenerative Wallpaper.' }
    ],
    extras: 'Pure Spectrum Color • Art Store • AI Sound Controller • 7 Years OS',
    upsellNote: 'ترقية إلى QN80H: طبقة Quantum Dot 100% + صوت 30W + 4 HDMI',
    soundbar: 'B650F (مع 75") • B450F (مع 65")',
    keywords: 'mini led m80h 85 75 65 55 144hz vrr كورة مباريات metalstream',
    competitors: {
      lg: {
        model: 'LG QNED80 / QNED85',
        sizes: '86" / 75" / 65" / 55"',
        panel: 'QNED LED / Mini-LED',
        processor: 'Alpha AI Processor',
        refresh: '60–120Hz',
        sound: '20W',
        os: 'webOS 25',
        wins: [
          'تردد 144Hz VRR حقيقي + Mini LED بسطوع وتباين أعلى من LED العادي.',
          'تصميم MetalStream معدني أنيق + معالج NQ4 AI Gen2.',
          'AI Soccer Mode + Vision AI Companion + Generative Wallpaper.',
          '7 سنوات تحديثات One UI Tizen + أمان Knox.'
        ]
      },
      hisense: {
        model: 'Hisense U7N / U6N (Mini-LED)',
        sizes: '85" / 75" / 65" / 55"',
        panel: 'Mini-LED ULED',
        processor: 'Hi-View Engine',
        refresh: '60–144Hz',
        sound: 'Dolby Atmos',
        os: 'VIDAA OS',
        wins: [
          'معالج NQ4 AI Gen2 يتفوق في تنعيم وتحسين صورة الرسيفر والمباريات.',
          'تصميم MetalStream معدني راقٍ + Art Store + Generative Wallpaper.',
          'AI Soccer Mode + Vision AI Companion + Samsung Knox.',
          'ثقة رقم 1 عالمياً 20 سنة + 7 سنوات تحديثات OS.'
        ]
      },
      haier: {
        model: 'Haier H65S90EU (QLED 144Hz)',
        sizes: '65"',
        panel: 'QLED (بدون Mini LED)',
        processor: 'معالج 4K قياسي',
        refresh: '144Hz',
        sound: 'Dolby Audio',
        os: 'Google TV',
        wins: [
          'إضاءة Mini LED (1/6 الحجم) تعطي تبايناً وعمقاً أعلى بكثير من QLED العادي.',
          'معالج NQ4 AI Gen2 + مقاسات متعددة 55" حتى 85".',
          'Vision AI + AI Soccer Mode + تصميم MetalStream.',
          '7 سنوات تحديثات نظام + حماية Samsung Knox.'
        ]
      },
      toshiba: {
        model: 'Toshiba M550 / Z570 (QLED)',
        sizes: '65" / 55"',
        panel: 'QLED / FALD',
        processor: 'REGZA Engine',
        refresh: '60–120Hz',
        sound: 'Onkyo',
        os: 'VIDAA / Google TV',
        wins: [
          'إضاءة Mini LED (1/6) أعمق تبايناً وأعلى سطوعاً من LED/QLED العادي.',
          'تردد 144Hz VRR للمباريات والألعاب مقابل 60/120Hz.',
          'معالج NQ4 AI Gen2 + AI Soccer Mode + Vision AI.',
          '7 سنوات تحديثات نظام + Samsung TV Plus.'
        ]
      }
    }
  },
  {
    id: 'M70H',
    name: 'M70H',
    category: 'Mini LED',
    tier: 'Step-up',
    sizeNums: [43, 50, 55, 65, 75, 85],
    accent: '#14B8A6',
    accentSoft: '#F0FDFA',
    tagline: 'أقوى قيمة مقابل سعر في فئة Mini LED للاستخدام اليومي والعائلي',
    sizes: '85" / 75" / 65" / 55" / 50" / 43"',
    panel: 'Mini LED HDR • Pure Spectrum 90%',
    processor: 'Mini LED Processor 4K',
    refresh: '60Hz • 3 HDMI',
    sound: '20W • 2 Ch (OTS Lite)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'M70H بيوصل تقنية Mini LED لبيتك بسعر اقتصادي، مع ألوان Pure Spectrum وصوت محيطي وميزة Karaoke العائلية.',
    ksps: [
      { title: 'Mini LED + Mini LED HDR', desc: 'صورة أوضح وأنظف في المشاهد الساطعة مع تباين أعمق من التقليدي.' },
      { title: 'Pure Spectrum Color', desc: 'تغطية 90% DCI-P3 بدرجات أحمر وأخضر أنقى لحيوية واضحة.' },
      { title: 'Dynamic Sound Pack (OTS Lite)', desc: 'صوت محيطي يتتبع الحركة ليملأ الغرفة مع Q-Symphony.' },
      { title: 'Vision AI Companion', desc: 'مساعد ذكي تفاعلي + تصميم MetalStream المعدني الأنيق.' }
    ],
    extras: 'Karaoke (موبايلك كميكروفون) • AI Energy Mode • 7 Years OS',
    upsellNote: 'ترقية إلى M80H: معالج NQ4 AI Gen2 + تردد 144Hz + AI Soccer Mode',
    soundbar: 'B450F (مع 65") • B400F (مع 55")',
    keywords: 'mini led m70h 85 75 65 55 50 43 karaoke عائلي اقتصادي',
    competitors: {
      lg: {
        model: 'LG QNED7E / NU85 / NU84',
        sizes: '75" / 65" / 55" / 50" / 43"',
        panel: 'LED / QNED عادي',
        processor: 'Alpha AI Processor',
        refresh: '60Hz',
        sound: '20W',
        os: 'webOS 25',
        wins: [
          'إضاءة Mini LED حقيقية بسعر اقتصادي مقابل LED تقليدي في سلسلة NU.',
          'ألوان Pure Spectrum تغطي 90% DCI-P3 لحيوية أعلى.',
          'ميزة Karaoke (موبايلك كميكروفون) + Vision AI + تصميم MetalStream معدني.',
          '7 سنوات تحديثات One UI Tizen + حماية Knox.'
        ]
      },
      hisense: {
        model: 'Hisense Q6N / Q61Q / U6N',
        sizes: '75" / 65" / 55" / 50"',
        panel: 'QLED / Mini-LED',
        processor: '4K AI Upscaler',
        refresh: '60Hz',
        sound: 'Dolby Atmos 20W',
        os: 'VIDAA OS',
        wins: [
          'صوت OTS Lite يتتبع الحركة + توافق Q-Symphony مع ساوندبار سامسونج.',
          'ميزة Karaoke باستخدام موبايلك كميكروفون + Vision AI Companion.',
          'تصميم MetalStream معدني أنيق + AI Energy Mode لتوفير الكهرباء.',
          '7 سنوات تحديثات نظام + ثقة رقم 1 عالمياً 20 سنة.'
        ]
      },
      haier: {
        model: 'Haier S80GUX / S80EU / S80F (QLED)',
        sizes: '85" / 75" / 65" / 55" / 50"',
        panel: 'QLED LED (بدون Mini LED)',
        processor: 'معالج 4K قياسي',
        refresh: '60Hz',
        sound: 'Dolby Audio',
        os: 'Google TV',
        wins: [
          'إضاءة Mini LED HDR تتفوق على QLED التقليدي في السطوع والتباين.',
          'ألوان Pure Spectrum 90% DCI-P3 + صوت OTS Lite محيطي.',
          'Vision AI + Karaoke + تصميم MetalStream المعدني.',
          '7 سنوات تحديثات OS + حماية Samsung Knox.'
        ]
      },
      toshiba: {
        model: 'Toshiba C350RP / M450RP',
        sizes: '65" / 55" / 50"',
        panel: '4K LED / QLED',
        processor: 'REGZA Engine ZR',
        refresh: '60Hz',
        sound: 'Dolby Audio / Onkyo',
        os: 'VIDAA U',
        wins: [
          'Mini LED + Mini LED HDR تعطي سطوع وتباين أعلى بوضوح من Direct LED.',
          'تغطية 90% DCI-P3 + صوت OTS Lite يتتبع الحركة مع Q-Symphony.',
          'Vision AI Companion + Karaoke عائلية + تصميم MetalStream.',
          '7 سنوات تحديثات نظام + Samsung TV Plus.'
        ]
      }
    }
  },
  {
    id: 'U9000H',
    name: 'U9000H',
    category: 'Crystal UHD',
    tier: 'Super Big 98"',
    sizeNums: [98],
    accent: '#0369A1',
    accentSoft: '#F0F9FF',
    tagline: 'شاشة 98 بوصة عملاقة بتردد 144Hz ومعالج Gen2 بسعر تنافسي',
    sizes: '98" فقط (Super Big TV)',
    panel: 'Crystal UHD 4K • Supersize Enhancer',
    processor: 'NQ4 AI Gen2 Processor',
    refresh: '144Hz VRR • 3 HDMI',
    sound: '20W • 2 Ch (OTS Lite)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'شاشة 98 بوصة سينمائية للصالة أو الكافيه مع معالج Gen2 وتقنية Supersize Picture Enhancer وتردد 144Hz.',
    ksps: [
      { title: 'Supersize Picture Enhancer', desc: 'تقنية حصرية لتحسين الوضوح وتقليل التشويش على الشاشات العملاقة.' },
      { title: 'Motion Xcelerator 144Hz', desc: 'سلاسة فائقة في المشاهد السريعة والمباريات على شاشة 98 بوصة.' },
      { title: 'Color Booster Pro', desc: 'ذكاء اصطناعي يحسن ألوان كل مشهد تلقائياً لحيوية أغنى.' },
      { title: 'Vision AI Companion', desc: 'مع AI Soccer Mode وAI Sound Controller و4K AI Upscaling.' }
    ],
    extras: '4K AI Upscaling • Quick Remote (SmartThings) • 7 Years OS',
    upsellNote: 'ترقية إلى M90H (100"): إضاءة Mini LED لسطوع وتباين أعلى',
    soundbar: 'فئة Q-Series (Q990H / Q800H) لحجم 98"',
    keywords: 'crystal uhd u9000h 98 عملاقة كافيه صالة 144hz gen2 supersize',
    competitors: {
      lg: {
        model: 'LG 86"/98" QNED / NU Series',
        sizes: '86" – 98"',
        panel: 'LED / QNED',
        processor: 'Alpha AI Processor',
        refresh: '60–120Hz',
        sound: '20W–40W',
        os: 'webOS 25',
        wins: [
          'تقنية Supersize Picture Enhancer الحصرية لتقليل التشويش على شاشة 98".',
          'تردد 144Hz VRR أسرع للمباريات + معالج NQ4 AI Gen2.',
          'Color Booster Pro + AI Soccer Mode + Vision AI.',
          '7 سنوات تحديثات OS + Quick Remote من الموبايل.'
        ]
      },
      hisense: {
        model: 'Hisense 85"/100" A6N / Q7N',
        sizes: '85" / 100"',
        panel: 'LED / QLED',
        processor: 'AI 4K Upscaler',
        refresh: '60–144Hz',
        sound: 'Dolby Audio',
        os: 'VIDAA OS',
        wins: [
          'Supersize Picture Enhancer تقلل التشويش في البث العادي على 98".',
          'معالج NQ4 AI Gen2 أقوى من المعالجات الاقتصادية.',
          'AI Soccer Mode + Color Booster Pro + Vision AI Companion.',
          'ثقة رقم 1 عالمياً 20 سنة + 7 سنوات تحديثات OS.'
        ]
      },
      haier: {
        model: 'Haier H85S80GUX / H100S90FUX',
        sizes: '85" / 100"',
        panel: 'QLED / Mini-QLED',
        processor: 'معالج 4K قياسي',
        refresh: '60–120Hz',
        sound: 'Dolby Audio',
        os: 'Google TV',
        wins: [
          'تردد 144Hz VRR حقيقي + Supersize Picture Enhancer الحصرية.',
          'معالج NQ4 AI Gen2 + 4K AI Upscaling.',
          'AI Soccer Mode + Vision AI + Quick Remote (SmartThings).',
          '7 سنوات تحديثات نظام + حماية Knox.'
        ]
      },
      toshiba: {
        model: 'لا يوجد منافس 98" بـ 144Hz في مصر',
        sizes: 'مقاسات أصغر',
        panel: 'LED / QLED',
        processor: 'REGZA Engine',
        refresh: '60Hz',
        sound: 'Onkyo',
        os: 'VIDAA',
        wins: [
          'شاشة 98 بوصة سينمائية بتردد 144Hz غير متوفرة لدى توشيبا.',
          'Supersize Picture Enhancer + معالج NQ4 AI Gen2.',
          'AI Soccer Mode + Color Booster Pro مثالية للكافيهات والصالات.',
          '7 سنوات تحديثات + Samsung Knox Security.'
        ]
      }
    }
  },
  {
    id: 'U8000H',
    name: 'U8000H',
    category: 'Crystal UHD',
    tier: 'Best-Seller',
    sizeNums: [43, 50, 55, 65, 75, 85],
    accent: '#0284C7',
    accentSoft: '#F0F9FF',
    tagline: 'حصان الرهان في كارفور: ذكاء اصطناعي 4K بسعر اقتصادي ومقاسات كاملة',
    sizes: '43" حتى 85" (8 مقاسات)',
    panel: 'Crystal UHD 4K',
    processor: 'Crystal Processor 4K',
    refresh: '60Hz • 3 HDMI',
    sound: '20W • 2 Ch (OTS Lite)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'السعر الاقتصادي مش معناه تتنازل عن الذكاء الاصطناعي! 4K حقيقية مع Vision AI و7 سنوات تحديثات وقنوات مجانية.',
    ksps: [
      { title: 'Vision AI Companion', desc: 'أول فئة اقتصادية تقدم مساعد Vision AI التفاعلي على الشاشة.' },
      { title: 'Crystal Processor 4K + Upscaling', desc: 'يرفع جودة كل محتوى تشاهده لتقترب من وضوح وتفاصيل 4K.' },
      { title: 'Dynamic Sound Pack', desc: 'صوت يتكيف تلقائياً ليحافظ على وضوح الحوار وتوازن المؤثرات.' },
      { title: 'Endless Free Content', desc: 'تطبيقات وقنوات مجانية جاهزة عبر Samsung TV Plus (مدعوم في مصر).' }
    ],
    extras: 'Gaming Hub • Quick Remote • AI Energy Mode • Knox • 7 Years OS',
    upsellNote: 'ترقية إلى M70H: إضاءة Mini LED + ألوان Pure Spectrum + سطوع أعلى',
    soundbar: 'B400F (مع 55") • Music Frame',
    keywords: 'crystal uhd u8000h best seller 43 50 55 65 75 85 اقتصادي اكثر مبيعا',
    competitors: {
      lg: {
        model: 'LG UA8500 / UA8400 / NU85 / UT8000',
        sizes: '86" – 43"',
        panel: '4K UHD LED',
        processor: 'Alpha AI Processor',
        refresh: '60Hz',
        sound: '20W',
        os: 'webOS 25',
        wins: [
          'أول فئة اقتصادية فيها Vision AI Companion التفاعلي على الشاشة.',
          '7 سنوات تحديثات One UI Tizen (تضمن إن الشاشة ما تقدمش).',
          'قنوات مجانية مدمجة عبر Samsung TV Plus (مدعوم في مصر).',
          'حماية Samsung Knox + Gaming Hub + AI Energy Mode + 8 مقاسات.'
        ]
      },
      hisense: {
        model: 'Hisense A6N / A6Q / A62NS (4K UHD)',
        sizes: '75" / 65" / 58" / 55" / 50"',
        panel: 'Direct Full Array 4K',
        processor: 'AI 4K Upscaler',
        refresh: '60Hz',
        sound: 'DTS Virtual:X 20W',
        os: 'VIDAA OS',
        wins: [
          '7 سنوات تحديثات OS مضمونة + نظام Tizen أوسع دعماً للتطبيقات المصرية.',
          'Vision AI Companion + Samsung TV Plus (قنوات مجانية في مصر).',
          'حماية Samsung Knox + Dynamic Sound Pack + Gaming Hub.',
          'قيمة إعادة بيع أعلى وريادة سامسونج العالمية 20 سنة.'
        ]
      },
      haier: {
        model: 'Haier K62UG / K75GUX / K85GUX',
        sizes: '65" / 55" / 50"',
        panel: 'Direct LED 4K',
        processor: 'معالج 4K قياسي',
        refresh: '60Hz',
        sound: '20W Dolby',
        os: 'Android / Google TV',
        wins: [
          'معالج Crystal Processor 4K أنضف وأسرع في الأداء اليومي والتطبيقات.',
          '7 سنوات تحديثات نظام بدون بطء أو تهنيج الأندرويد الاقتصادي.',
          'Vision AI Companion + حماية Knox + قنوات Samsung TV Plus.',
          '8 مقاسات كاملة من 43" حتى 85".'
        ]
      },
      toshiba: {
        model: 'Toshiba C350RP / C350KV',
        sizes: '65" / 55" / 50" / 43"',
        panel: '4K UHD LED',
        processor: 'REGZA Engine ZR',
        refresh: '60Hz',
        sound: 'Dolby Audio 20W',
        os: 'VIDAA U',
        wins: [
          'نظام One UI Tizen بـ 7 سنوات تحديثات وتطبيقات أغنى من VIDAA.',
          'مساعد Vision AI Companion + قنوات مجانية Samsung TV Plus.',
          'حماية Samsung Knox + Gaming Hub + Quick Remote من الموبايل.',
          'توافر ودعم مستمر في السوق المصري.'
        ]
      }
    }
  },
  {
    id: 'F6000F',
    name: 'F6000F',
    category: 'FHD & HD',
    tier: 'Entry Smart',
    sizeNums: [32, 40, 43],
    accent: '#047857',
    accentSoft: '#ECFDF5',
    tagline: 'شاشة غرف النوم الذكية بدقة FHD وتصميم بدون حواف',
    sizes: '32" – 43" (40"/43")',
    panel: 'FHD • HDR • 3-Bezel-less',
    processor: 'Pure Color',
    refresh: '60Hz • 2 HDMI',
    sound: '20W • OTS Lite',
    os: 'One UI Tizen • Knox + TV Plus',
    pitch: 'مثالية لغرف النوم والميزانية الاقتصادية: شاشة سمارت أنيقة (3-Bezel-less) بصوت 20W وحماية Knox وقنوات مجانية.',
    ksps: [
      { title: 'HDR + Pure Color', desc: 'تباين محسن وألوان نابضة بالحياة أفضل من الشاشات التقليدية.' },
      { title: 'Object Tracking Sound Lite', desc: 'صوت ثلاثي الأبعاد غامر يتحرك مع الحدث على الشاشة.' },
      { title: 'Samsung Knox Security', desc: 'حماية قوية لبياناتك وخصوصيتك على التليفزيون.' },
      { title: 'One UI Tizen + TV Plus', desc: 'واجهة ذكية سهلة مع قنوات مجانية، ويدعم Q-Symphony.' }
    ],
    extras: 'Bezel-less Design • AI Energy Mode • Quick Remote 3',
    upsellNote: 'ترقية من H5000F: دقة FHD + صوت 20W + تصميم Bezel-less • أو إلى U8000H (4K + VAC)',
    soundbar: 'B400F • Music Frame',
    keywords: 'fhd f6000f 32 40 43 غرفة نوم سمارت اقتصادي knox',
    competitors: {
      lg: {
        model: 'LG LQ6300 / LR6000 (FHD)',
        sizes: '43" / 32"',
        panel: 'FHD LED',
        processor: 'Alpha 5 Gen5',
        refresh: '60Hz',
        sound: '10W–20W',
        os: 'webOS',
        wins: [
          'تصميم 3-Bezel-less أنحف وأشيك في غرف النوم.',
          'صوت OTS Lite ثلاثي الأبعاد 20W + دعم Q-Symphony.',
          'حماية Samsung Knox Security + قنوات Samsung TV Plus المجانية.',
          'AI Energy Mode لتقليل استهلاك الكهرباء + Quick Remote.'
        ]
      },
      hisense: {
        model: 'Hisense A4K / A4Q (40"/43")',
        sizes: '40" / 43"',
        panel: 'FHD LED',
        processor: 'Natural Color Enhancer',
        refresh: '60Hz',
        sound: 'DTS Virtual:X 14–16W',
        os: 'VIDAA OS',
        wins: [
          'صوت أقوى 20W مع OTS Lite ثلاثي الأبعاد.',
          'نظام One UI Tizen بتطبيقات أوفر + Samsung TV Plus.',
          'حماية Samsung Knox لخصوصية البيت + تصميم 3-Bezel-less.',
          'دعم Q-Symphony + AI Energy Mode.'
        ]
      },
      haier: {
        model: 'Haier H43S80GFX / K62 FHD',
        sizes: '43"',
        panel: 'FHD LED / QLED',
        processor: 'معالج قياسي',
        refresh: '60Hz',
        sound: 'Dolby Audio',
        os: 'Google / Android TV',
        wins: [
          'واجهة One UI Tizen سلسة بدون تهنيج مع مرور الوقت.',
          'حماية Samsung Knox Security + قنوات TV Plus مجانية.',
          'صوت OTS Lite 20W + دعم Q-Symphony.',
          'تصميم أنيق 3-Bezel-less + ثقة سامسونج.'
        ]
      },
      toshiba: {
        model: 'Toshiba 40"/43" V35RP / FHD',
        sizes: '40" / 43"',
        panel: 'FHD LED',
        processor: 'REGZA Engine',
        refresh: '60Hz',
        sound: '16–20W',
        os: 'VIDAA / Android',
        wins: [
          'تصميم 3-Bezel-less + ألوان Pure Color مع HDR.',
          'نظام One UI Tizen أسرع وأكثر استقراراً مع قنوات TV Plus مجانية.',
          'صوت OTS Lite يتحرك مع الصورة + حماية Samsung Knox.',
          'دعم Q-Symphony عند إضافة ساوندبار.'
        ]
      }
    }
  },
  {
    id: 'H5000F',
    name: 'H5000F',
    category: 'FHD & HD',
    tier: 'Entry Smart',
    sizeNums: [32],
    accent: '#059669',
    accentSoft: '#ECFDF5',
    tagline: 'أسهل وأأمن شاشة سمارت 32 بوصة لغرف النوم والمطابخ',
    sizes: '32" فقط',
    panel: 'HD • HDR • Pure Color',
    processor: 'Pure Color',
    refresh: '60Hz • 2 HDMI',
    sound: '10W • OTS Lite',
    os: 'One UI Tizen • Knox + TV Plus',
    pitch: 'بوابة سامسونج الاقتصادية لغرف النوم: شاشة سمارت 32 بوصة بأمان Knox ونظام One UI Tizen وقنوات مجانية.',
    ksps: [
      { title: 'HDR + Pure Color', desc: 'تباين محسن وألوان نابضة بالحياة أفضل من الشاشات التقليدية.' },
      { title: 'Object Tracking Sound Lite', desc: 'صوت ثلاثي الأبعاد غامر يتحرك مع الحدث على الشاشة.' },
      { title: 'Samsung Knox Security', desc: 'حماية قوية لبياناتك وخصوصيتك على التليفزيون.' },
      { title: 'One UI Tizen + TV Plus', desc: 'واجهة ذكية سهلة مع قنوات مجانية، ويدعم Q-Symphony.' }
    ],
    extras: 'AI Energy Mode • Quick Remote 3',
    upsellNote: 'ترقية إلى F6000F (دقة FHD + صوت 20W + Bezel-less) ← U8000H (4K + VAC)',
    soundbar: 'B400F • Music Frame',
    keywords: 'hd h5000f 32 مطبخ غرفة نوم سمارت رخيص اقتصادي',
    competitors: {
      lg: {
        model: 'LG 32" LQ630 / LR600 (HD)',
        sizes: '32"',
        panel: 'HD LED',
        processor: 'Alpha 5',
        refresh: '60Hz',
        sound: '10W',
        os: 'webOS',
        wins: [
          'أمان Samsung Knox Security غير متوفر في هذه الفئة.',
          'قنوات Samsung TV Plus المجانية مدمجة جاهزة في مصر.',
          'صوت OTS Lite يتحرك مع الصورة + دعم Q-Symphony.',
          'واجهة One UI Tizen خفيفة وسهلة + Quick Remote 3.'
        ]
      },
      hisense: {
        model: 'Hisense 32" A4K / A4Q (HD)',
        sizes: '32"',
        panel: 'HD LED',
        processor: 'Natural Color',
        refresh: '60Hz',
        sound: '12W DTS Virtual:X',
        os: 'VIDAA OS',
        wins: [
          'نظام One UI Tizen أغنى بالتطبيقات مع قنوات مجانية TV Plus.',
          'حماية Samsung Knox لخصوصية البيت + HDR وPure Color.',
          'صوت OTS Lite ثلاثي الأبعاد + AI Energy Mode.',
          'Quick Remote من الموبايل مباشرة.'
        ]
      },
      haier: {
        model: 'Haier 32" K62 / Smart HD',
        sizes: '32"',
        panel: 'HD LED',
        processor: 'معالج قياسي',
        refresh: '60Hz',
        sound: '10–16W',
        os: 'Android TV',
        wins: [
          'ثبات وسرعة One UI Tizen مقارنة ببطء الأندرويد الاقتصادي.',
          'Samsung Knox Security + قنوات مجانية Samsung TV Plus.',
          'HDR + Pure Color + صوت OTS Lite.',
          'دعم Q-Symphony لو العميل أضاف ساوندبار.'
        ]
      },
      toshiba: {
        model: 'Toshiba 32" V35 / S35',
        sizes: '32"',
        panel: 'HD LED',
        processor: 'REGZA Engine',
        refresh: '60Hz',
        sound: '12–16W',
        os: 'VIDAA / Android',
        wins: [
          'One UI Tizen أسرع وأسلس في الاستخدام اليومي على 32".',
          'Samsung Knox Security + قنوات Samsung TV Plus مجانية.',
          'HDR + Pure Color + صوت OTS Lite.',
          'ثقة رقم 1 عالمياً 20 سنة وقيمة إعادة بيع أعلى.'
        ]
      }
    }
  },
  {
    id: 'LS03H',
    name: 'The Frame LS03H',
    category: 'Lifestyle',
    tier: 'Art TV',
    sizeNums: [43, 50, 55, 65, 75, 85, 98],
    accent: '#9A3412',
    accentSoft: '#FFF7ED',
    tagline: 'تلفزيون عندما تشاهده... ولوحة فنية عالمية عندما تغلقه!',
    sizes: '98" / 85" / 75" / 65" / 55" / 50" / 43"',
    panel: 'Art Mode • Customizable Frame',
    processor: 'NQ4 AI Gen2 Processor',
    refresh: '144Hz VRR • 4 HDMI',
    sound: '20W (43"–55") / 40W (65"+)',
    os: 'One UI Tizen • 7 سنوات تحديثات + Knox',
    pitch: 'للعميل اللي يهمه الديكور: بيتحول للوحة فنية على الحائط، وفي نفس الوقت شاشته 4K بتردد 144Hz ومعالج Gen2!',
    ksps: [
      { title: 'Art Mode & Art Store', desc: 'يعرض أعمالاً فنية عالمية وصورك الخاصة كقطعة ديكور فاخرة.' },
      { title: 'NQ4 AI Gen2 + 4K AI Upscaling', desc: 'أداء صورة فائق وذكاء اصطناعي متكامل وليس مجرد شكل جميل.' },
      { title: '4K 144Hz VRR + FreeSync Premium', desc: 'ممتاز للألعاب السريعة والمباريات بفضل 4 منافذ HDMI و144Hz.' },
      { title: 'Vision AI + Color Booster Pro', desc: 'يدعم VAC وAI Soccer Mode وOTS وSolarCell Remote.' }
    ],
    extras: 'Customizable Frame • 20W/40W OTS Sound • Knox • 7 Years OS',
    upsellNote: 'بديل مثالي لـ QN70H/QN80H لعملاء الديكور والتصميم الداخلي',
    soundbar: 'S800D/S801D (مع 65") • S60D/S61D (مع 55")',
    keywords: 'the frame ls03h lifestyle art tv ديكور لوحة فنية 144hz 98 85 75 65 55 50 43',
    competitors: {
      lg: {
        model: 'LG OLED G5 (بدون Art Frame)',
        sizes: '83" / 77" / 65" / 55"',
        panel: 'OLED evo (تصميم حائطي)',
        processor: 'Alpha 11 AI',
        refresh: 'حتى 165Hz',
        sound: '60W',
        os: 'webOS 25',
        wins: [
          'The Frame منتج فريد بإطار قابل للتغيير (Customizable Frame) ومكتبة Art Store.',
          'أداء قوي 4K 144Hz VRR + 4 منافذ HDMI + FreeSync Premium.',
          'ريموت SolarCell + معالج NQ4 AI Gen2 + Vision AI + AI Soccer Mode.',
          'متوفرة بـ 7 مقاسات من 43" حتى 98".'
        ]
      },
      hisense: {
        model: 'Hisense CanvasTV (انتشار محدود جداً)',
        sizes: '55" / 65" (محدود)',
        panel: 'QLED Art',
        processor: '4K AI',
        refresh: '144Hz',
        sound: '2.0.2 Ch',
        os: 'Google TV / VIDAA',
        wins: [
          'أيقونة سامسونج الأصلية مع أكبر مكتبة لوحات عالمية (Art Store).',
          'متوفرة في مصر بمقاسات من 43" حتى 98" العملاق.',
          'معالج NQ4 AI Gen2 + Vision AI + AI Soccer Mode + SolarCell Remote.',
          '7 سنوات تحديثات OS + دعم Q-Symphony مع S800D/S60D.'
        ]
      },
      haier: {
        model: 'لا يوجد منافس Art/Lifestyle TV',
        sizes: 'غير متوفر',
        panel: 'QLED عادي فقط',
        processor: '—',
        refresh: '—',
        sound: '—',
        os: '—',
        wins: [
          'هاير لا تقدم شاشة Lifestyle بإطار قابل للتغيير وArt Store.',
          '144Hz VRR + 4 منافذ HDMI + معالج NQ4 AI Gen2.',
          'ريموت SolarCell + Vision AI + صوت حتى 40W.',
          '7 سنوات تحديثات نظام + حماية Samsung Knox.'
        ]
      },
      toshiba: {
        model: 'لا يوجد منافس Art/Lifestyle TV',
        sizes: 'غير متوفر',
        panel: 'LED / QLED عادي فقط',
        processor: '—',
        refresh: '—',
        sound: '—',
        os: '—',
        wins: [
          'توشيبا لا تقدم شاشة لوحة فنية — The Frame فئة ديكورية لا منافس لها عندهم.',
          '144Hz VRR + 4 منافذ HDMI + معالج NQ4 AI Gen2.',
          'صوت حتى 40W OTS (في 65"+) + SolarCell Remote.',
          '7 سنوات تحديثات + حماية Knox.'
        ]
      }
    }
  }
];

const UPSELL_GUIDE = [
  { route: 'H5000F → F6000F', reason: 'دقة FHD أوضح + تصميم 3-Bezel-less + صوت 20W + مقاسات 40"/43"' },
  { route: 'F6000F → U8000H', reason: 'دخول عالم 4K + مساعد Vision AI + 7 سنوات تحديثات' },
  { route: 'U8000H → M70H', reason: 'إضاءة Mini LED لسطوع وتباين أعلى + Pure Spectrum 90%' },
  { route: 'M70H → M80H / M90H', reason: 'معالج NQ4 AI Gen2 + 144Hz + AI Soccer Mode + مقاس 100"' },
  { route: 'M80H → QN70H / QN80H', reason: 'Real QLED 100% + Quantum Mini LED (و144Hz/30W بـ QN80H)' },
  { route: 'QN80H → S85H (OLED)', reason: 'بكسلات ذاتية الإضاءة وسواد مطلق لا نهائي + G-SYNC' },
  { route: 'S85H → S90H', reason: 'سطوع مضاعف (2x) + 165Hz + Glare Free + صوت 40W' },
  { route: 'S90H → S95H', reason: 'سطوع 1.8x (OLED HDR Pro) + صوت 70W + تصميم FloatLayer' },
  { route: 'R85H → R95H', reason: 'معالج Micro RGB Pro + 70W + Glare Free + مقاس 115"' }
];

const SOUNDBAR_GUIDE = [
  { bar: 'Q990H / Q930H', tv: 'R95H (85" / 75")', desc: 'أقوى تجربة سينما منزلية للفئة الفاخرة' },
  { bar: 'QS90H', tv: 'S95H 77" • S90H 77"', desc: 'صوت محيطي يناسب فخامة شاشات OLED الكبيرة' },
  { bar: 'Q800H / Q600H', tv: 'R85H • QN80H (75"–85")', desc: 'توازن مثالي للقوة والوضوح في الصالات الواسعة' },
  { bar: 'QS700F', tv: 'S90H 65" • R85H 65"', desc: 'تصميم أنيق وأداء صوتي متقدم' },
  { bar: 'S800D / S60D', tv: 'S95H/S85H 65" • The Frame', desc: 'نحافة فائقة تتماشى مع التصميم الفني على الحائط' },
  { bar: 'B750F / B650F', tv: 'QN80H • QN70H • M80H', desc: 'ترقية صوت ممتازة لفئة Step-up بسعر مناسب' },
  { bar: 'B450F / B400F', tv: 'M70H • U8000H (55"–65")', desc: 'أفضل Bundle اقتصادي مع الشاشات الأكثر مبيعاً' }
];

const CLOSING_CHECKLIST = [
  { num: 1, title: 'اسأل عن الغرفة والاستخدام أولاً', desc: 'غرفة مضيئة؟ رشّح Neo QLED أو Glare Free. كورة؟ ركّز على AI Soccer Mode و144Hz. جيمنج؟ ركّز على S95H/S90H (165Hz) أو QN80H.' },
  { num: 2, title: 'اعمل Demo للذكاء الاصطناعي في 15 ثانية', desc: 'ورّي العميل واجهة One UI Tizen وسهولة Vision AI، واشرح إن 7 سنوات تحديثات بتضمنله إن الشاشة مش هتقدم.' },
  { num: 3, title: 'استغل البروموشن للترقية لموديل أعلى', desc: 'فارق القسط أثناء البروموشن بسيط جداً — استخدم دليل Up-Sell لنقل العميل من U8000H إلى M70H أو من QN70H إلى QN80H.' },
  { num: 4, title: 'اقفل البيعة بـ Bundle (شاشة + ساوندبار)', desc: 'بعد اختيار الشاشة، اعرض الساوندبار المتوافق مع ميزة Q-Symphony كعرض متكامل للبيت.' }
];
