import React, { useEffect, useState } from "react";
import { getAdminOverview, getStudents } from "../../api/admin";
import CourseManagement from "./CourseManagement";

const courses = [
  {
    id: 1,
    title: "React for Beginners",
    lessons: [
      { id: 101, title: "Introduction to React" },
      { id: 102, title: "Understanding Components" },
      { id: 103, title: "Props and Data" },
      { id: 104, title: "State with useState" },
    ],
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    lessons: [
      { id: 201, title: "What is UI/UX?" },
      { id: 202, title: "Color and Typography" },
      { id: 203, title: "Designing User Flows" },
    ],
  },
  {
    id: 3,
    title: "JavaScript Mastery",
    lessons: [
      { id: 301, title: "JavaScript Fundamentals" },
      { id: 302, title: "Functions and Arrays" },
    ],
  },
  {
    id: 4,
    title: "Data Analysis Basics",
    lessons: [
      { id: 401, title: "Introduction to Data" },
      { id: 402, title: "Understanding Charts" },
    ],
  },
];

export default function AdminDashboard({ user, onLogout }) {
  const [overview, setOverview] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [stats, studentList] = await Promise.all([
          getAdminOverview(),
          getStudents(),
        ]);

        setOverview(stats);
        setStudents(studentList);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (loading) {
    return <p className="p-8">Loading admin dashboard...</p>;
  }

  if (error) {
    return <p className="p-8 text-red-600">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Admin Dashboard</h1>

          <p className="text-gray-600 mt-2">Welcome, {user.name}!</p>
        </div>

        <button
          onClick={onLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      {/* Admin Navigation */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-5 py-3 rounded-lg font-semibold ${
            activeTab === "overview"
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-700"
          }`}
        >
          Overview & Students
        </button>

        <button
          onClick={() => setActiveTab("courses")}
          className={`px-5 py-3 rounded-lg font-semibold ${
            activeTab === "courses"
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-700"
          }`}
        >
          Manage Courses
        </button>
      </div>

      {activeTab === "overview" && (
        <>
          {/* Keep all your existing Statistics,
        Selected Student Progress,
        and Registered Students JSX here. */}

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-500">Total Students</p>
              <h2 className="text-3xl font-bold text-blue-600">
                {overview.totalStudents}
              </h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-500">Total Courses</p>
              <h2 className="text-3xl font-bold text-purple-600">
                {overview.totalCourses}
              </h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-500">Completed Lessons</p>
              <h2 className="text-3xl font-bold text-green-600">
                {overview.totalCompletedLessons}
              </h2>
            </div>
          </div>

          {/* Selected Student Progress */}
          {selectedStudent && (
            <div className="bg-white rounded-xl shadow p-6 mb-8">
              <button
                onClick={() => setSelectedStudent(null)}
                className="text-blue-600 mb-5"
              >
                ← Back to Students
              </button>

              <h2 className="text-2xl font-bold mb-2">
                {selectedStudent.name}
              </h2>

              <p className="text-gray-500 mb-5">{selectedStudent.email}</p>

              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-gray-600">Total completed lessons</p>

                <h3 className="text-3xl font-bold text-blue-600">
                  {selectedStudent.completedLessonCount} / 11
                </h3>
              </div>

              <h3 className="text-xl font-bold mb-5">Course Progress</h3>

              <div className="space-y-6">
                {courses.map((course) => {
                  const completedCount = course.lessons.filter((lesson) =>
                    selectedStudent.completedLessons.includes(lesson.id),
                  ).length;

                  const progress = Math.round(
                    (completedCount / course.lessons.length) * 100,
                  );

                  return (
                    <div key={course.id} className="border rounded-lg p-4">
                      <div className="flex justify-between gap-3 mb-3">
                        <h4 className="font-bold">{course.title}</h4>

                        <span className="text-blue-600 font-semibold">
                          {progress}%
                        </span>
                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                        <div
                          className="bg-blue-600 h-3 rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <p className="text-sm text-gray-600 mb-3">
                        {completedCount} of {course.lessons.length} lessons
                        completed
                      </p>

                      <div className="space-y-2">
                        {course.lessons.map((lesson) => {
                          const completed =
                            selectedStudent.completedLessons.includes(
                              lesson.id,
                            );

                          return (
                            <div
                              key={lesson.id}
                              className="flex justify-between items-center text-sm"
                            >
                              <span>{lesson.title}</span>

                              <span
                                className={
                                  completed
                                    ? "text-green-600 font-semibold"
                                    : "text-gray-400"
                                }
                              >
                                {completed ? "✓ Completed" : "Not completed"}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Registered Students */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-5">Registered Students</h2>

            {students.length === 0 ? (
              <p>No students registered yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b">
                      <th className="p-3">Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Completed Lessons</th>
                      <th className="p-3">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {students.map((student) => (
                      <tr key={student.id} className="border-b">
                        <td className="p-3">{student.name}</td>

                        <td className="p-3">{student.email}</td>

                        <td className="p-3">{student.completedLessonCount}</td>

                        <td className="p-3">
                          <button
                            onClick={() => setSelectedStudent(student)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm"
                          >
                            View Progress
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
      {activeTab === "courses" && <CourseManagement />}
    </div>
  );
}
