const API_URL = "http://localhost:5000/api/courses";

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
