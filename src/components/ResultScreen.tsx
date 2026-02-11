import { useMemo } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { results } from '../data/results';
import { ShareButtons } from './ShareButtons';
import type { AxisScores } from '../data/types';

interface ResultScreenProps {
  code: string;
  scores: AxisScores;
  onRestart: () => void;
}

// タイプごとの背景色（グラデーション）
const typeColors: Record<string, { from: string; to: string }> = {
  '0000': { from: '#1e3a5f', to: '#2d5a87' }, // 深い青
  '0001': { from: '#5c1a1a', to: '#8b2c2c' }, // 深い赤
  '0010': { from: '#1a4a4a', to: '#2d7a7a' }, // ティール
  '0011': { from: '#4a1a4a', to: '#7a2d7a' }, // パープル
  '0100': { from: '#1a3a1a', to: '#2d5a2d' }, // 深い緑
  '0101': { from: '#5a3a1a', to: '#8a5a2d' }, // ブラウン
  '0110': { from: '#2a2a4a', to: '#4a4a7a' }, // インディゴ
  '0111': { from: '#4a2a2a', to: '#7a4a4a' }, // マルーン
  '1000': { from: '#3a3a3a', to: '#5a5a5a' }, // グレー
  '1001': { from: '#5a2a1a', to: '#8a4a2d' }, // オレンジブラウン
  '1010': { from: '#1a2a4a', to: '#2d4a7a' }, // ネイビー
  '1011': { from: '#3a1a3a', to: '#5a2d5a' }, // ダークパープル
  '1100': { from: '#2a3a2a', to: '#4a5a4a' }, // オリーブ
  '1101': { from: '#4a3a1a', to: '#7a5a2d' }, // ゴールドブラウン
  '1110': { from: '#1a3a4a', to: '#2d5a7a' }, // スチールブルー
  '1111': { from: '#2a1a2a', to: '#4a2d4a' }, // ダークマゼンタ
};

export function ResultScreen({ code, scores, onRestart }: ResultScreenProps) {
  const result = results[code];
  const colors = typeColors[code] || { from: '#1e3a5f', to: '#2d5a87' };

  // 運の悪さはランダム（1〜5）
  const luck = useMemo(() => Math.floor(Math.random() * 5) + 1, []);

  // レーダーチャートのデータ（スコア0〜3を1〜4にマッピング）
  const chartData = [
    { subject: '膀胱の硬さ', value: scores.T + 1 },
    { subject: 'バッテリー執着度', value: scores.B + 1 },
    { subject: '既読スルー力', value: scores.M + 1 },
    { subject: '声のデカさ', value: scores.S + 1 },
    { subject: '運の悪さ', value: luck },
  ];

  if (!result) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <p className="text-white">結果が見つかりません: {code}</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen py-8 px-4"
      style={{
        background: `linear-gradient(135deg, ${colors.from} 0%, ${colors.to} 100%)`,
      }}
    >
      <div className="max-w-xl mx-auto">
        {/* メインタイトル */}
        <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-2 font-sans">
          {result.mainTitle}
        </h1>

        {/* サブタイトル */}
        <p className="text-lg md:text-xl text-gray-200 text-center mb-8 font-serif italic">
          {result.subTitle}
        </p>

        {/* 解説文 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
          <p className="text-white leading-relaxed whitespace-pre-wrap">
            {result.description}
          </p>
        </div>

        {/* レーダーチャート */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-8">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={chartData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                <PolarGrid stroke="rgba(255,255,255,0.3)" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: 'white', fontSize: 11 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 5]}
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }}
                  tickCount={6}
                />
                <Radar
                  name="スコア"
                  dataKey="value"
                  stroke="#fbbf24"
                  fill="#fbbf24"
                  fillOpacity={0.5}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-gray-300 text-sm mt-2">
            ※運の悪さは天が決めます
          </p>
        </div>

        {/* 似た者同士 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-4">
          <h2 className="text-lg font-bold text-yellow-400 mb-2">似た者同士</h2>
          <p className="text-white font-bold mb-1">{result.similar.title}</p>
          <p className="text-gray-300 text-sm">{result.similar.comment}</p>
        </div>

        {/* 正反対 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-bold text-red-400 mb-2">正反対</h2>
          <p className="text-white font-bold mb-1">{result.opposite.title}</p>
          <p className="text-gray-300 text-sm">{result.opposite.comment}</p>
        </div>

        {/* SNSシェアボタン */}
        <div className="mb-6">
          <ShareButtons typeName={result.mainTitle} subTitle={result.subTitle} />
        </div>

        {/* もう一度診断するボタン */}
        <button
          onClick={onRestart}
          className="w-full py-4 px-6 text-lg font-bold rounded-xl bg-white text-gray-800 hover:bg-gray-100 active:bg-gray-200 transition-colors"
        >
          もう一度診断する
        </button>
      </div>
    </div>
  );
}
