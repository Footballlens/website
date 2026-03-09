// lib/data.ts
// ─────────────────────────────────────────────────────────────
// ALL STATIC DATA lives here for now.
// When you connect Supabase, just replace these exports
// with database fetch functions — zero component changes needed.
// ─────────────────────────────────────────────────────────────

export const BREAKING_NEWS = {
  en: [
    '🔴 Haaland shatters PL all-time scoring record with hat-trick',
    '⚡ Wirtz to Man City: €120M fee agreed – medical next week',
    '🏆 UCL QF Draw: Real Madrid vs Arsenal | Man City vs Bayern',
    '🔴 Bellingham ruled out 6 weeks – Real Madrid crisis deepens',
    '⚡ Mbappé scores 30th La Liga goal in just 28 appearances',
    '🎽 Ten Hag sacked: Guardiola\'s former assistant is favourite',
    '🚑 Salah set for contract talks – Liverpool desperate to keep star',
  ],
  ar: [
    '🔴 هولاند يحطم الرقم القياسي التاريخي للدوري الإنجليزي بهاتريك',
    '⚡ فيرتز إلى مانشستر سيتي: 120 مليون يورو والفحص الطبي الأسبوع المقبل',
    '🏆 قرعة ربع نهائي الأبطال: ريال مدريد ضد أرسنال | سيتي ضد بايرن',
    '🔴 بيلينغهام يغيب 6 أسابيع.. أزمة ريال مدريد تتعمق',
    '⚡ مبابي يسجل هدفه الثلاثين في الدوري الإسباني في 28 مباراة فقط',
    '🎽 إقالة تن هاغ.. مساعد غوارديولا السابق الأوفر حظاً للمنصب',
    '🚑 صلاح على أعتاب محادثات تجديد العقد.. ليفربول يتشبث بنجمه',
  ],
}

