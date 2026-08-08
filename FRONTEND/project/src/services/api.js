// Central API service for the Journal / Diary app.
// All fetch calls go through here so we never repeat fetch logic.
// Backend base URL: http://localhost:8080

const BASE_URL = "http://localhost:8080";

// Read the JWT from localStorage. Returns null if not logged in.
function getToken() {
  return localStorage.getItem("token");
}

// Build the Authorization header when a token exists.
function authHeaders(extra = {}) {
  const token = getToken();
  const headers = { ...extra };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

// Central error handler. Throws a friendly Error whose message is the
// backend's "message" field when available, or a friendly fallback.
async function handleResponse(res) {
  let data = null;
  try {
    data = await res.json();
  } catch {
    // response had no JSON body
  }

  // 401 / 403 -> session is invalid, clear and redirect to login
  if (res.status === 401 || res.status === 403) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    // Avoid redirect loops: only redirect if not already on /login
    if (window.location.pathname !== "/login") {
      window.location.href = "/login";
    }
    throw new Error(data?.message || "Your session has ended. Please log in again ♡");
  }

  if (!res.ok) {
    const msg = data?.message || data?.error || "Something went wrong. Please try again ♡";
    throw new Error(msg);
  }

  return data;
}

// ---------- AUTH ----------

// Register a new user.
// POST /user-api/users
export async function registerUser(name, password) {
  const res = await fetch(`${BASE_URL}/user-api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, password }),
  });
  return handleResponse(res);
}

// Login an existing user.
// POST /user-api/login
export async function loginUser(name, password) {
  const res = await fetch(`${BASE_URL}/user-api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, password }),
  });
  return handleResponse(res);
}

// ---------- DIARY ----------

// Get all diaries for the logged-in user.
// GET /diary-api/diaries
export async function getDiaries() {
  const res = await fetch(`${BASE_URL}/diary-api/diaries`, {
    method: "GET",
    headers: authHeaders(),
  });
  return handleResponse(res);
}

// Get a single diary by id.
// GET /diary-api/diary/:id
export async function getDiary(id) {
  const res = await fetch(`${BASE_URL}/diary-api/diary/${id}`, {
    method: "GET",
    headers: authHeaders(),
  });
  return handleResponse(res);
}

// Create a new diary.
// POST /diary-api/diary
export async function createDiary(data) {
  const res = await fetch(`${BASE_URL}/diary-api/diary`, {
    method: "POST",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

// Update an existing diary.
// PUT /diary-api/diary/:id
export async function updateDiary(id, data) {
  const res = await fetch(`${BASE_URL}/diary-api/diary/${id}`, {
    method: "PUT",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

// Delete a diary.
// DELETE /diary-api/diary/:id
export async function deleteDiary(id) {
  const res = await fetch(`${BASE_URL}/diary-api/diary/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  return handleResponse(res);
}
