---
title: "Balai"
title_id: "Balai"
slug: balai
category: "Backend platform"
category_id: "Platform backend"
role: "Backend developer, personal project"
role_id: "Backend developer, proyek pribadi"
summary: "A Laravel 13 backend platform for neighborhood administration: scoped RBAC, population records, document requirements, and resident registration workflows, with OpenAPI docs and Pest tests."
summary_id: "Platform backend Laravel 13 untuk administrasi lingkungan: RBAC berscope, data kependudukan, persyaratan berkas, dan alur registrasi warga, lengkap dengan dokumentasi OpenAPI dan pengujian Pest."
stack:
  - "PHP 8.5"
  - "Laravel 13"
  - "PostgreSQL"
  - "Redis"
  - "MinIO"
  - "OpenAPI"
  - "Pest"
  - "Docker"
status: published
visibility: public
published: true
featured: false
date: 2026-12-22
repository: ""
demo: ""
evidence: []
---
## Overview

Balai is a backend API platform built on Laravel 13 and PHP 8.5. Its foundation provides token authentication with Sanctum, user management, dynamic RBAC, runtime settings, audit trails, OpenAPI documentation, queue workers, and a scheduler. On top of that foundation it adds domain modules for neighborhood administration.

## Problem & context

Neighborhood administration involves hierarchical areas, committee positions with authority limited to specific areas, family and resident records, document requirements, and applications from new residents. These pieces share one access model: every domain endpoint must respect the area a committee member is responsible for.

## Technical approach

- Built identity features: controlled registration, login/logout, email verification, password reset, and per-device tokens.
- Implemented dynamic roles and permissions, plus separately scoped position assignments so permissions follow the area a committee member manages.
- Modeled a generic area tree with inheritance and per-area settings, then built population modules for houses, families, and residents with encrypted national ID numbers and permission-gated access.
- Added document requirement catalogs with weighted completeness snapshots, reminders, and self-service uploads, plus a draft → submit → review → approve/reject/revision workflow for new resident registrations.
- Added localized API responses (English and Indonesian), notifications, idempotency keys for create operations, rate limiting, and asynchronous CSV/XLSX import and export.
- Published OpenAPI 3.1 documentation with Swagger UI and maintained Pest tests with a GitHub Actions quality gate.

## Outcome

The platform runs with documented API contracts, automated tests, and operational tooling (health checks, queue workers, scheduler, and log redaction) ready for further modules.

<!-- lang:id -->
## Ringkasan

Balai adalah platform API backend berbasis Laravel 13 dan PHP 8.5. Fondasinya menyediakan autentikasi token dengan Sanctum, manajemen user, RBAC dinamis, runtime settings, audit trail, dokumentasi OpenAPI, queue worker, dan scheduler. Di atas fondasi itu terdapat modul domain untuk administrasi lingkungan.

## Masalah & konteks

Administrasi lingkungan melibatkan wilayah yang bertingkat, jabatan pengurus dengan kewenangan terbatas pada wilayah tertentu, data keluarga dan warga, persyaratan berkas, serta pengajuan warga baru. Semua bagian berbagi satu model akses: setiap endpoint domain harus menghormati wilayah kewenangan pengurus.

## Pendekatan teknis

- Membangun fitur identitas: registrasi terkontrol, login/logout, verifikasi email, reset password, dan token per perangkat.
- Mengimplementasikan role dan permission dinamis, ditambah penugasan jabatan berscope agar kewenangan mengikuti wilayah yang dikelola pengurus.
- Memodelkan pohon wilayah generik dengan pewarisan dan pengaturan per wilayah, lalu modul kependudukan untuk rumah, keluarga, dan warga dengan NIK terenkripsi serta akses berbasis permission.
- Menambahkan katalog persyaratan berkas dengan snapshot kelengkapan berbobot, pengingat, dan unggah mandiri, serta alur draft → submit → review → approve/reject/revisi untuk registrasi warga baru.
- Menambahkan respons API multibahasa (Inggris dan Indonesia), notifikasi, idempotency key untuk operasi create, rate limiting, dan import/export CSV/XLSX asinkron.
- Menyediakan dokumentasi OpenAPI 3.1 dengan Swagger UI serta pengujian Pest dengan quality gate GitHub Actions.

## Hasil

Platform berjalan dengan kontrak API terdokumentasi, pengujian otomatis, dan perlengkapan operasional (health check, queue worker, scheduler, dan redaksi log) yang siap untuk modul berikutnya.