export const ARTICLES = {
  en: [
    {
      id: '1', slug: 'haaland-shatters-premier-league-record',
      cat: 'BREAKING', hot: true,
      title: 'Haaland Shatters the Premier League\'s Unbreakable Record',
      summary: 'Erling Haaland has rewritten football history, obliterating Alan Shearer\'s 260-goal record with a ruthless hat-trick against Wolves. The Etihad erupted as the Norwegian obliterated the record that many believed would stand forever.',
      img: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80',
      time: '47m ago', tags: ['Haaland', 'Man City', 'Premier League'], views: '812K', readTime: '4 min',
      xPost: 'HISTORY. 🔥 Haaland breaks Shearer\'s ALL-TIME Premier League record. 261 goals. The Norwegian is from another planet. #Haaland #ManCity #PL',
      lensScore: 99,
    },
    {
      id: '2', slug: 'ancelotti-tactical-masterclass-anfield',
      cat: 'ANALYSIS', hot: false,
      title: 'Why Ancelotti\'s 4-4-2 Destroyed Liverpool\'s Press at Anfield',
      summary: 'A forensic tactical breakdown of how Carlo Ancelotti neutralised the most intense pressing system in European football, using width, verticality and Carvajal\'s overlapping runs to expose Liverpool\'s high defensive line.',
      img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
      time: '2h ago', tags: ['Ancelotti', 'Tactics', 'UCL'], views: '234K', readTime: '8 min',
      xPost: 'Ancelotti\'s 4-4-2 🔬 A tactical masterclass that silenced Anfield. Thread 👇 #UCL #RealMadrid',
      lensScore: 88,
    },
    {
      id: '3', slug: 'wirtz-to-manchester-city-done-deal',
      cat: 'TRANSFER', hot: true,
      title: 'Wirtz Deal Is Done: How City Beat Every Club in Europe',
      summary: 'The inside story of how Manchester City\'s sporting director Txiki Begiristain convinced Florian Wirtz to choose the Etihad over Real Madrid, Barcelona, and Bayern Munich in a 48-hour sprint that reshaped European football.',
      img: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=800&q=80',
      time: '4h ago', tags: ['Wirtz', 'Man City', 'Transfer'], views: '445K', readTime: '6 min',
      xPost: 'DONE DEAL 🔵 Florian Wirtz to Manchester City confirmed. €120M. The most talented player in Europe is coming to the PL. 🤯 #Wirtz #ManCity',
      lensScore: 95,
    },
    {
      id: '4', slug: 'bellingham-injury-real-madrid-crisis',
      cat: 'INJURY', hot: false,
      title: 'Bellingham Crisis: What Real Madrid Do Without Their Talisman',
      summary: 'Jude Bellingham\'s ankle injury couldn\'t have come at a worse time. With the Champions League quarter-finals looming, we model four tactical scenarios Ancelotti might deploy to fill the void.',
      img: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&q=80',
      time: '6h ago', tags: ['Bellingham', 'Real Madrid', 'Injury'], views: '167K', readTime: '5 min',
      xPost: 'Bellingham OUT 6 weeks 🚑 Real Madrid\'s biggest crisis of the season. Can Ancelotti cope? #Bellingham #RealMadrid',
      lensScore: 82,
    },
    {
      id: '5', slug: 'ultra-culture-europe-fan-groups',
      cat: 'CULTURE', hot: false,
      title: 'The Ultra Experience: Inside Football\'s Most Passionate Cauldrons',
      summary: 'From Dortmund\'s Yellow Wall to Istanbul\'s hell — we embedded with Europe\'s most iconic supporter groups to understand what drives the culture, rituals and raw emotion that makes football the world\'s game.',
      img: 'https://images.unsplash.com/photo-1524190691116-b2f5e29d0d2c?w=800&q=80',
      time: '10h ago', tags: ['Fans', 'Ultras', 'Culture'], views: '78K', readTime: '10 min',
      xPost: 'Spent a week with Europe\'s Ultras 🏟️ What I found will change how you think about football forever. Thread 👇',
      lensScore: 71,
    },
    {
      id: '6', slug: 'guardiola-exclusive-interview-spain',
      cat: 'INTERVIEW', hot: false,
      title: 'Guardiola: \'I Will Manage the Spain National Team Before I Retire\'',
      summary: 'In an intimate 90-minute conversation at City Football Academy, Pep Guardiola reveals his endgame, his admiration for Ancelotti, and why he believes AI will transform coaching within five years.',
      img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      time: '2d ago', tags: ['Guardiola', 'Man City', 'Interview'], views: '298K', readTime: '9 min',
      xPost: 'Guardiola exclusive 🎙️ \'I will manage Spain before I retire.\' His most honest interview yet. Full story linked. #Guardiola',
      lensScore: 91,
    },
  ],
  ar: [
    {
      id: '1', slug: 'هولاند-يحطم-الرقم-القياسي',
      cat: 'عاجل', hot: true,
      title: 'هولاند يحطم الرقم القياسي الأبدي للدوري الإنجليزي',
      summary: 'أعاد إيرلينغ هولاند كتابة تاريخ كرة القدم بتجاوزه رصيد ألان شيرر البالغ 260 هدفاً، عبر هاتريك مذهل أمام وولفرهامبتون.',
      img: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80',
      time: 'منذ 47 د', tags: ['هولاند', 'مان سيتي', 'البريميرليغ'], views: '812 ألف', readTime: '4 د',
      xPost: 'التاريخ يُكتب الآن 🔥 هولاند يحطم رقم شيرر. 261 هدفاً. كائن من كوكب آخر. #هولاند #مان_سيتي',
      lensScore: 99,
    },
    {
      id: '2', slug: 'أنشيلوتي-درس-تكتيكي-أنفيلد',
      cat: 'تحليل', hot: false,
      title: 'كيف دمّر أنشيلوتي ضغط ليفربول بـ4-4-2 في أنفيلد؟',
      summary: 'تحليل تكتيكي دقيق لكيفية إبطال كارلو أنشيلوتي لأشد منظومات الضغط في أوروبا، مستخدماً الاتساع والعمودية لفضح الخط الدفاعي العالي لليفربول.',
      img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
      time: 'منذ ساعتين', tags: ['أنشيلوتي', 'تكتيك', 'الأبطال'], views: '234 ألف', readTime: '8 د',
      xPost: 'تحليل تكتيكي 🔬 كيف أسكت أنشيلوتي أنفيلد؟ خيوط اللعبة مكشوفة 👇 #دوري_الأبطال',
      lensScore: 88,
    },
    {
      id: '3', slug: 'فيرتز-إلى-مانشستر-سيتي',
      cat: 'انتقالات', hot: true,
      title: 'صفقة فيرتز مكتملة: كيف تغلبت سيتي على كل أوروبا؟',
      summary: 'القصة الداخلية لكيفية إقناع تشيكي بيخيريستاين فلوريان فيرتز باختيار الإيتيهاد على حساب ريال مدريد وبرشلونة وبايرن في 48 ساعة.',
      img: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=800&q=80',
      time: 'منذ 4 ساعات', tags: ['فيرتز', 'مان سيتي', 'انتقال'], views: '445 ألف', readTime: '6 د',
      xPost: 'صفقة منجزة 🔵 فيرتز إلى مانشستر سيتي رسمياً. 120 مليون يورو. 🤯 #فيرتز #مان_سيتي',
      lensScore: 95,
    },
    {
      id: '4', slug: 'أزمة-بيلينغهام-ريال-مدريد',
      cat: 'إصابة', hot: false,
      title: 'أزمة بيلينغهام: ماذا يفعل ريال مدريد بدون قلبه النابض؟',
      summary: 'إصابة جود بيلينغهام في الكاحل جاءت في أسوأ توقيت ممكن. مع اقتراب ربع نهائي دوري الأبطال، نصوغ أربعة سيناريوهات تكتيكية لأنشيلوتي.',
      img: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&q=80',
      time: 'منذ 6 ساعات', tags: ['بيلينغهام', 'ريال مدريد', 'إصابة'], views: '167 ألف', readTime: '5 د',
      xPost: 'بيلينغهام غائب 6 أسابيع 🚑 أكبر أزمة لريال مدريد هذا الموسم. #بيلينغهام',
      lensScore: 82,
    },
    {
      id: '5', slug: 'تجربة-الألتراس-أوروبا',
      cat: 'ثقافة', hot: false,
      title: 'تجربة الألتراس: داخل أكثر بوتقات كرة القدم شغفاً',
      summary: 'من الجدار الأصفر في دورتموند إلى جحيم إسطنبول.. انغمسنا مع أيقونيات المشجعين الأوروبيين لنفهم ما الذي يحرّك الثقافة والطقوس.',
      img: 'https://images.unsplash.com/photo-1524190691116-b2f5e29d0d2c?w=800&q=80',
      time: 'منذ 10 ساعات', tags: ['جماهير', 'ألتراس', 'ثقافة'], views: '78 ألف', readTime: '10 د',
      xPost: 'أسبوع مع الألتراس الأوروبيين 🏟️ ما وجدته سيغيّر نظرتك لكرة القدم. Thread 👇',
      lensScore: 71,
    },
    {
      id: '6', slug: 'غوارديولا-مقابلة-حصرية',
      cat: 'مقابلة', hot: false,
      title: 'غوارديولا: سأدرّب إسبانيا قبل أن أعتزل',
      summary: 'في محادثة استغرقت 90 دقيقة في أكاديمية مان سيتي، يكشف بيب غوارديولا عن خطته النهائية وإعجابه بأنشيلوتي.',
      img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      time: 'منذ يومين', tags: ['غوارديولا', 'مان سيتي', 'مقابلة'], views: '298 ألف', readTime: '9 د',
      xPost: 'حوار حصري مع غوارديولا 🎙️ سأدرّب إسبانيا قبل أن أعتزل. #غوارديولا',
      lensScore: 91,
    },
  ],
}

