// 小说数据集 —— 模拟起点中文网仙侠类型10部热门小说
export interface NovelData {
  id: number;
  title: string;
  author: string;
  genre: string;
  wordCount: number; // 万字
  favorites: number; // 收藏数（万）
  recommendations: number; // 推荐票（万）
  monthlyTickets: number; // 月票（万）
  rating: number; // 评分
  status: '连载中' | '已完结';
  reviews: ReviewData[];
}

export interface ReviewData {
  id: number;
  username: string;
  content: string;
  rating: number; // 1-5
  date: string;
}

export const novels: NovelData[] = [
  {
    id: 1,
    title: '凡人修仙传',
    author: '忘语',
    genre: '仙侠',
    wordCount: 745,
    favorites: 386,
    recommendations: 892,
    monthlyTickets: 12.5,
    rating: 9.2,
    status: '已完结',
    reviews: [
      { id: 1, username: '书虫老李', content: '经典之作，修仙文的标杆，韩立的人物刻画非常精彩，值得反复阅读', rating: 5, date: '2024-03-15' },
      { id: 2, username: '夜雨听风', content: '前期节奏慢但后期非常精彩，世界观宏大，修仙体系完整', rating: 4, date: '2024-03-10' },
      { id: 3, username: '仙路漫漫', content: '经典就是经典，虽然有些拖沓但整体质量很高', rating: 4, date: '2024-02-28' },
      { id: 4, username: '批判眼光', content: '中间有些水文，整体还算不错，但被过誉了', rating: 3, date: '2024-02-20' },
      { id: 5, username: '新人书友', content: '太长了，看到一半弃了，节奏太慢', rating: 2, date: '2024-01-15' },
    ],
  },
  {
    id: 2,
    title: '遮天',
    author: '辰东',
    genre: '仙侠',
    wordCount: 568,
    favorites: 325,
    recommendations: 756,
    monthlyTickets: 10.8,
    rating: 9.0,
    status: '已完结',
    reviews: [
      { id: 1, username: '热血少年', content: '热血沸腾！大帝之战太震撼了，九龙拉棺的开局绝了', rating: 5, date: '2024-03-12' },
      { id: 2, username: '老书虫', content: '辰东巅峰之作，场面宏大，人物鲜明', rating: 5, date: '2024-03-08' },
      { id: 3, username: '理性读者', content: '故事精彩但后期有些崩坏，战力体系混乱', rating: 3, date: '2024-02-25' },
      { id: 4, username: '佛系看书', content: '经典玄幻，但是太长了有点拖', rating: 4, date: '2024-02-18' },
      { id: 5, username: '毒舌评论', content: '套路重复，每个副本都是打脸装逼，审美疲劳', rating: 2, date: '2024-01-10' },
    ],
  },
  {
    id: 3,
    title: '完美世界',
    author: '辰东',
    genre: '仙侠',
    wordCount: 502,
    favorites: 298,
    recommendations: 698,
    monthlyTickets: 9.6,
    rating: 8.8,
    status: '已完结',
    reviews: [
      { id: 1, username: '辰东粉丝', content: '荒的一生太悲壮了，独断万古令人感动', rating: 5, date: '2024-03-14' },
      { id: 2, username: '文学青年', content: '人物命运感很强，但情节有些俗套', rating: 3, date: '2024-03-05' },
      { id: 3, username: '快乐读书', content: '前半部分非常好，后面有些赶', rating: 4, date: '2024-02-22' },
      { id: 4, username: '毒点雷达', content: '独断万古那一段简直神作，但日常剧情太水', rating: 4, date: '2024-02-15' },
      { id: 5, username: '弃书大王', content: '看到一千章弃了，剧情套路化严重', rating: 2, date: '2024-01-08' },
    ],
  },
  {
    id: 4,
    title: '仙逆',
    author: '耳根',
    genre: '仙侠',
    wordCount: 435,
    favorites: 267,
    recommendations: 623,
    monthlyTickets: 8.9,
    rating: 8.6,
    status: '已完结',
    reviews: [
      { id: 1, username: '耳根铁粉', content: '王林的逆仙之路太震撼，情感描写细腻', rating: 5, date: '2024-03-11' },
      { id: 2, username: '淡然看书', content: '意境很美，但节奏偏慢，需要耐心', rating: 4, date: '2024-03-02' },
      { id: 3, username: '速食读者', content: '太拖沓了，很多地方觉得凑字数', rating: 2, date: '2024-02-20' },
      { id: 4, username: '修仙达人', content: '经典修仙文，逆天改命的主题很燃', rating: 5, date: '2024-02-12' },
      { id: 5, username: '中立视角', content: '整体不错，但跟耳根其他作品比稍逊色', rating: 3, date: '2024-01-20' },
    ],
  },
  {
    id: 5,
    title: '一念永恒',
    author: '耳根',
    genre: '仙侠',
    wordCount: 396,
    favorites: 245,
    recommendations: 567,
    monthlyTickets: 7.8,
    rating: 8.4,
    status: '已完结',
    reviews: [
      { id: 1, username: '搞笑达人', content: '白小纯太搞笑了，笑到肚子疼，耳根难得的轻松风格', rating: 5, date: '2024-03-13' },
      { id: 2, username: '严肃读者', content: '搞笑有余深度不足，后期煽情有点生硬', rating: 3, date: '2024-03-06' },
      { id: 3, username: '日常读者', content: '白小纯的人物塑造很好，笑中带泪', rating: 4, date: '2024-02-28' },
      { id: 4, username: '追求深度', content: '太注重搞笑忽略了剧情逻辑，有些情节无脑', rating: 2, date: '2024-02-15' },
      { id: 5, username: '普通书友', content: '轻松愉快的一本书，值得推荐', rating: 4, date: '2024-01-25' },
    ],
  },
  {
    id: 6,
    title: '我欲封天',
    author: '耳根',
    genre: '仙侠',
    wordCount: 486,
    favorites: 278,
    recommendations: 645,
    monthlyTickets: 9.2,
    rating: 8.7,
    status: '已完结',
    reviews: [
      { id: 1, username: '孟浩粉丝', content: '我欲封天，天不欲我，经典台词！人物有血有肉', rating: 5, date: '2024-03-09' },
      { id: 2, username: '老粉', content: '耳根风格巅峰，比仙逆更成熟', rating: 5, date: '2024-03-01' },
      { id: 3, username: '挑刺王', content: '前面好后面烂尾，结局太匆忙', rating: 2, date: '2024-02-22' },
      { id: 4, username: '客观评价', content: '故事不错但有些地方重复，修仙过程描写太多了', rating: 3, date: '2024-02-14' },
      { id: 5, username: '书荒中人', content: '耳根出品必属精品，强烈推荐', rating: 5, date: '2024-01-18' },
    ],
  },
  {
    id: 7,
    title: '牧神记',
    author: '宅猪',
    genre: '仙侠',
    wordCount: 510,
    favorites: 312,
    recommendations: 712,
    monthlyTickets: 9.8,
    rating: 8.9,
    status: '已完结',
    reviews: [
      { id: 1, username: '深度书友', content: '思想深度在网文中少见，对人性和社会的思考令人印象深刻', rating: 5, date: '2024-03-14' },
      { id: 2, username: '哲学青年', content: '宅猪最有深度的一本，世界观设定新颖', rating: 5, date: '2024-03-07' },
      { id: 3, username: '休闲看书', content: '太深奥了，看得累，不符合轻松阅读的需求', rating: 2, date: '2024-02-25' },
      { id: 4, username: '理智分析', content: '设定和思想很好，但叙事节奏有时不够流畅', rating: 4, date: '2024-02-18' },
      { id: 5, username: '大众读者', content: '有些地方不太容易理解，但整体是一部优秀的作品', rating: 4, date: '2024-01-12' },
    ],
  },
  {
    id: 8,
    title: '圣墟',
    author: '辰东',
    genre: '仙侠',
    wordCount: 582,
    favorites: 256,
    recommendations: 534,
    monthlyTickets: 7.2,
    rating: 7.8,
    status: '已完结',
    reviews: [
      { id: 1, username: '辰东老粉', content: '遮天三部曲终章，情怀满分', rating: 4, date: '2024-03-10' },
      { id: 2, username: '失望读者', content: '比起前两部差太多了，烂尾了', rating: 1, date: '2024-03-03' },
      { id: 3, username: '强迫症', content: '为了三部曲硬着头皮看完，失望', rating: 2, date: '2024-02-23' },
      { id: 4, username: '宽容读者', content: '虽然有不足但作为系列结局还行', rating: 3, date: '2024-02-16' },
      { id: 5, username: '入坑新人', content: '没看过前两部感觉一般，套路比较老', rating: 3, date: '2024-01-22' },
    ],
  },
  {
    id: 9,
    title: '修真聊天群',
    author: '圣骑士的传说',
    genre: '仙侠',
    wordCount: 812,
    favorites: 345,
    recommendations: 789,
    monthlyTickets: 11.2,
    rating: 8.5,
    status: '已完结',
    reviews: [
      { id: 1, username: '搞笑爱好者', content: '超级好笑！修仙和现代生活的结合太有创意了', rating: 5, date: '2024-03-12' },
      { id: 2, username: '创意满分', content: '设定新颖，聊天群这个点子绝了，给满分', rating: 5, date: '2024-03-04' },
      { id: 3, username: '长度恐惧', content: '太长了吧，八百万字，看到后面完全审美疲劳', rating: 2, date: '2024-02-24' },
      { id: 4, username: '日常水友', content: '轻松有趣，适合消磨时间，推荐', rating: 4, date: '2024-02-17' },
      { id: 5, username: '严苛评委', content: '搞笑可以但深度不够，后期注水严重', rating: 3, date: '2024-01-14' },
    ],
  },
  {
    id: 10,
    title: '大道争锋',
    author: '误道者',
    genre: '仙侠',
    wordCount: 358,
    favorites: 189,
    recommendations: 423,
    monthlyTickets: 5.6,
    rating: 8.3,
    status: '已完结',
    reviews: [
      { id: 1, username: '道家粉丝', content: '修仙体系严谨，门派斗争写得很精彩，不落俗套', rating: 5, date: '2024-03-11' },
      { id: 2, username: '小众精品', content: '被低估的好书，虽然名气不大但质量很高', rating: 5, date: '2024-03-02' },
      { id: 3, username: '大众口味', content: '写得太闷了，没有爽感，不适合大众', rating: 2, date: '2024-02-21' },
      { id: 4, username: '文人墨客', content: '文笔不错，但节奏偏慢需要耐心看', rating: 4, date: '2024-02-13' },
      { id: 5, username: '中立观察', content: '有深度但不够有趣，适合特定读者', rating: 3, date: '2024-01-16' },
    ],
  },
];
