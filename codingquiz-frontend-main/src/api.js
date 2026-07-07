// If you want to use .env, set REACT_APP_API_BASE=http://localhost:8080
// Otherwise, since you have proxy in package.json, you can just use relative URLs

const API_BASE = process.env.REACT_APP_API_BASE || "";

async function handleResponse(res) {
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "API request failed");
  }
  return res.json();
}

export async function getUserStats(username) {
  const res = await fetch(`${API_BASE}/api/user-stats?username=${encodeURIComponent(username)}`);
  return handleResponse(res);
}

export async function getRecentQuizzes(username) {
  const res = await fetch(`${API_BASE}/api/recent-quizzes?username=${encodeURIComponent(username)}`);
  return handleResponse(res);
}

export async function getProfile(username) {
  const res = await fetch(`${API_BASE}/api/profile?username=${encodeURIComponent(username)}`);
  return handleResponse(res);
}

export async function getLeaderboard() {
  const res = await fetch(`${API_BASE}/api/leaderboard`);
  return handleResponse(res);
}
