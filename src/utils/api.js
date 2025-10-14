import { API_BASE_URL } from '../utils/config.js';

export async function fetchNotes() {
  const [activeResponse, archivedResponse] = await Promise.all([
    fetch(`${API_BASE_URL}/notes`),
    fetch(`${API_BASE_URL}/notes/archived`)
  ]);

  const activeResult = await activeResponse.json();
  const archivedResult = await archivedResponse.json();

  return {
    active: activeResult.data,
    archived: archivedResult.data
  };
}

export async function createNote(title, body) {
  const response = await fetch(`${API_BASE_URL}/notes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, body }),
  });

  return await response.json();
}

export async function deleteNote(noteId) {
  const response = await fetch(`${API_BASE_URL}/notes/${noteId}`, {
    method: 'DELETE',
  });

  return await response.json();
}

export async function archiveNote(noteId) {
  const response = await fetch(`${API_BASE_URL}/notes/${noteId}/archive`, {
    method: 'POST',
  });

  return await response.json();
}

export async function unarchiveNote(noteId) {
  const response = await fetch(`${API_BASE_URL}/notes/${noteId}/unarchive`, {
    method: 'POST',
  });

  return await response.json();
}
