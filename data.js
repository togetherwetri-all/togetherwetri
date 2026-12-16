/* ==================================================================
   TogetherWeTri - site content (data.js)
   ------------------------------------------------------------------
   Day-to-day updates only need this file. Press Ctrl+F (Cmd+F on Mac) and
   type a name below to jump to it.

   SITE-WIDE SETTINGS
   - Email addresses, contact form, social media ... SITE
   - Contact form topics ............................ TOPICS
   - Recruitment notice ............................. RECRUIT
   - News categories ................................ POST_CATS

   EACH BRANCH HAS THE SAME THREE LISTS (one per tab on its page)
                    Events            News              Members
   - Japan Branch   JAPAN_EVENTS      JAPAN_POSTS       JAPAN_MEMBERS
   - Korea Branch   KOREA_EVENTS      KOREA_POSTS       KOREA_MEMBERS
   - U.S. Branch    US_EVENTS         US_POSTS          US_MEMBERS
   An empty list shows "coming soon" on the website.

   AEIF PROJECT PAGE
   - Activities with a detail pop-up ................ AEIF_EVENTS
     (the Tokyo program is written once as TOKYO_PROGRAM, in the Korea Branch
      section, and shown both there and on the AEIF page)

   HOW TO WRITE AN EVENT, A NEWS POST OR A MEMBER: search for HOW TO WRITE.

   Rules
   1. Always wrap text in "double quotes". To use " inside text, write \".
   2. Keep every text on ONE line. Never press Enter inside the quotes.
   3. Separate items with a comma ( , ). Each item in a list ends with }, .
   4. Write dates as "2026-11-14" (year-month-day).
      Events whose date has passed move to "Past events" automatically.
   5. en = English, ja = Japanese, ko = Korean.
      If ja or ko is missing, that language version shows the English text.
   6. Upload photos and PDFs to the top level of the repository (next to index.html)
      and write only the file name here, exactly as uploaded (upper/lower case and .jpg/.png count).
   7. The easiest way to add an item is to copy an existing one and edit it.

   If the site goes blank or content disappears after saving, check the commas
   and quotes near the line number shown in the red bar at the top of the page,
   or open data.js -> History on GitHub and restore the previous version.
   ================================================================== */

// ==================================================================
// SITE-WIDE SETTINGS
// ==================================================================

const SITE = {
  // General TogetherWeTri email address.
  // If left empty (""), general questions go to the Japan Branch address below.
  email: "",

  // Japan Branch address (Japan Branch questions, event registration, joining the team, newsletter, etc.)
  japanEmail: "togetherwetri.japan@gmail.com",

  // Korea Branch address
  koreaEmail: "togetherwetri.dosaeif@gmail.com",

  // Formspree form URL (e.g. "https://formspree.io/f/abcdwxyz").
  // When set, the contact form sends messages directly to your inbox.
  // When empty (""), visitors copy their message and send it by email themselves.
  formEndpoint: "https://formspree.io/f/xeaaoovr",

  // Newsletter sign-up URL (e.g. a Google Form). If empty, the site asks people to subscribe by email.
  newsletterSignupUrl: "",

  // Social media links. Only entries with a url are shown (footer and contact page).
  // Leave url as "" or delete the line to hide one. The order here is the display order.
  social: [
    { name: "LinkedIn",  url: "https://www.linkedin.com/company/togetherwetri-ytl/" },
    { name: "Instagram (All)", url: "https://www.instagram.com/togetherwetri_ytl" },
    { name: "Instagram (Japan)", url: "https://www.instagram.com/togetherwetri_japan/" },
    { name: "X",         url: "" },
    { name: "Facebook",  url: "" }
  ]
};

// Choices for "Topic" in the contact form.
// Topics with to: "japan" go to SITE.japanEmail; topics with to: "korea" go to SITE.koreaEmail. Others go to SITE.email.
const TOPICS = [
  { id: "general",     en: "General question",          ja: "一般的なご質問",         ko: "일반 문의" },
  { id: "japan",       en: "Japan Branch",              ja: "日本支部について",       ko: "일본 지부 관련",       to: "japan" },
  { id: "korea",       en: "Korea Branch",              ja: "韓国支部について",       ko: "한국 지부 관련",       to: "korea" },
  { id: "us",          en: "U.S. Branch",               ja: "米国支部について",       ko: "미국 지부 관련" },
  { id: "event",       en: "Event registration",        ja: "イベント参加申し込み",   ko: "행사 참가 신청",       to: "japan" },
  { id: "join",        en: "Joining the team",          ja: "運営メンバーへの応募",   ko: "운영 멤버 지원",       to: "japan" },
  { id: "partnership", en: "Partnership or co-hosting", ja: "連携・共催のご相談",     ko: "협력·공동 개최 제안" },
  { id: "speaker",     en: "Speaking or mentoring",     ja: "登壇・メンター",         ko: "연사·멘토",            to: "japan" },
  { id: "media",       en: "Media",                     ja: "取材",                   ko: "언론 문의" },
  { id: "newsletter",  en: "Newsletter subscription",   ja: "ニュースレター購読",     ko: "뉴스레터 구독",        to: "japan" }
];

// Recruitment notice. While open is true and the deadline has not passed, it is shown
// on Home and at the top of the Japan Branch page, and the "Apply" buttons open formUrl.
// It disappears by itself after the deadline. Set open: false to hide it earlier.
const RECRUIT = {
  open: true,
  deadline: "2026-12-20T23:59:00+09:00",
  formUrl: "https://forms.gle/ESrGfyAmFS3Mzc9u6",
  guidelinesUrl: "https://drive.google.com/file/d/1vHoHmc-tL1V7GGlRJJIp-DfhmASf8wsG/view?usp=sharing",
  title: { en: "Japan Branch is recruiting Core Members for 2027", ja: "日本支部 2027年度 運営メンバー募集" },
  lead: { en: "Join us to plan and run monthly dialogue programs with scholars, politicians and business leaders, and two regional programs a year (2027 candidates: Hiroshima, Okinawa and Sendai).",
          ja: "毎月1回の対話プログラム（学者・政治家・実業家などによる講演企画）と、年2回の地方開催プログラム（2027年候補地：広島・沖縄・仙台）を一緒に企画・運営するメンバーを募集しています。" },
  details: [
    { en: "Term: January 1 – December 31, 2027 (renewable; you can lead a department from your second year)", ja: "活動期間：2027年1月1日〜12月31日（年次更新あり／2年目以降は各部署のリーダーも可能）" },
    { en: "Who can apply: university and graduate students and working professionals (assigned to your preferred department); high school students can join as Support Committee members", ja: "募集対象：大学生・大学院生・社会人（希望部署に配属）、高校生（サポート委員として参画可）" },
    { en: "Selection: application through Google Form and one interview", ja: "選考：Googleフォームからの書類提出＋面談1回" }
  ],
  departments: [
    { name: { en: "Strategy & Planning*", ja: "企画・戦略部*" }, desc: { en: "Planning and running projects; participant satisfaction surveys", ja: "事業計画・企画立案と実行、参加者満足度フィードバック調査の実施" } },
    { name: { en: "Finance & External Affairs*", ja: "財務・渉外部*" }, desc: { en: "Grant applications, corporate sponsorship, budget management and external partnerships", ja: "助成金申請・企業協賛の交渉、予算管理・財務報告、外部パートナーシップの構築" } },
    { name: { en: "Public Relations*", ja: "広報部*" }, desc: { en: "Media relations, social media, and university and grassroots exchange partnerships", ja: "メディア発信・SNS運用、大学協定・民間交流の推進" } },
    { name: { en: "Human Talent & Community", ja: "人財部" }, desc: { en: "Social events and team building; member engagement and community", ja: "親睦会・レクリエーションの企画、メンバーのエンゲージメント向上・コミュニティ運営" } }
  ],
  note: { en: "*Applicants must hold permanent residency or citizenship in Japan, the ROK or the U.S. Human Talent & Community has no nationality or residency requirement.",
          ja: "*日本・大韓民国・米国の永住権または国籍を提示できる方のみ応募可能です。人財部には国籍・永住権等の条件はありません。" }
};

// News categories (the "cat" of a news post) and their colors.
const POST_CATS = {
  newsletter: { en: "Newsletter", ja: "ニュースレター", ko: "뉴스레터", color: "#142F4C" },
  recap: { en: "Event recap", ja: "イベント報告", ko: "행사 보고", color: "#BE3431" },
  explainer: { en: "Explainer", ja: "解説", ko: "해설", color: "#2C538E" },
  story: { en: "Member story", ja: "メンバーの声", ko: "멤버 이야기", color: "#28356A" },
  press: { en: "Press release", ja: "プレスリリース", ko: "보도자료", color: "#BE3431" },
  media: { en: "In the media", ja: "メディア掲載", ko: "언론 보도", color: "#2E5E7E" }
};

// Posts with sample: true are hidden while SHOW_SAMPLE_POSTS is false. Real posts always show.
const SHOW_SAMPLE_POSTS = false;

