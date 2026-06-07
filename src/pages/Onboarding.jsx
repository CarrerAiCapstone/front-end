import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { fetchRole, fetchRoleSkills, submitQuiz } from '../services/api';
import Quiz from '../components/Quiz';
import ConfirmStep from '../components/ConfirmStep';

function Onboarding() {
  const location = useLocation();
  const navigate = useNavigate();
  const roleId = location.state?.roleId;

  const [step, setStep] = useState(1);
  const [role, setRole] = useState(null);
  const [roleSkills, setRoleSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('');
  const [userStatus, setUserStatus] = useState('');
  const [userMajor, setUserMajor] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [errors, setErrors] = useState({});
  const [fetchError, setFetchError] = useState('');
  const [quizScores, setQuizScores] = useState(null);
  const [quizSubmitting, setQuizSubmitting] = useState(false);

  useEffect(() => {
    if (!roleId) {
      navigate('/');
      return;
    }
    setLoading(true);
    Promise.all([
      fetchRole(roleId),
      fetchRoleSkills(roleId)
    ])
      .then(([roleData, skillsData]) => {
        setRole(roleData);
        setRoleSkills(skillsData.skills || skillsData);
        setFetchError('');
      })
      .catch((err) => {
        setFetchError(err.message || 'Data role belum berhasil dimuat.');
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, [roleId, navigate]);

  const validateStep = () => {
    const newErrors = {};

    if (step === 1) {
      if (!roleId) {
        newErrors.roleId = 'Profesi tidak dipilih. Silakan pilih profesi terlebih dahulu.';
      }
      if (!userName.trim()) {
        newErrors.userName = 'Namamu belum diisi.';
      }
    }

    if (step === 2) {
      if (!quizScores) {
        newErrors.skills = 'Selesaikan dulu mini quiz-nya, lalu kita lanjut.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    setErrors({});
    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) {
      setErrors({});
      setStep(step - 1);
    }
  };

  const handleQuizComplete = async (answers) => {
    setQuizSubmitting(true);
    try {
      const result = await submitQuiz(roleId, answers);
      setQuizScores(result);
      const masteredSkills = result.mastered_skills || [];
      setSelectedSkills(masteredSkills);
      setErrors({});
      setStep(3);
    } catch (err) {
      setErrors({ skills: err.message || 'Jawabanmu belum berhasil diproses. Coba sekali lagi, ya.' });
    } finally {
      setQuizSubmitting(false);
    }
  };

  const handleConfirm = () => {
    if (!roleId) {
      setErrors({ roleId: 'Profesi tidak dipilih. Silakan pilih profesi terlebih dahulu.' });
      return;
    }
    navigate('/loading', {
      state: {
        roleId,
        userName,
        userStatus,
        userMajor,
        selectedSkills,
      },
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-pulse text-gray-400">Sebentar, kami sedang mengambil data role-mu...</div>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Gagal Memuat Data</h2>
          <p className="text-sm text-gray-500 mb-6">{fetchError}</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Muat Ulang
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2.5 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </div>
    );
  }

  const roleObj = role || {};

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="px-6 py-4 bg-white border-b">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="text-lg font-bold text-primary-700">CareerPath AI</div>
          <div className="text-sm text-gray-500">Langkah {step} dari 3</div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full transition-colors ${
                s <= step ? 'bg-primary-500' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        {/* ── Step 1: Role selection and profile ── */}
        {step === 1 && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Kenalan Dulu, Yuk
            </h2>

            {errors.roleId && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{errors.roleId}</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nama
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => {
                    setUserName(e.target.value);
                    if (e.target.value.trim()) {
                      setErrors((prev) => ({ ...prev, userName: '' }));
                    }
                  }}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 ${
                    errors.userName ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Tulis nama yang biasa kamu pakai"
                />
                {errors.userName && (
                  <p className="mt-1 text-sm text-red-500">{errors.userName}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={userStatus}
                  onChange={(e) => setUserStatus(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">-- Pilih statusmu --</option>
                  <option value="student">Mahasiswa</option>
                  <option value="fresh_graduate">Fresh Graduate</option>
                  <option value="professional">Profesional</option>
                  <option value="career_switcher">Career Switcher</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Jurusan / Bidang Studi
                </label>
                <input
                  type="text"
                  value={userMajor}
                  onChange={(e) => setUserMajor(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="Contoh: Teknik Informatika atau Sistem Informasi"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Cek Pemahaman Dasar
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Jawab beberapa soal singkat untuk melihat gambaran awal kemampuanmu di {roleObj.name}. Setiap skill akan diwakili oleh satu soal.
            </p>

            {errors.skills && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{errors.skills}</p>
              </div>
            )}

            {quizSubmitting ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4" />
                <p className="text-sm text-gray-500">Sebentar, jawabanmu sedang kami cek...</p>
              </div>
            ) : (
              <Quiz
                roleSkills={roleSkills}
                roleId={roleId}
                onComplete={handleQuizComplete}
              />
            )}
          </div>
        )}

        {step === 3 && (
          <ConfirmStep
            userName={userName}
            userStatus={userStatus}
            userMajor={userMajor}
            role={roleObj}
            selectedSkills={selectedSkills}
            roleSkills={roleSkills}
            quizScores={quizScores}
          />
        )}

        <div className="flex gap-3 mt-6">
          {step > 1 && (
            <button
              onClick={handleBack}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Kembali
            </button>
          )}
          {step === 1 && (
            <button
              onClick={handleNext}
              className="flex-1 px-6 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Lanjut ke Quiz
            </button>
          )}
          {step === 3 && (
            <button
              onClick={handleConfirm}
              className="flex-1 px-6 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Lihat Hasil Analisis
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Onboarding;
