---
layout: post
lang: id
post_slug: docker-compose-stack-php-node
ref: "post:docker-compose-stack-php-node"
title: Stack Docker Compose praktis untuk proyek PHP dan Node.js
description: Catatan dari menyiapkan lingkungan Docker Compose lokal dan server yang menjalankan PHP, Node.js, Nginx, database, dan Caddy dalam satu tempat.
date: 2026-12-21
tags:
  - "Docker"
  - "Linux"
  - "Nginx"
  - "PHP"
  - "Node.js"
---

Bekerja dengan lebih dari satu versi PHP dan lebih dari satu versi Node.js di mesin yang sama cepat menjadi berantakan. Paket saling bentrok, port berebut, dan proyek yang berjalan di laptop berperilaku berbeda di server. Docker Compose menyelesaikannya dengan menulis seluruh lingkungan sebagai kode dan menjalankannya dengan satu perintah.

Ini catatan dari stack yang saya pakai di repositori [docker-lifecycle](https://github.com/RezaRiyaldi/docker-lifecycle).

## Struktur folder

Pisahkan file infrastruktur dari kode aplikasi:

```text
.
├── docker/
│   ├── compose/        # satu file per kelompok layanan
│   ├── php/            # Dockerfile per versi PHP
│   ├── node/           # Dockerfile per versi Node.js
│   ├── nginx/          # virtual host
│   └── caddy/          # reverse proxy + HTTPS otomatis
├── php/www/            # aplikasi PHP
└── node/www/           # aplikasi Node.js
```

Dengan struktur ini, folder aplikasi hanya berisi kode sumber. Membangun ulang atau menaikkan versi runtime tidak menyentuh proyek.

## File Compose minimal

Contoh ini menempatkan Nginx di depan layanan PHP-FPM dan Node.js, ditambah database PostgreSQL:

```yaml
services:
  nginx:
    image: nginx:1.27-alpine
    ports:
      - "8080:80"
    volumes:
      - ../nginx/default.conf:/etc/nginx/conf.d/default.conf:ro
      - ../../php/www:/var/www/html:ro
    depends_on:
      - php
      - node

  php:
    build: ../php
    volumes:
      - ../../php/www:/var/www/html

  node:
    build: ../node
    working_dir: /app
    command: npm run dev -- --host 0.0.0.0
    environment:
      NODE_ENV: development
    ports:
      - "3000:3000"
    volumes:
      - ../../node/www:/app

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: app
      POSTGRES_USER: app
      POSTGRES_PASSWORD: app
    volumes:
      - db-data:/var/lib/postgresql/data

volumes:
  db-data:
```

Jalankan semuanya dengan `docker compose up -d`, dan hentikan dengan `docker compose down`. Data database tetap tersimpan di volume bernama `db-data` di antara restart.

## Nginx di depan kedua layanan

Nginx mengarahkan trafik API ke Node.js dan request PHP ke PHP-FPM, memakai nama service dari Compose sebagai hostname:

```nginx
server {
    listen 80;
    server_name app.local;

    location /api/ {
        proxy_pass http://node:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    location / {
        root /var/www/html/public;
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        root /var/www/html/public;
        fastcgi_pass php:9000;
        fastcgi_index index.php;
        include fastcgi_params;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
    }
}
```

Karena semua layanan berada di satu jaringan Compose, `node:3000` dan `php:9000` langsung bisa diakses tanpa konfigurasi tambahan.

## HTTPS di server dengan Caddy

Di lokal, HTTP biasa atau sertifikat lokal dari `mkcert` sudah cukup. Di server, Caddy menangani HTTPS di depan Nginx dan Node.js. Caddy meminta dan memperbarui sertifikat Let's Encrypt secara otomatis:

```text
api.example.com {
    reverse_proxy nginx:80
}

app.example.com {
    reverse_proxy node:3000
}
```

Alur request di server menjadi: Caddy di port 443 untuk TLS, lalu Nginx untuk PHP atau langsung Node.js.

## Aturan praktis yang saya pakai

- **Kunci versi image.** Pakai `php:8.2-fpm`, `node:24-alpine`, atau `postgres:16-alpine`, bukan `latest`, agar kenaikan versi menjadi keputusan yang disengaja.
- **Mount konfigurasi sebagai read-only.** Konfigurasi memakai akhiran `:ro`. Container tidak boleh menulis ulang konfigurasi Nginx atau Caddy miliknya sendiri.
- **Jangan tanam kode sumber ke image pengembangan.** Bind mount membuat siklus edit-reload tetap cepat. Tanam kode ke image hanya untuk deployment produksi.
- **Simpan rahasia dan nama di environment variable.** Nama database, password, dan port masuk ke file `.env`, bukan ke file Compose yang di-commit.
- **Simpan data di volume bernama.** Container bisa dibuang; volume tidak.

Stack Compose seperti ini memberi setiap proyek perintah start yang sama, nama service yang sama, dan selisih kecil antara lingkungan lokal dan server.
