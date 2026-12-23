---
title: "Stream Checkpoint API"
title_id: "API Checkpoint Stream"
slug: stream-checkpoint-api
category: "Backend service"
category_id: "Layanan backend"
role: "Backend developer, part of a team"
role_id: "Backend developer, bagian dari tim"
summary: "A NestJS service that tracks goods through each stage, from documentation and production to delivery and Goods Receipt, and exposes status through a REST API and live updates."
summary_id: "Layanan NestJS yang melacak barang di setiap tahap, dari dokumentasi dan produksi sampai pengiriman dan Goods Receipt, serta menyajikan status lewat REST API dan pembaruan langsung."
stack:
  - "TypeScript"
  - "Node.js"
  - "NestJS"
  - "Redis"
  - "Redis Pub/Sub"
  - "Server-Sent Events"
  - "REST API"
  - "Docker"
status: published
visibility: public
published: true
featured: true
date: 2025-03-01
repository: ""
demo: ""
evidence: []
---
## Overview

A tracking service that connects the procurement platform with the verification flow. It follows goods through checkpoints — documentation, production, printing, packaging, shipping, and Goods Receipt (GR) — and provides status data used for verification and approval.

## Problem & context

Goods move through several stages and across more than one system. Teams needed one reliable view of where each item was in the process, and status had to update without repeated manual checks.

## My role

Backend developer in a team. I was responsible for backend development, the REST API, application integration, and the real-time communication layer using Redis Pub/Sub and Server-Sent Events.

## Technical approach

- Designed and built REST endpoints for reading and updating checkpoint status.
- Used Redis Pub/Sub to publish status changes between services.
- Delivered live updates to clients with Server-Sent Events (SSE), a simple one-way push over HTTP that fits status tracking.
- Packaged the service with Docker and structured it with NestJS and TypeScript.

## Challenges & solutions

### Real-time updates without polling

Polling the API for every status change wastes requests and adds delay. Redis Pub/Sub carries events between services, and SSE pushes updates to connected clients as soon as a checkpoint changes.

### Many stages, one consistent status

Every stage from documentation to Goods Receipt has its own checkpoint. I kept the status model explicit so the current position of goods is clear for the verification and approval steps that follow.

## Outcome

Checkpoint data, including Goods Receipt, is used as the basis for the verification and approval process.

<!-- lang:id -->
## Ringkasan

Layanan pelacakan yang menghubungkan platform e-procurement dengan alur verifikasi. Layanan ini mengikuti barang melalui checkpoint — dokumentasi, produksi, pencetakan, pengemasan, pengiriman, hingga Goods Receipt (GR) — dan menyediakan data status yang dipakai untuk verifikasi dan persetujuan.

## Masalah & konteks

Barang melewati beberapa tahap dan lebih dari satu sistem. Tim membutuhkan satu pandangan yang andal tentang posisi setiap barang dalam proses, dan statusnya perlu diperbarui tanpa pengecekan manual berulang.

## Peran saya

Backend developer dalam tim. Saya bertanggung jawab atas pengembangan backend, REST API, integrasi aplikasi, dan lapisan komunikasi real-time dengan Redis Pub/Sub dan Server-Sent Events.

## Pendekatan teknis

- Merancang dan membangun endpoint REST untuk membaca dan memperbarui status checkpoint.
- Menggunakan Redis Pub/Sub untuk menerbitkan perubahan status antarlayanan.
- Mengirim pembaruan langsung ke klien dengan Server-Sent Events (SSE), dorongan satu arah lewat HTTP yang cocok untuk pelacakan status.
- Mengemas layanan dengan Docker dan menyusun struktur layanan menggunakan NestJS dan TypeScript.

## Tantangan & solusi

### Pembaruan real-time tanpa polling

Polling API untuk setiap perubahan status membuang request dan menambah jeda. Redis Pub/Sub membawa event antarlayanan, dan SSE mendorong pembaruan ke klien yang terhubung begitu checkpoint berubah.

### Banyak tahap, satu status yang konsisten

Setiap tahap dari dokumentasi sampai Goods Receipt punya checkpoint sendiri. Saya menjaga model status tetap eksplisit agar posisi barang saat ini jelas bagi proses verifikasi dan persetujuan berikutnya.

## Hasil

Data checkpoint, termasuk Goods Receipt, dipakai sebagai dasar proses verifikasi dan persetujuan.
