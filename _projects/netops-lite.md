---
title: "NetOps Lite"
title_id: "NetOps Lite"
slug: netops-lite
category: "Frontend"
category_id: "Frontend"
role: "Frontend developer, personal project"
role_id: "Frontend developer, proyek pribadi"
summary: "An ISP RT-RW management interface rebuilt from 27 flat HTML pages into a Vue 3 + Vite single-page application, with separate admin and customer portal layouts."
summary_id: "Antarmuka manajemen ISP RT-RW yang dimigrasikan dari 27 halaman HTML menjadi aplikasi single-page Vue 3 + Vite, dengan layout admin dan portal pelanggan yang terpisah."
stack:
  - "Vue 3"
  - "Vite"
  - "Vue Router"
  - "Pinia"
  - "Tailwind CSS"
status: published
visibility: public
published: true
featured: false
date: 2026-10-15
repository: "https://github.com/RezaRiyaldi/netops-lite"
demo: "https://netops-lite.vercel.app"
evidence:
  - type: live_demo
    label: "NetOps Lite live demo"
    label_id: "Demo langsung NetOps Lite"
    url: "https://netops-lite.vercel.app"
  - type: repository
    label: "Source code on GitHub"
    label_id: "Kode sumber di GitHub"
    url: "https://github.com/RezaRiyaldi/netops-lite"
  - type: documentation
    label: "Migration notes and route list in the README"
    label_id: "Catatan migrasi dan daftar route di README"
    url: "https://github.com/RezaRiyaldi/netops-lite#readme"
---
## Overview

NetOps Lite is an ISP RT-RW management interface built with Vue 3 and Vite. The project started as 27 flat, monolithic HTML pages and was migrated into a single-page application with a component-based structure.

## Problem & context

The original interface was split across many standalone HTML files, which made shared layout, navigation, and state harder to maintain. Moving to a routed SPA gave the admin and customer portal areas a clear structure without changing the screens people use.

## Technical approach

- Converted the static HTML pages into Vue single-file components with Vite as the build tool.
- Configured Vue Router for the admin area (login, dashboard, customers, billing, packages, complaints, settings) and the customer portal.
- Separated the admin and portal layouts and used Pinia for shared state and Tailwind CSS for styling.
- Deployed the built SPA to Vercel for the public demo.

## Outcome

The interface now runs as one Vue application with route-based navigation, while the original admin and portal pages remain reachable through their own routes.

<!-- lang:id -->
## Ringkasan

NetOps Lite adalah antarmuka manajemen ISP RT-RW yang dibangun dengan Vue 3 dan Vite. Proyek ini dimulai dari 27 halaman HTML statis dan dimigrasikan menjadi aplikasi single-page dengan struktur berbasis komponen.

## Masalah & konteks

Antarmuka awal terpecah di banyak file HTML terpisah, sehingga layout, navigasi, dan state bersama sulit dipelihara. Beralih ke SPA dengan router memberi area admin dan portal pelanggan struktur yang jelas tanpa mengubah layar yang dipakai pengguna.

## Pendekatan teknis

- Mengonversi halaman HTML statis menjadi komponen Vue dengan Vite sebagai build tool.
- Mengonfigurasi Vue Router untuk area admin (login, dashboard, pelanggan, tagihan, paket, pengaduan, pengaturan) dan portal pelanggan.
- Memisahkan layout admin dan portal, memakai Pinia untuk state bersama, dan Tailwind CSS untuk styling.
- Men-deploy SPA hasil build ke Vercel untuk demo publik.

## Hasil

Antarmuka kini berjalan sebagai satu aplikasi Vue dengan navigasi berbasis route, sementara halaman admin dan portal tetap dapat diakses melalui route masing-masing.