// ==================================================================
// HOW TO WRITE  (the same for all three branches)
//
// EVENT  (in JAPAN_EVENTS, KOREA_EVENTS or US_EVENTS) - easiest: copy an existing event and edit it.
//   Required: date, title, place, desc, format ("In person", "Online" or "Hybrid").
//   Multi-day event: date: "2026-06-12 ~ 2026-06-13".
//   Optional (shown when the event title is clicked):
//     time: "14:00–17:00 JST"      langs: "EN / JP"
//     participants: { en: "45 participants", ja: "45名が参加" }
//     organizer / cohost / support / sponsor / partners / lead: { en: "...", ja: "..." }   credits
//     schedule: [ { time: "14:00–14:20", en: "...", ja: "..." }, ... ]   program
//               for multi-day events add a heading: { day: { en: "June 12 (Fri)", ja: "6月12日（金）" } }
//     gallery: [ { src: "photo.jpg", en: "caption", ja: "caption" }, ... ]   photos from the day
//     video: "https://youtu.be/..."   (several: ["https://...", "https://..."])
//     poster: "poster.jpg"    report: "report.pdf" (or a Google Drive link)
//     links: [ { en: "Article", url: "https://..." } ]   media coverage / related links
//
// NEWS POST  (in JAPAN_POSTS, KOREA_POSTS or US_POSTS)
//   Copy these lines, paste them right after "const KOREA_POSTS = [" (or JAPAN_POSTS / US_POSTS),
//   remove the // at the start of each line, and replace the text:
//  { date: "2026-12-15", cat: "press",
//    title: { en: "English title", ja: "日本語のタイトル", ko: "한국어 제목" },
//    excerpt: { en: "One or two sentences for the card.", ja: "カードに表示する1〜2文。", ko: "카드에 표시할 한두 문장." },
//    body: { en: ["First paragraph.", "Second paragraph."], ja: ["1段落目。", "2段落目。"], ko: ["첫 번째 문단.", "두 번째 문단."] },
//    image: "news-20261215-1.jpg",
//    photos: ["news-20261215-2.jpg", "news-20261215-3.jpg"],
//    links: [ { en: "Read the full article", ja: "記事を読む", ko: "기사 전문 보기", url: "https://example.com/article" } ] },
//   cat: "press" (press release), "media" (in the media), "recap" (event recap), "newsletter", "explainer" or "story".
//   image = cover photo; photos = more photos inside the post; links = buttons to other pages.
//   Only date, cat and title are required. Delete any line you do not need.
//
// MEMBER  (in JAPAN_MEMBERS, KOREA_MEMBERS or US_MEMBERS) - one line per person:
//  { name: { en: "Name", ja: "氏名", ko: "이름" }, role: { en: "Member", ja: "メンバー", ko: "멤버" }, aff: { en: "University · YTL 2025 Osaka", ja: "大学 · YTL 2025年" }, bio: { en: "One to three sentences.", ja: "1〜3文の紹介。" }, photo: "member-name.jpg" },
//   The photo file must be uploaded with exactly that name. Until it is, the TogetherWeTri logo shows.
// ==================================================================


// ==================================================================
// JAPAN BRANCH   (tabs: Events = JAPAN_EVENTS, News = JAPAN_POSTS, Members = JAPAN_MEMBERS)
// ==================================================================

