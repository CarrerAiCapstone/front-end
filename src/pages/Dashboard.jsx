import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ReadinessMeter from '../components/ReadinessMeter';
import LearningPath from '../components/LearningPath';
import QuickWinBox from '../components/QuickWinBox';
import SaveShareModal from '../components/SaveShareModal';

function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    readiness = 0,
    matched_skills = [],
    gap_skills = [],
    learning_path = [],
    quick_win = null,
    alternatives = [],
    career_levels = [],
    current_level = null,
    next_level = null,
    apiError = null,
    warning = null,
    suggestion = null,
    celebration = null,
    hasAlternatives = false,
    userName = 'Pengguna',
    roleId,
  } = location.state || {};

  const [showShareModal, setShowShareModal] = useState(false);

  if (!roleId) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="px-6 py-4 bg-white border-b">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="text-lg font-bold text-primary-700">CareerPath AI</div>
          <button
            onClick={() => navigate('/')}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            Ganti Profesi
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Halo, {userName}!
          </h1>
          <p className="text-gray-500 mt-1">
            Ini gambaran singkat posisi kamu saat ini, plus langkah yang paling masuk akal untuk dikejar duluan.
          </p>
        </div>

        {/* ── API Error Card ── */}
        {apiError && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-red-800 mb-1">Hasil Belum Siap</h3>
                <p className="text-sm text-red-600 mb-4">
                  Hasil analisis belum berhasil dimuat. Coba jalankan ulang supaya ringkasanmu bisa tampil dengan benar.
                </p>
                <button
                  onClick={() => navigate('/onboarding', { state: { roleId } })}
                  className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
                >
                  Coba Lagi
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Low Readiness Warning Banner (<10%) ── */}
        {!apiError && readiness < 0.1 && readiness > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-amber-800 mb-1">
                  Kesiapan Masih Rendah
                </h3>
                <p className="text-sm text-amber-600 mb-4">
                  {warning?.message || suggestion || 'Jarakmu ke role ini masih cukup jauh, tapi bukan berarti tidak bisa dikejar. Mulai dari skill yang dampaknya paling terasa dulu.'}
                </p>
                {(hasAlternatives || alternatives.length > 0) && (
                  <button
                    onClick={() => {
                      document.getElementById('alternatives-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-4 py-2 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition-colors"
                  >
                    Lihat Alternatif Lain
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── Celebration for 100% Readiness ── */}
        {!apiError && (celebration || readiness >= 1) && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-green-800 mb-1">Kamu Sudah Siap Apply</h3>
                <p className="text-sm text-green-600">
                  {celebration?.message || 'Fondasi kamu untuk role ini sudah kuat. Langkah berikutnya adalah merapikan portofolio dan memperkuat bukti kerja.'}
                </p>
                {celebration?.action && (
                  <p className="text-sm text-green-700 mt-2 font-medium">{celebration.action}</p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <ReadinessMeter readiness={readiness} matchedCount={matched_skills.length} gapCount={gap_skills.length} />
          </div>
          <div>
            <QuickWinBox quickWin={quick_win} />
          </div>
        </div>

        {career_levels.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Peta Level Karir</h2>

            {current_level && (
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-4">
                <div className="text-sm text-primary-600 font-medium">Posisimu Sekarang</div>
                <div className="text-xl font-bold text-primary-800">{current_level.level_name}</div>
                <div className="text-sm text-primary-600 mt-1">{current_level.description}</div>
                <div className="text-sm text-primary-500 mt-1">Target kompensasi: {current_level.salary_range} · {current_level.typical_years}</div>
              </div>
            )}

            <div className="space-y-3">
              {career_levels.map((level, idx) => (
                <div key={idx} className={`p-4 rounded-lg border ${level.is_current_level ? 'border-primary-300 bg-primary-50' : 'border-gray-200 bg-gray-50'} flex items-center justify-between`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${level.is_current_level ? 'bg-primary-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
                      {idx + 1}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{level.level_name}</div>
                      <div className="text-sm text-gray-500">{level.salary_range} · {level.typical_years}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-700">Butuh:</div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {level.additional_skills.slice(0, 3).map(skill => (
                        <span key={skill} className="text-xs px-1.5 py-0.5 bg-gray-200 rounded text-gray-600">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {next_level && (
              <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <span className="text-green-600 font-bold">Langkah Berikutnya: {next_level.level_name}</span>
                </div>
                <p className="text-sm text-green-700 mt-1">{next_level.description}</p>
                <div className="mt-2 text-sm text-green-600">Target kompensasi: {next_level.salary_range}</div>
              </div>
            )}
          </div>
        )}

        <div className="mb-8">
          <LearningPath learningPath={learning_path} />
        </div>

        {gap_skills.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Skill Prioritas ({gap_skills.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {gap_skills.map((skill) => (
                <span
                  key={skill.skill_name || skill}
                  className="px-3 py-1.5 bg-amber-50 text-amber-700 text-sm rounded-lg border border-amber-200"
                >
                  {skill.display_name || skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {matched_skills.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Skill yang Sudah Kuat ({matched_skills.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {matched_skills.map((skill) => (
                <span
                  key={skill.skill_name || skill}
                  className="px-3 py-1.5 bg-green-50 text-green-700 text-sm rounded-lg border border-green-200"
                >
                  {skill.display_name || skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {alternatives.length > 0 && (
          <div id="alternatives-section" className="bg-white rounded-xl p-6 shadow-sm mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Role Alternatif yang Lebih Dekat
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {alternatives.map((alt) => (
                <button
                  key={alt.id}
                  onClick={() =>
                    navigate('/onboarding', {
                      state: { roleId: alt.id },
                    })
                  }
                  className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors text-left"
                >
                  <div className="font-medium text-gray-900">{alt.name}</div>
                  <div className="text-sm text-gray-500">
                    {alt.match_percentage || 0}% match
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-center">
          <button
            onClick={() => setShowShareModal(true)}
            className="px-6 py-2.5 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            Simpan Hasil Ini
          </button>
        </div>
      </main>

      {showShareModal && (
        <SaveShareModal
          onClose={() => setShowShareModal(false)}
          userName={userName}
          readiness={readiness <= 1.0 ? Math.round(readiness * 100) : Math.round(readiness)}
        />
      )}
    </div>
  );
}

export default Dashboard;
