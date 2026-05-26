'use client';

import { useEffect, useRef, useCallback } from 'react';

interface WordCloudItem {
  text: string;
  value: number;
}

interface WordCloudCanvasProps {
  words: WordCloudItem[];
  width?: number;
  height?: number;
}

interface PlacedWord {
  text: string;
  x: number;
  y: number;
  fontSize: number;
  color: string;
  rotation: number;
}

const COLORS = [
  '#F59E0B', '#10B981', '#F43F5E', '#6366F1', '#8B5CF6',
  '#06B6D4', '#EC4899', '#84CC16', '#F97316', '#14B8A6',
  '#E879F9', '#A3E635', '#FB923C', '#22D3EE', '#FBBF24',
];

export default function WordCloudCanvas({
  words,
  width = 800,
  height = 400,
}: WordCloudCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const renderCloud = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || words.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // 清空画布
    ctx.clearRect(0, 0, width, height);

    const maxValue = Math.max(...words.map((w) => w.value));
    const minValue = Math.min(...words.map((w) => w.value));
    const range = maxValue - minValue || 1;

    const placedWords: PlacedWord[] = [];
    const occupiedRects: Array<{ x: number; y: number; w: number; h: number }> = [];

    // 按频率排序，大的先放
    const sortedWords = [...words].sort((a, b) => b.value - a.value);

    for (let i = 0; i < sortedWords.length; i++) {
      const word = sortedWords[i];
      const normalizedValue = (word.value - minValue) / range;
      const fontSize = Math.max(12, Math.round(14 + normalizedValue * 36));
      const color = COLORS[i % COLORS.length];

      ctx.font = `${fontSize}px "PingFang SC", "Microsoft YaHei", sans-serif`;
      const metrics = ctx.measureText(word.text);
      const textWidth = metrics.width + 8;
      const textHeight = fontSize + 6;

      // 尝试放置（螺旋搜索）
      let placed = false;
      const centerX = width / 2;
      const centerY = height / 2;

      for (let attempt = 0; attempt < 500 && !placed; attempt++) {
        const angle = attempt * 0.15;
        const radius = attempt * 1.2;
        const x = centerX + radius * Math.cos(angle) - textWidth / 2;
        const y = centerY + radius * Math.sin(angle) - textHeight / 2;

        // 边界检查
        if (x < 0 || y < 0 || x + textWidth > width || y + textHeight > height) continue;

        // 碰撞检测
        let collision = false;
        for (const rect of occupiedRects) {
          if (
            x < rect.x + rect.w &&
            x + textWidth > rect.x &&
            y < rect.y + rect.h &&
            y + textHeight > rect.y
          ) {
            collision = true;
            break;
          }
        }

        if (!collision) {
          occupiedRects.push({ x, y, w: textWidth, h: textHeight });
          placedWords.push({
            text: word.text,
            x: x + 4,
            y: y + fontSize - 2,
            fontSize,
            color,
            rotation: 0,
          });
          placed = true;
        }
      }
    }

    // 渲染所有放置的词
    for (const pw of placedWords) {
      ctx.save();
      ctx.font = `bold ${pw.fontSize}px "PingFang SC", "Microsoft YaHei", sans-serif`;
      ctx.fillStyle = pw.color;
      ctx.globalAlpha = 0.9;

      // 添加微弱光晕效果
      ctx.shadowColor = pw.color;
      ctx.shadowBlur = pw.fontSize > 30 ? 6 : 2;

      ctx.fillText(pw.text, pw.x, pw.y);
      ctx.restore();
    }
  }, [words, width, height]);

  useEffect(() => {
    renderCloud();
    const handleResize = () => renderCloud();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [renderCloud]);

  return (
    <div ref={containerRef} className="relative w-full">
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: `${height}px`, maxWidth: `${width}px` }}
        className="mx-auto"
      />
    </div>
  );
}