// Japan Branch events
const JAPAN_EVENTS = [
  { date: "2026-10-10", time: "14:00–17:00 JST", sample: false,
    title: { en: "Japan-U.S.-ROK Youth Dialogue: Innovation & Resilience", ja: "日米韓の次世代がつくるイノベーションとレジリエンス" },
    place: { en: "Sendai (INTILAQ Tohoku Innovation Center)", ja: "仙台（INTILAQ 東北イノベーションセンター）" }, format: "inperson / online", langs: "EN / JA",
    desc: { en: "This event brings together young people from Japan, the United States, and the Republic of Korea in Sendai to explore new forms of cooperation across national and cultural boundaries. Featuring experts and emerging leaders from the three countries, the event focuses on innovation, resilience, and regional revitalization across various fields. It provides an opportunity for participants to engage in dialogue and collectively envision new ways for the next generation to advance trilateral cooperation.", ja: "本イベントは、日本・米国・韓国の若者が仙台に集結し、国や立場の違いを越えて「協力」の新しいかたちを語り合う対話イベントです。様々な分野におけるイノベーション（革新）やレジリエンス（回復力）、地方創生をテーマに、日米韓の有識者や若手リーダーをお招きし、次世代の「協力」のあり方を参加者の皆さまと共に考える機会となっております。" }
   , organizer:{en:"INTILAQ Tohoku Innovation Center, zero to one, Inc.", ja: "INTILAQ東北イノベーションセンター, 株式会社 zero to one" }, support: {en:"Sendai City, United States Embassy, Consulate General of the Republic of Korea in Sendai", ja: "仙台市、在日米国大使館、駐仙台大韓民国総領事館"},
     lead: { en: "Sora Yamasaki (TogetherWeTri Japan Branch)", ja: "山﨑蒼空（TogetherWeTri 日本支部）" }, 
   schedule: [
      { time: "14:00–14:20", en: "Opening and Congratulatory Remarks", ja: "開会・ご挨拶" },
      { time: "14:20–15:30", en: "Part I — Keynote Addresses (Claire Park; Takashi Takekawa)", ja: "第1部 基調講演（Claire Park氏、竹川隆司氏）" },
      { time: "15:40–16:20", en: "Part II — Panel Discussion: Beyond Borders — People, Innovation, and Resilience  (Robert Everman, Shosuke Hasegawa, Taichi Deguchi, Miku Narisawa)", ja: "第2部 パネルディスカッション「Beyond Borders — 人・イノベーション・レジリエンス」（Robert Everman氏, 長谷川翔亮氏, 出口敦智氏, 成澤みく氏)" },
      { time: "16:25–16:55", en: "Part III — Group Discussion: From Here to the World — Turning Ideas into Action", ja: "第3部 グループディスカッション「ここから世界へ — アイデアを行動に」" },
      { time: "16:55–17:00", en: "Closing", ja: "閉会" }
    ],
    gallery: [
      { src: "sendai1010-1.jpg", en: "TogetherWeTri members with speakers and panelists", ja: "登壇者・パネリストとTogetherWeTriメンバー" },
      { src: "sendai1010-2.jpg", en: "Opening remarks (Masahiro Yamaguchi, Executive Vice President, Tohoku University)", ja: "開会のご挨拶（東北大学 理事・副学長 山口昌弘氏）" },
      { src: "sendai1010-3.jpg", en: "Keynote I (Claire Park)", ja: "基調講演I（Claire Park氏）" },
      { src: "sendai1010-4.jpg", en: "Keynote II (Takashi Takekawa)", ja: "基調講演II（竹川隆司氏）" },
      { src: "sendai1010-5.jpg", en: "Panel discussion", ja: "パネルディスカッション" },
      { src: "sendai1010-6.jpg", en: "Group discussion", ja: "グループディスカッション" }
    ],
    photo: "poster-sendai1010.jpg", report: "report-sendai1010.pdf"},
   { date: "2026-06-13", time: "10:00 – 14:00 JST", sample: false,
    title: { en: "U.S.–ROK–Japan Professional x Youth Dialogue"},
    place: { en: "Hosei University Ichigaya Campus, Fujimi Gate G401"}, format: "inperson", langs: "EN",
    desc: { en: "Building on TogetherWeTri’s trilateral youth network and JASC’s student-led U.S.-Japan exchange legacy since 1934, this forum will expand people-to-people dialogue into a practical U.S.–ROK–Japan framework. The program will explore how next-generation leaders and experienced professionals can work together to strengthen public diplomacy, regional cooperation, and a secure and prosperous Indo-Pacific.", ja: "TogetherWeTriが築いてきた日米韓の若者ネットワークと、1934年以来、学生主体の日米交流を続けてきたJASCの伝統を基盤に、本フォーラムでは、人と人との対話を日米韓三か国の実践的な協力の枠組みへと発展させます。" }
   , participants: { en: "133 participants from 7 countries and regions", ja: "参加者133名（7か国・地域）" },
    cohost: { en: "Japan-America Student Conference (JASC), TogetherWeTri", ja: "日米学生会議（JASC）、TogetherWeTri" },
    support: "U.S. Embassy Seoul, The Federation of Korean Students in Japan, Korea Japan English Camp (KJEC), Hosei University",
    lead: { en: "Mayu Kitahara (TogetherWeTri Japan Branch)", ja: "北原真悠（TogetherWeTri 日本支部）" },
    schedule: [
      { en: "Keynote 1 — Ms. Kanako Date (Public Speaker, Youth Empowerment Producer)", ja: "基調講演1 — 伊達佳内子氏（パブリックスピーカー、ユース・エンパワーメント・プロデューサー）" },
      { en: "Keynote 2 — Ambassador Ichiro Fujisaki (President, America-Japan Society)", ja: "基調講演2 — 藤崎一郎 元駐米大使（日米協会会長）" },
      { en: "Keynote 3 — Ambassador Cheol Hee Park (Special Advisor, International House of Japan)", ja: "基調講演3 — 朴喆熙 前駐日韓国大使（国際文化会館 特別顧問）" },
      { en: "Group discussion in small groups", ja: "少人数でのグループディスカッション" },
      { en: "Networking reception", ja: "交流会" }
    ],
    gallery: [
      { src: "tokyo0613-1.jpg", en: "Participants and speakers", ja: "参加者と登壇者" },
      { src: "tokyo0613-2.jpg", en: "Keynote session", ja: "基調講演" },
      { src: "tokyo0613-3.jpg", en: "Keynote session", ja: "基調講演" },
      { src: "tokyo0613-4.jpg", en: "Group discussion", ja: "グループディスカッション" },
      { src: "tokyo0613-5.jpg", en: "Networking reception", ja: "交流会" },
      { src: "tokyo0613-6.jpg", en: "Organizing team", ja: "運営チーム" }
    ],
    photo: "poster-tokyo0613.jpg", report: "report-tokyo0613.pdf"},
    { date: "2026-06-12 ~ 2026-06-13", sample: false,
    title: { en: "Now It is your Turn"}, format: "inperson", langs: "EN",
    desc: { en: "A youth-led U.S.–ROK–Japan initiative building on the 2026 YTL Alumni Workshop in Honolulu to co-create practical counter-speech and media literacy learning tools for high school classrooms. Bringing together YTL and Trilateral Teacher Training (TTT) alumni, the project connects freedom of speech, responsible communication, and journalism with classroom practice and community-based learning.",
           ja: "2026年のホノルルYTL同窓生ワークショップを発展させ、日米韓の若者が協働し、高校で活用できるカウンタースピーチとメディアリテラシーの教材を共創する取り組みです。YTL・日韓合同英語教員養成プログラム(TTT)修了生が連携し、表現の自由や責任あるコミュニケーション、ジャーナリズムへの理解を、授業や地域社会での実践につなげます。" }
   ,support: {en:"U.S. Embassy Seoul, U.S. Embassy Tokyo, Korea Japan English Camp (KJEC), the East-West Center, the Future of Free Speech", ja: "在韓米国大使館, 在日米国大使館, Korea Japan English Camp (KJEC), the East-West Center, the Future of Free Speech"},
     place: { en: "Nikkei Inc. (June 12) / Hosei University, Ichigaya Campus (June 13)", ja: "日本経済新聞社（6/12）・法政大学 市ヶ谷キャンパス（6/13）" },
    lead: { en: "Seoyeong Lee (TogetherWeTri ROK Branch)", ja: "Seoyeong Lee（TogetherWeTri 韓国支部）" },
    schedule: [
      { day: { en: "June 12 (Fri), 2:00–5:00 PM · Nikkei Inc.", ja: "6月12日（金）14:00–17:00・日本経済新聞社" } },
      { en: "Site visit and briefing on generative AI, social media and journalism with Mr. Waichi Sekiguchi (Chairman, MM Research Institute) and Ms. Sachiko Murui (Nikkei Inc.)", ja: "生成AI・SNSとジャーナリズムに関する視察とブリーフィング（MM総研 関口和一会長、日本経済新聞社 Sachiko Murui氏）" },
      { en: "Visit to the NIKKEI MUSEUM", ja: "NIKKEI MUSEUM 見学" },
      { day: { en: "June 13 (Sat), 2:30–6:30 PM · Hosei University, Ichigaya Campus", ja: "6月13日（土）14:30–18:30・法政大学 市ヶ谷キャンパス" } },
      { en: "Keynote — Media & Journalism Perspective (Ms. Haruka Satake, YTL alumna and journalist)", ja: "基調講演：メディアとジャーナリズムの視点（YTL修了生・記者 Haruka Satake氏）" },
      { en: "Keynote — The Future of Free Speech (Dr. Natalie Alkiviadou, online)", ja: "基調講演：The Future of Free Speech（Natalie Alkiviadou博士、オンライン）" },
      { en: "Curriculum Development Co-Creation Workshop (Dr. L.G. Michael Brown, Tokyo International University)", ja: "教材づくり共創ワークショップ（東京国際大学 L.G. Michael Brown博士）" },
      { en: "Group presentations and final synthesis", ja: "グループ発表とまとめ" }
    ],
    gallery: [
      { src: "tokyo0612-1.jpg", en: "Group photo", ja: "集合写真" },
      { src: "tokyo0612-2.jpg", en: "Visit to the NIKKEI MUSEUM (June 12)", ja: "NIKKEI MUSEUM 見学（6/12）" },
      { src: "tokyo0612-3.jpg", en: "Keynote session", ja: "基調講演" },
      { src: "tokyo0612-4.jpg", en: "Co-creation workshop", ja: "共創ワークショップ" },
      { src: "tokyo0612-5.jpg", en: "Lesson planning in groups", ja: "グループでの授業案づくり" },
      { src: "tokyo0612-6.jpg", en: "Certificate of completion", ja: "修了証の授与" }
    ],
    photo: "poster-tokyo0612.jpg", report: "report-tokyo0612.pdf"},
  { date: "2026-03-08", time: "11:00 – 13:00 JST", sample: false,
    title: { en: "Trilateral Sports Diplomacy Dialogue in Tokyo – From Olympic Legacy to Sports Diplomacy"},
    place: { en: "Lakeland University Japan Conference Room (Muskie Hall)"}, format: "inperson", langs: "EN",
    desc: { en: "This session will explore how sports, Olympic legacy, and urban engagement can contribute to public diplomacy and future trilateral collaboration", ja: "本セッションでは、スポーツを通じた人と人とのつながりが、次世代の国際協力や公共外交にどのような可能性をもたらすのかをテーマに、専門家やリーダーとともに議論を行います。" }
   , participants: { en: "40+ participants", ja: "40名以上が参加" },
    video: "https://youtu.be/BWPahOFDPqM",
    gallery: [ { src: "tokyo0308-1.jpg", en: "Group photo", ja: "集合写真" } ],
    photo: "poster-tokyo0308.jpg", report: "report-tokyo0308.pdf"},
  { date: "2026-03-06", time: "14:00–17:00 JST", sample: false,
    title: { en: "YTL U.S.-ROK-Japan Cooperation Dialogue in Tokyo"},
    place: { en: "Lakeland University Japan Conference Room (Muskie Hall) "}, format: "inperson", langs: "EN",
    desc: { en: "This session will explore how strengthening Japan–ROK partnership can further advance U.S.–ROK–Japan collaboration in support of Indo-Pacific stability. Featuring speakers and panelists from diverse academic and professional backgrounds, the dialogue aims to foster thoughtful discussion, cross-border connections, and practical perspectives on youth-driven cooperation.", ja: "本セッションでは、日韓パートナーシップの強化を通じて、インド太平洋地域の安定に向けた日米韓協力をどのように発展させていけるかをテーマに、多様な分野で活躍するスピーカーやパネリストとともに議論を行います。" }
   , participants: { en: "80+ participants (hybrid)", ja: "80名以上が参加（ハイブリッド開催）" },
    video: "https://youtu.be/sIRlnjUECDs",
    gallery: [ { src: "tokyo0306-1.jpg", en: "Group photo", ja: "集合写真" } ],
    photo: "poster-tokyo0306.jpg", report: "report-tokyo0308.pdf"}
];

