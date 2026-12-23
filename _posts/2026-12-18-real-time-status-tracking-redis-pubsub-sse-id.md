---
layout: post
lang: id
post_slug: real-time-status-tracking-redis-pubsub-sse
ref: "post:real-time-status-tracking-redis-pubsub-sse"
title: Pelacakan status real-time dengan Redis Pub/Sub dan SSE
description: Cara layanan pelacakan status mendorong pembaruan checkpoint ke klien tanpa polling, memakai Redis Pub/Sub dan Server-Sent Events.
date: 2026-12-18
tags:
  - "Node.js"
  - "TypeScript"
  - "Redis"
  - "REST API"
---

Dalam layanan pelacakan, sebuah barang melewati serangkaian checkpoint. Setiap checkpoint ditulis oleh bagian sistem yang berbeda, dan orang yang memantau barang tersebut ingin melihat perubahannya begitu terjadi. Ide pertama biasanya polling: browser bertanya ke API setiap beberapa detik apakah ada perubahan. Cara itu berhasil, tetapi membuang request, menambah jeda, dan makin berat saat klien bertambah.

Untuk layanan pelacakan stream yang saya kerjakan, dua alat menyelesaikan masalah ini dengan rapi: **Redis Pub/Sub** untuk membawa perubahan status antarlayanan, dan **Server-Sent Events (SSE)** untuk mendorong perubahan itu ke klien yang terhubung.

## Kenapa SSE, bukan WebSocket

SSE mengirim event dalam satu arah: dari server ke browser, lewat koneksi HTTP biasa. Pembaruan checkpoint hanya butuh arah itu. Browser menerima stream lewat `EventSource`, dan otomatis tersambung lagi saat koneksi putus.

WebSocket lebih tepat bila klien juga perlu mengirim pesan kapan saja. Untuk pembaruan status yang hanya dibaca, SSE lebih sederhana dibangun, lebih mudah diuji dengan `curl`, dan butuh lebih sedikit kode khusus di klien.

## Bagaimana komponennya bekerja

1. Sebuah layanan menyimpan status checkpoint baru ke database.
2. Layanan yang sama menerbitkan event ke channel Redis untuk barang tersebut.
3. Layanan API berlangganan channel itu dan meneruskan setiap event ke klien SSE yang terhubung untuk barang tersebut.
4. Browser membuka satu `EventSource` per barang dan memperbarui tampilan saat pesan datang.

Redis Pub/Sub memisahkan producer dari proses API. Layanan yang mengubah status tidak perlu tahu instance API mana yang memegang koneksi browser.

## Menerbitkan pembaruan

Dalam TypeScript dengan klien Redis, menerbitkan event setelah menulis ke database terlihat seperti ini:

```ts
// Producer: publikasikan setelah checkpoint tersimpan
await redis.publish(
  `checkpoint:${shipmentId}`,
  JSON.stringify({
    shipmentId,
    stage: 'goods_receipt',
    status: 'completed',
    at: new Date().toISOString(),
  }),
);
```

## Endpoint SSE dengan NestJS

NestJS punya dukungan SSE bawaan lewat decorator `@Sse()`. Handler mengembalikan observable berisi message event:

```ts
import { Controller, Get, Param, Sse, MessageEvent } from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { TrackingService } from './tracking.service';

@Controller('shipments')
export class ShipmentController {
  constructor(private readonly tracking: TrackingService) {}

  @Get(':id/stream')
  @Sse()
  stream(@Param('id') id: string): Observable<MessageEvent> {
    return this.tracking.watch(id).pipe(
      map((event) => ({ data: event })),
    );
  }
}
```

Layanan membuat satu koneksi subscriber Redis per stream. Koneksi Redis yang sedang dalam mode subscribe tidak bisa menjalankan perintah biasa, jadi perlu koneksi sendiri:

```ts
watch(id: string): Observable<CheckpointEvent> {
  return new Observable((subscriber) => {
    const client = this.redis.duplicate();
    const channel = `checkpoint:${id}`;

    client.subscribe(channel);
    client.on('message', (_channel, message) => {
      subscriber.next(JSON.parse(message));
    });

    return () => {
      client.unsubscribe(channel);
      client.quit();
    };
  });
}
```

Fungsi pembersihan itu penting. Saat browser terputus, observable berhenti dilanggan dan koneksi Redis ditutup. Tanpa itu, setiap tab yang ditutup meninggalkan subscriber.

## Di sisi klien

Kode di browser singkat:

```js
const source = new EventSource(`/api/shipments/${id}/stream`);

source.onmessage = (event) => {
  renderCheckpoint(JSON.parse(event.data));
};

source.onerror = () => {
  // EventSource tersambung ulang secara otomatis.
};
```

## Hal yang penting di produksi

- **Jadikan database sumber kebenaran.** Redis Pub/Sub bersifat fire-and-forget: pesan hilang bila tidak ada yang berlangganan saat itu. Ketika tersambung atau tersambung ulang, ambil status terkini lewat REST dulu, lalu dengarkan perubahan.
- **Matikan buffering proxy untuk SSE.** Saat Nginx berada di depan API, tambahkan `proxy_buffering off;` pada location SSE agar event tidak tertahan. Periksa juga `proxy_read_timeout`, karena proxy bisa menutup stream yang diam terlalu lama.
- **Kirim heartbeat.** Baris komentar singkat seperti `: ping` dengan interval tetap menjaga koneksi tetap hidup melewati proxy dan load balancer.
- **Bersihkan koneksi.** Tutup subscriber Redis saat klien pergi, dan hindari membuka koneksi Redis baru untuk setiap tab browser bila banyak klien memantau barang yang sama.

Hasilnya adalah tampilan status yang diperbarui saat checkpoint berubah, tanpa loop polling. Saya menulis lebih lanjut tentang layanan ini di [studi kasus API Checkpoint Stream](/id/projects/stream-checkpoint-api/).
