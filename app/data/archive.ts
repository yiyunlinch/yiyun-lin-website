// Archive 的全部内容都在这里。
// 加新作品：在 items 里加一条；有了图片就放进 public/photo/，再写进 media。
// media 为空时，网站会显示灰色占位框。

export type CategoryKey = 'stories' | 'productions' | 'interactions' | 'experiences'

export interface Media {
  // site = 嵌入一个网站：电脑上可以直接在页面里浏览，手机上显示 preview 视频
  // youtube = src 写 YouTube 视频的 ID（网址 watch?v= 后面那串）
  // spotify = src 写 Spotify 节目的 ID（网址 episode/ 后面那串），播放器里带封面图
  // pdf = 书页：电脑上显示 poster（两页并排的大图，跟着屏幕宽度变），手机上 pages 一页一页上下排；点了打开 src 的 PDF
  type: 'image' | 'video' | 'site' | 'youtube' | 'spotify' | 'pdf'
  src: string
  alt?: string
  preview?: string // site 用：一段网站滚动的录屏，也当首页封面
  poster?: string // 视频加载前显示的图
  href?: string // 图片可以点：点了在新窗口打开这个网址
  start?: number // youtube 用：从第几秒开始播放
  caption?: string // 显示在画框下面的小字
  pages?: string[] // pdf 用：每一页单独的图，手机上上下排
}

export interface ArchiveItem {
  slug: string // 网址里的名字：/archive/<slug>
  number: string // 素材编号 02–15
  category: CategoryKey
  label: string // Archive 格子下面的小字
  title: string
  year?: string // 显示在标题后面：TITLE, 2025, SWITZERLAND（地点按年份自动加）
  place?: string // 地点不按年份时单独写；写 '' 就不显示地点
  titleZh?: string // 中文标题，显示在英文标题下面
  works?: { title: string, titleZh?: string, year?: string, place?: string }[] // 一个项目里有好几部作品时，代替大标题一行一行列出来
  meta?: string // 例如 "Film Production · Shanghai · 2019"
  role?: string // 例如 "Producer"
  text?: string // 简短介绍
  textZh?: string // 中文介绍，显示在英文介绍下面
  cover?: string // 首页封面图；不写就用 media 里的第一个
  coverVideo?: string // 动态封面（静音循环播放），这时 cover 当加载前显示的图
  media: Media[]
  mediaRight?: Media[] // 有的话：左边 media（照片，4:3），右边这个（视频，16:9），同样高
  leftRatio?: number // 左边画框的宽高比，默认 4 / 3；海报用 2 / 3（海报会填满画框，上下边和视频对齐）
  links?: { label: string, href: string }[]
  linksFirst?: boolean // true = 链接放在介绍文字上面
  parts?: Part[] // 有的话：页面上从上往下排这几段（链接都在介绍上面），代替上面的 text / media
}

// 一个作品页里上下排好几段，每段有自己的标题、介绍、链接和视频
export interface Part {
  title: string
  year?: string
  place?: string
  text?: string
  credit?: { label: string, href: string }
  media: Media[]
  captionCenter?: boolean // 小字放在图片正下方居中（竖的图片用）
  row?: boolean // true = 图片从左到右排开，一样高（不用左右切换的窗口）
  compact?: boolean // 横排图片紧贴，说明宽度收窄
  links?: { label: string, href: string }[]
}

// tagline：大类名字后面的小字
export const categories: { key: CategoryKey, title: string, tagline: string }[] = [
  { key: 'productions', title: 'PRODUCTIONS', tagline: 'I produce.' },
  { key: 'stories', title: 'STORIES', tagline: 'I tell.' },
  { key: 'interactions', title: 'INTERACTIONS', tagline: 'I design.' },
  { key: 'experiences', title: 'EXPERIENCES', tagline: 'I enjoy.' },
]

