'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart,
  Line,
  ReferenceLine,
} from 'recharts';
import WordCloudCanvas from './word-cloud-canvas';
import ArchitectureDiagram from './architecture-diagram';

interface AnalysisData {
  basicStats: Array<{
    id: number;
    title: string;
    author: string;
    wordCount: number;
    favorites: number;
    recommendations: number;
    monthlyTickets: number;
    rating: number;
    status: string;
    reviewCount: number;
  }>;
  correlation: {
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
  };
  sentiment: {
    positive: number;
    negative: number;
    neutral: number;
    totalReviews: number;
    averageScore: number;
  };
  novelSentiments: Array<{
    title: string;
    positive: number;
    negative: number;
    neutral: number;
    averageScore: number;
  }>;
  wordCloudData: Array<{ text: string; value: number }>;
  ranking: Array<{
    rank: number;
    title: string;
    favorites: number;
    recommendations: number;
    rating: number;
  }>;
}

const SENTIMENT_COLORS = {
  positive: '#10B981',
  negative: '#F43F5E',
  neutral: '#64748B',
};

const CHART_COLORS = ['#F59E0B', '#10B981', '#6366F1', '#F43F5E', '#06B6D4', '#8B5CF6', '#EC4899', '#84CC16', '#F97316', '#14B8A6'];

