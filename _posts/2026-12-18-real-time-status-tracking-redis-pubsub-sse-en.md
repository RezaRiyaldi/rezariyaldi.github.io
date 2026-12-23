---
layout: post
lang: en
post_slug: real-time-status-tracking-redis-pubsub-sse
ref: "post:real-time-status-tracking-redis-pubsub-sse"
title: Real-time status tracking with Redis Pub/Sub and SSE
description: How a status tracking service can push checkpoint updates to clients without polling, using Redis Pub/Sub and Server-Sent Events.
date: 2026-12-18
tags:
  - "Node.js"
  - "TypeScript"
  - "Redis"
  - "REST API"
---

In a tracking service, an item moves through a series of checkpoints. Each checkpoint is written by a different part of the system, and people watching that item want to see the change as soon as it happens. The first idea is usually polling: the browser asks the API every few seconds whether something changed. It works, but it wastes requests, adds delay, and gets worse as more clients connect.

For a stream tracking service I worked on, two tools solved this cleanly: **Redis Pub/Sub** to carry status changes between services, and **Server-Sent Events (SSE)** to push those changes to connected clients.

## Why SSE instead of WebSocket

SSE sends events in one direction: from server to browser, over a normal HTTP connection. Checkpoint updates only need that direction. The browser receives an `EventSource` stream, and it reconnects on its own when the connection drops.

WebSocket is the better choice when the client also needs to send messages at any time. For read-only status updates, SSE is simpler to build, simpler to test with `curl`, and needs less custom code on the client.

## How the pieces fit

1. A service saves the new checkpoint status to the database.
2. The same service publishes an event to a Redis channel for that item.
3. The API service subscribes to the channel and forwards each event to the SSE clients connected for that item.
4. The browser opens one `EventSource` per item and updates the UI when a message arrives.

Redis Pub/Sub decouples the producer from the API process. The service that changes the status does not need to know which API instance holds the open browser connection.

## Publishing an update

In TypeScript with a Redis client, publishing after the database write looks like this:

```ts
// Producer: publish after the checkpoint is saved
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

## The SSE endpoint with NestJS

NestJS has built-in support for SSE through the `@Sse()` decorator. The handler returns an observable of message events:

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

The service creates one Redis subscriber connection per stream. A Redis connection in subscribe mode cannot run normal commands, so it needs its own connection:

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

The cleanup function matters. When the browser disconnects, the observable is unsubscribed and the Redis connection is closed. Without it, every closed tab leaves a subscriber behind.

## On the client

The browser side is small:

```js
const source = new EventSource(`/api/shipments/${id}/stream`);

source.onmessage = (event) => {
  renderCheckpoint(JSON.parse(event.data));
};

source.onerror = () => {
  // EventSource reconnects automatically.
};
```

## Things that matter in production

- **Keep the database as the source of truth.** Redis Pub/Sub is fire-and-forget: a message is lost if nobody is subscribed at that moment. On connect or reconnect, fetch the current status over REST first, then listen for changes.
- **Turn off proxy buffering for SSE.** When Nginx sits in front of the API, add `proxy_buffering off;` to the SSE location so events are not held back. Check `proxy_read_timeout` as well, because idle streams can be closed by the proxy.
- **Send a heartbeat.** A short comment line such as `: ping` at a fixed interval keeps idle connections alive through proxies and load balancers.
- **Clean up connections.** Close the Redis subscriber when the client goes away, and avoid opening a new Redis connection for every browser tab if many clients watch the same item.

The result is a status view that updates when a checkpoint changes, without a polling loop. I wrote more about this service in the [Stream Checkpoint API case study](/projects/stream-checkpoint-api/).
