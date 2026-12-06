---
title: "Modular CAN-FD Diagnostics & HIL Testing Suite"
date: 2024-03-10
category: "Test Automation & Protocols"
role: "Systems & Tooling Architect"
featured: false
summary: >-
  Automated Hardware-in-the-Loop (HIL) test bench and Python/C++ diagnostic suite for
  deterministic CAN-FD fault injection, bootloader OTA verification, and regression testing.
tags:
  - "CAN-FD"
  - "Python"
  - "C++"
  - "HIL Testing"
  - "CI/CD"
  - "Bootloader"
image: "/assets/images/projects/can-hil-bench.jpg"
image_alt: "Anodized aluminum automotive hardware-in-the-loop embedded test bench with shielded cables"
image_caption: "Desktop HIL harness automating ECU firmware flashing, power cycling, and CAN-FD fault injection."
repo_url: "https://github.com/HamidSheibani"
---

## Overview

Manual bench verification of embedded firmware does not scale once products support
over-the-air updates, multiple hardware revisions, and complex fault-recovery state
machines. This project pairs an STM32-based programmable CAN-FD / power-switch bridge with
a declarative Python `pytest` harness.

## Key Capabilities

1. **Automated Flash & Verification:** Flashes candidate firmware builds over SWD or CAN-FD UDS bootloader and verifies cryptographic CRC/signature rollback behavior.
2. **Deterministic Fault Injection:** Injects bus-off frames, corrupted payloads, out-of-order sequence counters, and programmable brownout dips.
3. **Structured Telemetry Artifacts:** Captures timestamped bus traces and JUnit XML summaries for every CI run.

```python
def test_ota_rollback_on_power_loss(hil_bench, candidate_image):
    """Verify dual-bank bootloader recovers cleanly after mid-flash brownout."""
    hil_bench.flash_golden_image()
    hil_bench.start_ota_transfer(candidate_image)

    # Trigger deterministic 200 ms brownout at 45% transfer progress
    hil_bench.wait_until_progress(0.45)
    hil_bench.cycle_power(off_ms=200)

    status = hil_bench.wait_for_heartbeat(timeout_s=3.0)
    assert status.active_bank == "GOLDEN"
    assert status.last_fault == "OTA_INTERRUPTED"
```

## Impact

Integrating this bench into nightly regression runs caught timing edge cases in CAN-FD
FIFO overflow handling before field release and reduced pre-release manual validation time
from two days to under 35 minutes.
