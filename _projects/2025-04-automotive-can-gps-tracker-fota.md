---
title: "Automotive CAN GPS Tracker, Slim Pet Tracker & STM32F1 FOTA"
date: 2025-04-15
category: "Production Embedded Systems"
role: "Senior Embedded Systems Engineer · Radar (RadarGPS)"
featured: true
summary: >-
  Production STM32/FreeRTOS automotive CAN GPS trackers (500+ units deployed) with a custom
  STM32F1 FOTA bootloader, plus a slim IoT pet tracker whose battery life doubled from 15 to 30 days.
tags:
  - "STM32"
  - "FreeRTOS"
  - "CAN Bus"
  - "FOTA Bootloader"
  - "Low-Power IoT"
  - "Altium Designer"
image: "/assets/images/projects/automotive-gps-tracker.jpg"
image_alt: "Fabricated red RadarGPS tracker PCB featuring Quectel L86 GNSS module and SIM card holder"
image_caption: "Fabricated RadarGPS tracker PCB featuring Quectel L86 GNSS receiver, cellular SIM interface, and custom STM32 power & telemetry circuitry."
---

## Overview

At **Radar (RadarGPS)**, I architected and delivered end-to-end hardware and embedded firmware
for commercial tracking products deployed at scale (**500+ units in the field**), combining
multi-threaded **FreeRTOS** firmware, automotive **CAN bus** diagnostics, **Firmware Over-The-Air
(FOTA)** updates, and aggressive system-level power optimization.

## Key Engineering Highlights

### 1. Automotive CAN GPS Tracker & IoT Gateway (500+ Units Deployed)
- **STM32 + FreeRTOS Architecture:** Designed deterministic multi-threaded firmware managing
  concurrent GNSS parsing (Quectel L86), cellular telemetry, CAN bus vehicle frame decoding,
  and watchdog-monitored fault recovery.
- **Custom STM32F1 FOTA Bootloader:** Engineered a fail-safe bootloader with CRC verification
  and safe vector-table handover so deployed field fleets can be updated remotely without
  physical servicing.
- **Hardware & EMC/EMI Validation:** Designed multi-layer Altium Designer PCBs incorporating
  automotive transient protection, switching power regulation, and EMC/EMI verification.

### 2. Slim IoT Pet Tracker — 2× Battery Life (15 → 30 Days)
- **System-Level Power Optimization:** Balanced compact mechanical packaging with ultra-low
  quiescent current rails, GNSS/wireless duty cycling, and deep-sleep MCU states—extending
  real-world battery runtime from **15 days to 30 days**.
- **RF & Antenna Verification:** Validated antenna matching and radiated performance using a
  Vector Network Analyzer (VNA) alongside oscilloscope current-profile characterization.

## Key Outcomes

| Product / Feature | Platform & Stack | Delivered Result |
| :--- | :--- | :--- |
| Automotive CAN GPS Tracker | STM32, FreeRTOS, CAN, Quectel L86, Altium | **500+ units** deployed in the field |
| Slim IoT Pet Tracker | Low-Power MCU, GNSS/Wireless, High-Density PCB | **2× battery life** (15 days → 30 days) |
| Remote Fleet Maintenance | Custom STM32F1 Bootloader (C) | Fail-safe Over-The-Air (FOTA) updates |
| Wireless Mesh & BLE Tags | Nordic nRF52840 (Zephyr/nRF Connect SDK), ESP-IDF | Resilient multi-node IoT & BLE tracking |