// Japan Branch news (newest first). Format: see NEWS POST under HOW TO WRITE.
const JAPAN_POSTS = [
  { date: "2026-10-01", cat: "newsletter", sample: true,
    title: { en: "Japan Branch Newsletter, Issue 1", ja: "日本支部ニュースレター 第1号" },
    excerpt: { en: "Our first issue: who we are, what is coming this autumn, and how to get involved.", ja: "創刊号。私たちの紹介、今秋の予定、参加方法をお届けします。" },
    body: { en: ["Welcome to the first newsletter from the TogetherWeTri Japan Branch. Each issue will bring you upcoming events, short recaps and one explainer on trilateral policy.", "This autumn we are hosting a youth dialogue on economic security in Tokyo and an online workshop on semiconductors and AI with peers in Seoul and Washington.", "We are also looking for new team members to help with programs, communications and local projects. If that sounds like you, write to us through the contact page."],
            ja: ["TogetherWeTri日本支部の最初のニュースレターへようこそ。毎号、今後のイベント、活動報告、日米韓の政策解説をお届けします。", "今秋は、東京での経済安全保障をテーマにしたユースダイアローグと、ソウル・ワシントンの仲間と合同で行う半導体・AIのオンラインワークショップを予定しています。", "企画・広報・地域プロジェクトを担う運営メンバーも募集中です。関心のある方は、お問い合わせページからご連絡ください。"] } },
  { date: "2026-09-30", cat: "recap", sample: true,
    title: { en: "Recap: Japan Branch Kickoff Meetup", ja: "報告：日本支部キックオフ交流会" },
    excerpt: { en: "What we heard at our first gathering in Tokyo, and the three priorities we set for the year.", ja: "東京での最初の交流会で出た声と、今年の3つの重点テーマ。" },
    body: { en: ["Our kickoff brought together YTL alumni, students and young professionals in Tokyo for an evening of introductions and planning.", "Participants asked for more events outside Tokyo, more chances to work directly with Korean and American peers, and plain-language explanations of trilateral agreements.", "Those three requests now shape our plans for the year."],
            ja: ["キックオフ交流会には、YTL修了生、学生、若手社会人が東京に集まり、自己紹介と今後の企画について話し合いました。", "参加者からは、東京以外でのイベントを増やしてほしい、韓国・米国の仲間と直接協働する機会がほしい、日米韓の合意を分かりやすく解説してほしい、という声が寄せられました。", "この3つの要望が、今年の活動計画の柱になっています。"] } },
  { date: "2026-08-15", cat: "explainer", sample: true,
    title: { en: "From Camp David to campus: what the 2023 commitments mean for young people", ja: "キャンプ・デービッドからキャンパスへ：2023年の合意は若者にとって何を意味するか" },
    excerpt: { en: "A short guide to the three Camp David documents and where youth fit in.", ja: "キャンプ・デービッドで発表された3つの文書と、若者の関わり方をまとめました。" },
    body: { en: ["At Camp David in August 2023, the leaders of Japan, the United States and Korea released three documents: a joint statement known as the Spirit of Camp David, the Camp David Principles, and a Commitment to Consult.", "Together they set out regular trilateral meetings and cooperation across security, economic security, technology and people-to-people exchange.", "People-to-people ties are where young people come in. Agreements between governments last longer when the people of the three countries know and trust each other."],
            ja: ["2023年8月のキャンプ・デービッドで、日米韓の首脳は3つの文書を発表しました。「キャンプ・デービッドの精神」と呼ばれる共同声明、「キャンプ・デービッド原則」、そして「協議するとのコミットメント」です。", "これらは、定期的な三か国会合の開催と、安全保障、経済安全保障、技術、人的交流にわたる協力を打ち出しています。", "若者が関われるのが、この人的交流の分野です。政府間の合意は、三か国の人々が互いを知り信頼し合うことで、より長く続くものになります。"] } },
  { date: "2026-07-20", cat: "story", sample: true,
    title: { en: "Why I joined: notes from a YTL alum", ja: "参加した理由：YTL修了生の声" },
    excerpt: { en: "A member reflects on what changed after the summit, and why the work has to continue locally.", ja: "サミット後に何が変わったのか、そしてなぜ地域で活動を続けるのか。メンバーが振り返ります。" },
    body: { en: ["Replace this sample with a real member story. A good story covers what the person expected from the YTL Summit, one moment that changed their view, and what they are working on now.", "Keep it to four or five short paragraphs and add a photo if you have one."],
            ja: ["このサンプルを実際のメンバーのストーリーに差し替えてください。YTLサミットに参加する前の期待、考えが変わった瞬間、現在取り組んでいることを書くと伝わりやすくなります。", "4〜5段落程度の短い文章にまとめ、写真があれば添えてください。"] } }
];

// Japan Branch members, in the order shown on the website.
const JAPAN_MEMBERS = [
  { name: { en: "Sora Yamasaki/Sora Shin", ja: "山﨑蒼空", ko: "신소라" }, role: { en: "Japan Branch Co-Lead/Head of External Affairs", ja: "日本支部共同代表／渉外担当" }, aff: { en: "Japan Institute for Health Security · YTL 2025 Osaka", ja: "国立健康危機管理研究機構 · YTL 2025年" }, bio: { en: "Having grown up in both Japan and Korea, Sora joined TogetherWeTri following her participation in the 2025 Osaka YTL Summit and helped establish its Japan branch. She aims to address healthcare and broader societal challenges from an international perspective, fostering collaboration among people with diverse cultural backgrounds and expertise to create lasting impact.", ja: "日韓両国で育った経験と2025年の大阪YTLサミットへの参加をきっかけにTogetherWeTriに加わり、日本支部の立ち上げに携わりました。異なる文化や専門性を持つ人々との連携を通じて、国際的な視点から医療や社会課題の解決に取り組み、持続的なインパクトを生み出すことを目指しています。" }, photo: "member-sora.jpg" },
  { name: { en: "Tamaki Hoshi", ja: "星たまき", ko: "호시 타마키" }, role: { en: "Japan Branch Co-Lead/Head of PR", ja: "日本支部共同代表／広報担当" }, aff: { en: "Kotonoha · YTL 2024 Busan", ja: "言の葉 · YTL 2024年" }, bio: { en: "Having grown up in the U.S., Tamaki developed an interest in Japan that extends beyond its borders, inspiring her to apply to YTL. As a writer and researcher, she hopes to contribute her expertise in history, sociology, and ethnography to explore societal challenges from a cross-cultural perspective. She is passionate about bringing diverse perspectives together and fostering a deeper understanding of Japan and its place in the world.", ja: "アメリカで育ち、国境を越えた視点から日本への理解を深めたいという思いからYTLに応募しました。ライター・リサーチャーとして、歴史学・社会学・民族誌学の専門性を活かし、多様な文化的背景や視点を持つ人々との協働を通じて、日本や社会が抱える課題を多角的に捉え、新たな視点やつながりを生み出すことを目指しています。" }, photo: "member-tamaki.jpg" },
  { name: { en: "Mayu Kitahara", ja: "北原真悠", ko: "키타하라 마유" }, role: { en: "Japan Branch Co-Lead/Head of Strategy and Planning", ja: "日本支部共同代表／戦略・企画担当" }, aff: { en: "Sophia University Graduate Program in Global Studies· YTL 2025 Osaka", ja: "上智大学 · YTL 2025年" }, bio: { en: "Currently pursuing a Master’s in Global Studies at Sophia University, Mayu joined TogetherWeTri after participating in the 2025 Osaka YTL Summit to strengthen youth-led networks across Japan, South Korea, and the United States. Combining a B.A. in Arts and Tourism with her leadership experience as Executive Chair of the 77th Japan-America Student Conference, she works to bridge cultural divides and bring diverse civil society voices into dialogue on pressing social issues.", ja: "" }, photo: "member-mayu.jpg" },
  { name: { en: "Alto Masuda" }, role: { en: "Member", ja: "メンバー", ko: "멤버" }, aff: { en: "", ja: "" }, bio: { en: "", ja: "" }, photo: "member-alto.jpg" },
  { name: { en: "Jungen Ono", ja: "大野 準元" }, role: { en: "Member", ja: "メンバー", ko: "멤버" }, aff: { en: "Keio University, Graduate School of Economics", ja: "慶應義塾大学 経済学研究科" }, bio: { en: "", ja: "" }, photo: "member-jungen.jpg" },
  { name: { en: "Haruka Satake", ja: "佐竹春香" }, role: { en: "Member", ja: "メンバー", ko: "멤버" }, aff: { en: "Nikkei Inc.", ja: "日本経済新聞社" }, bio: { en: "", ja: "" }, photo: "member-haruka.jpg" }
];


// ==================================================================
// KOREA BRANCH   (tabs: Events = KOREA_EVENTS, News = KOREA_POSTS, Members = KOREA_MEMBERS)
// ==================================================================

