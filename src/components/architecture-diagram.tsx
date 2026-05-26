'use client';

// 系统架构图组件 —— 用纯 CSS + SVG 绘制

export default function ArchitectureDiagram() {
  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 900 620"
        className="mx-auto w-full max-w-[900px]"
        style={{ minWidth: '600px' }}
      >
        {/* 背景 */}
        <rect x="0" y="0" width="900" height="620" fill="transparent" />

        {/* 层级标签 */}
        <text x="15" y="50" fill="#94A3B8" fontSize="12" fontWeight="bold">表现层</text>
        <text x="15" y="180" fill="#94A3B8" fontSize="12" fontWeight="bold">业务逻辑层</text>
        <text x="15" y="330" fill="#94A3B8" fontSize="12" fontWeight="bold">数据处理层</text>
        <text x="15" y="470" fill="#94A3B8" fontSize="12" fontWeight="bold">数据源层</text>

        {/* 分隔线 */}
        <line x1="80" y1="60" x2="80" y2="600" stroke="#334155" strokeWidth="1" strokeDasharray="4,4" />

        {/* 数据源层 */}
        <rect x="120" y="440" width="160" height="60" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="200" y="465" fill="#F59E0B" fontSize="13" textAnchor="middle" fontWeight="bold">起点中文网</text>
        <text x="200" y="485" fill="#94A3B8" fontSize="10" textAnchor="middle">小说信息 / 评论</text>

        <rect x="370" y="440" width="160" height="60" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="450" y="465" fill="#F59E0B" fontSize="13" textAnchor="middle" fontWeight="bold">番茄小说</text>
        <text x="450" y="485" fill="#94A3B8" fontSize="10" textAnchor="middle">小说信息 / 评论</text>

        <rect x="620" y="440" width="160" height="60" rx="8" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
        <text x="700" y="465" fill="#94A3B8" fontSize="13" textAnchor="middle" fontWeight="bold">模拟数据集</text>
        <text x="700" y="485" fill="#64748B" fontSize="10" textAnchor="middle">本地 JSON 数据</text>

        {/* 数据处理层 */}
        <rect x="120" y="300" width="160" height="60" rx="8" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" />
        <text x="200" y="325" fill="#10B981" fontSize="13" textAnchor="middle" fontWeight="bold">情感分析引擎</text>
        <text x="200" y="345" fill="#94A3B8" fontSize="10" textAnchor="middle">中文情感词典 + 评分融合</text>

        <rect x="370" y="300" width="160" height="60" rx="8" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" />
        <text x="450" y="325" fill="#10B981" fontSize="13" textAnchor="middle" fontWeight="bold">相关性分析模块</text>
        <text x="450" y="345" fill="#94A3B8" fontSize="10" textAnchor="middle">Pearson / Spearman + OLS</text>

        <rect x="620" y="300" width="160" height="60" rx="8" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" />
        <text x="700" y="325" fill="#10B981" fontSize="13" textAnchor="middle" fontWeight="bold">关键词提取模块</text>
        <text x="700" y="345" fill="#94A3B8" fontSize="10" textAnchor="middle">分词 + TF 统计</text>

        {/* 业务逻辑层 */}
        <rect x="250" y="155" width="200" height="60" rx="8" fill="#1E293B" stroke="#6366F1" strokeWidth="1.5" />
        <text x="350" y="180" fill="#6366F1" fontSize="13" textAnchor="middle" fontWeight="bold">Next.js API Route</text>
        <text x="350" y="200" fill="#94A3B8" fontSize="10" textAnchor="middle">数据聚合 / 分析调度</text>

        <rect x="530" y="155" width="200" height="60" rx="8" fill="#1E293B" stroke="#6366F1" strokeWidth="1.5" />
        <text x="630" y="180" fill="#6366F1" fontSize="13" textAnchor="middle" fontWeight="bold">AI 智能体辅助</text>
        <text x="630" y="200" fill="#94A3B8" fontSize="10" textAnchor="middle">Coze / CodeBuddy 代码生成</text>

        {/* 表现层 */}
        <rect x="120" y="15" width="130" height="55" rx="8" fill="#1E293B" stroke="#F43F5E" strokeWidth="1.5" />
        <text x="185" y="38" fill="#F43F5E" fontSize="12" textAnchor="middle" fontWeight="bold">散点图</text>
        <text x="185" y="55" fill="#94A3B8" fontSize="10" textAnchor="middle">Recharts</text>

        <rect x="270" y="15" width="130" height="55" rx="8" fill="#1E293B" stroke="#F43F5E" strokeWidth="1.5" />
        <text x="335" y="38" fill="#F43F5E" fontSize="12" textAnchor="middle" fontWeight="bold">情感饼图</text>
        <text x="335" y="55" fill="#94A3B8" fontSize="10" textAnchor="middle">Recharts</text>

        <rect x="420" y="15" width="130" height="55" rx="8" fill="#1E293B" stroke="#F43F5E" strokeWidth="1.5" />
        <text x="485" y="38" fill="#F43F5E" fontSize="12" textAnchor="middle" fontWeight="bold">词云图</text>
        <text x="485" y="55" fill="#94A3B8" fontSize="10" textAnchor="middle">Canvas API</text>

        <rect x="570" y="15" width="130" height="55" rx="8" fill="#1E293B" stroke="#F43F5E" strokeWidth="1.5" />
        <text x="635" y="38" fill="#F43F5E" fontSize="12" textAnchor="middle" fontWeight="bold">柱状对比图</text>
        <text x="635" y="55" fill="#94A3B8" fontSize="10" textAnchor="middle">Recharts</text>

        <rect x="720" y="15" width="130" height="55" rx="8" fill="#1E293B" stroke="#F43F5E" strokeWidth="1.5" />
        <text x="785" y="38" fill="#F43F5E" fontSize="12" textAnchor="middle" fontWeight="bold">数据表格</text>
        <text x="785" y="55" fill="#94A3B8" fontSize="10" textAnchor="middle">shadcn/ui Table</text>

        {/* 连线：数据源 → 数据处理 */}
        <line x1="200" y1="440" x2="200" y2="365" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
        <line x1="450" y1="440" x2="450" y2="365" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
        <line x1="700" y1="440" x2="700" y2="365" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

        {/* 连线：数据处理 → 业务逻辑 */}
        <line x1="200" y1="300" x2="300" y2="220" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
        <line x1="450" y1="300" x2="380" y2="220" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
        <line x1="700" y1="300" x2="580" y2="220" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

        {/* 连线：AI → 业务逻辑 */}
        <line x1="630" y1="215" x2="480" y2="195" stroke="#6366F1" strokeWidth="1" strokeDasharray="4,4" markerEnd="url(#arrowhead2)" />

        {/* 连线：业务逻辑 → 表现层 */}
        <line x1="310" y1="155" x2="185" y2="75" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
        <line x1="340" y1="155" x2="335" y2="75" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
        <line x1="380" y1="155" x2="485" y2="75" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
        <line x1="400" y1="155" x2="635" y2="75" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
        <line x1="420" y1="155" x2="785" y2="75" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

        {/* 箭头标记 */}
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
          <marker id="arrowhead2" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#6366F1" />
          </marker>
        </defs>

        {/* 图例 */}
        <rect x="120" y="530" width="12" height="12" rx="2" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="140" y="541" fill="#94A3B8" fontSize="11">数据源</text>

        <rect x="220" y="530" width="12" height="12" rx="2" fill="none" stroke="#10B981" strokeWidth="1.5" />
        <text x="240" y="541" fill="#94A3B8" fontSize="11">数据处理</text>

        <rect x="340" y="530" width="12" height="12" rx="2" fill="none" stroke="#6366F1" strokeWidth="1.5" />
        <text x="360" y="541" fill="#94A3B8" fontSize="11">业务逻辑</text>

        <rect x="460" y="530" width="12" height="12" rx="2" fill="none" stroke="#F43F5E" strokeWidth="1.5" />
        <text x="480" y="541" fill="#94A3B8" fontSize="11">可视化呈现</text>

        <line x1="570" y1="536" x2="600" y2="536" stroke="#6366F1" strokeWidth="1" strokeDasharray="4,4" />
        <text x="610" y="541" fill="#94A3B8" fontSize="11">AI 辅助</text>
      </svg>
    </div>
  );
}
