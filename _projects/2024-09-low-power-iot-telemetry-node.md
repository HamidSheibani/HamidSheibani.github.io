---
title: "Ultra-Low-Power Telemetry Node & 4-Layer PCB"
date: 2024-09-20
category: "Hardware & PCB Engineering"
role: "Hardware & Firmware Designer"
featured: true
summary: >-
  Custom 4-layer mixed-signal PCB engineered in Altium Designer combining an STM32L4 MCU,
  multi-band GNSS receiver, LTE-M cellular modem, and hardware power-domain gating.
tags:
  - "Altium Designer"
  - "4-Layer PCB"
  - "STM32L4"
  - "Low Power"
  - "LTE-M / GNSS"
  - "EMC"
image: "/assets/images/projects/iot-telemetry-pcb.jpg"
image_alt: "Top-down photograph of a custom matte dark-teal 4-layer printed circuit board with gold-plated pads"
image_caption: "Rev-B 4-layer ENIG PCB with isolated RF feedlines and partitioned power domains."
repo_url: "https://github.com/HamidSheibani"
---

## Overview

Long-deployment field telemetry units must operate reliably across wide thermal ranges
while drawing microamp-level current between reporting intervals. This project covers the
full hardware lifecycle—schematic architecture, controlled-impedance 4-layer PCB layout,
bring-up, and power-profile characterization.

## Hardware Design Highlights

- **4-Layer Stackup (`SIG / GND / PWR / SIG`):** Unbroken ground reference plane beneath 50 Ω RF microstrip traces for GNSS and cellular antennas.
- **Load-Switch Power Gating:** Independent high-side load switches completely isolate the GNSS receiver, modem, and external sensors during STM32 `STOP2` deep sleep.
- **Transient & Automotive Protection:** Reverse-polarity MOSFET protection, TVS clamping, and common-mode chokes on external harness interfaces.

## Measured Power Budget

| Operating Mode | Active Subsystems | Avg. Current (3.7 V) | Duty Cycle |
| :--- | :--- | :--- | :--- |
| Deep Sleep (`STOP2`) | RTC + Accelerometer Wake | $24\,\mu\text{A}$ | 96.5% |
| GNSS Hot Fix | MCU + GNSS Receiver | $38\,\text{mA}$ | 2.3% |
| Cellular Upload (LTE-M) | MCU + Modem TX Burst | $185\,\text{mA}$ | 1.2% |
| **Blended Average** | **15-minute reporting** | **$\approx 3.1\,\text{mA}$** | **100%** |

## Verification & Lessons Learned

Bench testing with a high-dynamic-range source measure unit (SMU) revealed an early leakage
path through pull-up resistors connected to an unpowered I2C sensor rail. Switching pull-ups
to the gated domain eliminated $140\,\mu\text{A}$ of parasitic back-feeding and extended
projected battery lifetime by more than 2.4x.
