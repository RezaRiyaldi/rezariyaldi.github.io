# Master Project Archive

Dokumen internal untuk mencatat semua proyek yang pernah dibuat: proyek pribadi, pekerjaan profesional, prototipe, eksperimen, dan proyek yang tidak lagi aktif.

> **Peringatan privasi:** repositori ini publik. Jangan menulis nama klien, nama sistem internal, kredensial, data produksi, atau metrik rahasia di dokumen ini. Gunakan deskripsi generik. Detail sensitif cukup disimpan di catatan lokal/terenkripsi di luar repositori.

## Ringkasan status

| Status | Jumlah | Tampil di publik |
| --- | --- | --- |
| `published` + `public` | 10 | Ya |
| `documenting` | 2 | Tidak |
| `draft` | 0 | Tidak |
| `private` | 2 | Tidak pernah |
| `archived` | 1 | Tidak |

## 1. Proyek di portofolio publik

| Proyek | File | Jenis | Status | Bukti publik |
| --- | --- | --- | --- | --- |
| e-Procurement Integration | `_projects/eprocurement-integration.md` | Pekerjaan profesional (tim) | published | Studi kasus (tanpa repo/demo publik) |
| Document Verification & Invoice Approval | `_projects/veronline-filing-invoice-approval.md` | Pekerjaan profesional (tim) | published | Studi kasus |
| e-Procurement Platform | `_projects/eprocurement-platform.md` | Pekerjaan profesional (tim) | published | Studi kasus |
| Stream Checkpoint API | `_projects/stream-checkpoint-api.md` | Pekerjaan profesional (tim) | published | Studi kasus |
| NetOps Lite | `_projects/netops-lite.md` | Proyek pribadi | published | Live demo, repository, README |
| Rukun Frontend | `_projects/rukun-frontend.md` | Kolaborasi tim (frontend) | published | Repository, unit test + Playwright |
| Balai | `_projects/balai.md` | Proyek pribadi | published | Studi kasus (repo belum publik) |
| RiyERP | `_projects/riyerp.md` | Proyek pribadi | published | Repository |
| Docker Lifecycle | `_projects/docker-lifecycle.md` | Proyek pribadi / tooling | published | Repository, README |
| Room Booking Application (booking-laravel) | `_projects/booking-laravel.md` | Proyek pribadi | published | Repository |

## 2. Sedang didokumentasikan (belum publik)

| Proyek | File | Jenis | Catatan |
| --- | --- | --- | --- |
| Core-R Laravel API Foundation | `_projects/core-r.md` | Proyek pribadi / fondasi | Lengkapi dokumentasi dan bukti; repositori belum publik saat audit. |
| Next.js + Supabase Auth Prototype | `_projects/nextjs-supabase-prototype.md` | Eksperimen lokal | Hanya lokal, belum ada remote/deployment. |

## 3. Privat (tidak boleh dipublikasikan)

| Proyek (generik) | File | Jenis | Catatan |
| --- | --- | --- | --- |
| Internal Enterprise Web API | `_projects/internal-enterprise-web-api.md` | Pekerjaan profesional (tim) | Sistem internal perusahaan; kode dan data rahasia. |
| Internal Document Verification Service | `_projects/internal-document-verification.md` | Pekerjaan profesional (tim) | Layanan internal klien enterprise; tanpa detail publik. |

Pekerjaan profesional lain yang bersifat internal (aplikasi web enterprise, modul e-procurement, integrasi, dan layanan backend) sudah terwakili sebagai studi kasus generik di bagian 1. Jangan menambahkan nama sistem, kode proyek, atau nama klien ke repositori ini.

## 4. Arsip (tidak aktif)

| Proyek | File | Jenis | Catatan |
| --- | --- | --- | --- |
| Java OOP Coursework | `_projects/java-oop-coursework.md` | Tugas kuliah | Repositori publik `RezaRiyaldi/PBO-RezaRiyaldi`; disimpan sebagai materi belajar. |

## 5. Kontribusi / proyek pihak lain (bukan milik sendiri)

Proyek berikut pernah dikerjakan/dikontribusikan tetapi repositorinya milik organisasi atau orang lain. Jangan memasukkannya ke `_projects/` seolah-olah proyek sendiri tanpa izin.

| Proyek | Peran | Catatan |
| --- | --- | --- |
| Proyek backend Laravel untuk klien internal (remote di luar akun sendiri) | Kontributor | Privat, tidak untuk publik. |
| Microsite staging untuk produk pihak ketiga | Kontributor | Remote milik pihak lain; tidak dipublikasikan ulang. |
| Proyek open-source komunitas (live streaming tooling) | Kontributor kecil | Remote milik pihak lain. |
| Tool desktop open-source (database compare, Go + Wails) | Pengguna / kontribusi lokal | Remote milik pihak lain. |

## 6. Eksperimen dan proyek lokal yang belum punya repositori

| Proyek (generik) | Jenis | Catatan |
| --- | --- | --- |
| Eksperimen orkestrasi container (9router / n8n via Compose) | Eksperimen | Hanya lokal; belum ada kode aplikasi sendiri. |
| Catatan arsitektur / reset MVP aplikasi komunitas | Catatan desain | Disimpan lokal; belum menjadi proyek kode. |
| Cadangan situs lama | Arsip | Backup HTML situs sebelumnya; tidak dipublikasikan. |

## 7. Ide / calon proyek baru

Catat di sini sebelum membuat file `_projects/`:

| Ide | Status | Catatan |
| --- | --- | --- |
| _(kosong)_ | | |

## Cara menambah catatan

1. Buat file proyek dari `_docs/PROJECT-TEMPLATE.md` di `_projects/` dengan status `draft`/`documenting`/`private`/`archived` (dan `published: false`).
2. Tambahkan satu baris ke tabel yang sesuai di dokumen ini.
3. Saat siap tayang, ikuti `_docs/ADDING-A-PROJECT.md`.
