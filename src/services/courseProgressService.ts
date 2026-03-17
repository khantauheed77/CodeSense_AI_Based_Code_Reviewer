import API_BASE_URL from "./api";

export async function enrollInCourse(userId: string, courseId: number, courseName: string) {
  const res = await fetch(`${API_BASE_URL}/user-courses/enroll`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ userId, courseId, courseName })
  });
  return res.json();
}

export async function updateLesson(userId: string, courseId: number, topicId: number) {
  const res = await fetch(`${API_BASE_URL}/user-courses/update`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ userId, courseId, topicId })
  });
  return res.json();
}

export async function getLessonProgress(userId: string, courseId: number) {
  const res = await fetch(`${API_BASE_URL}/user-courses/${userId}/${courseId}`);
  return res.json();
}

export async function getEnrolledCourses(userId: string) {
  const res = await fetch(`${API_BASE_URL}/user-courses/enrolled/${userId}`);
  return res.json();
}

export async function getUserStreak(userId: string) {
  const res = await fetch(`${API_BASE_URL}/user-courses/streak/${userId}`);
  return res.json();
}