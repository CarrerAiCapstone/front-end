function ReadinessMeter({ readiness, matchedCount, gapCount }) {
  const percentage = readiness <= 1.0 ? Math.round(readiness * 100) : Math.round(readiness);

  const getColor = (val) => {
    if (val >= 70) return 'bg-green-500';
    if (val >= 40) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getLabel = (val) => {
    if (val >= 70) return 'Sudah Kuat';
    if (val >= 40) return 'Tinggal Diperkuat';
    return 'Perlu Dikejar';
  };

  const getMessage = (val) => {
    if (val >= 70) return 'Fondasimu untuk role ini sudah kuat. Tinggal rapikan gap kecil dan perkuat bukti kerja.';
    if (val >= 40) return 'Kamu sudah punya modal yang cukup. Fokus ke skill prioritas supaya peluangmu naik lebih cepat.';
    return 'Masih ada beberapa hal penting yang perlu dikejar. Mulai dari yang paling berdampak dulu.';
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Gambaran Kesiapan</h2>

      <div className="flex items-end gap-3 mb-4">
        <span className="text-5xl font-extrabold text-gray-900">{percentage}%</span>
        <span className={`text-sm font-medium px-2 py-1 rounded-full text-white ${getColor(percentage)}`}>
          {getLabel(percentage)}
        </span>
      </div>

      <div className="h-4 bg-gray-200 rounded-full overflow-hidden mb-4">
        <div
          className={`h-4 ${getColor(percentage)} rounded-full transition-all duration-1000`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="text-sm text-gray-600 mb-4">{getMessage(percentage)}</p>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{matchedCount}</div>
        <div className="text-xs text-green-700">Skill yang Sudah Nyambung</div>
      </div>
      <div className="p-3 bg-amber-50 rounded-lg">
        <div className="text-2xl font-bold text-amber-600">{gapCount}</div>
        <div className="text-xs text-amber-700">Skill yang Masih Perlu Dikejar</div>
      </div>
      </div>
    </div>
  );
}

export default ReadinessMeter;
