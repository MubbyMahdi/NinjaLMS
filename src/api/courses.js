import { API_BASE_URL } from "./config";

const API_URL = `${API_BASE_URL}/api/courses`;

export async function getCourses() {
  const response = await fetch(API_URL, {
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not load courses.");
  }

  return data.courses;
}