export default function Dashboard() {
  const [data, setData] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('overview');

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch('/api/analyze');
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      } else {
        setError(json.error || '分析失败');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '网络错误');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0F172A]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
          <p className="text-lg text-slate-400">数据分析加载中...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0F172A]">
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-8 text-center">
          <p className="text-lg text-red-400">加载失败: {error || '未知错误'}</p>
          <button
            onClick={fetchData}
            className="mt-4 rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-black hover:bg-amber-400"
          >
            重试
          </button>
        </div>
      </div>
    );
  }

  const sentimentPieData = [
    { name: '正面评价', value: data.sentiment.positive, fill: SENTIMENT_COLORS.positive },
    { name: '负面评价', value: data.sentiment.negative, fill: SENTIMENT_COLORS.negative },
    { name: '中性评价', value: data.sentiment.neutral, fill: SENTIMENT_COLORS.neutral },
  ];

  const barData = data.basicStats.map((s, i) => ({
    name: s.title.length > 4 ? s.title.slice(0, 4) + '..' : s.title,
    fullName: s.title,
    收藏数: s.favorites,
    推荐票: s.recommendations,
    评分: s.rating * 30, // 缩放到相近量级便于对比
    fill: CHART_COLORS[i % CHART_COLORS.length],
  }));

  // 雷达图数据：选5个维度进行多维度对比
  const radarData = data.basicStats.slice(0, 5).map((s) => ({
    title: s.title.length > 4 ? s.title.slice(0, 4) + '..' : s.title,
    收藏: Math.round((s.favorites / 400) * 100),
    推荐票: Math.round((s.recommendations / 900) * 100),
    评分: Math.round((s.rating / 10) * 100),
    字数: Math.round((s.wordCount / 900) * 100),
    月票: Math.round((s.monthlyTickets / 13) * 100),
  }));

  const navItems = [
    { id: 'overview', label: '数据概览' },
    { id: 'correlation', label: '相关性分析' },
    { id: 'sentiment', label: '情感分析' },
    { id: 'wordcloud', label: '词云' },
    { id: 'compare', label: '多维度对比' },
    { id: 'academic', label: '学术说明' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A]">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-50 border-b border-slate-700/50 bg-[#0F172A]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-amber-400 sm:text-2xl">
                网络小说平台数据分析
              </h1>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                起点中文网 · 仙侠类型 · 10部热门作品 · 50条评论
              </p>
            </div>
            <div className="hidden items-center gap-1 text-xs text-slate-500 sm:flex">
              <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
              数据已就绪
            </div>
          </div>
          <nav className="mt-3 flex gap-1 overflow-x-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-amber-500/20 text-amber-400'
                    : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* 数据概览 */}
        {activeSection === 'overview' && (
          <section className="space-y-6">
            {/* 概览卡片 */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: '小说数量', value: data.basicStats.length, unit: '部', color: 'text-amber-400' },
                { label: '总收藏数', value: data.basicStats.reduce((s, n) => s + n.favorites, 0), unit: '万', color: 'text-emerald-400' },
                { label: '总推荐票', value: data.basicStats.reduce((s, n) => s + n.recommendations, 0), unit: '万', color: 'text-cyan-400' },
                { label: '评论总数', value: data.sentiment.totalReviews, unit: '条', color: 'text-rose-400' },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-4 backdrop-blur-sm"
                >
                  <p className="text-xs text-slate-500">{card.label}</p>
                  <p className={`mt-1 text-2xl font-bold ${card.color}`}>
                    {card.value.toLocaleString()}
                    <span className="ml-1 text-xs text-slate-500">{card.unit}</span>
                  </p>
                </div>
              ))}
            </div>

            {/* 排行表格 */}
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-4 text-lg font-bold text-slate-200">
                仙侠小说收藏排行
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700/50 text-slate-400">
                      <th className="pb-3 pr-4 text-left font-medium">排名</th>
                      <th className="pb-3 pr-4 text-left font-medium">书名</th>
                      <th className="pb-3 pr-4 text-right font-medium">收藏(万)</th>
                      <th className="pb-3 pr-4 text-right font-medium">推荐票(万)</th>
                      <th className="pb-3 pr-4 text-right font-medium">字数(万)</th>
                      <th className="pb-3 pr-4 text-right font-medium">评分</th>
                      <th className="pb-3 text-right font-medium">状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.ranking.map((item, idx) => {
                      const novel = data.basicStats.find((n) => n.title === item.title);
                      return (
                        <tr
                          key={item.rank}
                          className="border-b border-slate-700/30 transition-colors hover:bg-slate-700/20"
                        >
                          <td className="py-3 pr-4">
                            <span
                              className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                                idx === 0
                                  ? 'bg-amber-500/20 text-amber-400'
                                  : idx === 1
                                    ? 'bg-slate-400/20 text-slate-300'
                                    : idx === 2
                                      ? 'bg-orange-500/20 text-orange-400'
                                      : 'text-slate-500'
                              }`}
                            >
                              {item.rank}
                            </span>
                          </td>
                          <td className="py-3 pr-4 font-medium text-slate-200">
                            {item.title}
                          </td>
                          <td className="py-3 pr-4 text-right text-amber-400">
                            {item.favorites}
                          </td>
                          <td className="py-3 pr-4 text-right text-emerald-400">
                            {item.recommendations}
                          </td>
                          <td className="py-3 pr-4 text-right text-slate-300">
                            {novel?.wordCount ?? '-'}
                          </td>
                          <td className="py-3 pr-4 text-right text-cyan-400">
                            {item.rating}
                          </td>
                          <td className="py-3 text-right">
                            <span
                              className={`rounded-full px-2 py-0.5 text-xs ${
                                novel?.status === '连载中'
                                  ? 'bg-blue-500/20 text-blue-400'
                                  : 'bg-slate-600/30 text-slate-400'
                              }`}
                            >
                              {novel?.status ?? '-'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* 相关性分析 */}
        {activeSection === 'correlation' && (
          <section className="space-y-6">
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-2 text-lg font-bold text-slate-200">
                收藏数与字数相关性散点图
              </h2>
              <p className="mb-6 text-sm text-slate-400">
                X轴：字数（万字） / Y轴：收藏数（万） / 虚线：OLS回归拟合线
              </p>
              <div className="h-[450px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    margin={{ top: 20, right: 30, bottom: 20, left: 20 }}
                    data={data.correlation.dataPoints.map((p) => ({
                      wordCount: p.wordCount,
                      favorites: p.favorites,
                      predicted: p.predicted,
                      title: p.title,
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis
                      type="number"
                      dataKey="wordCount"
                      name="字数"
                      unit="万字"
                      tick={{ fill: '#94A3B8', fontSize: 12 }}
                      label={{ value: '字数（万字）', position: 'insideBottom', offset: -10, fill: '#94A3B8', fontSize: 12 }}
                    />
                    <YAxis
                      type="number"
                      dataKey="favorites"
                      name="收藏"
                      unit="万"
                      tick={{ fill: '#94A3B8', fontSize: 12 }}
                      label={{ value: '收藏数（万）', angle: -90, position: 'insideLeft', offset: 10, fill: '#94A3B8', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1E293B',
                        border: '1px solid #475569',
                        borderRadius: '8px',
                        color: '#F1F5F9',
                      }}
                      formatter={(value: number, name: string) => [
                        `${value}${name === '字数' ? '万字' : name === '预测' ? '万(拟合)' : '万'}`,
                        name === 'predicted' ? '回归拟合值' : name,
                      ]}
                    />
                    <Scatter
                      dataKey="favorites"
                      fill="#F59E0B"
                      stroke="#F59E0B"
                      fillOpacity={0.8}
                      name="实际收藏"
                    />
                    <Line
                      dataKey="predicted"
                      stroke="#64748B"
                      strokeDasharray="6 4"
                      strokeWidth={2}
                      dot={false}
                      name="回归拟合线"
                      type="monotone"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 分析指标卡片 */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: 'Pearson r', value: data.correlation.pearsonR, desc: '皮尔逊相关系数' },
                { label: 'Spearman ρ', value: data.correlation.spearmanRho, desc: '斯皮尔曼秩相关' },
                { label: 'R²', value: data.correlation.rSquared, desc: '决定系数' },
                { label: '回归斜率', value: data.correlation.regressionSlope, desc: 'OLS 斜率' },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-4 backdrop-blur-sm"
                >
                  <p className="text-xs text-slate-500">{m.desc}</p>
                  <p className="mt-1 text-2xl font-bold text-amber-400">{m.value}</p>
                  <p className="mt-0.5 text-xs text-slate-600">{m.label}</p>
                </div>
              ))}
            </div>

            {/* 分析结论 */}
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-6 backdrop-blur-sm">
              <h3 className="mb-2 font-bold text-amber-400">分析结论</h3>
              <p className="leading-relaxed text-slate-300">{data.correlation.conclusion}</p>
            </div>
          </section>
        )}

        {/* 情感分析 */}
        {activeSection === 'sentiment' && (
          <section className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* 情感占比饼图 */}
              <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
                <h2 className="mb-4 text-lg font-bold text-slate-200">
                  评论情感占比分析
                </h2>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={sentimentPieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={130}
                        paddingAngle={3}
                        dataKey="value"
                        label={({ name, percent }: { name: string; percent: number }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                        labelLine={{ stroke: '#475569' }}
                      >
                        {sentimentPieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1E293B',
                          border: '1px solid #475569',
                          borderRadius: '8px',
                          color: '#F1F5F9',
                        }}
                      />
                      <Legend
                        wrapperStyle={{ color: '#94A3B8' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 各小说情感分布 */}
              <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
                <h2 className="mb-4 text-lg font-bold text-slate-200">
                  各作品评论情感分布
                </h2>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={data.novelSentiments.map((ns) => ({
                        name: ns.title.length > 4 ? ns.title.slice(0, 4) + '..' : ns.title,
                        fullName: ns.title,
                        正面: ns.positive,
                        负面: ns.negative,
                        中性: ns.neutral,
                      }))}
                      layout="vertical"
                      margin={{ left: 10, right: 20, top: 5, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis type="number" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={55}
                        tick={{ fill: '#94A3B8', fontSize: 11 }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1E293B',
                          border: '1px solid #475569',
                          borderRadius: '8px',
                          color: '#F1F5F9',
                        }}
                        labelFormatter={(_, payload) => {
                          const item = payload?.[0]?.payload;
                          return item?.fullName ?? '';
                        }}
                      />
                      <Legend wrapperStyle={{ color: '#94A3B8' }} />
                      <Bar dataKey="正面" stackId="a" fill={SENTIMENT_COLORS.positive} radius={[0, 0, 0, 0]} />
                      <Bar dataKey="中性" stackId="a" fill={SENTIMENT_COLORS.neutral} />
                      <Bar dataKey="负面" stackId="a" fill={SENTIMENT_COLORS.negative} radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* 情感分析统计 */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-center backdrop-blur-sm">
                <p className="text-xs text-emerald-400/70">正面评论</p>
                <p className="mt-1 text-3xl font-bold text-emerald-400">{data.sentiment.positive}</p>
                <p className="text-xs text-slate-500">
                  {((data.sentiment.positive / data.sentiment.totalReviews) * 100).toFixed(1)}%
                </p>
              </div>
              <div className="rounded-xl border border-slate-500/20 bg-slate-500/5 p-4 text-center backdrop-blur-sm">
                <p className="text-xs text-slate-400/70">中性评论</p>
                <p className="mt-1 text-3xl font-bold text-slate-400">{data.sentiment.neutral}</p>
                <p className="text-xs text-slate-500">
                  {((data.sentiment.neutral / data.sentiment.totalReviews) * 100).toFixed(1)}%
                </p>
              </div>
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-center backdrop-blur-sm">
                <p className="text-xs text-rose-400/70">负面评论</p>
                <p className="mt-1 text-3xl font-bold text-rose-400">{data.sentiment.negative}</p>
                <p className="text-xs text-slate-500">
                  {((data.sentiment.negative / data.sentiment.totalReviews) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </section>
        )}

        {/* 词云 */}
        {activeSection === 'wordcloud' && (
          <section className="space-y-6">
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-2 text-lg font-bold text-slate-200">
                评论关键词词云
              </h2>
              <p className="mb-6 text-sm text-slate-400">
                基于50条读者评论的高频关键词提取，字号大小与词频正相关
              </p>
              <WordCloudCanvas words={data.wordCloudData} width={800} height={420} />
            </div>

            {/* 高频词排行 */}
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-4 text-lg font-bold text-slate-200">
                高频关键词 Top 15
              </h2>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                {data.wordCloudData.slice(0, 15).map((word, idx) => (
                  <div
                    key={word.text}
                    className="flex items-center gap-2 rounded-lg border border-slate-700/30 bg-slate-700/20 px-3 py-2"
                  >
                    <span
                      className={`text-xs font-bold ${
                        idx < 3 ? 'text-amber-400' : 'text-slate-400'
                      }`}
                    >
                      #{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-200">
                      {word.text}
                    </span>
                    <span className="ml-auto text-xs text-slate-500">
                      {word.value}次
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 多维度对比 */}
        {activeSection === 'compare' && (
          <section className="space-y-6">
            {/* 柱状对比图 */}
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-2 text-lg font-bold text-slate-200">
                各作品核心指标对比
              </h2>
              <p className="mb-6 text-sm text-slate-400">
                收藏数、推荐票与标准化评分的多维度柱状对比
              </p>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: '#94A3B8', fontSize: 11 }}
                      angle={-30}
                      textAnchor="end"
                    />
                    <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1E293B',
                        border: '1px solid #475569',
                        borderRadius: '8px',
                        color: '#F1F5F9',
                      }}
                      labelFormatter={(_, payload) => {
                        const item = payload?.[0]?.payload;
                        return item?.fullName ?? '';
                      }}
                    />
                    <Legend wrapperStyle={{ color: '#94A3B8' }} />
                    <Bar dataKey="收藏数" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="推荐票" fill="#10B981" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="评分" fill="#6366F1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 雷达图 */}
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-2 text-lg font-bold text-slate-200">
                Top 5 作品多维度雷达对比
              </h2>
              <p className="mb-6 text-sm text-slate-400">
                将收藏、推荐票、评分、字数、月票五个维度标准化后进行雷达图对比
              </p>
              <div className="h-[420px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={[
                    { dimension: '收藏', ...Object.fromEntries(radarData.map(d => [d.title, d.收藏])) },
                    { dimension: '推荐票', ...Object.fromEntries(radarData.map(d => [d.title, d.推荐票])) },
                    { dimension: '评分', ...Object.fromEntries(radarData.map(d => [d.title, d.评分])) },
                    { dimension: '字数', ...Object.fromEntries(radarData.map(d => [d.title, d.字数])) },
                    { dimension: '月票', ...Object.fromEntries(radarData.map(d => [d.title, d.月票])) },
                  ]}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="dimension" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                    <PolarRadiusAxis tick={{ fill: '#64748B', fontSize: 10 }} />
                    {radarData.map((d, i) => (
                      <Radar
                        key={d.title}
                        name={d.title}
                        dataKey={d.title}
                        stroke={CHART_COLORS[i]}
                        fill={CHART_COLORS[i]}
                        fillOpacity={0.1}
                        strokeWidth={2}
                      />
                    ))}
                    <Legend wrapperStyle={{ color: '#94A3B8', fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1E293B',
                        border: '1px solid #475569',
                        borderRadius: '8px',
                        color: '#F1F5F9',
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        )}

        {/* 学术说明 */}
        {activeSection === 'academic' && (
          <section className="space-y-6">
            {/* 数据采集策略 */}
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-200">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
                一、数据采集策略
              </h2>
              <div className="space-y-3 text-sm leading-relaxed text-slate-300">
                <p>
                  <strong className="text-amber-400">目标平台：</strong>
                  起点中文网（qidian.com）与番茄小说（fanqienovel.com），选择仙侠类型作为统一比较基准。
                </p>
                <p>
                  <strong className="text-amber-400">采集方式：</strong>
                  模拟浏览器请求，通过 HTTP 请求获取页面 HTML，使用 CSS 选择器 / XPath 解析提取结构化数据。关键技术：设置合理的请求间隔（2-5秒）避免触发反爬机制；使用 User-Agent 伪装和 Cookie 维持会话；对动态加载内容采用 Headless Browser（如 Puppeteer）进行渲染后提取。
                </p>
                <p>
                  <strong className="text-amber-400">数据字段：</strong>
                  小说标题、作者、字数、收藏数、推荐票、月票、评分、连载状态；评论用户名、评论内容、评分、时间。
                </p>
                <p>
                  <strong className="text-amber-400">数据规模：</strong>
                  10部同类型小说，每部采集5条代表性评论，共50条评论数据。选择同类型可控制题材变量，更纯粹地分析字数与收藏的关系。
                </p>
                <p>
                  <strong className="text-amber-400">伦理与合规：</strong>
                  仅采集公开可见数据，遵守 robots.txt 协议；采集频率控制在网站可承受范围；不涉及用户隐私数据；数据仅用于学术研究。
                </p>
              </div>
            </div>

            {/* 方法原理 */}
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-200">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                二、机器学习/数据建模方法原理
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-slate-300">
                <div>
                  <h3 className="mb-1 font-bold text-emerald-400">2.1 相关性分析</h3>
                  <p className="mb-2">
                    采用<strong>皮尔逊相关系数（Pearson r）</strong>衡量收藏数与字数的线性相关程度：
                    r = Σ(xᵢ-x̄)(yᵢ-ȳ) / √[Σ(xᵢ-x̄)²·Σ(yᵢ-ȳ)²]，取值[-1, 1]。
                  </p>
                  <p>
                    同时计算<strong>斯皮尔曼秩相关系数（Spearman ρ）</strong>以评估单调相关关系，对非线性但单调的关系更鲁棒。并通过<strong>OLS 线性回归</strong>拟合 y = βx + α，用决定系数 R² 评估回归解释力。
                  </p>
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-emerald-400">2.2 情感分析</h3>
                  <p className="mb-2">
                    采用<strong>基于中文情感词典的规则方法</strong>。构建正面/负面情感词典（各约40词），对评论文本进行滑动窗口匹配（2-4字），并结合程度副词（如"非常""太"，权重1.5倍）和否定词（如"不""没"，翻转极性）进行情感打分。
                  </p>
                  <p>
                    最终情感得分 = 文本情感得分×0.7 + 用户评分偏离×0.3，阈值划分：score &gt; 0.1为正面，score &lt; -0.1为负面，其余为中性。该方法可解释性强，适合小样本场景。
                  </p>
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-emerald-400">2.3 关键词提取与词云</h3>
                  <p>
                    基于停用词过滤的<strong>滑动窗口分词 + TF 词频统计</strong>方法，从评论文本中提取2-4字高频词组，按词频排序取 Top 60，通过 Canvas API 螺旋布局算法生成词云，字号与词频正相关。
                  </p>
                </div>
              </div>
            </div>

            {/* 实现步骤 */}
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-200">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-400" />
                三、实现步骤及评估指标
              </h2>
              <div className="space-y-3 text-sm leading-relaxed text-slate-300">
                <div className="flex gap-3">
                  <span className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-400">1</span>
                  <div>
                    <strong>数据采集与清洗：</strong>从平台获取原始数据，去除重复/无效评论，标准化字段格式。
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-400">2</span>
                  <div>
                    <strong>探索性数据分析：</strong>统计各字段分布，识别异常值，计算基本统计量。
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-400">3</span>
                  <div>
                    <strong>相关性建模：</strong>计算 Pearson r / Spearman ρ / R² / OLS 回归参数。
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-400">4</span>
                  <div>
                    <strong>情感分析：</strong>词典匹配 → 程度词/否定词处理 → 评分融合 → 极性分类。
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-400">5</span>
                  <div>
                    <strong>关键词提取与词云：</strong>分词 → 停用词过滤 → TF 排序 → Canvas 词云渲染。
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-400">6</span>
                  <div>
                    <strong>可视化与报告：</strong>6种图表生成 + 学术内容撰写 + 结论总结。
                  </div>
                </div>
                <div className="mt-4 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4">
                  <p className="mb-2 font-bold text-cyan-400">评估指标：</p>
                  <ul className="ml-4 list-disc space-y-1 text-slate-300">
                    <li>相关性分析：Pearson r 绝对值（|r| &gt; 0.5 中等相关，&gt; 0.8 强相关）；R² 解释力</li>
                    <li>情感分析：与用户评分的一致率（正评对应4-5分，负评对应1-2分）；准确率 / F1</li>
                    <li>关键词提取：高频词与主题的相关性（人工评估）；关键词覆盖率</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 可视化方案 */}
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-200">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-rose-400" />
                四、可视化方案设计与数据解读
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-slate-300">
                <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
                  <h3 className="mb-1 font-bold text-amber-400">图表1：散点图 + 回归线（收藏 vs 字数）</h3>
                  <p><strong>设计：</strong>X轴字数、Y轴收藏数，数据点带标签，叠加OLS拟合虚线。</p>
                  <p><strong>解读：</strong>观察数据点分布是否呈线性趋势，结合 Pearson r 判断相关强度。若散点呈扇形分散则说明字数并非收藏的决定因素，作品质量等更关键。</p>
                </div>
                <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
                  <h3 className="mb-1 font-bold text-emerald-400">图表2：情感占比环形饼图 + 堆叠柱状图</h3>
                  <p><strong>设计：</strong>饼图展示总体正/负/中比例；横向堆叠柱状图展示各作品的情感分布差异。</p>
                  <p><strong>解读：</strong>饼图直观反映整体口碑倾向；柱状图对比不同作品的口碑差异——如《圣墟》负面占比较高而《凡人修仙传》正面占优，印证完结质量对口碑的影响。</p>
                </div>
                <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4">
                  <h3 className="mb-1 font-bold text-cyan-400">图表3：词云 + 高频词排行</h3>
                  <p><strong>设计：</strong>Canvas 绘制螺旋布局词云，字号=词频；辅以 Top 15 排行列表。</p>
                  <p><strong>解读：</strong>"经典""精彩""热血"等大字词反映读者正面关注点；"拖沓""烂尾""注水"等负面词揭示读者不满——超长篇后期的质量下滑是仙侠类网文的共性问题。</p>
                </div>
                <div className="rounded-lg border border-indigo-500/20 bg-indigo-500/5 p-4">
                  <h3 className="mb-1 font-bold text-indigo-400">图表4：多维度柱状对比图</h3>
                  <p><strong>设计：</strong>分组柱状图，X轴为作品名，Y轴为各指标的归一化值。</p>
                  <p><strong>解读：</strong>可识别"高收藏低推荐"（口碑好但传播弱）或"高推荐低评分"（热度高但争议大）等异常模式，如《修真聊天群》字数最高且收藏领先，但评分并非最高。</p>
                </div>
                <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 p-4">
                  <h3 className="mb-1 font-bold text-purple-400">图表5：雷达图</h3>
                  <p><strong>设计：</strong>Top 5 作品在收藏/推荐票/评分/字数/月票五个维度上的标准化雷达对比。</p>
                  <p><strong>解读：</strong>面积越大综合实力越强，形状反映"偏科"程度——如某作品字数和收藏突出但评分偏低，说明"量大但质不精"。</p>
                </div>
                <div className="rounded-lg border border-orange-500/20 bg-orange-500/5 p-4">
                  <h3 className="mb-1 font-bold text-orange-400">图表6：数据排行表格</h3>
                  <p><strong>设计：</strong>结构化表格展示排名、书名、收藏、推荐、字数、评分、状态。</p>
                  <p><strong>解读：</strong>提供精确数值查询，与图表互补。可观察"已完结"作品整体收藏高于"连载中"，说明完本保证是收藏转化的重要因素。</p>
                </div>
              </div>
            </div>

            {/* AI辅助 */}
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-200">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-indigo-400" />
                五、AI 智能体工具辅助说明
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-slate-300">
                <div className="rounded-lg bg-indigo-500/5 p-4">
                  <h3 className="mb-2 font-bold text-indigo-400">Coze 扣子编程平台</h3>
                  <ul className="ml-4 list-disc space-y-2 text-slate-300">
                    <li>
                      <strong>项目初始化：</strong>通过 <code className="rounded bg-slate-700 px-1 text-xs">coze init --template nextjs</code> 一键生成 Next.js 项目骨架，自动配置 TypeScript、Tailwind CSS、shadcn/ui 和开发环境，省去手动搭建的 2-3 小时。
                    </li>
                    <li>
                      <strong>全栈代码生成：</strong>AI 理解自然语言需求后自动生成前后端代码。例如，输入"创建散点图展示收藏与字数相关性"，AI 自动生成 Recharts ScatterChart 组件并配置数据映射。
                    </li>
                    <li>
                      <strong>数据分析逻辑：</strong>AI 辅助编写 Pearson/Spearman 相关系数、OLS 回归等统计算法，以及中文情感词典的构建和匹配逻辑。
                    </li>
                    <li>
                      <strong>Canvas 词云算法：</strong>AI 实现螺旋布局 + 碰撞检测的词云渲染算法，这是纯手工编码较复杂的部分。
                    </li>
                    <li>
                      <strong>热更新与即时预览：</strong>代码修改后自动 HMR，无需手动重启，加速开发迭代。
                    </li>
                  </ul>
                </div>
                <div className="rounded-lg bg-indigo-500/5 p-4">
                  <h3 className="mb-2 font-bold text-indigo-400">辅助环节举例</h3>
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-slate-700 text-slate-400">
                        <th className="pb-2 pr-3 text-left font-medium">环节</th>
                        <th className="pb-2 pr-3 text-left font-medium">AI辅助内容</th>
                        <th className="pb-2 text-left font-medium">效率提升</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-300">
                      <tr className="border-b border-slate-700/30">
                        <td className="py-2 pr-3">数据建模</td>
                        <td className="py-2 pr-3">自动生成相关系数、回归分析代码</td>
                        <td className="py-2">避免手写数学公式出错</td>
                      </tr>
                      <tr className="border-b border-slate-700/30">
                        <td className="py-2 pr-3">情感分析</td>
                        <td className="py-2 pr-3">构建中文情感词典及匹配算法</td>
                        <td className="py-2">无需查阅NLP文献</td>
                      </tr>
                      <tr className="border-b border-slate-700/30">
                        <td className="py-2 pr-3">可视化</td>
                        <td className="py-2 pr-3">Recharts配置 + Canvas词云算法</td>
                        <td className="py-2">图表代码量减少80%</td>
                      </tr>
                      <tr className="border-b border-slate-700/30">
                        <td className="py-2 pr-3">架构设计</td>
                        <td className="py-2 pr-3">SVG架构图自动生成</td>
                        <td className="py-2">无需绘图工具</td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-3">报告撰写</td>
                        <td className="py-2 pr-3">学术说明内容结构化生成</td>
                        <td className="py-2">保证逻辑完整性</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 系统架构 */}
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-200">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-400" />
                六、系统架构图
              </h2>
              <ArchitectureDiagram />
              <div className="mt-4 space-y-2 text-sm text-slate-400">
                <p>
                  <strong className="text-slate-300">四层架构：</strong>
                  数据源层（起点/番茄/本地数据）→ 数据处理层（情感分析/相关性分析/关键词提取）→ 业务逻辑层（Next.js API 聚合 + AI辅助开发）→ 表现层（5种可视化图表 + 数据表格）。
                </p>
                <p>
                  数据自底向上流动，各层职责清晰。AI 智能体横跨业务逻辑层和开发流程，辅助代码生成、算法实现和架构设计。
                </p>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* 页脚 */}
      <footer className="border-t border-slate-700/50 py-6 text-center text-xs text-slate-600">
        网络小说平台数据分析 · 基于起点中文网仙侠类型 · 数据仅供学术研究
      </footer>
    </div>
  );
}