export const LIVE_MATCHES = [
  { id: '1', home: 'Real Madrid', hs: 'RMA', away: 'Liverpool', as: 'LIV', hg: 2, ag: 1, min: 67, status: 'live', league: 'UCL', venue: 'Bernabéu', stats: { poss: [58, 42], shots: [14, 8], corners: [6, 3] } },
  { id: '2', home: 'Man City', hs: 'MCI', away: 'Arsenal', as: 'ARS', hg: 1, ag: 1, min: 45, status: 'live', league: 'PL', venue: 'Etihad', stats: { poss: [54, 46], shots: [11, 9], corners: [4, 5] } },
  { id: '3', home: 'Barcelona', hs: 'BAR', away: 'Atlético', as: 'ATM', hg: 0, ag: 0, min: 18, status: 'live', league: 'LaLiga', venue: 'Montjuïc', stats: { poss: [62, 38], shots: [3, 2], corners: [1, 0] } },
  { id: '4', home: 'Bayern', hs: 'BAY', away: 'Dortmund', as: 'BVB', hg: 3, ag: 2, min: 90, status: 'finished', league: 'BL', venue: 'Allianz Arena', stats: { poss: [50, 50], shots: [18, 14], corners: [8, 6] } },
  { id: '5', home: 'Juventus', hs: 'JUV', away: 'AC Milan', as: 'MIL', hg: null, ag: null, min: null, status: 'upcoming', time: '20:45', league: 'SerieA', venue: 'Allianz Stadium', stats: null },
  { id: '6', home: 'Chelsea', hs: 'CHE', away: 'Tottenham', as: 'TOT', hg: null, ag: null, min: null, status: 'upcoming', time: '17:30', league: 'PL', venue: 'Stamford Bridge', stats: null },
]

