---
title: "USB/BLE 2FA Hardware Security Dongle & BLE 5.0 Tracker"
date: 2022-11-20
category: "Wireless Security & Low-Power Hardware"
role: "Hardware Design Engineer (Remote) · Seeed Studio"
featured: true
summary: >-
  Compact dual-interface USB and BLE two-factor authentication (2FA) dongle built on Nordic
  nRF52840 hardware cryptography, alongside an ultra-low-power coin-cell BLE 5.0 key finder.
tags:
  - "Nordic nRF52840"
  - "BLE 5.0"
  - "Hardware Security"
  - "USB-C / USB-A"
  - "Altium Designer"
image: "/assets/images/projects/ble-2fa-security-dongle.jpg"
image_alt: "Fabricated red USB and BLE authentication dongle PCB designed by Hamid Sheibani for Seeed Studio with XIAO nRF52840"
image_caption: "Top and bottom views of the fabricated USB/BLE 2FA Hardware Security Dongle PCB ('designed by Hamid Sheibani' for Seeed Studio) featuring XIAO nRF52840, integrated USB-A edge fingers, USB-C, and tactile authentication button."
---

## Overview

As part of my remote hardware engineering work with **Seeed Studio**, I designed compact,
ultra-low-power wireless hardware built around the **Nordic Semiconductor nRF52840** SoC—
covering both secure two-factor authentication (2FA) and coin-cell proximity tracking.

## Hardware Highlights

### 1. Dual-Interface USB/BLE 2FA Security Dongle
- **Hardware Cryptography Core:** Leveraged the **Nordic nRF52840** SoC (ARM Cortex-M4F with
  ARM TrustZone CryptoCell-310) to support hardware-backed cryptographic 2FA over both wired
  USB and wireless Bluetooth Low Energy.
- **Compact Dual-Connector Form Factor:** Integrated direct **USB-A PCB gold-finger contacts**
  on one end, a **USB-C** port, a tactile user-presence button, and a u.FL external antenna
  option inside a sleek keychain-sized PCB designed in **Altium Designer**.

### 2. Ultra-Low-Power BLE 5.0 Smart Key Finder
- **Coin-Cell Optimization:** Engineered a miniature Bluetooth 5.0 proximity tracker focused
  on minimal sleep leakage, clean RF matching, and long coin-cell battery longevity.
- **Firmware Readiness:** Designed for seamless bring-up with **nRF Connect SDK** and
  **Zephyr RTOS**.
