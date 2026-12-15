import { API_BASE_URL } from "./config";

const API_URL = `${API_BASE_URL}/api/admin`;

// Get dashboard statistics
export async function getAdminOverview() {
  const response = await fetch(`${API_URL}/overview`, {
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not load dashboard");
  }

  return data;
}

// Get all students
export async function getStudents() {
  const response = await fetch(`${API_URL}/students`, {
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not load students");
  }

  return data.students;
}
