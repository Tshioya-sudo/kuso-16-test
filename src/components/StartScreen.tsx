interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-900 flex flex-col items-center justify-center p-4">
      <div className="text-center max-w-md">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-sans">
          クソ版16診断テスト
        </h1>
        <p className="text-gray-300 text-lg mb-8 font-serif">
          12の質問に答えるだけで、あなたのクソな本性が明らかに。
        </p>
        <button
          onClick={onStart}
          className="py-4 px-8 text-xl font-bold rounded-xl bg-indigo-500 text-white hover:bg-indigo-600 active:bg-indigo-700 transition-colors shadow-lg"
        >
          診断スタート
        </button>
      </div>
    </div>
  );
}
