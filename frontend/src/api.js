const API_URL = "http://localhost:5000/api";

export async function registerUser(name, email, password) {
  const response = await fetch(`${API_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_name: name,
      user_email: email,
      user_password: password,
    }),
  });
  return response.json();
}

export async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_email: email,
      user_password: password,
    }),
  });
  return response.json();
}

export async function getNotes(userId, searchQuery = "") {
  const response = await fetch(
    `${API_URL}/notes?user_id=${userId}&search=${searchQuery}`
  );
  return response.json();
}

export async function createNote(title, content, userId) {
  const response = await fetch(`${API_URL}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      note_title: title,
      note_content: content,
      user_id: userId,
    }),
  });
  return response.json();
}

export async function updateNote(noteId, title, content, userId) {
  const response = await fetch(`${API_URL}/notes/${noteId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      note_title: title,
      note_content: content,
      user_id: userId,
    }),
  });
  return response.json();
}

export async function deleteNote(noteId, userId) {
  const response = await fetch(`${API_URL}/notes/${noteId}?user_id=${userId}`, {
    method: "DELETE",
  });
  return response.json();
}
