# Notes App - Webpack Version

Aplikasi Notes yang dibuat dengan vanilla JavaScript, Web Components, dan Webpack.

## Struktur Folder

```
Notes App/
├── src/
│   ├── components/          # Custom Web Components
│   │   ├── NotesHeader.js
│   │   ├── AddNoteForm.js
│   │   └── NoteCard.js
│   ├── styles/              # CSS files
│   │   └── main.css
│   ├── utils/               # Utility functions & API
│   │   ├── config.js
│   │   ├── api.js
│   │   └── helpers.js
│   ├── index.html           # HTML template
│   └── index.js             # Entry point
├── dist/                    # Build output (generated)
├── webpack.config.js        # Webpack configuration
├── package.json
└── README.md
```

## Instalasi

1. Pastikan Node.js sudah terinstall di komputer Anda
2. Install dependencies:

```bash
npm install
```

## Cara Menjalankan

### Development Mode
Menjalankan webpack dev server dengan hot reload:

```bash
npm start
```

Aplikasi akan terbuka otomatis di browser pada `http://localhost:9000`

### Build untuk Production

```bash
npm run build
```

File hasil build akan ada di folder `dist/`

### Development Mode dengan Watch

```bash
npm run dev
```

## Fitur

- ✅ Tambah catatan baru
- ✅ Lihat daftar catatan aktif dan arsip
- ✅ Arsipkan/Aktifkan kembali catatan
- ✅ Hapus catatan
- ✅ Skeleton loading
- ✅ Validasi judul maksimal 50 karakter
- ✅ Web Components (Custom Elements)
- ✅ Modular structure dengan ES6 Modules
- ✅ Webpack bundling

## Teknologi

- Vanilla JavaScript (ES6+)
- Web Components API
- CSS3
- Webpack 5
- Notes API by Dicoding

## API

Aplikasi ini menggunakan Notes API dari Dicoding:
- Base URL: `https://notes-api.dicoding.dev/v2`
