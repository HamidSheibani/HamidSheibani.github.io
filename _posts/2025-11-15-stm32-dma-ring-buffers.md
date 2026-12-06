---
title: "Zero-Copy UART DMA Ring Buffers on STM32"
date: 2025-11-15
summary: >-
  Practical notes on combining circular DMA, half-transfer interrupts, and UART IDLE line
  detection for deterministic variable-length frame reception.
tags:
  - "STM32"
  - "DMA"
  - "Embedded C"
math: true
---

Receiving high-baud-rate, variable-length binary packets (such as UBX GNSS frames or
cellular modem responses) with byte-by-byte UART interrupts quickly degrades CPU headroom
and introduces jitter into real-time control loops.

## Why Circular DMA + IDLE Interrupt?

Combining **Circular DMA** with three hardware events gives deterministic, zero-copy
ingestion:

1. **DMA Half-Transfer (`HT`)** — signals the first half of the ring buffer is filled.
2. **DMA Transfer-Complete (`TC`)** — signals wrap-around at the end of the ring buffer.
3. **UART `IDLE` Line Detection** — fires immediately after the last byte of a variable-length burst finishes arriving.

If a peripheral streams at baud rate $B$ (with 10 bits per byte including start/stop bits)
into a circular buffer of size $N$, the minimum time before a half-buffer overrun occurs is:

$$
t_{\text{margin}} = \frac{N / 2}{B / 10} = \frac{5 N}{B}
$$

For example, at $B = 921{,}600\,\text{bps}$ and $N = 1024\,\text{bytes}$, the firmware has
$t_{\text{margin}} \approx 5.56\,\text{ms}$ of latency headroom without dropping a single byte.

```c
void uart_rx_check_dma(uart_ring_t *ring) {
    size_t pos = ring->size - __HAL_DMA_GET_COUNTER(ring->hdma_rx);
    if (pos == ring->old_pos) {
        return;
    }

    if (pos > ring->old_pos) {
        ring_consume(ring->buf + ring->old_pos, pos - ring->old_pos);
    } else {
        /* Handle wrap-around cleanly in two contiguous slices */
        ring_consume(ring->buf + ring->old_pos, ring->size - ring->old_pos);
        if (pos > 0) {
            ring_consume(ring->buf, pos);
        }
    }
    ring->old_pos = pos;
}
```

> Always place the DMA buffer in non-cacheable SRAM (or invalidate the D-Cache line before
> reading) on Cortex-M7 devices such as the STM32H7 series to prevent stale cache reads.
