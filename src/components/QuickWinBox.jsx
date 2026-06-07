function QuickWinBox({ quickWin }) {
  if (!quickWin) {
    return (
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
        <h3 className="text-lg font-semibold text-green-800 mb-2">Quick Win</h3>
        <p className="text-sm text-green-600">Sejauh ini belum ada gap mendesak yang perlu kamu dahulukan.</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 h-full">
      <div className="flex items-center gap-2 mb-3">
        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
        </svg>
        <h3 className="text-lg font-semibold text-green-800">Quick Win</h3>
      </div>

      <p className="text-sm text-green-700 mb-3">
        Kalau mau mulai dari yang paling terasa dampaknya, fokus dulu ke skill ini:
      </p>

      <div className="bg-white rounded-lg p-3 mb-3">
        <div className="font-medium text-gray-900">{quickWin.display_name || quickWin.skill_name}</div>
        <div className="text-sm text-gray-500 mt-1">
          Perkiraan waktu belajar: {quickWin.estimated_hours || 10} jam
        </div>
      </div>

      <p className="text-xs text-green-600">
        Mulai dari sini supaya progres belajarmu terasa lebih ringan dan cepat kelihatan hasilnya.
      </p>
    </div>
  );
}

export default QuickWinBox;
