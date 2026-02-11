import { useState, useEffect } from 'react';
import { StartScreen } from './components/StartScreen';
import { QuestionScreen } from './components/QuestionScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultScreen } from './components/ResultScreen';
import type { AxisScores } from './data/types';

type Screen = 'start' | 'question' | 'loading' | 'result';

function App() {
  const [screen, setScreen] = useState<Screen>('start');
  const [resultCode, setResultCode] = useState<string | null>(null);
  const [resultScores, setResultScores] = useState<AxisScores | null>(null);

  const handleStart = () => {
    setScreen('question');
  };

  const handleComplete = (code: string, scores: AxisScores) => {
    setResultCode(code);
    setResultScores(scores);
    setScreen('loading');
  };

  const handleRestart = () => {
    setResultCode(null);
    setResultScores(null);
    setScreen('start');
  };

  // ローディング画面を2〜3秒表示してから結果画面へ
  useEffect(() => {
    if (screen === 'loading') {
      const delay = 2000 + Math.random() * 1000; // 2〜3秒
      const timer = setTimeout(() => {
        setScreen('result');
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  if (screen === 'start') {
    return <StartScreen onStart={handleStart} />;
  }

  if (screen === 'loading') {
    return <LoadingScreen />;
  }

  if (screen === 'result' && resultCode && resultScores) {
    return (
      <ResultScreen
        code={resultCode}
        scores={resultScores}
        onRestart={handleRestart}
      />
    );
  }

  return <QuestionScreen onComplete={handleComplete} />;
}

export default App;