export const items: ArchiveItem[] = [
  // ---------- STORIES ----------
  {
    slug: 'shanghai-film',
    number: '02',
    category: 'productions',
    label: 'Feature Film Line Producer', // 格子下面的小字写身份
    title: 'MAGIC 7 · MRS MILLS · CAFFÈ', // 浏览器标签页上的名字；页面上显示下面的 works
    works: [
      { title: 'MAGIC 7', year: '2023', place: '' },
      { title: 'MRS MILLS', year: '2018', place: '' },
      { title: 'CAFFÈ', year: '2016', place: '' },
      { title: 'ENTER THE WARRIORS GATE', year: '2016', place: '' },
      { title: 'VOYAGE EN CHINE', year: '2015', place: '' },
    ],
    role: 'China Line Producer',
    cover: '/photo/02shanghai.jpg',
    // 海报顺序和上面的片名一样
    media: [
      { type: 'image', src: '/photo/posters/magic7.jpg', alt: 'Magic 7 poster' },
      { type: 'image', src: '/photo/posters/mrs-mills.jpg', alt: 'Mrs Mills poster' },
      { type: 'image', src: '/photo/posters/caffe.jpg', alt: 'Caffè poster' },
      { type: 'image', src: '/photo/posters/warriors-gate.jpg', alt: 'Enter the Warriors Gate poster' },
      { type: 'image', src: '/photo/posters/voyage-en-chine.jpg', alt: 'Voyage en Chine poster' },
    ],
    leftRatio: 2 / 3,
    mediaRight: [{ type: 'video', src: '/photo/02-making-of.mp4', poster: '/photo/02shanghai.jpg', alt: 'Making-of in Shanghai', caption: 'Mrs Mills — behind the scenes' }],
  },
  {
    slug: 'video-journalism',
    number: '06',
    category: 'stories',
    label: 'Video Journalist',
    title: 'MEINIG ZELLT · CAMP ON THE ROAD TO GHULJA · ONE YEAR POST-GOOGLE', // 浏览器标签页上的名字
    role: 'Video Journalist',
    cover: '/photo/06camp-ghulja-poster.jpg',
    coverVideo: '/photo/06camp-ghulja.mp4', // Jan 的动画，视频 6:39–7:01，盖掉了字幕
    media: [],
    parts: [
      {
        title: 'MEINIG ZELLT',
        year: '2025',
        text: 'Glarus is currently the only canton in Switzerland with a Landsgemeinde where voters can put forward proposals directly.',
        media: [{ type: 'youtube', src: 'WNhWY8ijwR8', alt: 'Meinig zellt' }],
        links: [{ label: 'www.digezz.ch/meinig-zellt', href: 'https://www.digezz.ch/meinig-zellt/' }],
      },
      {
        title: 'CAMP ON THE ROAD TO GHULJA',
        year: '2025',
        place: 'NETHERLANDS', // 在阿姆斯特丹 Jan 的工作室采访
        text: 'An interview with artist Jan Rothuizen about Camp on the Road to Ghulja, an investigation that mapped a detention camp in Xinjiang without ever setting foot in China.',
        media: [{ type: 'youtube', src: 'PzBxUmOqhi4', alt: 'Jan Interview: Camp on the road to Ghulja' }],
        links: [{ label: 'www.digezz.ch/jan-rothuizen-interview', href: 'https://www.digezz.ch/jan-rothuizen-interview-camp-on-the-road-to-ghulja-mongolkure/' }],
      },
      {
        title: 'ONE YEAR POST-GOOGLE: THE PEOPLE BEHIND THE HEADLINES',
        year: '2025',
        text: 'What happened to our friends in Zurich who were laid off from Google in early 2024? A small glimpse into the everyday lives of the tech community in Zurich.',
        media: [{ type: 'youtube', src: 'o9XIO8pXwz8', alt: 'One Year Post-Google' }],
        links: [{ label: 'www.digezz.ch/one-year-post-google', href: 'https://www.digezz.ch/one-year-post-google-the-people-behind-the-headlines/' }],
      },
    ],
  },
  {
    slug: 'one-founder-one-venture',
    number: '08',
    category: 'stories',
    label: 'Social Media Series Creator',
    title: 'ONE FOUNDER, ONE VENTURE – STORIES IN SWITZERLAND',
    titleZh: '一人一公司：瑞士创业故事',
    year: '2026',
    place: '', // 标题里已经有 STORIES IN SWITZERLAND
    role: 'Social Media Series Creator',
    text: 'One Founder, One Venture – Stories in Switzerland is a social media project bringing together in-depth interviews, shorts and storytelling about solo entrepreneurs, independent professionals and one-person businesses in Switzerland.',
    textZh: '《一人一公司：瑞士创业故事》是一个社交媒体项目，汇集了关于瑞士自由职业者、独立专业人士和一人公司的深度访谈、短视频与故事内容。',
    cover: '/photo/08one-founder.jpg',
    // YouTube 频道页面的截图，点了打开频道
    media: [{ type: 'image', src: '/photo/08youtube-channel.jpg', alt: 'YouTube channel: Stories in Switzerland', href: 'https://www.youtube.com/channel/UC8zfK7OKufZ3JLtwS_z9LZA' }],
    leftRatio: 16 / 9, // 截图是 16:9，和右边视频一样大
    mediaRight: [{ type: 'youtube', src: '6_ikG1D640U', alt: 'One Founder, One Venture' }],
    links: [{ label: 'www.digezz.ch/one-founder-one-venture', href: 'https://www.digezz.ch/one-founder-one-venture-stories-in-switzerland/' }],
    linksFirst: true,
  },
  {
    slug: 'youban',
    number: '20',
    category: 'stories',
    label: 'Prompt Whisperer & Animator',
    title: 'YOUBAN 游伴', // 中英文在同一行
    year: '2026',
    place: 'IN THE CLOUD', // 不是真实地点：AI 动画"住"在网络里
    role: 'Prompt Whisperer & Animator',
    text: 'A fundraising video for a Chinese startup.',
    textZh: '为一家中国初创企业制作的融资视频。',
    cover: '/photo/20youban-poster.jpg',
    coverVideo: '/photo/20youban.mp4', // 动态封面：视频 0:40–1:02（小熊进博物馆那段），静音循环
    media: [{ type: 'youtube', src: 'zdR0xJkstDw', alt: 'Youban' }],
  },

  // ---------- INTERACTIONS ----------
  {
    slug: 'gesture-gallery',
    number: '22',
    category: 'interactions',
    label: 'Interaction Designer',
    title: 'GESTURE GALLERY',
    year: '2026',
    role: 'Interaction Designer',
    cover: '/photo/22gesture-gallery-poster.jpg',
    coverVideo: '/photo/22gesture-gallery.mp4', // 动态封面：屏幕录像去掉前后 10 秒和顶部黑边，静音循环
    media: [],
    parts: [
      {
        title: 'GESTURE GALLERY',
        year: '2026',
        text: 'An interactive art gallery inside a real picture frame. Paintings by my beloved grandfather Lin Qin.',
        media: [{ type: 'video', src: '/photo/22gesture-gallery.mp4', poster: '/photo/22gesture-gallery-poster.jpg', alt: 'Gesture Gallery' }],
      },
      {
        title: 'MAKING OF',
        text: 'Hand tracking with MediaPipe, built in TouchDesigner.',
        media: [{ type: 'video', src: '/photo/22gesture-gallery-making.mp4', poster: '/photo/22gesture-gallery-making-poster.jpg', alt: 'Making of Gesture Gallery' }],
      },
    ],
  },
  {
    slug: 'story-website',
    number: '03',
    category: 'interactions',
    label: 'Designer & Developer',
    title: 'SCROLLYTELLING WEBSITE',
    year: '2025',
    role: 'Designer & Developer',
    text: 'An interactive website that brings together illustration, photography and animation to tell the story of the changes right outside my front door.',
    media: [{
      type: 'site',
      src: 'https://story.yiyun.me/',
      preview: '/photo/03story-scroll.mp4',
      poster: '/photo/03story-poster.jpg',
      alt: 'Scrolling through story.yiyun.me',
    }],
    links: [{ label: 'Open story.yiyun.me', href: 'https://story.yiyun.me/' }],
  },
  {
    slug: 'zahnihero',
    number: '16', // 原来的 03，往后移了
    category: 'interactions',
    label: 'Physical Computing Designer',
    title: 'MAXIBOX · ZAHNIHERO', // 浏览器标签页上的名字；页面上显示下面的 parts
    role: 'Physical Computing Designer',
    cover: '/photo/03computer.jpg',
    media: [],
    // Maxibox 原来是单独一格（09），现在放进这页第一段
    parts: [
      {
        title: 'MAXIBOX',
        year: '2026',
        text: 'Maxibox is a screen-free AI voice box for children aged 2 to 10. Kids hold a button and ask a question; the box answers out loud. Parents choose the language, age and answer style.',
        media: [],
        links: [{ label: 'maxibox.onrender.com', href: 'https://maxibox.onrender.com' }],
      },
      {
        title: 'ZAHNIHERO',
        year: '2025',
        text: 'ZahniHero is an interactive toothbrushing assistant designed specifically for children, to motivate them to brush their teeth for up to 3 minutes. All components were tested, but the final prototype was never fully assembled.',
        media: [{ type: 'image', src: '/photo/16zahnihero.jpg', alt: 'ZahniHero prototype' }], // GitHub README 第一张图
        links: [{ label: 'github.com/yiyunlinch/zahnihero', href: 'https://github.com/yiyunlinch/zahnihero' }],
      },
    ],
  },

  // ---------- OBJECTS ----------
  {
    slug: 'yoga',
    number: '13',
    category: 'experiences',
    label: 'Yogi, TTC 500 Certified Teacher',
    title: 'YOGA JOURNEY',
    year: '2018 – NOW',
    place: 'FROM INDIA',
    role: 'Yogi, TTC 500 Certified Teacher',
    text: 'Every few years I return to India to practise. I am deeply drawn to its spiritual culture, and I have always known it is my second home.\nIn 2027 I will go back to my guru, Dr. Ashutosh, to study again.',
    cover: '/photo/yoga/yoga3.jpg',
    media: [
      { type: 'image', src: '/photo/yoga/yoga1.jpg', alt: 'With my guru' },
      { type: 'image', src: '/photo/yoga/yoga3.jpg', alt: 'Morning practice' },
      { type: 'image', src: '/photo/yoga/yoga5.jpg', alt: 'Candle ceremony' },
      { type: 'image', src: '/photo/yoga/yoga9.jpg', alt: 'Cooking in the ashram kitchen' },
      { type: 'image', src: '/photo/yoga/yoga7.jpg', alt: 'Street food in India' },
      { type: 'image', src: '/photo/yoga/yoga8.jpg', alt: 'Amber Fort, Jaipur' },
      { type: 'image', src: '/photo/yoga/yoga10.jpg', alt: 'Langurs' },
      { type: 'image', src: '/photo/yoga/yoga4.jpg', alt: 'Tree pose in the mountains' },
      { type: 'image', src: '/photo/yoga/yoga11.jpg', alt: 'Practice at home' },
    ],
    mediaRight: [{ type: 'video', src: '/photo/yoga/yoga-video.mp4', poster: '/photo/yoga/yoga-video-poster.jpg', alt: 'Headstand by the lake' }],
    links: [{ label: 'inteyoga.org/teacher', href: 'https://inteyoga.org/teacher/' }],
  },

  // ---------- EXPLORATIONS ----------
  {
    slug: 'exploration',
    number: '05',
    category: 'productions',
    label: 'Contemporary Theatre Performer, Workshop Leader',
    title: 'MEAT I · MEAT II · CLEANSING', // 浏览器标签页上的名字；页面上显示下面的 works
    works: [
      { title: 'MEAT I', titleZh: '《肉I》', year: '2017' },
      { title: 'MEAT II: NIAOLYMPICS PART 2', titleZh: '《肉II》“白日夜话：被子下面”', year: '2018' },
      { title: 'CLEANSING: NIAONIAO MORNING CALL', titleZh: '《清洁》“嬲嬲早会”', year: '2018' },
    ],
    role: 'Contemporary Theatre Performer, Workshop Leader',
    cover: '/photo/05explore.jpg',
    media: [
      { type: 'image', src: '/photo/performer/t1.jpg', alt: 'Leading a morning workshop' },
      { type: 'image', src: '/photo/performer/t3.jpg', alt: 'Workshop on the theatre floor' },
    ],
    mediaRight: [{ type: 'youtube', src: 'Efs4PtVbWjc', start: 4, alt: 'MEAT / CLEANSING' }],
  },
  {
    slug: 'dance-festival',
    number: '18',
    category: 'productions',
    label: 'Dance Festival Curator',
    title: 'SHANGHAI FRINGE FESTIVAL\nDANS STORM FESTIVAL', // \n = 换行
    year: '2010 – 2014',
    place: 'CHINA',
    role: 'Dance Festival Curator',
    text: 'Sixteen years ago, I organised avant-garde dance festivals in China. Today, I bring my daughter along to find the artists I once worked with, and we dance together.',
    cover: '/photo/theater/maxidance-poster.jpg',
    coverVideo: '/photo/theater/maxidance-cover.mp4', // 视频 1:07–1:17，女儿看大家跳舞
    // 左边照片：当年的艺术节 → 现在带女儿
    media: [
      { type: 'image', src: '/photo/theater/festival1.jpg', alt: 'At the festival' },
      { type: 'image', src: '/photo/theater/festival4.jpg', alt: 'Performance at the festival' },
      { type: 'image', src: '/photo/theater/festival2.jpg', alt: 'Performers on stage' },
      { type: 'image', src: '/photo/theater/festival5.jpg', alt: 'My daughter watching the dancers' },
      { type: 'image', src: '/photo/theater/festival3.jpg', alt: 'My daughter with the artists' },
    ],
    leftRatio: 16 / 9,
    mediaRight: [{ type: 'video', src: '/photo/theater/maxidance.mp4', poster: '/photo/theater/maxidance-poster.jpg', alt: 'Dancing with my daughter' }],
  },
  {
    slug: 'snow-camp',
    number: '17',
    category: 'experiences',
    label: 'Snow Cave Digger, Sleeper & Camera',
    title: '-10°C NIGHTS',
    year: '2019 – 2020', // 跨年那一晚
    role: 'Snow Cave Digger, Sleeper & Camera',
    text: 'For our first two New Year’s Eves after moving to Switzerland, we dug snow caves with friends, slept in an igloo and ran naked through the snow.',
    cover: '/photo/snowcamp/snowcamp3.jpg',
    media: [
      { type: 'image', src: '/photo/snowcamp/snowcamp1.jpg', alt: 'Igloo lit up at night' },
      { type: 'image', src: '/photo/snowcamp/snowcamp2.jpg', alt: 'Cooking in the snow cave' },
      { type: 'image', src: '/photo/snowcamp/snowcamp3.jpg', alt: 'Carrying gear up the mountain' },
      { type: 'image', src: '/photo/snowcamp/snowcamp4.jpg', alt: 'Campfire in the snow' },
      { type: 'image', src: '/photo/snowcamp/snowcamp6.jpg', alt: 'Sleeping inside the snow cave' },
      { type: 'image', src: '/photo/snowcamp/snowcamp7.jpg', alt: 'Inside the snow cave' },
      { type: 'image', src: '/photo/snowcamp/snowcamp8.jpg', alt: 'Digging the snow cave' },
      { type: 'image', src: '/photo/snowcamp/snowcamp9.jpg', alt: 'Dinner in the snow cave' },
      { type: 'image', src: '/photo/snowcamp/snowcamp99.jpg', alt: 'Digging in the snow' },
    ],
    mediaRight: [{ type: 'youtube', src: 'oZ3RcSFZL90', alt: 'Snow Camping New Year 2020' }],
  },
  {
    slug: 'seen-by-others',
    number: '21',
    category: 'experiences',
    label: 'Seen by Others',
    title: 'SEEN BY OTHERS',
    role: 'Seen by Others',
    cover: '/photo/experience/linqin-cover.jpg',
    media: [],
    parts: [
      {
        title: 'WEDDING PHOTOS',
        text: 'After seven years of marriage',
        credit: { label: 'Photos by Linher', href: 'https://www.linherwedding.com/' },
        row: true,
        media: Array.from({ length: 63 }, (_, index) => ({
          type: 'image' as const,
          src: `/photo/wedding/wedding-${String(index + 1).padStart(2, '0')}.webp`,
          alt: `Wedding photo ${index + 1}`,
        })),
      },
      {
        title: 'PORTRAIT',
        place: '',
        row: true,
        compact: true,
        media: [
          { type: 'image', src: '/photo/experience/antoni-santin.jpg', alt: 'Oil portrait of Yiyun Lin standing between stacks of books, by Antoni Santin', caption: 'Portrait of me, 229 × 117 cm, oil on canvas by Antoni Santin, 2013' },
          { type: 'image', src: '/photo/experience/no-bra.jpg', alt: 'Photo of Yiyun Lin for No Bra Day', caption: 'Photographed for No Bra Day, Breast Cancer Awareness Month, 2013' },
          { type: 'image', src: '/photo/experience/linqin.jpg', alt: 'Painting of Lin Qin and Yiyun Lin by Lin Qin', caption: 'My grandfather Lin Qin painted the two of us. Exhibition “Shoujing Danqing · Lin Qin”, 2014\n我的爷爷林禽画的他和我。展览《守静丹青·林禽》，2014' },
        ],
      },
      {
        title: 'ROOTS & ROUTES',
        year: '2025',
        place: '',
        links: [{ label: 'www.digezz.ch/roots-routes-staffel-02', href: 'https://www.digezz.ch/roots-routes-staffel-02/' }],
        text: 'Interviewed by Fabienne for a podcast.',
        media: [{ type: 'spotify', src: '3rLJEGMtVW1SZBVyYDXhpE', alt: 'staffel02: yiyun' }],
      },
    ],
  },
  {
    slug: 'book-print',
    number: '11',
    category: 'experiences',
    label: 'Writer & Illustrator',
    title: 'WORDS & DRAWINGS', // 浏览器标签页上的名字；页面上显示下面的 parts
    role: 'Writer & Illustrator',
    cover: '/photo/writing/yellow-crane-cover.jpg', // 我画的仙鹤，左右补了白边成 16:9，翅膀不会被裁掉
    media: [],
    parts: [
      {
        title: 'DER GELBE KRANICH KEHRT NICHT WIEDER', // 《黄鹤一去不复返》，WORTart Booklet 2023 第 38–39 页
        year: '2023',
        text: 'My grandfather was a traditional Chinese painter. For as long as I can remember, he lived a very regular life: painting and reading, every day. This is my memory of him.\nPublished in the WORTart Booklet 2023, FHGR.',
        // FHGR 的 booklet 网址每年换成新的一期，所以把 2023 年这两页存在自己网站上（点书页打开）
        media: [{
          type: 'pdf',
          src: '/photo/writing/wortart-2023-yiyun-lin.pdf',
          poster: '/photo/writing/wortart-2023-spread.jpg',
          pages: ['/photo/writing/wortart-2023-left.jpg', '/photo/writing/wortart-2023-right.jpg'],
          alt: 'WORTart Booklet 2023, pages 38–39: Der gelbe Kranich kehrt nicht wieder, by Yiyun Lin',
        }],
      },
      {
        title: 'HAND-DRAWN',
        row: true,
        media: [
          { type: 'image', src: '/photo/doodler/wall.jpg', alt: 'Painting of a woman with long flowing hair on a bedroom wall' },
          { type: 'image', src: '/photo/doodler/map-wall.jpg', alt: 'Hand-drawn map of Shanghai streets and friends on a wall' },
          { type: 'image', src: '/photo/doodler/rotterdam-sketchbook.jpg', alt: 'Holding up a sketchbook mind map in Rotterdam' },
          { type: 'image', src: '/photo/doodler/ink-pen.jpg', alt: 'Drawing with a dip pen and ink in a folded book' },
        ],
      },
    ],
  },
]

// 滚动动画用的四张图：每个大类的第一个作品
export const firstFrames = categories.map(c => items.find(i => i.category === c.key)!)

// 地点跟着年份：2019 年以前在中国，之后在瑞士；item 写了 place 就用 place
export function placeOf(year?: string, place?: string) {
  if (place !== undefined) return place
  if (!year) return ''
  return Number(year) < 2019 ? 'CHINA' : 'SWITZERLAND'
}

export function itemsIn(category: CategoryKey) {
  return items.filter(i => i.category === category)
}
