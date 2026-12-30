# Ren Project

Website portofolio Achmad Rendra Artama, dibuat dengan Astro.

```sh
npm install
npm run dev      # lihat sambil mengedit, http://localhost:4321
npm run build    # hasil jadi di dist/
```

## Mengubah isi

| Yang diubah | File |
|---|---|
| Nama, perkenalan, kontak, pengalaman, keahlian | `src/data/profile.json` |
| Proyek (satu file per proyek) | `src/content/projects/*.md` |
| Screenshot proyek | `src/assets/projects/` |

- **Tambah proyek:** salin salah satu file `.md`, ganti isinya, lalu simpan screenshot laptop (rasio 5:3, misalnya 1600x960) dan HP (misalnya 600x960). Screenshot boleh menyusul: tanpa `desktop`, daftar proyek menampilkan sampul teks. Nama file menjadi alamat halamannya. `order` mengatur urutan. `small: true` memindahkannya ke bagian "Proyek kecil". Tambahkan `url: https://...` untuk memunculkan tombol "Buka website".
- **Kontak:** kontak yang kosong (`""`) tidak ditampilkan. Nomor WhatsApp ditulis dengan kode negara tanpa `+`, misalnya `628...`.
- **CV:** simpan PDF di `public/`, lalu isi `cv` dengan `/nama-file.pdf`.
- **Data contoh:** selama `demo` bernilai `true`, footer menampilkan keterangan data contoh dan mesin pencari diminta tidak mengindeks. Ubah ke `false` setelah semua data asli.

Kalau ada isian proyek yang kurang atau salah, `npm run build` akan berhenti dan menyebutkan nama filenya.
