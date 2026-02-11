export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
      <div className="text-center">
        <div className="mb-8">
          <div className="inline-block w-16 h-16 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" />
        </div>
        <p className="text-2xl font-bold text-white mb-2">診断中...</p>
        <p className="text-gray-400">あなたのクソな本性を分析しています</p>
      </div>
    </div>
  );
}
