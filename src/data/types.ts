// 判定軸の型
export type Axis = 'T' | 'B' | 'M' | 'S';

// 質問データの型
export interface Question {
  id: number;
  text: string;
  axis: Axis;
  // Yes=1点の場合true、Yes=0点（反転）の場合false
  yesIsPositive: boolean;
}

// 各軸のスコア（0〜3）
export interface AxisScores {
  T: number;
  B: number;
  M: number;
  S: number;
}

// 診断結果の型
export interface DiagnosisResult {
  code: string; // "0000" 〜 "1111"
  mainTitle: string;
  subTitle: string;
  description: string;
  similar: {
    code: string;
    title: string;
    comment: string;
  };
  opposite: {
    code: string;
    title: string;
    comment: string;
  };
}

// 回答の型
export interface Answer {
  questionId: number;
  answer: boolean; // true = はい, false = いいえ
}