// Tokyo Trilateral Engagement Program (March 4–8, 2026). Written once here and used in
// KOREA_EVENTS (below) and on the AEIF Project page (AEIF_EVENTS at the bottom).
const TOKYO_PROGRAM =
  { date: "2026-03-04 ~ 2026-03-08", format: "In person", langs: "EN",
    title: { en: "Tokyo Trilateral Engagement Program", ja: "東京トライラテラル・エンゲージメント・プログラム", ko: "도쿄 한미일 교류 프로그램" },
    place: { en: "Tokyo", ja: "東京", ko: "도쿄" },
    desc: { en: "Five days in Tokyo that expanded TogetherWeTri into Japan, building on the roundtables in Gwangju and Busan. Alongside two public dialogues at Lakeland University Japan, the team met embassies, members of the National Diet, student, policy and academic partners, discussing priorities such as supply chain resilience, critical minerals and emerging technology, and laid the groundwork for the Japan Branch.",
            ja: "光州・釜山でのラウンドテーブルに続き、TogetherWeTriの活動を日本へと広げた東京での5日間。レイクランド大学ジャパンでの2つの公開ダイアローグに加え、両国大使館、国会議員、学生団体、政策・学術分野のパートナーと面会し、サプライチェーンの強靭化、重要鉱物、新興技術などの優先分野について意見を交わしながら、日本支部の土台をつくりました。",
            ko: "광주·부산 라운드테이블에 이어 TogetherWeTri의 활동을 일본으로 확장한 도쿄에서의 5일. 레이크랜드대학교 재팬에서 열린 두 차례의 공개 대화와 함께 양국 대사관, 일본 국회의원, 학생 단체, 정책·학계 파트너를 만나 공급망 회복력, 핵심 광물, 신흥 기술 등 우선 분야를 논의하고 일본 지부의 기반을 마련했습니다." },
    participants: { en: "Cooperation Dialogue 80+ · Sports Diplomacy Dialogue 40+ · 7 meetings and exchanges", ja: "協力ダイアローグ80名以上・スポーツ外交ダイアローグ40名以上・面会と交流7件", ko: "협력 대화 80명 이상 · 스포츠 외교 대화 40명 이상 · 면담 및 교류 7건" },
    organizer: { en: "TogetherWeTri", ja: "TogetherWeTri", ko: "TogetherWeTri" },
    schedule: [
      { day: { en: "March 5 (Thu) · Meetings and exchanges", ja: "3月5日（木）面会・交流", ko: "3월 5일 (목) 면담 및 교류" } },
      { en: "Embassy of the Republic of Korea in Japan — Minister Counselor (Public Diplomacy) Lee Jung Ho and Second Secretary Lee Hawon", ja: "駐日大韓民国大使館 — Lee Jung Ho 公使参事官（公共外交）、Lee Hawon 二等書記官", ko: "주일 대한민국 대사관 — Lee Jung Ho 공사참사관(공공외교), Lee Hawon 2등서기관" },
      { en: "U.S. Embassy Tokyo — Public Diplomacy Officer Sarah Belousov and First Secretary Juan Manuel Cammarano (Political Section)", ja: "在日米国大使館 — Sarah Belousov 広報担当官、Juan Manuel Cammarano 一等書記官（政治部）", ko: "주일 미국 대사관 — Sarah Belousov 공공외교관, Juan Manuel Cammarano 1등서기관(정무)" },
      { en: "GR Japan (luncheon meeting)", ja: "GR Japan（昼食会）", ko: "GR Japan (오찬 미팅)" },
      { en: "Temple University Japan, Institute of Contemporary Asian Studies — joint seminar led by Professor Benoit Hardy-Chartrand", ja: "テンプル大学ジャパン 現代アジア研究所 — Benoit Hardy-Chartrand 教授による合同セミナー", ko: "템플대학교 재팬 현대아시아연구소 — Benoit Hardy-Chartrand 교수와의 공동 세미나" },
      { day: { en: "March 6 (Fri)", ja: "3月6日（金）", ko: "3월 6일 (금)" } },
      { en: "Tour of the National Diet and lunch meeting with Representative Koki Ozora", ja: "国会見学と大空幸星 衆議院議員との昼食会", ko: "일본 국회 견학 및 오조라 고키 중의원 의원과의 오찬 미팅" },
      { en: "Public dialogue: YTL U.S.–ROK–Japan Cooperation Dialogue in Tokyo (Lakeland University Japan, hybrid, 80+ participants)", ja: "公開ダイアローグ：YTL U.S.–ROK–Japan Cooperation Dialogue in Tokyo（レイクランド大学ジャパン、ハイブリッド、80名以上）", ko: "공개 대화: YTL U.S.–ROK–Japan Cooperation Dialogue in Tokyo (레이크랜드대학교 재팬, 하이브리드, 80명 이상)" },
      { day: { en: "March 7 (Sat)", ja: "3月7日（土）", ko: "3월 7일 (토)" } },
      { en: "Japan-America Student Conference (JASC)", ja: "日米学生会議（JASC）", ko: "일미학생회의 (JASC)" },
      { en: "Meeting with Professor Yasuyo Sakata (Kanda University of International Studies) and Ms. Misato Nagakawa (Deputy Director, Wake Up Japan) at Hosei University", ja: "Yasuyo Sakata 教授（神田外語大学）、Misato Nagakawa 氏（Wake Up Japan 副代表）との面会（法政大学）", ko: "Yasuyo Sakata 교수(간다외어대학), Misato Nagakawa (Wake Up Japan 부대표)와의 면담 (호세이대학교)" },
      { day: { en: "March 8 (Sun)", ja: "3月8日（日）", ko: "3월 8일 (일)" } },
      { en: "Public dialogue: Trilateral Sports Diplomacy Dialogue in Tokyo (Lakeland University Japan, 40+ participants)", ja: "公開ダイアローグ：Trilateral Sports Diplomacy Dialogue in Tokyo（レイクランド大学ジャパン、40名以上）", ko: "공개 대화: Trilateral Sports Diplomacy Dialogue in Tokyo (레이크랜드대학교 재팬, 40명 이상)" }
    ],
    gallery: [
      { src: "tokyo0306-1.jpg", en: "Cooperation Dialogue (March 6)", ja: "協力ダイアローグ（3月6日）", ko: "협력 대화 (3월 6일)" },
      { src: "tokyo0308-1.jpg", en: "Sports Diplomacy Dialogue (March 8)", ja: "スポーツ外交ダイアローグ（3月8日）", ko: "스포츠 외교 대화 (3월 8일)" },
      { src: "tokyo0304-1.jpg", en: "Embassy of the Republic of Korea in Japan", ja: "駐日大韓民国大使館", ko: "주일 대한민국 대사관" },
      { src: "tokyo0304-2.jpg", en: "Meeting with Representative Koki Ozora", ja: "大空幸星 衆議院議員との面会", ko: "오조라 고키 의원과의 면담" },
      { src: "tokyo0304-3.jpg", en: "Japan-America Student Conference (JASC)", ja: "日米学生会議（JASC）", ko: "일미학생회의 (JASC)" },
      { src: "tokyo0304-4.jpg", en: "GR Japan", ja: "GR Japan", ko: "GR Japan" },
      { src: "tokyo0304-5.jpg", en: "Joint seminar at Temple University Japan", ja: "テンプル大学ジャパンでの合同セミナー", ko: "템플대학교 재팬 공동 세미나" },
      { src: "tokyo0304-6.jpg", en: "Meeting with Professor Sakata and Ms. Nagakawa", ja: "Sakata 教授・Nagakawa 氏との面会", ko: "Sakata 교수·Nagakawa 씨와의 면담" }
    ],
    video: ["https://youtu.be/sIRlnjUECDs", "https://youtu.be/BWPahOFDPqM"],
    report: "report-tokyo0304.pdf" };

