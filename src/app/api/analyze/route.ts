import { NextResponse } from 'next/server';
import { novels } from '@/lib/novel-data';
import { analyzeAllReviews, extractKeywords } from '@/lib/sentiment-analysis';
import { analyzeCorrelation } from '@/lib/correlation';

export async function GET() {
  try {
    // 1. 基本数据统计
    const basicStats = novels.map((n) => ({
      id: n.id,
      title: n.title,
      author: n.author,
      wordCount: n.wordCount,
      favorites: n.favorites,
      recommendations: n.recommendations,
      monthlyTickets: n.monthlyTickets,
      rating: n.rating,
      status: n.status,
      reviewCount: n.reviews.length,
    }));

    // 2. 相关性分析
    const correlation = analyzeCorrelation();

    // 3. 情感分析
    const allReviews = novels.flatMap((n) => n.reviews);
    const sentiment = analyzeAllReviews(allReviews);

    // 4. 每部小说的情感分析
    const novelSentiments = novels.map((n) => ({
      title: n.title,
      ...analyzeAllReviews(n.reviews),
    }));

    // 5. 关键词提取（词云数据）
    const wordCloudData = extractKeywords(allReviews, 60);

    // 6. 综合排行榜数据
    const ranking = [...novels].sort((a, b) => b.favorites - a.favorites).map((n, idx) => ({
      rank: idx + 1,
      title: n.title,
      favorites: n.favorites,
      recommendations: n.recommendations,
      rating: n.rating,
    }));

    return NextResponse.json({
      success: true,
      data: {
        basicStats,
        correlation,
        sentiment,
        novelSentiments,
        wordCloudData,
        ranking,
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : '分析失败';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
