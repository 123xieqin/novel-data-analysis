// 相关性分析模块 —— 收藏数与字数的相关性分析

import { novels } from './novel-data';

export interface CorrelationResult {
  pearsonR: number;
  spearmanRho: number;
  rSquared: number;
  regressionSlope: number;
  regressionIntercept: number;
  dataPoints: Array<{
    title: string;
    wordCount: number;
    favorites: number;
    predicted: number;
    residual: number;
  }>;
  conclusion: string;
}

/**
 * 计算皮尔逊相关系数
 */
function pearsonCorrelation(x: number[], y: number[]): number {
  const n = x.length;
  if (n === 0) return 0;

  const meanX = x.reduce((a, b) => a + b, 0) / n;
  const meanY = y.reduce((a, b) => a + b, 0) / n;

  let sumXY = 0;
  let sumX2 = 0;
  let sumY2 = 0;

  for (let i = 0; i < n; i++) {
    const dx = x[i] - meanX;
    const dy = y[i] - meanY;
    sumXY += dx * dy;
    sumX2 += dx * dx;
    sumY2 += dy * dy;
  }

  const denominator = Math.sqrt(sumX2 * sumY2);
  if (denominator === 0) return 0;
  return sumXY / denominator;
}

/**
 * 计算斯皮尔曼秩相关系数
 */
function spearmanCorrelation(x: number[], y: number[]): number {
  const n = x.length;
  if (n === 0) return 0;

  // 计算秩
  const rankX = computeRanks(x);
  const rankY = computeRanks(y);

  return pearsonCorrelation(rankX, rankY);
}

function computeRanks(arr: number[]): number[] {
  const sorted = arr
    .map((val, idx) => ({ val, idx }))
    .sort((a, b) => a.val - b.val);
  const ranks = new Array(arr.length);

  for (let i = 0; i < sorted.length; i++) {
    ranks[sorted[i].idx] = i + 1;
  }
  return ranks;
}

/**
 * 简单线性回归 (OLS)
 */
function linearRegression(
  x: number[],
  y: number[]
): { slope: number; intercept: number } {
  const n = x.length;
  const meanX = x.reduce((a, b) => a + b, 0) / n;
  const meanY = y.reduce((a, b) => a + b, 0) / n;

  let sumXY = 0;
  let sumX2 = 0;

  for (let i = 0; i < n; i++) {
    sumXY += (x[i] - meanX) * (y[i] - meanY);
    sumX2 += (x[i] - meanX) * (x[i] - meanX);
  }

  const slope = sumX2 === 0 ? 0 : sumXY / sumX2;
  const intercept = meanY - slope * meanX;

  return { slope, intercept };
}

/**
 * 执行完整的收藏数与字数相关性分析
 */
export function analyzeCorrelation(): CorrelationResult {
  const wordCounts = novels.map((n) => n.wordCount);
  const favorites = novels.map((n) => n.favorites);

  const pearsonR = Math.round(pearsonCorrelation(wordCounts, favorites) * 1000) / 1000;
  const spearmanRho = Math.round(spearmanCorrelation(wordCounts, favorites) * 1000) / 1000;
  const rSquared = Math.round(pearsonR * pearsonR * 1000) / 1000;

  const { slope, intercept } = linearRegression(wordCounts, favorites);

  const dataPoints = novels.map((novel) => {
    const predicted = Math.round(slope * novel.wordCount + intercept);
    return {
      title: novel.title,
      wordCount: novel.wordCount,
      favorites: novel.favorites,
      predicted,
      residual: novel.favorites - predicted,
    };
  });

  let conclusion = '';
  const absR = Math.abs(pearsonR);
  if (absR >= 0.8) {
    conclusion = `收藏数与字数呈强正相关性（r=${pearsonR}），字数越多的作品倾向于获得更多收藏。R²=${rSquared}表明字数可以解释收藏数${Math.round(rSquared * 100)}%的变异。`;
  } else if (absR >= 0.5) {
    conclusion = `收藏数与字数呈中等正相关性（r=${pearsonR}），字数对收藏数有一定影响，但非决定性因素。R²=${rSquared}表明字数仅能解释收藏数${Math.round(rSquared * 100)}%的变异，其他因素如作品质量、作者知名度等同样重要。`;
  } else if (absR >= 0.3) {
    conclusion = `收藏数与字数呈弱相关性（r=${pearsonR}），字数对收藏数影响有限。R²=${rSquared}表明字数只能解释收藏数${Math.round(rSquared * 100)}%的变异，收藏更多取决于作品质量和口碑。`;
  } else {
    conclusion = `收藏数与字数基本无显著线性相关（r=${pearsonR}），字数不是影响收藏的主要因素，作品质量、更新频率、题材热度等因素更为关键。`;
  }

  return {
    pearsonR,
    spearmanRho,
    rSquared,
    regressionSlope: Math.round(slope * 1000) / 1000,
    regressionIntercept: Math.round(intercept),
    dataPoints,
    conclusion,
  };
}
