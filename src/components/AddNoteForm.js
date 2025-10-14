import { createNote } from '../utils/api.js';
import { updateCharLimit } from '../utils/helpers.js';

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
        const result = await createNote(title, body);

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

export default AddNoteForm;
