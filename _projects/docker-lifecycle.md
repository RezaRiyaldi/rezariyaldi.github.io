---
title: "Docker Lifecycle"
title_id: "Docker Lifecycle"
slug: docker-lifecycle
category: "DevOps"
category_id: "DevOps"
role: "Maintainer, personal project"
role_id: "Pemelihara, proyek pribadi"
summary: "A Docker Compose stack for PHP, Node.js, Nginx, Caddy, and database services that works on a local machine and on a fresh Linux server."
summary_id: "Stack Docker Compose untuk layanan PHP, Node.js, Nginx, Caddy, dan database yang berjalan di mesin lokal maupun server Linux baru."
stack:
  - "Docker"
  - "Docker Compose"
  - "Linux"
  - "Nginx"
  - "Caddy"
  - "PHP"
  - "Node.js"
status: published
visibility: public
published: true
featured: false
date: 2026-12-05
repository: "https://github.com/RezaRiyaldi/docker-lifecycle"
demo: ""
evidence:
  - type: repository
    label: "Source code on GitHub"
    label_id: "Kode sumber di GitHub"
    url: "https://github.com/RezaRiyaldi/docker-lifecycle"
  - type: documentation
    label: "Setup guide in the README"
    label_id: "Panduan setup di README"
    url: "https://github.com/RezaRiyaldi/docker-lifecycle#readme"
---
## Overview

Docker Lifecycle is a set of Docker Compose files, Dockerfiles, and reverse-proxy configuration for running PHP and Node.js projects alongside databases on local and server environments.

## Problem & context

Working with more than one PHP version and more than one Node.js version on the same machine gets messy: packages conflict, ports collide, and a project that works locally can behave differently on a server. The stack describes the environment as code so it can be started with one command and moved to a fresh Ubuntu server.

## Technical approach

- Split Compose configuration by concern: server, PHP, Node.js, database, tools, and proxy.
- Maintained Dockerfiles per PHP version and Nginx virtual hosts for PHP projects.
- Used Caddy on the server as a reverse proxy that obtains and renews HTTPS certificates automatically.
- Documented the directory layout and setup steps in the repository README.

## Outcome

The stack is used as the daily development and server environment behind my Laravel and Node.js projects.

<!-- lang:id -->
## Ringkasan

Docker Lifecycle adalah kumpulan file Docker Compose, Dockerfile, dan konfigurasi reverse proxy untuk menjalankan proyek PHP dan Node.js bersama database di lingkungan lokal maupun server.

## Masalah & konteks

Bekerja dengan lebih dari satu versi PHP dan Node.js di mesin yang sama cepat berantakan: paket bentrok, port berebut, dan proyek yang berjalan lokal bisa berbeda perilakunya di server. Stack ini menulis lingkungan sebagai kode agar bisa dijalankan dengan satu perintah dan dipindahkan ke server Ubuntu baru.

## Pendekatan teknis

- Memisahkan konfigurasi Compose berdasarkan kebutuhan: server, PHP, Node.js, database, tools, dan proxy.
- Memelihara Dockerfile per versi PHP dan virtual host Nginx untuk proyek PHP.
- Memakai Caddy di server sebagai reverse proxy yang mengurus sertifikat HTTPS secara otomatis.
- Mendokumentasikan struktur direktori dan langkah setup di README repositori.

## Hasil

Stack ini dipakai sebagai lingkungan pengembangan harian dan server untuk proyek Laravel dan Node.js saya.
