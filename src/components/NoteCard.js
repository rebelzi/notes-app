import { deleteNote, archiveNote, unarchiveNote } from '../utils/api.js';
import { formatDate } from '../utils/helpers.js';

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
          const result = await deleteNote(note.id);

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
        const result = isArchived 
          ? await unarchiveNote(note.id)
          : await archiveNote(note.id);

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

export default NoteCard;
