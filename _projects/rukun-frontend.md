---
title: "Rukun Frontend"
title_id: "Rukun Frontend"
slug: rukun-frontend
category: "Frontend"
category_id: "Frontend"
role: "Frontend developer, part of a team"
role_id: "Frontend developer, bagian dari tim"
summary: "Frontend for an RT/RW community management platform: a Vue 3 and TypeScript PWA with a generated API client, unit tests, and Playwright end-to-end setup."
summary_id: "Frontend untuk platform manajemen komunitas RT/RW: PWA Vue 3 dan TypeScript dengan API client hasil generate, unit test, dan setup end-to-end Playwright."
stack:
  - "Vue 3"
  - "TypeScript"
  - "PrimeVue 4"
  - "Tailwind CSS 4"
  - "TanStack Vue Query"
  - "Orval"
  - "Playwright"
status: published
visibility: public
published: true
featured: false
date: 2026-10-08
repository: "https://github.com/rukun-app/rukun-fe"
demo: ""
evidence:
  - type: repository
    label: "Source code on GitHub"
    label_id: "Kode sumber di GitHub"
    url: "https://github.com/rukun-app/rukun-fe"
  - type: testing
    label: "Unit tests and Playwright end-to-end setup in the repository"
    label_id: "Unit test dan setup end-to-end Playwright di repositori"
    url: "https://github.com/rukun-app/rukun-fe"
---
## Overview

Rukun Frontend is the web client for an RT/RW community management platform. It covers resident and household records, area management, billing, system administration, and the related navigation flows.

## Problem & context

Neighborhood administration involves many connected records — residents, families, households, and areas — and each screen has to follow the same access rules as the backend. The frontend needed typed data access and consistent UI components so features could be added without breaking existing flows.

## My role

Frontend developer in a team. I worked on feature pages and navigation flows, connected the UI to the backend contract, and contributed fixes across resident, household, and area screens.

## Technical approach

- Built pages with Vue 3, TypeScript, PrimeVue 4, and Tailwind CSS 4.
- Used a generated API client (Orval) from the OpenAPI snapshot so request and response types stay aligned with the backend contract.
- Managed server state with TanStack Vue Query and kept query keys separated per filter.
- Maintained unit tests and a Playwright end-to-end setup, with lint, type-check, and build scripts run through pnpm.

## Outcome

The application ships as a Progressive Web App with typed API access, passing unit tests, and an end-to-end test setup for key management flows.

<!-- lang:id -->
## Ringkasan

Rukun Frontend adalah klien web untuk platform manajemen komunitas RT/RW. Cakupannya meliputi data warga dan keluarga, pengelolaan wilayah, tagihan, administrasi sistem, dan alur navigasi terkait.

## Masalah & konteks

Administrasi lingkungan melibatkan banyak data yang saling terhubung — warga, keluarga, kartu keluarga, dan wilayah — dan setiap layar harus mengikuti aturan akses yang sama dengan backend. Frontend membutuhkan akses data bertipe dan komponen UI yang konsisten agar fitur baru tidak merusak alur yang sudah ada.

## Peran saya

Frontend developer dalam tim. Saya mengerjakan halaman fitur dan alur navigasi, menghubungkan UI dengan kontrak backend, serta berkontribusi pada perbaikan di layar warga, keluarga, dan wilayah.

## Pendekatan teknis

- Membangun halaman dengan Vue 3, TypeScript, PrimeVue 4, dan Tailwind CSS 4.
- Memakai API client hasil generate (Orval) dari snapshot OpenAPI agar tipe request dan response selaras dengan kontrak backend.
- Mengelola server state dengan TanStack Vue Query dan memisahkan query key per filter.
- Memelihara unit test dan setup end-to-end Playwright, dengan skrip lint, type-check, dan build melalui pnpm.

## Hasil

Aplikasi berjalan sebagai Progressive Web App dengan akses API bertipe, unit test yang lulus, dan setup pengujian end-to-end untuk alur manajemen utama.
