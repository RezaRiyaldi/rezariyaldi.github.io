# Cara menambahkan proyek

Portofolio ini memakai Jekyll Collections. Satu file Markdown di `_projects/` = satu proyek. Tidak ada database, backend, atau daftar proyek yang di-hardcode di HTML/JS: halaman proyek, kartu, filter kategori, dan halaman kategori dibuat otomatis oleh `_plugins/project_pages.rb`.

## Alur kerja

1. Salin `_docs/PROJECT-TEMPLATE.md` menjadi `_projects/<slug>.md` (contoh: `_projects/nama-proyek.md`).
2. Isi front matter dan tulis isi proyek. Minimal: `title`, `slug`, `category`, `role`, `summary`, `stack`, `status`, `visibility`, `published`, `date`.
3. Tambahkan bukti bila ada (lihat di bawah). Biarkan `repository`/`demo` kosong jika belum ada — situs akan menampilkan "No public demo available" / "No public repository available" secara jujur.
4. Preview lokal (lihat `_docs/LOCAL-PREVIEW.md`).
5. Jika sudah siap tayang, ubah tiga nilai ini:
   ```yaml
   status: published
   visibility: public
   published: true
   ```
6. Commit dan push ke branch `master`.
7. GitHub Actions membangun ulang situs dan daftar proyek, kategori, dan filter terbarui otomatis.

> Proyek hanya dibangun jika **ketiga syarat** terpenuhi: `status: published`, `visibility: public`, dan `published: true`. Selain itu file tetap tersimpan di repositori tetapi tidak muncul di situs publik.

## Status lifecycle

| Status | Arti | Tampil di publik? |
| --- | --- | --- |
| `draft` | Ide / catatan awal | Tidak |
| `documenting` | Sedang dilengkapi bukti & tulisan | Tidak |
| `published` | Siap tayang (wajib `visibility: public` + `published: true`) | Ya |
| `private` | Pekerjaan rahasia / internal | Tidak pernah |
| `archived` | Proyek lama, tidak aktif | Tidak |

## Format evidence

Bukti bersifat opsional dan hanya boleh berisi URL yang nyata:

```yaml
evidence:
  - type: live_demo
    label: "Live demo"
    label_id: "Demo langsung"
    url: "https://..."
  - type: repository
    label: "Source code on GitHub"
    label_id: "Kode sumber di GitHub"
    url: "https://github.com/..."
  - type: screenshot
    label: "Dashboard screenshot"
    label_id: "Tangkapan layar dashboard"
    url: "/asset/img/projects/nama-proyek.webp"
  - type: video
    label: "Walkthrough video"
    label_id: "Video walkthrough"
    url: "https://..."
  - type: architecture
    label: "Architecture diagram"
    label_id: "Diagram arsitektur"
    url: "/asset/img/projects/nama-proyek-arsitektur.webp"
  - type: documentation
    label: "API documentation"
    label_id: "Dokumentasi API"
    url: "https://..."
  - type: testing
    label: "Pest test suite"
    label_id: "Suite test Pest"
    url: "https://github.com/..."
```

Tipe yang dikenali: `live_demo`, `repository`, `screenshot`, `video`, `architecture`, `documentation`, `testing`. `label_id` opsional; jika kosong, versi ID memakai `label`.

## Isi Markdown

- Pisahkan konten EN dan ID dengan baris `<!-- lang:id -->`. Bagian sebelum marker = EN, sesudah marker = ID.
- Gunakan heading `##` untuk bagian utama (Overview, Problem & context, My role, Technical approach, Challenges & solutions, Outcome). Heading `###` untuk sub-tantangan.
- Slug file harus sama dengan field `slug`. Halaman yang dihasilkan: `/projects/<slug>/` dan `/id/projects/<slug>/`.
- Kategori otomatis membuat halaman `/projects/category/<kategori>/` dan `/id/projects/category/<kategori>/` serta tombol filter di halaman Projects.

## Tanggal

Field `date` menentukan urutan (terbaru di atas) dan tahun di halaman detail. Gunakan format `YYYY-MM-DD`.

## Aturan privasi

- Jangan pernah menaruh nama klien, nama sistem internal, kredensial, atau data rahasia di `_projects/`, `_docs/`, maupun `_archive/`. Repositori ini publik.
- Proyek `private` tetap ditulis generik tanpa link dan tidak akan pernah dibangun ke situs.
- Jangan menulis URL demo/repository/bukti yang belum benar-benar bisa diakses publik.
