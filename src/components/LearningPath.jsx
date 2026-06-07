import { useState } from 'react';
import CourseCard from './CourseCard';

function LearningPath({ learningPath }) {
  const [expandedExplanations, setExpandedExplanations] = useState({});

  if (!learningPath || learningPath.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Roadmap Belajar</h2>
        <p className="text-gray-500 text-sm">Belum ada langkah belajar yang perlu ditampilkan sekarang.</p>
      </div>
    );
  }

  const toggleExplanation = (index) => {
    setExpandedExplanations((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const priorityBadge = (priority) => {
    const classes = {
      HIGH: 'bg-red-100 text-red-700',
      MEDIUM: 'bg-amber-100 text-amber-700',
      LOW: 'bg-blue-100 text-blue-700',
    };
    const labels = {
      HIGH: 'Prioritas Tinggi',
      MEDIUM: 'Prioritas Sedang',
      LOW: 'Prioritas Rendah',
    };
    return (
      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${classes[priority] || classes.LOW}`}>
        {labels[priority] || labels.LOW}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Langkah Belajar yang Disarankan</h2>

      <div className="space-y-6">
        {learningPath.map((step, index) => (
          <div key={index} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
              {index < learningPath.length - 1 && (
                <div className="w-0.5 h-full bg-gray-200 mt-2" />
              )}
            </div>

            <div className="flex-1 pb-6">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-medium text-gray-900">{step.display_name || step.skill_name}</h3>
                {priorityBadge(step.priority)}
              </div>
              <p className="text-sm text-gray-500 mb-3">
                Perkiraan waktu belajar: {step.estimated_hours || 20} jam
              </p>

              {step.explanation && (
                <div className="mb-3">
                  <button
                    onClick={() => toggleExplanation(index)}
                    className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-blue-600 transition-colors"
                  >
                    <span>💡</span>
                    <span>Kenapa ini penting duluan?</span>
                    <svg
                      className={`w-3 h-3 transition-transform duration-300 ${expandedExplanations[index] ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {expandedExplanations[index] && (
                    <div className="mt-2 bg-blue-50 rounded-lg p-3 text-sm text-blue-800 leading-relaxed animate-fadeIn">
                      {step.explanation}
                    </div>
                  )}
                </div>
              )}

              {step.courses && step.courses.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {step.courses.slice(0, 3).map((course, ci) => (
                    <CourseCard key={ci} course={course} />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LearningPath;
