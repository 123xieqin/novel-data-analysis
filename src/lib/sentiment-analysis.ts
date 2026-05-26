// 情感分析模块 —— 基于中文情感词典的方法

// 正面情感词典
const POSITIVE_WORDS = new Set([
  '精彩', '好看', '推荐', '喜欢', '优秀', '感动', '热血', '震撼', '经典', '赞',
  '棒', '牛', '强', '不错', '有趣', '完美', '期待', '爽', '有意思', '好评',
  '给力', '牛逼', '神作', '棒极了', '满分', '绝了', '创意', '新颖', '细腻',
  '深刻', '优秀', '巅峰', '标杆', '出色', '精品', '杰作', '神级', '一流',
  '好笑', '好读', '好文', '佳作', '难得', '惊艳', '沉浸', '入迷', '上瘾',
  '值得', '不落俗套', '不俗', '良心', '诚意', '惊喜', '宝藏', '被低估',
]);

// 负面情感词典
const NEGATIVE_WORDS = new Set([
  '失望', '垃圾', '烂', '无聊', '拖沓', '烂尾', '水文', '重复', '俗套', '套路',
  '无语', '差劲', '坑', '劝退', '凑字', '废话', '灌水', '太长', '崩坏', '抄袭',
  '狗血', '毒点', '注水', '审美疲劳', '拖', '水', '生硬', '混乱', '无脑',
  '赶', '匆忙', '老', '过誉', '弃', '累', '深奥', '闷', '不够', '不足',
  '烂尾', '无聊', '差', '一般', '次', '低', '败笔', '倒退', '退步', '拉胯',
  '凑字数', '注水严重', '硬着头皮', '勉强', '将就',
]);

// 程度副词（增强情感强度）
const INTENSIFIERS = new Set([
  '非常', '特别', '极其', '太', '超级', '十分', '超', '极', '巨', '贼',
]);

// 否定词（反转情感极性）
const NEGATORS = new Set([
  '不', '没', '没有', '无', '非', '未', '别', '莫', '勿', '不够',
]);

export type SentimentType = 'positive' | 'negative' | 'neutral';

export interface SentimentResult {
  type: SentimentType;
  score: number; // -1 到 1，负数为消极，正数为积极
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
  matchedPositive: string[];
  matchedNegative: string[];
}

export interface OverallSentiment {
  positive: number;
  negative: number;
  neutral: number;
  totalReviews: number;
  averageScore: number;
  details: SentimentResult[];
}

/**
 * 对单条评论文本进行情感分析
 * 采用逐词匹配 + 否定词翻转 + 程度词加权的策略
 */
export function analyzeSentiment(text: string): SentimentResult {
  const chars = [...text];
  let positiveScore = 0;
  let negativeScore = 0;
  const matchedPositive: string[] = [];
  const matchedNegative: string[] = [];

  // 滑动窗口匹配情感词（支持2-4字词）
  for (let i = 0; i < chars.length; i++) {
    for (let len = 4; len >= 2; len--) {
      if (i + len > chars.length) continue;
      const word = chars.slice(i, i + len).join('');

      // 检查是否为程度副词
      let intensify = 1;
      if (i >= 2) {
        const prevWord2 = chars.slice(i - 2, i).join('');
        if (INTENSIFIERS.has(prevWord2)) intensify = 1.5;
      }
      if (i >= 1) {
        const prevWord1 = chars.slice(i - 1, i).join('');
        if (INTENSIFIERS.has(prevWord1)) intensify = 1.5;
      }

      // 检查否定词
      let negate = 1;
      for (let k = 1; k <= 3; k++) {
        if (i - k >= 0) {
          const prevChar = chars[i - k];
          if (NEGATORS.has(prevChar)) {
            negate = -1;
            break;
          }
        }
      }

      if (POSITIVE_WORDS.has(word)) {
        const contribution = intensify * negate;
        if (contribution > 0) {
          positiveScore += contribution;
          matchedPositive.push(word);
        } else {
          negativeScore += Math.abs(contribution);
          matchedNegative.push(`不${word}`);
        }
        break; // 匹配到最长词后跳出
      }

      if (NEGATIVE_WORDS.has(word)) {
        const contribution = intensify * negate;
        if (contribution > 0) {
          negativeScore += contribution;
          matchedNegative.push(word);
        } else {
          positiveScore += Math.abs(contribution);
          matchedPositive.push(`不${word}`);
        }
        break;
      }
    }
  }

  const total = positiveScore + negativeScore;
  const neutralCount = Math.max(0, Math.round(text.length / 10) - matchedPositive.length - matchedNegative.length);

  let type: SentimentType = 'neutral';
  let score = 0;

  if (total > 0) {
    score = (positiveScore - negativeScore) / total;
    if (score > 0.1) type = 'positive';
    else if (score < -0.1) type = 'negative';
    else type = 'neutral';
  }

  return {
    type,
    score: Math.round(score * 100) / 100,
    positiveCount: matchedPositive.length,
    negativeCount: matchedNegative.length,
    neutralCount,
    matchedPositive,
    matchedNegative,
  };
}