// Korea Branch events
const KOREA_EVENTS = [
  { date: "2026-08-12", time: "12:00–15:30 KST", format: "In person", langs: "EN / KO",
    title: { en: "2026 TogetherWeTri Seoul Vision Forum: Youth, AI, and Economic Security in U.S.–ROK–Japan Trilateral Cooperation",
             ja: "2026 TogetherWeTri ソウル・ビジョン・フォーラム：日米韓協力における若者・AI・経済安全保障",
             ko: "2026 TogetherWeTri 서울 비전 포럼: 한미일 협력 속의 청년, AI, 경제안보" },
    place: { en: "American Diplomacy House Seoul", ja: "American Diplomacy House Seoul（ソウル）", ko: "American Diplomacy House Seoul" },
    desc: { en: "A forum on youth, AI and economic security in U.S.–ROK–Japan cooperation. After keynotes from the Ministry of Foreign Affairs of Korea, the Korea Economic Research Institute and the Chey Institute for Advanced Studies, participants ran SWOT analyses of trilateral cooperation, developed ideas on responsible AI, strategic technologies and youth public diplomacy, and closed with a Youth Vision Declaration.",
            ja: "日米韓協力における若者・AI・経済安全保障をテーマにしたフォーラム。韓国外交部、韓国経済研究院（KERI）、崔鍾賢学術院による基調講演の後、参加者が日米韓協力のSWOT分析を行い、責任あるAI、戦略技術、若者による公共外交についてのアイデアをまとめ、最後に「ユース・ビジョン宣言」を発表しました。",
            ko: "한미일 협력 속의 청년, AI, 경제안보를 주제로 한 포럼입니다. 외교부, 한국경제인협회 한국경제연구원(KERI), 최종현학술원의 기조 발표에 이어 참가자들이 한미일 협력에 대한 SWOT 분석을 진행하고, 책임 있는 AI·전략 기술·청년 공공외교에 관한 아이디어를 도출한 뒤 '청년 비전 선언'으로 마무리했습니다." },
    participants: { en: "97 participants", ja: "97名が参加", ko: "97명 참가" },
    organizer: { en: "TogetherWeTri Korea Branch", ja: "TogetherWeTri 韓国支部", ko: "TogetherWeTri 한국 지부" },
    support: { en: "U.S. Embassy Seoul", ja: "在韓米国大使館", ko: "주한미국대사관" },
    schedule: [
      { time: "12:00–13:00", en: "Registration, networking and light refreshments", ja: "受付・ネットワーキング・軽食", ko: "등록, 네트워킹 및 다과" },
      { time: "13:00–13:20", en: "Opening and welcome remarks — host: Seoyeong Lee (TogetherWeTri Co-Founder); opening remarks: Adam Hennings (Acting Director of Public Engagement, U.S. Embassy Seoul)", ja: "開会・歓迎の挨拶 — 司会：Seoyeong Lee（TogetherWeTri 共同創設者）／開会挨拶：Adam Hennings（在韓米国大使館 パブリック・エンゲージメント部長代行）", ko: "개회 및 환영사 — 사회: 이서영 (TogetherWeTri 공동 창립자) / 개회사: Adam Hennings (주한미국대사관 공공참여 담당 국장 대행)" },
      { time: "13:20–14:20", en: "Part 1: U.S.–ROK–Japan Cooperation in the Age of AI and Economic Security — keynotes by Jio Kang (Director, ROK-U.S.-Japan Trilateral Cooperation Team, MOFA Korea), Wonkyu Shin (Research Fellow and Head, Global Economic Research Team, FKI KERI) and DongHo Chung (Program Manager, Chey Institute for Advanced Studies); moderator: Gabi Kim (TogetherWeTri Co-Founder)", ja: "第1部：AIと経済安全保障の時代の日米韓協力 — 基調講演：Jio Kang（韓国外交部 韓米日協力チーム長）、Wonkyu Shin（韓国経済人協会 韓国経済研究院 グローバル経済研究チーム長）、DongHo Chung（崔鍾賢学術院 プログラムマネージャー）／モデレーター：Gabi Kim（TogetherWeTri 共同創設者）", ko: "1부: AI와 경제안보 시대의 한미일 협력 — 기조 발표: Jio Kang (외교부 한미일협력팀장), Wonkyu Shin (한국경제인협회 한국경제연구원 글로벌경제연구팀장), DongHo Chung (최종현학술원 프로그램 매니저) / 모더레이터: 김가빈 (TogetherWeTri 공동 창립자)" },
      { time: "14:20–14:30", en: "Break", ja: "休憩", ko: "휴식" },
      { time: "14:30–15:10", en: "Part 2: Roundtable discussion, youth perspectives and group reports", ja: "第2部：ラウンドテーブル、若者の視点、グループ発表", ko: "2부: 라운드테이블 토론, 청년의 시각 및 그룹 발표" },
      { time: "15:10–15:30", en: "Part 3: Youth Vision Declaration", ja: "第3部：ユース・ビジョン宣言", ko: "3부: 청년 비전 선언" }
    ],
    gallery: [
      { src: "seoul0812-1.jpg", en: "Group photo", ja: "集合写真", ko: "단체 사진" },
      { src: "seoul0812-2.jpg", en: "Opening session", ja: "開会", ko: "개회" },
      { src: "seoul0812-3.jpg", en: "Keynote session", ja: "基調講演", ko: "기조 발표" },
      { src: "seoul0812-4.jpg", en: "Panel discussion moderated by Gabi Kim", ja: "パネルディスカッション（モデレーター：Gabi Kim）", ko: "패널 토론 (모더레이터: 김가빈)" },
      { src: "seoul0812-5.jpg", en: "Youth–expert roundtable", ja: "若者と専門家のラウンドテーブル", ko: "청년–전문가 라운드테이블" },
      { src: "seoul0812-6.jpg", en: "Speakers and organizers", ja: "登壇者と運営メンバー", ko: "연사 및 운영진" }
    ],
    poster: "poster-seoul0812.jpg", report: "report-seoul0812.pdf" },

  TOKYO_PROGRAM,

  { date: "2025-12-19 ~ 2025-12-20", format: "In person", langs: "EN / KO",
    title: { en: "YTL Regional Cooperation Roundtable in Busan", ja: "YTL地域協力ラウンドテーブル in 釜山", ko: "YTL 지역 협력 라운드테이블 in 부산" },
    place: { en: "Busan American Corner, Pukyong National University", ja: "釜山アメリカン・コーナー（国立釜慶大学校）", ko: "부산 아메리칸 코너 (국립부경대학교)" },
    desc: { en: "Exploring U.S.–ROK–Japan cooperation in the global maritime city of Busan. Next-generation leaders, policy experts and local university students discussed maritime security, emerging technologies and value-based alliances through expert lectures, interactive roundtables and a policy proposal session.",
            ja: "海洋都市・釜山で日米韓協力を考えるワークショップ。次世代リーダー、政策専門家、地元の大学生が、専門家の講演、参加型ラウンドテーブル、政策提言セッションを通じて、海洋安全保障、新興技術、価値観に基づく同盟について議論しました。",
            ko: "글로벌 해양도시 부산에서 한미일 협력을 모색한 워크숍입니다. 차세대 리더, 정책 전문가, 지역 대학생들이 전문가 강연, 참여형 라운드테이블, 정책 제안 세션을 통해 해양 안보, 신기술, 가치 기반 동맹에 대해 논의했습니다." },
    participants: { en: "42 participants · about 120 online engagements", ja: "42名が参加・オンラインで約120件の反響", ko: "42명 참가 · 온라인 반응 약 120건" },
    organizer: { en: "TogetherWeTri Korea Branch", ja: "TogetherWeTri 韓国支部", ko: "TogetherWeTri 한국 지부" },
    partners: { en: "Busan American Corner, Pusan National University, Pukyong National University, Korea Maritime and Ocean University, U.S. Consulate in Busan", ja: "釜山アメリカン・コーナー、釜山大学校、釜慶大学校、韓国海洋大学校、在釜山米国領事館", ko: "부산 아메리칸 코너, 부산대학교, 부경대학교, 한국해양대학교, 주부산 미국영사관" },
    schedule: [
      { day: { en: "December 19 (Fri) · Workshop, 14:00–16:00", ja: "12月19日（金）ワークショップ 14:00–16:00", ko: "12월 19일 (금) 워크숍 14:00–16:00" } },
      { time: "", en: "Opening — Gabi Kim (moderator)", ja: "開会 — Gabi Kim（司会）", ko: "개회 — Gabi Kim (사회)" },
      { time: "", en: "Why the Sea Matters: Trilateral Maritime Security Cooperation — Jinwan Park", ja: "なぜ海が重要か：日米韓の海洋安全保障協力 — Jinwan Park", ko: "왜 바다가 중요한가: 한미일 해양안보 협력 — Jinwan Park" },
      { time: "", en: "Korea's SSN Debate and the East Asian AUKUS — SeungHwan Kim", ja: "韓国の原子力潜水艦論争と「東アジア版AUKUS」 — SeungHwan Kim", ko: "한국의 핵추진잠수함 논쟁과 동아시아판 AUKUS — SeungHwan Kim" },
      { time: "", en: "Understanding consensus of democratic value for advanced trilateral relations — JoongEon An", ja: "日米韓関係の深化に向けた民主主義的価値の共通理解 — JoongEon An", ko: "한미일 관계 발전을 위한 민주주의 가치의 공감대 — JoongEon An" },
      { time: "", en: "Panel and roundtable with local students — Ji-Yun Park, Seoyeong Lee, Seungbeom Ryan Son, Daehan Lee, Joseph Sejin Kim", ja: "パネル・地元学生とのラウンドテーブル — Ji-Yun Park、Seoyeong Lee、Seungbeom Ryan Son、Daehan Lee、Joseph Sejin Kim", ko: "패널 토론 및 지역 학생 라운드테이블 — Ji-Yun Park, Seoyeong Lee, Seungbeom Ryan Son, Daehan Lee, Joseph Sejin Kim" },
      { day: { en: "December 20 (Sat)", ja: "12月20日（土）", ko: "12월 20일 (토)" } },
      { time: "", en: "Closed-door meeting with Consul Dewey Moore, U.S. Consulate in Busan", ja: "在釜山米国領事館 デューイ・ムーア領事との非公開ミーティング", ko: "주부산 미국영사관 듀이 무어 영사와의 비공개 미팅" },
      { time: "", en: "Policy proposal meeting", ja: "政策提言ミーティング", ko: "정책 제안 미팅" }
    ],
    gallery: [
      { src: "busan1219-1.jpg", en: "Group photo", ja: "集合写真", ko: "단체 사진" },
      { src: "busan1219-2.jpg", en: "Gabi Kim (moderator)", ja: "Gabi Kim（司会）", ko: "Gabi Kim (사회)" },
      { src: "busan1219-3.jpg", en: "Jinwan Park", ja: "Jinwan Park", ko: "Jinwan Park" },
      { src: "busan1219-4.jpg", en: "Panel: Daehan Lee and Joseph Sejin Kim", ja: "パネル：Daehan Lee、Joseph Sejin Kim", ko: "패널: Daehan Lee, Joseph Sejin Kim" },
      { src: "busan1219-5.jpg", en: "Roundtable with local university students", ja: "地元の大学生とのラウンドテーブル", ko: "지역 대학생과의 라운드테이블" },
      { src: "busan1219-6.jpg", en: "Meeting with Consul Dewey Moore", ja: "デューイ・ムーア領事とのミーティング", ko: "듀이 무어 영사와의 미팅" }
    ],
    video: "https://drive.google.com/file/d/1yHC5_UxoXDRwLEDXUXRKrssu14qtksHz/view?usp=drive_link",
    links: [
      { en: "BeFM “Busan Worldwide” (Jan 16, 2026)", ja: "BeFM「Busan Worldwide」（2026年1月16日）", ko: "BeFM ‘Busan Worldwide’ (2026년 1월 16일)", url: "https://www.youtube.com/live/aPqa5k5ALpE" },
      { en: "BeFM “Morning Wave in Busan” (Dec 18, 2025)", ja: "BeFM「Morning Wave in Busan」（2025年12月18日）", ko: "BeFM ‘Morning Wave in Busan’ (2025년 12월 18일)", url: "https://www.youtube.com/live/CTQ5f2fELKA" },
      { en: "Pukyong National University Press", ja: "釜慶大学校 学内新聞", ko: "부경대신문", url: "https://press.pknu.ac.kr/news/articleView.html?idxno=789" }
    ],
    poster: "poster-busan1219.jpg", report: "report-busan1219.pdf" },

  { date: "2025-11-15 ~ 2025-11-16", format: "In person", langs: "EN / KO",
    title: { en: "YTL Regional Cooperation Roundtable in Gwangju", ja: "YTL地域協力ラウンドテーブル in 光州", ko: "YTL 지역 협력 라운드테이블 in 광주" },
    place: { en: "Gwangju American Corner", ja: "光州アメリカン・コーナー", ko: "광주 아메리칸 코너" },
    desc: { en: "The first TogetherWeTri convening. YTL alumni and Gwangju-based young people examined how locally anchored engagement can reinforce U.S.–ROK–Japan cooperation, and proposed ideas ranging from a Gwangju–San Antonio–Sendai youth congress to cooperation on energy storage, AI and drones.",
            ja: "TogetherWeTri最初のワークショップ。YTL修了生と光州の若者が、地域に根ざした取り組みが日米韓協力をどう支えられるかを議論し、光州・サンアントニオ・仙台の三都市ユース会議から、エネルギー貯蔵・AI・ドローン分野での協力まで、さまざまな提案をまとめました。",
            ko: "TogetherWeTri의 첫 워크숍입니다. YTL 수료생과 광주 지역 청년들이 지역에 뿌리내린 참여가 한미일 협력을 어떻게 뒷받침할 수 있는지 논의하고, 광주–샌안토니오–센다이 청년 회의부터 에너지 저장장치·AI·드론 분야 협력까지 다양한 제안을 도출했습니다." },
    organizer: { en: "TogetherWeTri Korea Branch", ja: "TogetherWeTri 韓国支部", ko: "TogetherWeTri 한국 지부" },
    partners: { en: "Gwangju American Corner", ja: "光州アメリカン・コーナー", ko: "광주 아메리칸 코너" },
    schedule: [
      { day: { en: "Day 1", ja: "1日目", ko: "1일 차" } },
      { time: "", en: "Opening — Seungbeom Ryan Son (moderator)", ja: "開会 — Seungbeom Ryan Son（司会）", ko: "개회 — Seungbeom Ryan Son (사회)" },
      { time: "", en: "YTL alumni presentations — Jaewon Kim, Soren Israel Dickson, Hyoseo Nam, Byungjoon You, SeungHwan Kim, Gabi Kim", ja: "YTL修了生による発表 — Jaewon Kim、Soren Israel Dickson、Hyoseo Nam、Byungjoon You、SeungHwan Kim、Gabi Kim", ko: "YTL 수료생 발표 — Jaewon Kim, Soren Israel Dickson, Hyoseo Nam, Byungjoon You, SeungHwan Kim, Gabi Kim" },
      { time: "", en: "Roundtable with local participants", ja: "地元参加者とのラウンドテーブル", ko: "지역 참가자와의 라운드테이블" },
      { day: { en: "Day 2", ja: "2日目", ko: "2일 차" } },
      { time: "", en: "Policy proposal session", ja: "政策提言セッション", ko: "정책 제안 세션" },
      { time: "", en: "Cultural visit to the Asia Culture Center (ACC)", ja: "国立アジア文化殿堂（ACC）見学", ko: "국립아시아문화전당(ACC) 문화 탐방" }
    ],
    gallery: [
      { src: "gwangju1115-1.jpg", en: "Group photo", ja: "集合写真", ko: "단체 사진" },
      { src: "gwangju1115-2.jpg", en: "Opening", ja: "開会", ko: "개회" },
      { src: "gwangju1115-3.jpg", en: "Soren Israel Dickson", ja: "Soren Israel Dickson", ko: "Soren Israel Dickson" },
      { src: "gwangju1115-4.jpg", en: "Group photo", ja: "集合写真", ko: "단체 사진" },
      { src: "gwangju1115-5.jpg", en: "Policy proposal meeting", ja: "政策提言ミーティング", ko: "정책 제안 미팅" },
      { src: "gwangju1115-6.jpg", en: "Policy proposal meeting", ja: "政策提言ミーティング", ko: "정책 제안 미팅" }
    ],
    video: "https://youtu.be/43I2Fiacp_0",
    poster: "poster-gwangju1115.jpg", report: "report-gwangju1115.pdf" }
];

