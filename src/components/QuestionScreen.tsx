import { useState } from 'react';
import { questions } from '../data/questions';
import type { AxisScores } from '../data/types';

interface QuestionScreenProps {
  onComplete: (code: string, scores: AxisScores) => void;
}

export function QuestionScreen({ onComplete }: QuestionScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState<AxisScores>({ T: 0, B: 0, M: 0, S: 0 });

  const currentQuestion = questions[currentIndex];
  const progress = currentIndex + 1;
  const total = questions.length;

  const handleAnswer = (answer: boolean) => {
    const question = currentQuestion;

    // スコア計算: yesIsPositiveがtrueならYes=1点、falseならYes=0点(No=1点)
    const point = question.yesIsPositive
      ? (answer ? 1 : 0)  // Yes=1点, No=0点
      : (answer ? 0 : 1); // Yes=0点, No=1点 (反転)

    const newScores = {
      ...scores,
      [question.axis]: scores[question.axis] + point,
    };
    setScores(newScores);

    if (currentIndex < questions.length - 1) {
      // 次の質問へ
      setCurrentIndex(currentIndex + 1);
    } else {
      // 全問回答完了 - 4ビットコードを生成
      const code = [
        newScores.T >= 2 ? '1' : '0',
        newScores.B >= 2 ? '1' : '0',
        newScores.M >= 2 ? '1' : '0',
        newScores.S >= 2 ? '1' : '0',
      ].join('');

      console.log('=== 診断結果 ===');
      console.log('スコア:', newScores);
      console.log('結果コード:', code);

      onComplete(code, newScores);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-xl">
        {/* プログレスバー */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>質問 {progress} / {total}</span>
            <span>{Math.round((progress / total) * 100)}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${(progress / total) * 100}%` }}
            />
          </div>
        </div>

        {/* 質問カード */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <p className="text-lg md:text-xl text-gray-800 leading-relaxed mb-8">
            {currentQuestion.text}
          </p>

          {/* 回答ボタン */}
          <div className="flex gap-4">
            <button
              onClick={() => handleAnswer(true)}
              className="flex-1 py-4 px-6 text-lg font-bold rounded-xl bg-indigo-500 text-white hover:bg-indigo-600 active:bg-indigo-700 transition-colors"
            >
              はい
            </button>
            <button
              onClick={() => handleAnswer(false)}
              className="flex-1 py-4 px-6 text-lg font-bold rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 active:bg-gray-400 transition-colors"
            >
              いいえ
            </button>
          </div>
        </div>

        {/* デバッグ情報（開発時のみ表示） */}
        {import.meta.env.DEV && (
          <div className="mt-4 p-4 bg-gray-100 rounded-lg text-sm text-gray-600">
            <p>軸: {currentQuestion.axis} | yesIsPositive: {String(currentQuestion.yesIsPositive)}</p>
            <p>現在のスコア: T={scores.T}, B={scores.B}, M={scores.M}, S={scores.S}</p>
          </div>
        )}
      </div>
    </div>
  );
}