export const TRANSFERS = {
  en: [
    { id: '1', player: 'Florian Wirtz', from: 'Bayer Leverkusen', to: 'Man City', fee: '€120M', status: 'confirmed', prob: 100, pos: 'AM', date: 'Mar 2026', source: 'Sky Sports' },
    { id: '2', player: 'Jamal Musiala', from: 'Bayern Munich', to: 'Real Madrid', fee: '€150M', status: 'rumor', prob: 74, pos: 'CAM', date: 'Summer 2026', source: 'Fabrizio Romano' },
    { id: '3', player: 'Pedri', from: 'Barcelona', to: 'Man City', fee: '€80M', status: 'rumor', prob: 38, pos: 'CM', date: 'Summer 2026', source: 'Sport' },
    { id: '4', player: 'Rodri', from: 'Man City', to: 'Barcelona', fee: 'Free', status: 'rumor', prob: 49, pos: 'DM', date: 'Jun 2026', source: 'Mundo Deportivo' },
    { id: '5', player: 'Bukayo Saka', from: 'Arsenal', to: 'Arsenal', fee: 'Renewal', status: 'confirmed', prob: 100, pos: 'RW', date: 'Feb 2026', source: 'Official' },
  ],
  ar: [
    { id: '1', player: 'فلوريان فيرتز', from: 'باير ليفركوزن', to: 'مانشستر سيتي', fee: '120M€', status: 'confirmed', prob: 100, pos: 'وسط هجومي', date: 'مارس 2026', source: 'سكاي سبورتس' },
    { id: '2', player: 'جمال موسيالا', from: 'بايرن ميونخ', to: 'ريال مدريد', fee: '150M€', status: 'rumor', prob: 74, pos: 'وسط هجومي', date: 'صيف 2026', source: 'فابريزيو رومانو' },
    { id: '3', player: 'بيدري', from: 'برشلونة', to: 'مانشستر سيتي', fee: '80M€', status: 'rumor', prob: 38, pos: 'وسط', date: 'صيف 2026', source: 'سبورت' },
    { id: '4', player: 'رودري', from: 'مانشستر سيتي', to: 'برشلونة', fee: 'مجاني', status: 'rumor', prob: 49, pos: 'وسط دفاعي', date: 'يونيو 2026', source: 'موندو ديبورتيبو' },
    { id: '5', player: 'بوكايو ساكا', from: 'أرسنال', to: 'أرسنال', fee: 'تجديد', status: 'confirmed', prob: 100, pos: 'جناح', date: 'فبراير 2026', source: 'رسمي' },
  ],
}

