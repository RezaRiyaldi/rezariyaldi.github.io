# Contoh file proyek lengkap (contoh saja)

Salin isi di bawah ke `_projects/field-service-tracker.md` jika ingin membuat proyek baru. File contoh ini **tidak** berada di `_projects/`, jadi tidak pernah ikut dibangun. Nilai URL di bawah hanya placeholder `example.com` — ganti dengan URL nyata atau kosongkan.

```markdown
---
title: "Field Service Tracker"
title_id: "Pelacak Layanan Lapangan"
slug: "field-service-tracker"
category: "Web application"
category_id: "Aplikasi web"
role: "Full-stack developer, personal project"
role_id: "Full-stack developer, proyek pribadi"
summary: "A small web application for scheduling field visits, tracking job status, and recording technician notes."
summary_id: "Aplikasi web sederhana untuk menjadwalkan kunjungan lapangan, melacak status pekerjaan, dan mencatat laporan teknisi."
stack:
  - "Laravel"
  - "PostgreSQL"
  - "Vue 3"
  - "Docker"
status: published
visibility: public
published: true
featured: false
date: 2026-11-20
repository: "https://github.com/akun/field-service-tracker"
demo: "https://field-service-tracker.example.com"
evidence:
  - type: live_demo
    label: "Live demo"
    label_id: "Demo langsung"
    url: "https://field-service-tracker.example.com"
  - type: repository
    label: "Source code on GitHub"
    label_id: "Kode sumber di GitHub"
    url: "https://github.com/akun/field-service-tracker"
  - type: screenshot
    label: "Job board screenshot"
    label_id: "Tangkapan layar papan pekerjaan"
    url: "/asset/img/projects/field-service-tracker.webp"
    note: "Captured from the public demo."
  - type: architecture
    label: "Architecture diagram"
    label_id: "Diagram arsitektur"
    url: "/asset/img/projects/field-service-tracker-architecture.webp"
  - type: documentation
    label: "Setup guide in the README"
    label_id: "Panduan setup di README"
    url: "https://github.com/akun/field-service-tracker#readme"
  - type: testing
    label: "Pest feature tests"
    label_id: "Feature test Pest"
    url: "https://github.com/akun/field-service-tracker"
---

## Overview

Field Service Tracker helps a small operations team schedule technician visits and follow each job from request to completion. It has a web dashboard for dispatchers and a simple status page for technicians.

## Problem & context

Visits were coordinated through chat messages and spreadsheets, so it was hard to see which jobs were still open or who was assigned. The goal was one place to create jobs, assign them, and record what happened on site.

## My role

I designed the data model, built the API and dashboard, and set up the Docker environment for local development.

## Technical approach

- Modeled jobs, visits, and technicians in PostgreSQL with explicit status transitions.
- Built a Laravel REST API and a Vue 3 dashboard on top of it.
- Packaged the stack with Docker Compose for local development.

## Challenges & solutions

### Keeping status history visible

A job can be reopened after it is closed. Instead of overwriting the status, every change is stored as an event, so the dashboard can show the full history of a job.

## Outcome

The prototype is usable for daily dispatch work and is documented in the repository README.

<!-- lang:id -->
## Ringkasan

Field Service Tracker membantu tim operasional kecil menjadwalkan kunjungan teknisi dan memantau setiap pekerjaan dari permintaan sampai selesai. Tersedia dashboard web untuk dispatcher dan halaman status sederhana untuk teknisi.

## Masalah & konteks

Kunjungan sebelumnya dikoordinasikan lewat chat dan spreadsheet, sehingga sulit melihat pekerjaan yang masih terbuka atau siapa yang ditugaskan. Tujuannya adalah satu tempat untuk membuat pekerjaan, menugaskan teknisi, dan mencatat hasil kunjungan.

## Peran saya

Saya merancang model data, membangun API dan dashboard, serta menyiapkan lingkungan Docker untuk pengembangan lokal.

## Pendekatan teknis

- Memodelkan pekerjaan, kunjungan, dan teknisi di PostgreSQL dengan transisi status yang eksplisit.
- Membangun REST API Laravel dan dashboard Vue 3 di atasnya.
- Mengemas stack dengan Docker Compose untuk pengembangan lokal.

## Tantangan & solusi

### Menjaga riwayat status tetap terlihat

Pekerjaan bisa dibuka kembali setelah ditutup. Alih-alih menimpa status, setiap perubahan disimpan sebagai event sehingga dashboard dapat menampilkan riwayat lengkap pekerjaan.

## Hasil

Prototipe dapat dipakai untuk pekerjaan dispatch harian dan terdokumentasi di README repositori.
```

## Catatan

- Untuk proyek tanpa demo dan repo publik, isi `repository: ""`, `demo: ""`, dan `evidence: []`. Halaman detail akan menampilkan "No public demo available" dan "No public repository available", dan bagian Evidence menjelaskan bahwa studi kasus menjadi dokumentasi utama.
- Bukti `screenshot`, `video`, dan `architecture` memakai URL yang sama polanya: file lokal di `asset/img/projects/...` atau URL publik nyata.
