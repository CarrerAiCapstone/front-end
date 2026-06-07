function CourseCard({ course }) {
  return (
    <a
      href={course.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block p-3 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-sm transition-all"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-gray-900 truncate">
            {course.title}
          </h4>
          <p className="text-xs text-gray-500 mt-0.5">{course.provider}</p>
        </div>
        <span className="text-xs font-medium text-amber-600 flex-shrink-0">
          {course.rating}
        </span>
      </div>
      <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
        <span>{course.duration_hours} jam</span>
        <span>{course.level}</span>
        {course.is_free && <span className="text-green-600">Gratis</span>}
      </div>
    </a>
  );
}

export default CourseCard;
