// Import styles
import './styles/main.css';

// Import components
import NotesHeader from './components/NotesHeader.js';
import AddNoteForm from './components/AddNoteForm.js';
import NoteCard from './components/NoteCard.js';

// Import utilities
import { fetchNotes } from './utils/api.js';
import { showSkeletonLoading } from './utils/helpers.js';

// Daftarkan Custom Elements
customElements.define('notes-header', NotesHeader);
customElements.define('add-note-form', AddNoteForm);
customElements.define('note-card', NoteCard);

// Elemen DOM
const activeNotesContainer = document.getElementById('activeNotes');
const archivedNotesContainer = document.getElementById('archivedNotes');

// Fungsi untuk load dan render notes
async function loadNotes() {
  try {
    // Tampilkan skeleton loading
    showSkeletonLoading(activeNotesContainer, 3);
    showSkeletonLoading(archivedNotesContainer, 3);

    const { active, archived } = await fetchNotes();
    renderNotes(active, archived);
  } catch (error) {
    console.error('Error:', error);
    activeNotesContainer.innerHTML = '<div class="empty-message">Gagal memuat catatan</div>';
    archivedNotesContainer.innerHTML = '<div class="empty-message">Gagal memuat catatan</div>';
  }
}

// Render catatan
function renderNotes(activeNotes = [], archivedNotes = []) {
  // Render catatan aktif
  if (activeNotes.length === 0) {
    activeNotesContainer.innerHTML = '<div class="empty-message">Tidak ada catatan aktif</div>';
  } else {
    activeNotesContainer.innerHTML = activeNotes.map(note => 
      `<note-card note-data='${JSON.stringify(note)}'></note-card>`
    ).join('');
  }

  // Render catatan arsip
  if (archivedNotes.length === 0) {
    archivedNotesContainer.innerHTML = '<div class="empty-message">Tidak ada catatan arsip</div>';
  } else {
    archivedNotesContainer.innerHTML = archivedNotes.map(note => 
      `<note-card note-data='${JSON.stringify(note)}'></note-card>`
    ).join('');
  }
}

// Event listeners
document.body.addEventListener('note-added', () => {
  loadNotes();
});

document.body.addEventListener('toggle-archive', () => {
  loadNotes();
});

document.body.addEventListener('delete-note', () => {
  loadNotes();
});

// Load notes pertama kali ketika DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadNotes);
} else {
  loadNotes();
}
