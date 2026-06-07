function ConfirmStep({ userName, userStatus, userMajor, role, selectedSkills, roleSkills, quizScores }) {
  const statusLabels = {
    student: 'Mahasiswa',
    fresh_graduate: 'Fresh Graduate',
    professional: 'Profesional',
    career_switcher: 'Career Switcher',
  };

  const gapSkills = roleSkills.filter(
    (s) => !selectedSkills.includes(s.skill_name)
  );
  const matchedSkills = roleSkills.filter((s) =>
    selectedSkills.includes(s.skill_name)
  );

  const readiness =
    roleSkills.length > 0
      ? ((matchedSkills.length / roleSkills.length) * 100).toFixed(0)
      : 0;

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Cek Ulang Ringkasanmu</h2>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-gray-500">Nama</span>
          <p className="font-medium text-gray-900">{userName}</p>
        </div>
        <div>
          <span className="text-gray-500">Status</span>
          <p className="font-medium text-gray-900">{statusLabels[userStatus] || '-'}</p>
        </div>
        <div>
          <span className="text-gray-500">Jurusan</span>
          <p className="font-medium text-gray-900">{userMajor || '-'}</p>
        </div>
        <div>
          <span className="text-gray-500">Role Tujuan</span>
          <p className="font-medium text-gray-900">{role.name}</p>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">
          Skill yang Sudah Kamu Kuasai ({matchedSkills.length})
        </h3>
        <div className="flex flex-wrap gap-2">
          {matchedSkills.map((s) => (
            <span
              key={s.skill_name}
              className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full"
            >
              {s.display_name}
            </span>
          ))}
        </div>
      </div>

      {quizScores && (
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Ringkasan Hasil Quiz
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {roleSkills.map((s) => {
              const score = quizScores.scores?.[s.skill_name];
              if (score === undefined) return null;
              const mastered = score >= 60;
              return (
                <div key={s.skill_name} className="flex items-center gap-2 p-2 rounded-lg bg-gray-50">
                  <span className="flex-1 text-xs text-gray-700">{s.display_name}</span>
                  <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
                    mastered ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {Math.round(score)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">
          Skill yang Perlu Dikejar Dulu ({gapSkills.length})
        </h3>
        <div className="flex flex-wrap gap-2">
          {gapSkills.map((s) => (
            <span
              key={s.skill_name}
              className="px-2 py-1 bg-amber-100 text-amber-700 text-xs rounded-full"
            >
              {s.display_name}
            </span>
          ))}
        </div>
      </div>

      <div className="p-4 bg-primary-50 rounded-lg">
        <div className="text-sm text-primary-700 font-medium">
          Gambaran kesiapan awalmu: {readiness}%
        </div>
        <div className="mt-2 h-2 bg-primary-200 rounded-full">
          <div
            className="h-2 bg-primary-600 rounded-full transition-all"
            style={{ width: `${readiness}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default ConfirmStep;
