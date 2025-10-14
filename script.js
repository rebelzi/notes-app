// API Base URL
const API_BASE_URL = 'https://notes-api.dicoding.dev/v2';

// Definisi Custom Elements
class NotesHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header>
        <h1>Notes App</h1>
      </header>
    `;
  }
}

class AddNoteForm extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="add-note-section">
        <h2>Buat Catatan Baru</h2>
        <form id="addNoteForm">
          <div class="form-group">
            <label for="noteTitle">Judul Catatan</label>
            <input type="text" id="noteTitle" placeholder="Masukkan judul catatan..." required>
            <span class="char-limit" id="titleLimit">0/50</span>
          </div>
          <div class="form-group">
            <label for="noteBody">Isi Catatan</label>
            <textarea id="noteBody" placeholder="Masukkan isi catatan..." required></textarea>
          </div>
          <button type="submit">Tambah Catatan</button>
        </form>
      </section>
    `;

    const form = this.querySelector('#addNoteForm');
    const titleInput = this.querySelector('#noteTitle');
    const bodyInput = this.querySelector('#noteBody');
    const titleLimit = this.querySelector('#titleLimit');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const title = titleInput.value.trim();
      const body = bodyInput.value.trim();

      if (title.length > 50) {
        alert('Judul tidak boleh lebih dari 50 karakter!');
        return;
      }

      try {
        const response = await fetch(`${API_BASE_URL}/notes`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ title, body }),
        });

        const result = await response.json();

        if (result.status === 'success') {
          document.body.dispatchEvent(new CustomEvent('note-added', { 
            detail: result.data 
          }));
          form.reset();
          titleLimit.textContent = '0/50';
        } else {
          alert('Gagal menambahkan catatan');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Terjadi kesalahan saat menambahkan catatan');
      }
    });

    titleInput.addEventListener('input', () => {
      updateCharLimit(titleInput, titleLimit);
    });
  }
}

class NoteCard extends HTMLElement {
  connectedCallback() {
    const note = JSON.parse(this.getAttribute('note-data'));
    const isArchived = note.archived;

    this.innerHTML = `
      <article class="note-card">
        <h3>${note.title}</h3>
        <p class="note-date">${formatDate(note.createdAt)}</p>
        <p>${note.body}</p>
        <div class="note-actions">
          ${isArchived 
            ? `<button class="btn-unarchive">Aktifkan</button>`
            : `<button class="btn-archive">Arsipkan</button>`
          }
          <button class="btn-delete">Hapus</button>
        </div>
      </article>
    `;

    this.querySelector('.btn-delete').addEventListener('click', async () => {
      if (confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
        try {
          const response = await fetch(`${API_BASE_URL}/notes/${note.id}`, {
            method: 'DELETE',
          });

          const result = await response.json();

          if (result.status === 'success') {
            document.body.dispatchEvent(new CustomEvent('delete-note', { 
              detail: { id: note.id } 
            }));
          } else {
            alert('Gagal menghapus catatan');
          }
        } catch (error) {
          console.error('Error:', error);
          alert('Terjadi kesalahan saat menghapus catatan');
        }
      }
    });

    const archiveButton = this.querySelector('.btn-archive, .btn-unarchive');
    archiveButton.addEventListener('click', async () => {
      try {
        const endpoint = isArchived ? 'unarchive' : 'archive';
        const response = await fetch(`${API_BASE_URL}/notes/${note.id}/${endpoint}`, {
          method: 'POST',
        });

        const result = await response.json();

        if (result.status === 'success') {
          document.body.dispatchEvent(new CustomEvent('toggle-archive', { 
            detail: { id: note.id } 
          }));
        } else {
          alert(`Gagal ${isArchived ? 'mengaktifkan' : 'mengarsipkan'} catatan`);
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Terjadi kesalahan');
      }
    });
  }
}

// Daftarkan Custom Elements
customElements.define('notes-header', NotesHeader);
customElements.define('add-note-form', AddNoteForm);
customElements.define('note-card', NoteCard);

// Elemen DOM
const activeNotesContainer = document.getElementById('activeNotes');
const archivedNotesContainer = document.getElementById('archivedNotes');

// Format tanggal
function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('id-ID', options);
}

// Update karakter limit
function updateCharLimit(titleInput, titleLimit) {
  const length = titleInput.value.length;
  titleLimit.textContent = `${length}/50`;
  
  if (length > 50) {
    titleLimit.style.color = '#f44336';
  } else {
    titleLimit.style.color = '#666';
  }
}

// Fungsi untuk membuat skeleton loading
function createSkeletonCard() {
  return `
    <div class="skeleton-card">
      <div class="skeleton-title"></div>
      <div class="skeleton-date"></div>
      <div class="skeleton-text"></div>
      <div class="skeleton-text"></div>
      <div class="skeleton-text"></div>
      <div class="skeleton-buttons">
        <div class="skeleton-button"></div>
        <div class="skeleton-button"></div>
      </div>
    </div>
  `;
}

// Fungsi untuk menampilkan skeleton loading
function showSkeletonLoading(container, count = 3) {
  const skeletons = Array(count).fill(createSkeletonCard()).join('');
  container.innerHTML = skeletons;
}

// Fetch notes dari API
async function fetchNotes() {
  try {
    // Tampilkan skeleton loading
    showSkeletonLoading(activeNotesContainer, 3);
    showSkeletonLoading(archivedNotesContainer, 3);

    const [activeResponse, archivedResponse] = await Promise.all([
      fetch(`${API_BASE_URL}/notes`),
      fetch(`${API_BASE_URL}/notes/archived`)
    ]);

    const activeResult = await activeResponse.json();
    const archivedResult = await archivedResponse.json();

    renderNotes(activeResult.data, archivedResult.data);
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
  fetchNotes();
});

document.body.addEventListener('toggle-archive', () => {
  fetchNotes();
});

document.body.addEventListener('delete-note', () => {
  fetchNotes();
});

// Load notes pertama kali
fetchNotes();