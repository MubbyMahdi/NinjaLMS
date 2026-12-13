import React from "react";

const CourseCard = ({ course, onViewCourse, completedLessons }) => {
  const completedCount = course.lessons.filter((lesson) =>
    completedLessons.includes(lesson.id),
  ).length;

  const progress = Math.round((completedCount / course.lessons.length) * 100);

  const isCompleted = completedCount === course.lessons.length;

  return (
    <div className="bg-white rounded-xl shadow-md border p-6 hover:shadow-xl transition duration-300">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">
          {course.icon} {course.title}
        </h2>

        {isCompleted && (
          <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
            Completed
          </span>
        )}
      </div>

      <p className="text-sm text-blue-600 font-medium mb-2">
        {course.category}
      </p>

      <p className="text-gray-600 mb-2">Instructor: {course.instructor}</p>

      <p className="text-gray-500 text-sm mb-4">{course.description}</p>

      <p className="text-sm text-gray-600 mb-2">
        {course.lessons.length} Lessons
      </p>

      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-600">Progress</span>
        <span className="font-semibold">{progress}%</span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2 mb-5">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button
        onClick={() => onViewCourse(course)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
      >
        View Course
      </button>
    </div>
  );
};

export default CourseCard;