export const LEAGUE_TABLE = {
  en: [
    { pos: 1, club: 'Man City', p: 28, w: 21, d: 4, l: 3, gd: 42, pts: 67 },
    { pos: 2, club: 'Arsenal', p: 28, w: 20, d: 5, l: 3, gd: 39, pts: 65 },
    { pos: 3, club: 'Liverpool', p: 28, w: 19, d: 5, l: 4, gd: 35, pts: 62 },
    { pos: 4, club: 'Chelsea', p: 28, w: 15, d: 6, l: 7, gd: 18, pts: 51 },
    { pos: 5, club: 'Spurs', p: 28, w: 14, d: 5, l: 9, gd: 12, pts: 47 },
  ],
  ar: [
    { pos: 1, club: 'مان سيتي', p: 28, w: 21, d: 4, l: 3, gd: 42, pts: 67 },
    { pos: 2, club: 'أرسنال', p: 28, w: 20, d: 5, l: 3, gd: 39, pts: 65 },
    { pos: 3, club: 'ليفربول', p: 28, w: 19, d: 5, l: 4, gd: 35, pts: 62 },
    { pos: 4, club: 'تشيلسي', p: 28, w: 15, d: 6, l: 7, gd: 18, pts: 51 },
  ],
}

export const FACTS = {
  en: [
    'Cristiano Ronaldo is the only player to score in 5 different World Cups.',
    'Lionel Messi holds 8 Ballon d\'Or awards — more than any other player in history.',
    'Real Madrid have won the Champions League 15 times — more than any other club.',
    'The fastest Premier League goal: Shane Long scored after just 7.69 seconds in 2019.',
    'Pelé scored 1,279 goals across 1,363 career appearances — the most in football history.',
  ],
  ar: [
    'كريستيانو رونالدو الوحيد الذي سجّل في 5 نسخ مختلفة من كأس العالم.',
    'يمتلك ليونيل ميسي 8 جوائز كرة ذهب – أكثر من أي لاعب في التاريخ.',
    'فاز ريال مدريد بدوري أبطال أوروبا 15 مرة – أكثر من أي ناد آخر.',
    'أسرع هدف في الدوري الإنجليزي: شين لونغ سجّل بعد 7.69 ثانية عام 2019.',
    'سجّل بيليه 1279 هدفاً في 1363 مباراة – الأكثر في تاريخ كرة القدم.',
  ],
}

export const CLUBS = {
  en: ['Real Madrid', 'Man City', 'Arsenal', 'Liverpool', 'Barcelona', 'Bayern', 'PSG', 'Juventus', 'Chelsea', 'Dortmund', 'Inter', 'Atletico'],
  ar: ['ريال مدريد', 'مانشستر سيتي', 'أرسنال', 'ليفربول', 'برشلونة', 'بايرن', 'باريس سجم', 'يوفنتوس', 'تشيلسي', 'دورتموند', 'إنتر', 'أتليتيكو'],
}

export const NATIONS = {
  en: ['🏴󠁧󠁢󠁥󠁮󠁧󠁿 England', '🇩🇪 Germany', '🇫🇷 France', '🇪🇸 Spain', '🇮🇹 Italy', '🇵🇹 Portugal', '🇧🇷 Brazil', '🇦🇷 Argentina', '🇸🇦 Saudi Arabia', '🇦🇪 UAE', '🇲🇦 Morocco', '🇪🇬 Egypt'],
  ar: ['🏴󠁧󠁢󠁥󠁮󠁧󠁿 إنجلترا', '🇩🇪 ألمانيا', '🇫🇷 فرنسا', '🇪🇸 إسبانيا', '🇮🇹 إيطاليا', '🇵🇹 البرتغال', '🇧🇷 البرازيل', '🇦🇷 الأرجنتين', '🇸🇦 السعودية', '🇦🇪 الإمارات', '🇲🇦 المغرب', '🇪🇬 مصر'],
}