// Korea Branch news (newest first). Format: see NEWS POST under HOW TO WRITE.
const KOREA_POSTS = [
  { date: "2026-12-09", cat: "press",
    title: { en: "Students Propose New Ways for the Republic of Korea, the United States, and Japan to Work Together" },
    excerpt: { en: "TogetherWeTri joined undergraduate finalists in Seoul for the inaugural “Design the Next Trilateral Initiative” competition, where students proposed new areas for cooperation in 2027." },
    body: { en: [
      "TogetherWeTri joined undergraduate finalists in Seoul on Dec. 9, 2026, for the inaugural “Design the Next Trilateral Initiative” competition.",
      "Hosted by the Republic of Korea’s Ministry of Foreign Affairs, the competition invited Korean, U.S., and Japanese undergraduates studying in the Republic of Korea to propose new areas for cooperation in 2027. Representatives from the U.S. and Japanese embassies in Seoul also attended the final round."
    ] },
    image: "kr-news-20261209-1.jpg",
    photos: ["kr-news-20261209-2.jpeg", "kr-news-20261209-3.jpeg", "kr-news-20261209-4.jpeg", "kr-news-20261209-5.jpeg"],
    links: [
      { en: "Download the report (PDF)", url: "kr-news-20261209-report.pdf" },
      { en: "Read the press release (in Korean)", url: "https://www.asiatoday.co.kr/kn/view.php?key=20261210010004217" },
      { en: "Read the press release (in Korean)", url: "https://metrotimes.co.kr/View.aspx?No=4354001" }
    ] },
];

// Korea Branch members, in the order shown on the website.
const KOREA_MEMBERS = [
  { name: { en: "Gabin Kim", ja: "Gabin Kim", ko: "김가빈" }, role: { en: "Co-founder · Outreach Lead", ja: "共同創設者・アウトリーチ担当" }, aff: { en: "Korea International Cooperation Agency (KOICA) · YTL 2024", ja: "韓国国際協力団（KOICA） · YTL 2024年", ko: "한국국제협력단(KOICA) · YTL 2024" }, bio: { en: "", ja: "", ko: "" }, photo: "member-gabin.jpg" },
  { name: { en: "Seungbeom Ryan Son", ja: "Seungbeom Ryan Son", ko: "손승범" }, role: { en: "Co-founder · Project Operations Lead", ja: "共同創設者・プロジェクト運営リード" }, aff: { en: "Seoul National University · YTL 2024", ja: "ソウル大学校 · YTL 2024年", ko: "서울대학교 · YTL 2024" }, bio: { en: "Following his experience at the 2024 Busan YTL Summit, Ryan co-founded TogetherWeTri to turn the connections formed through YTL into lasting collaboration among emerging leaders from the ROK, Japan, and the U.S. His interests span international cooperation, international law, and energy policy, with a particular focus on economic security and trilateral cooperation."}, photo: "member-ryan.jpg" },
  { name: { en: "Seoyeong Lee", ja: "Seoyeong Lee", ko: "이서영" }, role: { en: "Co-founder · National Project Lead", ja: "共同創設者・全国プロジェクトリード" }, aff: { en: "UN Tourism / Yonsei University · YTL 2024", ja: "UN Tourism / Yonsei University · YTL 2024年" }, bio: { en: "Seoyeong Lee is the Co-founder and Overall Lead of TogetherWeTri, a U.S. Department of State-funded youth-led public diplomacy initiative advancing trilateral cooperation among the Republic of Korea, the United States, and Japan. She participated in the 2024 Young Trilateral Leaders (YTL) Summit in Busan and the 2026 YTL Alumni Workshop in Honolulu. She currently works at UN Tourism Headquarters in Madrid, contributing to the International Year of Sustainable and Resilient Tourism 2027. With a background in tourism development and international cooperation, she is pursuing a master's degree in International Relations at Yonsei University. She is passionate about advancing sustainable peace, intercultural dialogue, and youth-led international cooperation." }, photo: "member-seoyeong.JPG" },
  { name: { en: "Jaewon Kim", ja: "Jaewon Kim" }, role: { en: "Board Member", ja: "理事", ko: "이사" }, aff: { en: "Hankuk University of Foreign Studies · YTL 2025", ja: "韓国外国語大学校 · YTL 2025年", ko: "한국외국어대학교 · YTL 2025" }, bio: { en: "Jaewon Kim attended the 2025 YTL Summit in Osaka as a Korean delegate. He then joined TogetherWeTri with the goal of building peace in Northeast Asia and strengthening solidarity among democracies. He is a researcher with an MA in political science and international relations, focusing on strategies in great power competition, such as hedging and wedge strategies." }, photo: "member-jaewon.png" },
  { name: {en: "Nayeon Lim"}, role: {en: "Member", ja: "メンバー", ko: "멤버"}, aff: {en: "The Federation of Korean Industries · YTL 2026 Honolulu", ja: "韓国経済人協会 · YTL 2026年", ko: "한국경제인협회 · YTL 2026"}, bio: {en: "Having participated in the 2026 Honolulu YTL Summit, Nayeon joined TogetherWeTri to continue fostering cross-cultural dialogue and collaboration among young leaders. Working in business policy and regulatory reform, she is particularly interested in emerging technologies, international cooperation, and addressing global challenges through diverse perspectives and collective action."}, photo: "member-nayeon.png" },
  { name: {en: "Byungjoon (Eric) Yoo"}, role: {en: "Member", ja: "メンバー", ko: "멤버"}, aff: {en: "University of Oxford · YTL 2025 Osaka", ja: "オックスフォード大学 · YTL 2025年", ko: "옥스퍼드대학교 · YTL 2025"}, bio: {en: "Born in the United States and raised in Korea, Eric joined TogetherWeTri after his participation in the 2025 Osaka YTL Summit. His interest in comparative and international education resonated with WeTri's emphasis on trilateral dialogue; thus, he aims to foster productive dialogue on digital educational transformation and educational cooperation."}, photo: "member-eric.png" },
  { name: {en: "Dongkeun Lee"}, role: {en: "Member", ja: "メンバー", ko: "멤버"}, aff: {en: "Keio University · YTL 2025 Osaka", ja: "慶応義塾大学 · YTL 2025年", ko: "게이오 대학교 · YTL 2025"}, bio: {en: "As an international relations academic specialising in maritime security, Dongkeun joined TogetherWeTri after participating in the 2025 Osaka YTL Summit as the ROK delegate. Dongkeun aims to enhance understanding of the maritime security environment and the dynamics behind cooperation between the US, the ROK, and Japan. Dongkeun holds a PhD in International, Political and Strategic Studies from the Australian National University and is currently working as a Japan Society for the Promotion of Science (JSPS) Postdoctoral Research Fellow at Keio University."}, photo: "member-dongkeun.jpeg" },
  { name: {en: "Jenny Kim", ko: "Eunhyang Kim"}, role: {en: "Member", ja: "メンバー", ko: "멤버"}, aff: {en: "Liberty University · YTL 2024 Busan"}, bio: {en: "Jenny Kim is passionate about building cross-cultural connections and fostering communities that inspire meaningful change. Through the U.S.-ROK-Japan Young Trilateral Leadership (YTL) Summit in Busan and YSALI, she has connected with diverse communities and exchanged perspectives on shared challenges. She hopes to continue strengthening people-to-people ties and supporting initiatives like TWT that turn connections into positive, lasting impact."}, photo: "member-jenny.png" }
];


