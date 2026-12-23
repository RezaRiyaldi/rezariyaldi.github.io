---
layout: post
lang: en
post_slug: docker-compose-stack-php-node
ref: "post:docker-compose-stack-php-node"
title: A practical Docker Compose stack for PHP and Node.js projects
description: Notes from setting up a local and server-side Docker Compose environment that runs PHP, Node.js, Nginx, a database, and Caddy in one place.
date: 2026-12-21
tags:
  - "Docker"
  - "Linux"
  - "Nginx"
  - "PHP"
  - "Node.js"
---

Working with more than one PHP version and more than one Node.js version on the same machine gets messy fast. Packages conflict, ports collide, and a project that works on a laptop behaves differently on a server. Docker Compose fixes this by describing the whole environment as code and starting it with one command.

These are notes from the stack I use in the [docker-lifecycle](https://github.com/RezaRiyaldi/docker-lifecycle) repository.

## Folder layout

Keep infrastructure files separate from application code:

```text
.
├── docker/
│   ├── compose/        # one file per service group
│   ├── php/            # Dockerfile per PHP version
│   ├── node/           # Dockerfile per Node.js version
│   ├── nginx/          # virtual hosts
│   └── caddy/          # reverse proxy + automatic HTTPS
├── php/www/            # PHP applications
└── node/www/           # Node.js applications
```

With this layout, an application folder only holds source code. Rebuilding or upgrading the runtime does not touch the project.

## A minimal Compose file

This example puts Nginx in front of a PHP-FPM service and a Node.js service, plus a PostgreSQL database:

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

Start everything with `docker compose up -d`, and stop it with `docker compose down`. The database data stays in the named volume `db-data` between restarts.

## Nginx in front of both services

Nginx sends API traffic to Node.js and PHP requests to PHP-FPM, using the service names from Compose as hostnames:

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

Because all services share one Compose network, `node:3000` and `php:9000` resolve without extra configuration.

## HTTPS on the server with Caddy

Locally, plain HTTP or a local certificate from `mkcert` is enough. On a server, Caddy handles HTTPS in front of Nginx and Node.js. It requests and renews Let's Encrypt certificates automatically:

```text
api.example.com {
    reverse_proxy nginx:80
}

app.example.com {
    reverse_proxy node:3000
}
```

The request flow on the server becomes: Caddy on port 443 for TLS, then Nginx for PHP or Node.js directly.

## Practical rules I follow

- **Pin image versions.** Use `php:8.2-fpm`, `node:24-alpine`, or `postgres:16-alpine` instead of `latest`, so an upgrade is a deliberate change.
- **Mount configuration read-only.** Configs use the `:ro` suffix. Containers should not rewrite their own Nginx or Caddy configuration.
- **Do not bake source code into development images.** Bind mounts keep the edit-reload loop fast. Build source into the image only for production deployments.
- **Keep secrets and names in environment variables.** Database names, passwords, and ports belong in a `.env` file, not in committed Compose files.
- **Keep data in named volumes.** Containers are disposable; volumes are not.

A Compose stack like this gives every project the same startup command, the same service names, and a small gap between local and server environments.
