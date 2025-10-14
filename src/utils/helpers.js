// Format tanggal
export function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('id-ID', options);
}

// Update karakter limit
export function updateCharLimit(titleInput, titleLimit) {
  const length = titleInput.value.length;
  titleLimit.textContent = `${length}/50`;
  
  if (length > 50) {
    titleLimit.style.color = '#f44336';
  } else {
    titleLimit.style.color = '#666';
  }
}

// Fungsi untuk membuat skeleton loading
export function createSkeletonCard() {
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
export function showSkeletonLoading(container, count = 3) {
  const skeletons = Array(count).fill(createSkeletonCard()).join('');
  container.innerHTML = skeletons;
}
