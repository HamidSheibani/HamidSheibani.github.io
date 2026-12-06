---
title: "Real-Time GNSS/IMU Sensor Fusion on STM32"
date: 2025-02-15
category: "Embedded Firmware & Navigation"
role: "Lead Firmware Engineer"
featured: true
summary: >-
  Deterministic 200 Hz Error-State Extended Kalman Filter (ES-EKF) fusing raw IMU
  measurements with multi-constellation GNSS fixes on an ARM Cortex-M7 microcontroller.
tags:
  - "STM32H7"
  - "C11"
  - "FreeRTOS"
  - "Sensor Fusion"
  - "DMA"
  - "GNSS / IMU"
image: "/assets/images/projects/gnss-imu-fusion.jpg"
image_alt: "Embedded STM32 microcontroller and GNSS/IMU sensor hardware module on a drafting surface"
image_caption: "Prototype STM32 controller paired with an industrial-grade GNSS and 6-axis MEMS IMU module."
repo_url: "https://github.com/HamidSheibani"
paper_url: "https://github.com/HamidSheibani"
math: true
---

## Overview

Autonomous and vehicular localization platforms require continuous, low-jitter pose
estimation even when satellite signals degrade in urban canyons or tunnels. This project
implements a lightweight, deterministic **Error-State Extended Kalman Filter (ES-EKF)**
written in portable ANSI C11 for ARM Cortex-M microcontrollers with single-precision FPU.

## Mathematical Formulation

The nominal navigation state propagates inertial measurements at 200 Hz while the
error-state covariance $P_k$ evolves according to the linearized error dynamics:

$$
P_{k|k-1} = F_k P_{k-1|k-1} F_k^{\top} + Q_k
$$

When a valid GNSS position and velocity observation $z_k$ arrives (typically at 5–10 Hz),
the Kalman gain and Joseph-form covariance update maintain numerical positive-definiteness
under 32-bit floating-point arithmetic:

$$
\begin{aligned}
K_k &= P_{k|k-1} H_k^{\top} \left( H_k P_{k|k-1} H_k^{\top} + R_k \right)^{-1}, \\
P_{k|k} &= (I - K_k H_k) P_{k|k-1} (I - K_k H_k)^{\top} + K_k R_k K_k^{\top}
\end{aligned}
$$

## Firmware Architecture

- **Zero-Copy SPI/UART DMA:** Sensor samples stream into double-buffered DMA rings without blocking the RTOS scheduler.
- **Static Memory Allocation:** Zero heap allocation (`malloc`-free) across the entire estimation pipeline to guarantee bounded WCET.
- **Timestamp Synchronization:** Hardware timer input-capture aligns the GNSS PPS pulse with IMU sample epochs within $\pm 5\,\mu\text{s}$.

```c
/* Simplified ES-EKF prediction step (Cortex-M single-precision FPU) */
void esekf_predict(esekf_state_t *st, const imu_sample_t *imu, float dt) {
    vec3_t acc_corr  = vec3_sub(imu->accel, st->bias_accel);
    vec3_t gyro_corr = vec3_sub(imu->gyro,  st->bias_gyro);

    quat_integrate(&st->q_nb, gyro_corr, dt);
    vec3_t acc_nav = quat_rotate(st->q_nb, acc_corr);
    acc_nav.z += GRAVITY_MPS2;

    st->pos = vec3_add(st->pos, vec3_scale(st->vel, dt));
    st->vel = vec3_add(st->vel, vec3_scale(acc_nav, dt));

    esekf_propagate_covariance(st, &acc_corr, dt);
}
```

## Benchmark Summary

| Metric | Target Requirement | Measured Result |
| :--- | :--- | :--- |
| Prediction Rate | $\ge 100\,\text{Hz}$ | $200\,\text{Hz}$ |
| Prediction Execution Time (STM32H7 @ 400 MHz) | $< 1.0\,\text{ms}$ | $0.24\,\text{ms}$ |
| Static RAM Footprint (State + Buffers) | $< 32\,\text{KB}$ | $14.8\,\text{KB}$ |
| 15 s GNSS Outage Drift (RMS) | $< 4.0\,\text{m}$ | $2.1\,\text{m}$ |
