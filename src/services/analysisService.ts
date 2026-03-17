import API_BASE_URL from "./api";

export async function saveAnalysis(userId: string, code: string, result: any) {
  const res = await fetch(`${API_BASE_URL}/analysis/save`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, code, result })
  });

  return res.json();
}

export async function getAnalysisHistory(userId: string) {
  const res = await fetch(`${API_BASE_URL}/analysis/history/${userId}`);
  return res.json();
}