/**
 * 对所有评论进行批量情感分析
 */
export function analyzeAllReviews(
  reviews: Array<{ content: string; rating: number }>
): OverallSentiment {
  let positiveTotal = 0;
  let negativeTotal = 0;
  let neutralTotal = 0;
  let scoreSum = 0;
  const details: SentimentResult[] = [];

  for (const review of reviews) {
    const result = analyzeSentiment(review.content);
    // 结合评分调整：1-2分为偏负面，3分为中性，4-5分为偏正面
    const ratingAdjustment = (review.rating - 3) / 5;
    result.score = Math.round((result.score * 0.7 + ratingAdjustment * 0.3) * 100) / 100;

    if (result.score > 0.1) {
      positiveTotal++;
      result.type = 'positive';
    } else if (result.score < -0.1) {
      negativeTotal++;
      result.type = 'negative';
    } else {
      neutralTotal++;
      result.type = 'neutral';
    }

    scoreSum += result.score;
    details.push(result);
  }

  return {
    positive: positiveTotal,
    negative: negativeTotal,
    neutral: neutralTotal,
    totalReviews: reviews.length,
    averageScore: Math.round((scoreSum / reviews.length) * 100) / 100,
    details,
  };
}

/**
 * 提取评论文本中的高频词用于词云生成
 * 使用简单的分词策略：基于标点符号和常用虚词分割
 */
export function extractKeywords(
  reviews: Array<{ content: string }>,
  topN: number = 50
): Array<{ text: string; value: number }> {
  // 停用词表
  const STOP_WORDS = new Set([
    '的', '了', '是', '在', '我', '有', '和', '就', '不', '人', '都',
    '一', '一个', '上', '也', '很', '到', '说', '要', '去', '你', '会',
    '着', '没有', '看', '好', '自己', '这', '他', '她', '它', '们',
    '那', '些', '什么', '但', '但是', '而', '而且', '还', '还是', '又',
    '被', '把', '让', '给', '对', '从', '向', '以', '为', '因为',
    '所以', '如果', '虽然', '比', '更', '最', '太', '非常', '比较',
    '些', '个', '种', '样', '次', '部', '本', '篇', '段', '里',
    '中', '来', '过', '后', '前', '下', '得', '地', '吗', '吧',
    '呢', '啊', '哦', '嗯', '呀', '哈', '嘛', '啦', '哎', '唉',
  ]);

  const wordFreq = new Map<string, number>();

  for (const review of reviews) {
    // 基于标点符号先分句
    const sentences = review.content.split(/[，。！？；：、\s,.\-!?;:]+/);

    for (const sentence of sentences) {
      if (sentence.length === 0) continue;

      // 使用2-4字滑动窗口提取词语
      const chars = [...sentence];
      for (let len = 4; len >= 2; len--) {
        for (let i = 0; i <= chars.length - len; i++) {
          const word = chars.slice(i, i + len).join('');
          if (STOP_WORDS.has(word)) continue;
          if (/^\d+$/.test(word)) continue;
          // 过滤包含停用词的片段
          let hasStop = false;
          for (const sw of STOP_WORDS) {
            if (word.includes(sw) && word !== sw) {
              hasStop = true;
              break;
            }
          }
          if (hasStop) continue;

          wordFreq.set(word, (wordFreq.get(word) || 0) + 1);
        }
      }
    }
  }

  // 排序取topN
  const sorted = [...wordFreq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN);

  return sorted.map(([text, value]) => ({ text, value }));
}
