import API_BASE_URL from "./api";

export async function updateProfile(userId: string, name: string) {
  const res = await fetch(`${API_BASE_URL}/user/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, name })
  });
  return res.json();
}

export async function updatePassword(userId: string, password: string) {
  const res = await fetch(`${API_BASE_URL}/user/password`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, password })
  });
  return res.json();
}