// ==================================================================
// U.S. BRANCH   (tabs: Events = US_EVENTS, News = US_POSTS, Members = US_MEMBERS)
// ==================================================================

// U.S. Branch events
const US_EVENTS = [
   { date: "2026-04-15", time: "5:00–6:15 PM EDT", format: "In person", langs: "EN",
    title: { en: "Sustaining Trilateralism: People-to-People Diplomacy and the Future of US-ROK-Japan Relations",
             ja: "Sustaining Trilateralism：人と人の外交と日米韓関係の未来",
             ko: "Sustaining Trilateralism: 인적 교류 외교와 한미일 관계의 미래" },
    place: { en: "Room 703, The Fletcher School, Tufts University"},
    desc: { en: "This dialogue brings together TogetherWeTri, Fletcher Asia Forum, Fletcher Korea Working Group, Northeastern University's Indo-Pacific Minilateral Cooperation Lab, and Harvard Kennedy School (Japan & Korea Caucus), convening practitioners and emerging voices to explore how trust, social ties, and youth engagement can contribute to the long-term sustainability of trilateral cooperation.",
            ja: "TogetherWeTri、Fletcher Asia Forum、Fletcher Korea Working Group、ノースイースタン大学 Indo-Pacific Minilateral Cooperation Lab、ハーバード・ケネディスクール（Japan & Korea Caucus）が共催するダイアローグ。実務家と次世代の担い手が集まり、信頼や社会的なつながり、若者の参画が、日米韓協力の長期的な持続にどう貢献できるかを考えます。",
            ko: "TogetherWeTri, Fletcher Asia Forum, Fletcher Korea Working Group, 노스이스턴대학교 Indo-Pacific Minilateral Cooperation Lab, 하버드 케네디스쿨(Japan & Korea Caucus)이 함께하는 대화 행사입니다. 실무자와 차세대 리더들이 모여 신뢰, 사회적 유대, 청년 참여가 한미일 협력의 장기적 지속에 어떻게 기여할 수 있는지 논의합니다." },
    cohost: { en: "TogetherWeTri, Fletcher Asia Forum, Fletcher Korea Working Group, Northeastern University Indo-Pacific Minilateral Cooperation Lab, Harvard Kennedy School Japan Caucus and Korea Caucus",
              ja: "TogetherWeTri、Fletcher Asia Forum、Fletcher Korea Working Group、ノースイースタン大学 Indo-Pacific Minilateral Cooperation Lab、ハーバード・ケネディスクール Japan Caucus・Korea Caucus",
              ko: "TogetherWeTri, Fletcher Asia Forum, Fletcher Korea Working Group, 노스이스턴대학교 Indo-Pacific Minilateral Cooperation Lab, 하버드 케네디스쿨 Japan Caucus·Korea Caucus" },
    schedule: [
      { day: { en: "April 15 (Wed), 5:00–6:15 PM · Panel discussion", ja: "4月15日（水）17:00–18:15・パネルディスカッション", ko: "4월 15일 (수) 17:00–18:15 · 패널 토론" } },
      { en: "Moderator — Deborah Jeong (Co-Founder, Fletcher Asia Forum at Tufts University)", ja: "モデレーター — Deborah Jeong（タフツ大学 Fletcher Asia Forum 共同創設者）", ko: "모더레이터 — Deborah Jeong (터프츠대학교 Fletcher Asia Forum 공동 창립자)" },
      { en: "Panelist — Byeongkyu Jun (Co-Chair, The Korea Caucus at Harvard Kennedy School)", ja: "パネリスト — Byeongkyu Jun（ハーバード・ケネディスクール Korea Caucus 共同代表）", ko: "패널 — Byeongkyu Jun (하버드 케네디스쿨 Korea Caucus 공동 대표)" },
      { en: "Panelist — Keita Menjo (Diplomatic Attaché, Consulate-General of Japan in Boston; Harvard University)", ja: "パネリスト — Keita Menjo（在ボストン日本国総領事館 外交官補／ハーバード大学）", ko: "패널 — Keita Menjo (주보스턴 일본 총영사관 외교관보 / 하버드대학교)" },
      { en: "Panelist — Matthew F. Fleming (Project Lead, The Indo-Pacific Minilateral Cooperation Lab at Northeastern University)", ja: "パネリスト — Matthew F. Fleming（ノースイースタン大学 Indo-Pacific Minilateral Cooperation Lab プロジェクトリード）", ko: "패널 — Matthew F. Fleming (노스이스턴대학교 Indo-Pacific Minilateral Cooperation Lab 프로젝트 리드)" }
    ],
    poster: "poster-boston0415.jpg" }
   
];

// U.S. Branch news (newest first). Format: see NEWS POST under HOW TO WRITE.
const US_POSTS = [
];

// U.S. Branch members, in the order shown on the website.
const US_MEMBERS = [
  // Lines starting with // are hidden. To show one, remove the // at its start.
  // { name: { en: "Matthew F. Fleming"}, role: { en: "ROLE", ja: "役職" }, aff: { en: "Affiliation · YTL 2024 Busan", ja: "所属 · YTL 2024年" }, bio: { en: "One or two sentences about this person's focus and why they joined.", ja: "専門分野や参加のきっかけを1〜2文で紹介します。" }, photo: "" },
  // { name: { en: "Deborah Jeong" }, role: { en: "ROLE", ja: "役職" }, aff: { en: "Affiliation · YTL 2024 Busan", ja: "所属 · YTL 2024年" }, bio: { en: "One or two sentences about this person's focus and why they joined.", ja: "専門分野や参加のきっかけを1〜2文で紹介します。" }, photo: "" },
  { name: {en: "Jeremy Hicks"}, role: {en: "Member", ja: "メンバー", ko: "멤버"}, aff: {en: "Oklahoma State University, M.S. Global Studies · YTL 2024 Busan", ja: "オクラホマ州立大学（グローバル・スタディーズ修士） · YTL 2024年"}, bio: {en: "Jeremy officially entered the U.S.-ROK-Japan trilateral community by participating in the 2024 Busan YTL Summit. There, he collaborated with TWT's founding members, who later extended an invitation for him to establish TWT's U.S. Branch. Jeremy's goal is to help strengthen and advance U.S.-ROK-Japan relations into one of the world's strongest partnerships, with the long-term vision of evolving the trilateral relationship into a formal alliance.", ja: "2024年の釜山YTLサミットへの参加を機に、日米韓のコミュニティに本格的に加わりました。サミットでTWTの創設メンバーと協働したことがきっかけとなり、のちにTWT米国支部の立ち上げを任されました。日米韓関係を世界で最も強固なパートナーシップの一つへと発展させ、長期的には正式な同盟へと進化させることを目指しています。"}, photo: "member-jeremy.jpg" }
];


// ==================================================================
// AEIF PROJECT PAGE
// ==================================================================

// Activities that open a detail pop-up on the "AEIF Project" page (same format as events).
const AEIF_EVENTS = [TOKYO_PROGRAM];
