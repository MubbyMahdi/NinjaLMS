import React, { useEffect, useState } from "react";
import {
  getAdminCourses,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../../api/adminCourses";

const emptyForm = {
  title: "",
  category: "",
  instructor: "",
  description: "",
  icon: "📚",
  color: "#e8e7ff",
  lessons: [],
};

export default function CourseManagement() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadCourses() {
    try {
      const data = await getAdminCourses();
      setCourses(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCourses();
  }, []);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function addLesson() {
    setForm((current) => ({
      ...current,
      lessons: [
        ...current.lessons,
        {
          id: Date.now(),
          title: "",
          duration: "10 min",
          content: "",
        },
      ],
    }));
  }

  function updateLesson(index, field, value) {
    setForm((current) => ({
      ...current,
      lessons: current.lessons.map((lesson, i) =>
        i === index ? { ...lesson, [field]: value } : lesson,
      ),
    }));
  }

  function removeLesson(index) {
    setForm((current) => ({
      ...current,
      lessons: current.lessons.filter((_, i) => i !== index),
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !form.title ||
      !form.category ||
      !form.instructor ||
      !form.description
    ) {
      setError("Please complete all course details.");
      return;
    }

    if (form.lessons.length === 0) {
      setError("Please add at least one lesson.");
      return;
    }

    if (form.lessons.some((lesson) => !lesson.title.trim())) {
      setError("Every lesson must have a title.");
      return;
    }

    setSaving(true);

    try {
      if (editingId) {
        await updateCourse(editingId, form);
        setSuccess("Course updated successfully!");
      } else {
        await createCourse(form);
        setSuccess("Course created successfully!");
      }

      resetForm();
      await loadCourses();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(course) {
    setForm({
      title: course.title || "",
      category: course.category || "",
      instructor: course.instructor || "",
      description: course.description || "",
      icon: course.icon || "📚",
      color: course.color || "#e8e7ff",
      lessons: (course.lessons || []).map((lesson) => ({
        id: lesson.id,
        title: lesson.title || "",
        duration: lesson.duration || "10 min",
        content: lesson.content || "",
      })),
    });

    setEditingId(course._id);
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(courseId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?",
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteCourse(courseId);
      setSuccess("Course deleted successfully!");

      if (editingId === courseId) {
        resetForm();
      }

      await loadCourses();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <p className="p-6">Loading courses...</p>;
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold mb-6">
          {editingId ? "Edit Course" : "Create New Course"}
        </h2>

        {error && (
          <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{error}</p>
        )}

        {success && (
          <p className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Course title"
            className="w-full border p-3 rounded-lg"
          />

          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Category"
            className="w-full border p-3 rounded-lg"
          />

          <input
            name="instructor"
            value={form.instructor}
            onChange={handleChange}
            placeholder="Instructor name"
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Course description"
            className="w-full border p-3 rounded-lg"
          />

          <input
            name="icon"
            value={form.icon}
            onChange={handleChange}
            placeholder="Course icon"
            className="w-full border p-3 rounded-lg"
          />

          <input
            name="color"
            type="color"
            value={form.color}
            onChange={handleChange}
            className="w-full h-12 border p-1 rounded-lg"
          />

          {/* Lesson Editor */}
          <div className="border-t pt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Course Lessons</h3>

              <button
                type="button"
                onClick={addLesson}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                + Add Lesson
              </button>
            </div>

            {form.lessons.length === 0 && (
              <p className="text-gray-500">No lessons added yet.</p>
            )}

            {form.lessons.map((lesson, index) => (
              <div
                key={lesson.id}
                className="border rounded-lg p-4 mb-4 space-y-3"
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-bold">Lesson {index + 1}</h4>

                  <button
                    type="button"
                    onClick={() => removeLesson(index)}
                    className="text-red-600 font-semibold"
                  >
                    Remove
                  </button>
                </div>

                <input
                  value={lesson.title}
                  onChange={(e) => updateLesson(index, "title", e.target.value)}
                  placeholder="Lesson title"
                  className="w-full border p-3 rounded-lg"
                />

                <input
                  value={lesson.duration}
                  onChange={(e) =>
                    updateLesson(index, "duration", e.target.value)
                  }
                  placeholder="Duration (e.g. 15 min)"
                  className="w-full border p-3 rounded-lg"
                />

                <textarea
                  value={lesson.content}
                  onChange={(e) =>
                    updateLesson(index, "content", e.target.value)
                  }
                  placeholder="Write lesson content here..."
                  rows={4}
                  className="w-full border p-3 rounded-lg"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Course"
                  : "Create Course"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-200 px-6 py-3 rounded-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Existing Courses */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold mb-5">All Courses</h2>

        {courses.length === 0 ? (
          <p>No courses available yet.</p>
        ) : (
          <div className="space-y-4">
            {courses.map((course) => (
              <div
                key={course._id}
                className="border rounded-lg p-4 flex flex-col sm:flex-row sm:justify-between gap-4"
              >
                <div>
                  <h3 className="font-bold text-lg">
                    {course.icon} {course.title}
                  </h3>

                  <p className="text-gray-500">
                    {course.category} · {course.instructor}
                  </p>

                  <p className="text-sm text-gray-600 mt-2">
                    {(course.lessons || []).length} lessons
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(course)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(course._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
