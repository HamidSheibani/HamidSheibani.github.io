---
title: "Robotic Smart BMS, LTC4020 Charger & LAN9500AI Bridge PCB"
date: 2024-10-15
category: "Power Electronics & Robotics Hardware"
role: "Senior Embedded Systems Engineer (Remote) · Mare Custos (France)"
featured: false
summary: >-
  Smart Battery Management System (BMS), LTC4020 buck-boost battery charger, multi-rail power
  distribution board (PDB), and LAN9500AI Ethernet-to-USB bridge PCB for an autonomous robot.
tags:
  - "Smart BMS"
  - "LTC4020"
  - "Power Distribution"
  - "LAN9500AI"
  - "Altium Designer"
  - "EMC/EMI"
image: "/assets/images/projects/iot-telemetry-pcb.jpg"
image_alt: "Mixed-signal power electronics and embedded PCB design concept"
image_caption: "Illustrative hardware visualization (client robotic PCBs under NDA) representing multi-rail power distribution, BMS, and high-speed interface engineering."
---

## Overview

Working remotely with **Mare Custos (France)**, I engineered core power electronics,
battery safety, and high-speed host-connectivity PCBs for an autonomous robotic platform.
*(Client board photos are omitted to respect hardware confidentiality.)*

## Delivered Subsystems

### 1. Smart Battery Management System (BMS)
- Developed a smart BMS architecture providing continuous cell monitoring, over-current /
  over-voltage / thermal fault protection, and safe high-current power switching tailored
  to robotic load transients.

### 2. LTC4020 Buck-Boost Charger & Power Distribution Board (PDB)
- Designed and validated a high-efficiency buck-boost battery charger centered on the
  **Analog Devices / Linear Technology LTC4020** controller IC.
- Built a dedicated **Power Distribution Board (PDB)** delivering cleanly regulated,
  protected power rails across compute, sensing, and actuator subsystems, verified with
  **LTspice** simulation and bench oscilloscope load-step testing.

### 3. LAN9500AI Ethernet-to-USB Bridge PCB
- Engineered a specialized multi-layer **Ethernet-to-USB** interface PCB in **Altium Designer**
  based on the **Microchip LAN9500AI** controller IC, with impedance-controlled differential
  pair routing, clean ground partitioning, and EMC/EMI reliability verification.
