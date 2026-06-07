import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { analyzeRole } from '../services/api';

const FUN_FACTS = [
  'Tahukah kamu? Python adalah bahasa pemrograman paling populer di dunia menurut TIOBE Index 2024.',
  'Data Scientist adalah profesi paling dicari di LinkedIn selama 5 tahun berturut-turut.',
  'Rata-rata gaji Frontend Developer di Indonesia adalah Rp 8-15 juta per bulan.',
  '70% perusahaan teknologi lebih mementingkan portofolio daripada ijazah.',
  'SQL adalah skill paling sering diminta di lowongan kerja teknologi.',
];

const TIMEOUT_SECONDS = 30;

function Loading() {
  const location = useLocation();
  const navigate = useNavigate();
  const { roleId, userName, selectedSkills } = location.state || {};

  const [progress, setProgress] = useState(0);
  const [currentFact] = useState(() => FUN_FACTS[Math.floor(Math.random() * FUN_FACTS.length)]);
  const [statusText, setStatusText] = useState('Kami sedang merangkum kemampuanmu...');
  const [loadingState, setLoadingState] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const analysisDoneRef = useRef(false);

  useEffect(() => {
    if (!roleId) {
      navigate('/');
      return;
    }

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    const elapsedTimer = setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next >= TIMEOUT_SECONDS && !analysisDoneRef.current) {
          setLoadingState('timeout');
          setErrorMessage('Analisisnya lebih lama dari biasanya. Server mungkin sedang ramai sekarang.');
          clearInterval(elapsedTimer);
          clearInterval(timer);
          return next;
        }
        return next;
      });
    }, 1000);

    setTimeout(() => setStatusText('Kami sedang mencocokkan skill-mu dengan role pilihan...'), 2000);
    setTimeout(() => setStatusText('Sedang menyusun langkah belajar yang paling relevan...'), 4000);

    analyzeRole({
      role_id: roleId,
      user_name: userName || 'Pengguna',
      user_skills: selectedSkills || [],
    })
      .then((result) => {
        analysisDoneRef.current = true;
        clearInterval(elapsedTimer);
        setProgress(100);
        setTimeout(() => {
          navigate('/dashboard', {
            state: { ...result, userName: userName || 'Pengguna', roleId },
          });
        }, 500);
      })
      .catch((err) => {
        analysisDoneRef.current = true;
        clearInterval(elapsedTimer);
        setLoadingState('error');
        setErrorMessage(err.message || 'Analisisnya belum berhasil dijalankan. Coba lagi sebentar, ya.');
        console.error(err);
      });

    return () => {
      clearInterval(timer);
      clearInterval(elapsedTimer);
    };
  }, [roleId, userName, selectedSkills, navigate]);

  const handleRetry = () => {
    setLoadingState('loading');
    setProgress(0);
    setElapsedSeconds(0);
    setStatusText('Kami sedang merangkum kemampuanmu...');
    setErrorMessage('');
    analysisDoneRef.current = false;

    navigate('/loading', {
      state: { roleId, userName, selectedSkills },
      replace: true,
    });
  };

  const handleBack = () => {
    navigate('/onboarding', { state: { roleId } });
  };

  if (loadingState === 'timeout') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-white flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto bg-amber-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>

          <h2 className="text-xl font-semibold text-gray-900 mb-2">Butuh Waktu Lebih Lama</h2>
          <p className="text-sm text-gray-500 mb-6">{errorMessage}</p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleRetry}
              className="px-6 py-2.5 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Coba Lagi
            </button>
            <button
              onClick={handleBack}
              className="px-6 py-2.5 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loadingState === 'error') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-white flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
          </div>

          <h2 className="text-xl font-semibold text-gray-900 mb-2">Analisis Belum Berhasil</h2>
          <p className="text-sm text-gray-500 mb-6">{errorMessage}</p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleRetry}
              className="px-6 py-2.5 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Coba Lagi
            </button>
            <button
              onClick={handleBack}
              className="px-6 py-2.5 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="w-16 h-16 mx-auto border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        </div>

        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Menyusun Ringkasan untukmu
        </h2>
        <p className="text-sm text-gray-500 mb-8">{statusText}</p>

        <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-4">
          <div
            className="h-3 bg-primary-600 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-gray-500 mb-8">{progress}%</p>

        <div className="p-4 bg-primary-50 rounded-lg text-left">
          <p className="text-sm text-primary-700">{currentFact}</p>
        </div>
      </div>
    </div>
  );
}

export default Loading;
