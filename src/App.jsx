import React, { useState, useEffect } from "react";
import Auth from "./pages/Auth";
import { getCurrentUser, logout } from "./api/auth";
import { getProgress, completeLesson } from "./api/progress";
import AdminDashboard from "./pages/admin/AdminDashboard";
import { getCourses } from "./api/courses";
import Sidebar from "./Sidebar";
import CourseCard from "./CourseCard";

export default function App() {
  const [Courses, setCourses] = useState([]);
  const [courseLoading, setCourseLoading] = useState(true);
  const [courseError, setCourseError] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [activePage, setActivePage] = useState("Dashboard");
  const [completedLessons, setCompletedLessons] = useState([]);
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const handleLogout = async () => {
    try {
      await logout();

      setUser(null);
      setSelectedCourse(null);
      setSelectedLesson(null);
      setActivePage("Dashboard");
      setCompletedLessons([]);
    } catch (error) {
      alert(error.message);
    }
  };

  useEffect(() => {
    getCurrentUser()
      .then((currentUser) => setUser(currentUser))
      .catch(() => setUser(null))
      .finally(() => setAuthChecking(false));
  }, []);
  useEffect(() => {
    if (!user) return;

    getProgress()
      .then((savedLessons) => {
        setCompletedLessons(savedLessons);
      })
      .catch((error) => {
        console.error("Could not load progress:", error);
      });
  }, [user]);
  useEffect(() => {
    if (!user || user.role !== "student") {
      return;
    }

    async function loadCourses() {
      try {
        setCourseLoading(true);
        setCourseError("");

        const savedCourses = await getCourses();

        setCourses(savedCourses);
      } catch (error) {
        console.error("Could not load courses:", error);
        setCourseError(error.message);
      } finally {
        setCourseLoading(false);
      }
    }

    loadCourses();
  }, [user]);

  const totalCourses = Courses.length;

  const completedCourses = Courses.filter((course) =>
    course.lessons.every((lesson) => completedLessons.includes(lesson.id)),
  ).length;

  const totalLessons = Courses.reduce(
    (total, course) => total + course.lessons.length,
    0,
  );

  const completedLessonCount = Courses.reduce(
    (total, course) =>
      total +
      course.lessons.filter((lesson) => completedLessons.includes(lesson.id))
        .length,
    0,
  );

  const overallProgress =
    totalLessons === 0
      ? 0
      : Math.round((completedLessonCount / totalLessons) * 100);

  if (authChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking your session...
      </div>
    );
  }
  if (!user) {
    return <Auth onAuthenticated={setUser} />;
  }

  if (user.role === "admin") {
    return <AdminDashboard user={user} onLogout={handleLogout} />;
  }

  if (courseLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading your courses...
      </div>
    );
  }

  if (courseError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-600">{courseError}</p>

        <button
          onClick={() => window.location.reload()}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="flex-1 p-8">
        <div className="flex justify-end items-center gap-4 mb-6">
          <span className="text-sm text-gray-600">{user.name}</span>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
        {activePage === "Dashboard" && (
          <div>
            <h1 className="text-3xl font-bold mb-2">Student Dashboard</h1>

            <p className="text-gray-600 text-lg mb-6">
              Welcome back, {user.name}! 👋
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-md border">
                <p className="text-gray-500 text-sm">Total Courses</p>
                <h2 className="text-3xl font-bold text-blue-600">
                  {totalCourses}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border">
                <p className="text-gray-500 text-sm">Completed Courses</p>
                <h2 className="text-3xl font-bold text-green-600">
                  {completedCourses}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border">
                <p className="text-gray-500 text-sm">Total Lessons</p>
                <h2 className="text-3xl font-bold text-purple-600">
                  {totalLessons}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border">
                <p className="text-gray-500 text-sm">Overall Progress</p>
                <h2 className="text-3xl font-bold text-orange-600">
                  {overallProgress}%
                </h2>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="font-bold mb-3">Overall Learning Progress</h3>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-green-600 h-3 rounded-full transition-all"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>

              <p className="text-gray-600 mt-2">
                {completedLessonCount} of {totalLessons} lessons completed
              </p>
            </div>
          </div>
        )}

        {activePage === "My Courses" && (
          <div>
            {selectedLesson ? (
              <div className="bg-white p-6 rounded-xl shadow-md">
                <button
                  className="text-blue-600 mb-6"
                  onClick={() => setSelectedLesson(null)}
                >
                  ← Back to Lessons
                </button>

                <h1 className="text-3xl font-bold mb-4">
                  {selectedLesson.title}
                </h1>

                <p className="text-gray-500 mb-4">
                  Duration: {selectedLesson.duration}
                </p>

                <p className="text-gray-700 mb-6">{selectedLesson.content}</p>

                <button
                  onClick={async () => {
                    try {
                      const savedLessons = await completeLesson(
                        selectedLesson.id,
                      );
                      setCompletedLessons(savedLessons);
                    } catch (error) {
                      alert(error.message);
                    }
                  }}
                  disabled={completedLessons.includes(selectedLesson.id)}
                  className="bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white px-5 py-3 rounded-lg"
                >
                  {completedLessons.includes(selectedLesson.id)
                    ? "Completed"
                    : "Mark as Completed"}
                </button>

                {completedLessons.includes(selectedLesson.id) && (
                  <p className="text-green-600 font-semibold mt-4">
                    ✅ Lesson Completed!
                  </p>
                )}
              </div>
            ) : selectedCourse ? (
              <div>
                <button
                  className="text-blue-600 mb-6"
                  onClick={() => setSelectedCourse(null)}
                >
                  ← Back to Courses
                </button>

                <h2 className="text-2xl font-bold mb-4">
                  {selectedCourse.title} Lessons
                </h2>

                {selectedCourse.lessons.every((lesson) =>
                  completedLessons.includes(lesson.id),
                ) && (
                  <h3 className="text-green-600 font-bold mb-4">
                    🎉 Course Completed!
                  </h3>
                )}

                {selectedCourse.lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="bg-white p-5 rounded-xl shadow-sm border mb-4"
                  >
                    <h3 className="font-bold text-lg">{lesson.title}</h3>

                    <p className="text-gray-500 mb-3">{lesson.duration}</p>

                    <button
                      onClick={() => setSelectedLesson(lesson)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                      Start Lesson
                    </button>

                    {completedLessons.includes(lesson.id) && (
                      <span className="text-green-600 ml-3">✓ Completed</span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <h1 className="text-3xl font-bold mb-6">My Courses</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Courses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      onViewCourse={setSelectedCourse}
                      completedLessons={completedLessons}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        {activePage === "Completed Courses" && (
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Completed Courses
            </h1>

            <p className="text-gray-600 mb-8">
              Here are the courses you have successfully completed.
            </p>

            {Courses.filter((course) =>
              course.lessons.every((lesson) =>
                completedLessons.includes(lesson.id),
              ),
            ).length === 0 ? (
              <div className="bg-white p-8 rounded-xl shadow text-center">
                <p className="text-gray-600">
                  You haven't completed any courses yet.
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Complete every lesson in a course to see it here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Courses.filter((course) =>
                  course.lessons.every((lesson) =>
                    completedLessons.includes(lesson.id),
                  ),
                ).map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    completedLessons={completedLessons}
                    onViewCourse={(course) => {
                      setSelectedCourse(course);
                      setActivePage("My Courses");
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activePage === "Learning Progress" && (
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Learning Progress
            </h1>

            <p className="text-gray-600 mb-8">
              Track how far you have progressed in each course.
            </p>

            <div className="space-y-6">
              {Courses.map((course) => {
                const completedCount = course.lessons.filter((lesson) =>
                  completedLessons.includes(lesson.id),
                ).length;

                const progress = Math.round(
                  (completedCount / course.lessons.length) * 100,
                );

                return (
                  <div
                    key={course.id}
                    className="bg-white p-6 rounded-xl shadow border"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <h2 className="text-lg font-bold text-gray-800">
                        {course.icon} {course.title}
                      </h2>

                      <span className="font-semibold text-blue-600">
                        {progress}%
                      </span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <p className="text-sm text-gray-600">
                      {completedCount} of {course.lessons.length} lessons
                      completed
                    </p>

                    {progress === 100 && (
                      <p className="text-sm text-green-600 font-semibold mt-2">
                        Course completed!
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
