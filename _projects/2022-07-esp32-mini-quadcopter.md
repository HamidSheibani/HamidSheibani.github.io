---
title: "ESP32-C3 Mini Quadcopter Flight Controller & Grove Sensor Modules"
date: 2022-07-15
category: "Flight Control & Sensor Hardware"
role: "Hardware Design Engineer (Remote) · Seeed Studio"
featured: true
summary: >-
  Structural X-frame mini quadcopter PCB combining XIAO ESP32-C3, 6-axis IMU stabilization,
  VL53L4CX ToF altitude sensing, HMC5883L magnetometer, LP5912 LDO, plus Grove analog sensor boards.
tags:
  - "ESP32-C3"
  - "6-Axis IMU"
  - "VL53L4CX ToF"
  - "HMC5883L"
  - "Altium Designer"
  - "Analog Sensors"
image: "/assets/images/projects/esp32-mini-quadcopter.jpg"
image_alt: "Fabricated blue X-frame mini quadcopter flight controller PCB with XIAO ESP32-C3, IMU, ToF, magnetometer, and motor mounts"
image_caption: "Fabricated structural X-frame ESP32-C3 Mini Quadcopter PCB integrating XIAO ESP32-C3, 6-axis IMU, VL53L4CX ToF sensor, HMC5883L magnetometer, LP5912 LDO, and status LEDs."
---

## Overview

Designed for **Seeed Studio**, this project combined mechanical-electrical co-design
(the PCB itself serves as the lightweight quadcopter airframe) with low-noise sensor
integration and precision analog signal conditioning for Grove ecosystem modules.

## Mini Quadcopter Hardware Design

- **Flight Controller Core:** Centered on the **Seeed Studio XIAO ESP32-C3** wireless MCU
  for compact footprint, Wi-Fi/BLE telemetry, and real-time flight control loops.
- **Multi-Sensor Stabilization & Navigation:**
  - **6-Axis IMU** for attitude estimation and stabilization
  - **VL53L4CX Time-of-Flight (ToF)** sensor for accurate ground-proximity and altitude tracking
  - **HMC5883L 3-Axis Magnetometer** for magnetic heading / compass awareness
- **Clean Power Delivery:** Used an **LP5912** ultra-low-noise 3.3V LDO regulator to isolate
  sensitive inertial and optical sensors from motor-drive switching noise, paired with
  per-arm status LEDs and fiducial markers for automated SMT assembly.

## Grove Analog Sensor Modules

Alongside the drone controller, I also designed signal-conditioned **Grove analog light and
barometric pressure sensor modules** built around the **MLX75305** optical IC and
**MPXHZ6115A6U** pressure transducer, focusing on clean analog filtering and reliable
repeatable output linearity.
