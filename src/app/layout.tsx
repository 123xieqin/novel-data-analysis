import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: '网络小说平台数据分析',
  description: '基于起点中文网仙侠类小说的数据采集、情感分析与可视化研究报告',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="font-sans antialiased">
        <Inspector />
        {children}
      </body>
    </html>
  );
}
