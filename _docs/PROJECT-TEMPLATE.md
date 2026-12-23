---
title: ""            # Judul EN (generik; jangan pakai nama sistem internal / kode klien)
title_id: ""         # Judul ID
slug: ""             # URL slug, huruf kecil dan tanda hubung; samakan dengan nama file
category: ""         # Kategori EN; dipakai untuk filter dan halaman kategori
category_id: ""      # Kategori ID
role: ""             # Peran EN, mis. "Backend developer, part of a team"
role_id: ""          # Peran ID
summary: ""          # Ringkasan EN untuk kartu + meta description
summary_id: ""       # Ringkasan ID untuk kartu + meta description
stack: []            # Daftar teknologi, mis. ["PHP", "Laravel", "MySQL"]
status: draft        # draft | documenting | published | private | archived
visibility: private  # public | private
published: false     # Biarkan false sampai siap tampil; ubah ke true untuk membangun halaman
featured: false      # true = prioritas tampil di bagian "Selected projects" beranda
date: 2026-01-01     # Tanggal proyek (YYYY-MM-DD)
repository: ""       # URL repositori publik (harus benar-benar publik); kosongkan jika tidak ada
demo: ""             # URL demo publik; kosongkan jika tidak ada (jangan mengarang)
evidence: []         # Daftar bukti opsional, lihat format di bawah
---

<!--
Format evidence (semua opsional; hanya isi yang benar-benar ada):

evidence:
  - type: live_demo        # live_demo | repository | screenshot | video | architecture | documentation | testing
    label: "Live demo"
    label_id: "Demo langsung"
    url: "https://..."     # URL publik yang nyata
  - type: testing
    label: "Pest test suite in the repository"
    label_id: "Suite test Pest di repositori"
    url: "https://github.com/akun/repo"
  - type: screenshot
    label: "Dashboard screenshot"
    label_id: "Tangkapan layar dashboard"
    url: "/asset/img/projects/nama-proyek-dashboard.webp"   # file ada di repo ini
    note: "Captured from the public demo."
-->

## Overview

Ringkasan proyek dalam 1–2 paragraf.

## Problem & context

Masalah nyata yang diselesaikan dan konteksnya. Jangan menulis metrik atau nama klien yang bersifat rahasia.

## My role

Peran spesifik kamu di proyek ini (individu atau bagian dari tim).

## Technical approach

- Poin pendekatan teknis.
- Poin kedua.

## Challenges & solutions

### Judul tantangan

Penjelasan singkat tantangan dan cara mengatasinya.

## Outcome

Hasil yang bisa dipertanggungjawabkan. Hapus bagian ini jika belum ada.

<!-- lang:id -->
## Ringkasan

Versi Bahasa Indonesia dari bagian di atas. Marker `<!-- lang:id -->` memisahkan isi EN dan ID.
