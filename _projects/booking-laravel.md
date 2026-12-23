---
title: "Room Booking Application"
title_id: "Aplikasi Pemesanan Ruangan"
slug: booking-laravel
category: "Web application"
category_id: "Aplikasi web"
role: "Developer, personal project"
role_id: "Developer, proyek pribadi"
summary: "A room booking application built with Laravel 8, with a seven-state approval flow driven by the Laravel scheduler."
summary_id: "Aplikasi pemesanan ruangan berbasis Laravel 8 dengan alur persetujuan tujuh status yang dijalankan Laravel scheduler."
stack:
  - "PHP"
  - "Laravel 8"
  - "MySQL"
  - "Bootstrap 4"
  - "Yajra Datatables"
status: published
visibility: public
published: true
featured: false
date: 2024-10-17
repository: "https://github.com/RezaRiyaldi/booking-laravel"
demo: ""
evidence:
  - type: repository
    label: "Source code on GitHub"
    label_id: "Kode sumber di GitHub"
    url: "https://github.com/RezaRiyaldi/booking-laravel"
---
## Overview

A Laravel 8 web application for booking rooms. Requests move through seven approval states, and the Laravel scheduler handles time-based transitions.

## Technical approach

- Modeled the booking lifecycle as seven states with approvals recorded in the database.
- Used the Laravel scheduler to run scheduled state transitions.
- Built the admin interface with Bootstrap 4 and server-side tables via Yajra Datatables.

## Outcome

The repository holds a working booking flow that covers submission, approval stages, and scheduled processing.

<!-- lang:id -->
## Ringkasan

Aplikasi web Laravel 8 untuk pemesanan ruangan. Pengajuan melewati tujuh status persetujuan, dan Laravel scheduler menangani perpindahan status berbasis waktu.

## Pendekatan teknis

- Memodelkan siklus pemesanan sebagai tujuh status dengan catatan persetujuan di database.
- Memakai Laravel scheduler untuk menjalankan perpindahan status terjadwal.
- Membangun antarmuka admin dengan Bootstrap 4 dan tabel server-side melalui Yajra Datatables.

## Hasil

Repositori berisi alur pemesanan yang berjalan, mencakup pengajuan, tahap persetujuan, dan proses terjadwal.
