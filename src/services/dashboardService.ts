import API_BASE_URL from "./api";

export async function getDashboard(userId: string) {
  const res = await fetch(`${API_BASE_URL}/dashboard/${userId}`);
  return res.json();
}