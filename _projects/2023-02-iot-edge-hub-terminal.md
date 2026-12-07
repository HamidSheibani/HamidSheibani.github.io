---
title: "Next-Gen IoT Edge Hub — High-Density Multi-Layer Dual-MCU Terminal PCB"
date: 2023-02-10
category: "High-Density PCB & Hardware Design"
role: "Hardware Design Engineer (Remote) · Seeed Studio"
featured: true
summary: >-
  High-density multi-layer dual-MCU edge-computing PCB in Altium Designer
  combining Microchip SAMD51, XIAO ESP32-S3 with camera interface, u-blox SAM-M10Q GNSS, and VL53L4 ToF.
tags:
  - "Multi-Layer Altium PCB"
  - "ESP32-S3"
  - "SAMD51"
  - "u-blox SAM-M10Q"
  - "VL53L4 ToF"
image: "/assets/images/projects/iot-edge-hub-terminal.jpg"
image_alt: "Fabricated red Seeed Studio Terminal PCB designed by Hamid Sheibani featuring SAMD51, XIAO ESP32-S3, u-blox SAM-M10Q GNSS, and Grove ports"
image_caption: "Fabricated IoT Edge Hub (Terminal) PCB — silkscreened 'designed by Hamid Sheibani' — integrating ATSAMD51P, XIAO ESP32-S3, u-blox SAM-M10Q GNSS, camera FFC, USB-C, and Grove connectors."
---

## Overview

Designed remotely for **Seeed Studio**, this compact edge-computing hardware platform
combines dual microcontrollers, visual data capture, precision Time-of-Flight (ToF) ranging,
and high-accuracy multi-constellation GNSS inside a tightly constrained multi-layer board.

## Hardware Architecture

- **Dual-MCU Compute Core:** Paired a **Microchip ATSAMD51P** ARM Cortex-M4F microcontroller
  with a **Seeed Studio XIAO ESP32-S3** wireless/camera module for concurrent sensor control,
  Wi-Fi/BLE connectivity, and visual edge processing.
- **Precision Positioning & Ranging:** Integrated a **u-blox SAM-M10Q** GNSS antenna module
  with isolated RF keep-out zones alongside a **VL53L4** laser Time-of-Flight (ToF) distance
  sensor.
- **High-Density Multi-Layer Layout:** Routed in **Altium Designer** using a high-density
  **multi-layer** stackup with clean ground reference planes, controlled impedance routing for USB-C and high-speed
  buses, custom multi-rail power management, expansion GPIO header, and dual Grove ports.

## Key Subsystems

| Subsystem | Core Component | Function |
| :--- | :--- | :--- |
| Host MCU | Microchip ATSAMD51P | Deterministic sensor & peripheral control |
| Wireless / Vision | XIAO ESP32-S3 + Camera FFC | Wi-Fi/BLE connectivity & image/video capture |
| GNSS Receiver | u-blox SAM-M10Q | High-accuracy multi-constellation positioning |
| Distance Sensing | VL53L4 ToF Sensor | High-precision optical ranging |
| Expansion & Power | USB-C, Dual Grove, Multi-Rail Power | Modular prototyping & clean rail distribution |
