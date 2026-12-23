---
title: "e-Procurement Integration"
title_id: "Integrasi e-Procurement"
slug: eprocurement-integration
category: "Integration"
category_id: "Integrasi"
role: "Backend developer, part of a team"
role_id: "Backend developer, bagian dari tim"
summary: "Connected an enterprise e-procurement platform with a document verification service so procurement data and document status could move between systems."
summary_id: "Menghubungkan platform e-procurement enterprise dengan layanan verifikasi dokumen agar data pengadaan dan status dokumen dapat berpindah antarsistem."
stack:
  - "PHP"
  - "CodeIgniter"
  - "Lumen"
  - "REST API"
  - "MySQL"
  - "PostgreSQL"
status: published
visibility: public
published: true
featured: true
date: 2024-06-01
repository: ""
demo: ""
evidence: []
---
## Overview

Part of the e-procurement ecosystem used for goods and services procurement. The integration layer linked the procurement application with a separate verification service, so procurement data and document workflows could be coordinated across both systems.

## Problem & context

Procurement processes depend on document verification and approval handled in another application. Without an integration layer, status and documents would have to be reconciled manually between the systems.

## My role

Backend developer in a team. I built and maintained the integration endpoints and supporting backend logic, and handled troubleshooting between the connected applications.

## Technical approach

- Built and maintained REST endpoints that exchange procurement and document data between the two applications.
- Worked inside the existing PHP codebases (CodeIgniter and Lumen) and kept changes compatible with the current data models in MySQL and PostgreSQL.
- Traced failures across system boundaries, from the originating request to the stored record, to find where status or data did not match.

## Challenges & solutions

### Different frameworks and data models

The connected applications use different frameworks and databases. I kept the integration focused on explicit request and response contracts and handled data mapping in the backend layer.

### Debugging across system boundaries

Problems often appeared in one application but started in another. I traced requests end to end, checked records on both sides, and fixed the failing mapping or query.

<!-- lang:id -->
## Ringkasan

Bagian dari ekosistem e-procurement untuk pengadaan barang dan jasa. Lapisan integrasi menghubungkan aplikasi e-procurement dengan layanan verifikasi terpisah, sehingga data pengadaan dan alur dokumen dapat dikoordinasikan di kedua sistem.

## Masalah & konteks

Proses pengadaan bergantung pada verifikasi dan persetujuan dokumen yang ditangani di aplikasi lain. Tanpa lapisan integrasi, status dan dokumen harus dicocokkan secara manual di antara sistem.

## Peran saya

Backend developer dalam tim. Saya membangun dan memelihara endpoint integrasi serta logika backend pendukung, dan menangani troubleshooting antara aplikasi yang terhubung.

## Pendekatan teknis

- Membangun dan memelihara endpoint REST yang bertukar data pengadaan dan dokumen antara kedua aplikasi.
- Bekerja di dalam basis kode PHP yang sudah ada (CodeIgniter dan Lumen) dan menjaga perubahan tetap kompatibel dengan model data di MySQL dan PostgreSQL.
- Menelusuri kegagalan lintas sistem, dari permintaan awal sampai data tersimpan, untuk menemukan sumber ketidakcocokan status atau data.

## Tantangan & solusi

### Framework dan model data berbeda

Aplikasi yang terhubung memakai framework dan database berbeda. Saya menjaga integrasi berpatokan pada kontrak request dan response yang eksplisit dan menangani pemetaan data di lapisan backend.

### Debugging lintas sistem

Masalah sering muncul di satu aplikasi tetapi berasal dari aplikasi lain. Saya menelusuri request dari awal sampai akhir, memeriksa data di kedua sisi, dan memperbaiki pemetaan atau query yang gagal.
