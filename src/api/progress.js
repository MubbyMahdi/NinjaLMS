import { API_BASE_URL } from "./config";

const API_URL = `${API_BASE_URL}/api/progress`;

// Retrieve the logged-in student's progress
export async function getProgress() {
  const response = await fetch(API_URL, {
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not load progress");
  }

  return data.completedLessons;
}

// Save a completed lesson
export async function completeLesson(lessonId) {
  const response = await fetch(`${API_URL}/complete`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ lessonId }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not save progress");
  }

  return data.completedLessons;
}
