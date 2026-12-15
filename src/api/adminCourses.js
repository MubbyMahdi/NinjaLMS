import { API_BASE_URL } from "./config";

const API_URL = `${API_BASE_URL}/api/admin/courses`;

// Get all courses
export async function getAdminCourses() {
  const response = await fetch(API_URL, {
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not load courses");
  }

  return data.courses;
}

// Create a course
export async function createCourse(courseData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(courseData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not create course");
  }

  return data.course;
}

// Update a course
export async function updateCourse(courseId, courseData) {
  const response = await fetch(`${API_URL}/${courseId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(courseData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not update course");
  }

  return data.course;
}

// Delete a course
export async function deleteCourse(courseId) {
  const response = await fetch(`${API_URL}/${courseId}`, {
    method: "DELETE",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not delete course");
  }

  return data;
}
