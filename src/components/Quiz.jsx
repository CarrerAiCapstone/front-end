import { useState, useEffect } from 'react';
import { fetchQuizQuestions } from '../services/api';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

function Quiz({ roleSkills, roleId, onComplete }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!roleId) return;
    fetchQuizQuestions(roleId)
      .then((data) => {
        setQuestions(data.questions || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Soalnya belum berhasil dimuat.');
        setLoading(false);
      });
  }, [roleId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg"
        >
          Coba Muat Lagi
        </button>
      </div>
    );
  }

  if (questions.length === 0) {
    return <p className="text-center py-12 text-gray-500">Belum ada soal yang bisa ditampilkan untuk role ini.</p>;
  }

  const totalQuestions = questions.length;
  const currentQ = questions[currentIndex];
  const progress = ((Object.keys(answers).length) / totalQuestions) * 100;

  const handleAnswer = (questionId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = () => {
    onComplete(answers);
  };

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === totalQuestions;

  const getSkillName = () => {
    if (!currentQ || !roleSkills) return '';
    const skill = roleSkills.find((s) => s.name === currentQ.skill_name);
    return skill?.display_name || currentQ.skill_name;
  };

  const getSkillCategory = () => {
    if (!currentQ || !roleSkills) return '';
    const skill = roleSkills.find((s) => s.name === currentQ.skill_name);
    return skill?.category || '';
  };

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500">
            {answeredCount} dari {totalQuestions} soal terjawab
          </span>
          <span className="text-sm font-medium text-primary-600">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-2 bg-primary-600 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-6">
        {questions.map((q, idx) => (
          <button
            key={q.id}
            onClick={() => setCurrentIndex(idx)}
            className={`w-8 h-8 text-xs font-medium rounded-full transition-colors ${
              answers[q.id] !== undefined
                ? 'bg-primary-600 text-white'
                : idx === currentIndex
                  ? 'ring-2 ring-primary-500 bg-primary-50 text-primary-700'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="mb-1">
          <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
            {getSkillCategory()}
          </span>
          <span className="text-xs text-gray-400 ml-2">{getSkillName()}</span>
          <span className="text-xs text-gray-400 ml-2">
            Soal {currentIndex + 1} dari {totalQuestions}
          </span>
        </div>

        <h3 className="text-base font-semibold text-gray-900 mt-3 mb-5 leading-relaxed">
          {currentQ.question}
        </h3>

        <div className="space-y-2.5">
          {currentQ.options.map((option, oi) => {
            const isSelected = answers[currentQ.id] === oi;
            return (
              <label
                key={oi}
                htmlFor={`${currentQ.id}-${oi}`}
                className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                  isSelected
                    ? 'border-primary-500 bg-primary-50 ring-1 ring-primary-500'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <input
                  id={`${currentQ.id}-${oi}`}
                  type="radio"
                  name={`question-${currentQ.id}`}
                  value={oi}
                  checked={isSelected}
                  onChange={() => handleAnswer(currentQ.id, oi)}
                  className="sr-only"
                />
                <span
                  className={`flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium ${
                    isSelected
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {OPTION_LABELS[oi]}
                </span>
                <span className="text-sm text-gray-700 pt-0.5">{option}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="flex gap-3 mt-5">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Sebelumnya
        </button>

        {currentIndex < totalQuestions - 1 ? (
          <button
            onClick={handleNext}
            className="flex-1 px-5 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            Lanjut
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className={`flex-1 px-5 py-2 font-semibold rounded-lg transition-colors ${
              allAnswered
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {allAnswered ? 'Lihat Ringkasan Hasil' : `Jawab dulu semuanya (${totalQuestions - answeredCount} lagi)`}
          </button>
        )}
      </div>
    </div>
  );
}

export default Quiz;
