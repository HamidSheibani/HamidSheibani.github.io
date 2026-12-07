---
title: "Designing a Reliable Custom FOTA Bootloader on STM32F1"
date: 2025-07-20
summary: >-
  Key architectural patterns used to deliver fail-safe Firmware Over-The-Air (FOTA) updates
  across 500+ deployed STM32F1 field trackers without bricking remote units.
tags:
  - "STM32F1"
  - "Bootloader"
  - "FOTA"
  - "Embedded C"
---

Deploying firmware over cellular or wireless links across **500+ remote GPS trackers**
demands a bootloader that survives power loss, corrupted transfers, and unexpected resets
without requiring a physical SWD cable in the field.

## Flash Partitioning Strategy

On resource-constrained Cortex-M3 devices like the **STM32F1**, clean Flash partitioning
separates immutable recovery code from updatable application images:

| Region | Purpose | Notes |
| :--- | :--- | :--- |
| **Bootloader** | Startup verification, CRC check, image swap | Write-protected; minimal peripheral footprint |
| **Metadata / Flags Page** | Pending update flag, image size, CRC32, version | Atomic commit after complete download |
| **Active Application** | Main FreeRTOS tracker firmware | Relocated vector table (`SCB->VTOR`) |
| **Staging Slot (Internal / SPI Flash)** | Incoming OTA binary buffer | Verified prior to overwriting active slot |

## Safe Jump-to-Application Checklist

Before transferring execution from the bootloader to the verified application, every active
peripheral and interrupt source must be cleanly reset so the main RTOS starts from a
deterministic state:

```c
static void jump_to_application(uint32_t app_addr) {
    uint32_t app_msp   = *(__IO uint32_t *)(app_addr);
    uint32_t app_reset = *(__IO uint32_t *)(app_addr + 4U);

    __disable_irq();
    SysTick->CTRL = 0U;
    SysTick->LOAD = 0U;
    SysTick->VAL  = 0U;

    HAL_RCC_DeInit();
    HAL_DeInit();

    SCB->VTOR = app_addr;
    __set_MSP(app_msp);
    __enable_irq();

    ((void (*)(void))app_reset)();
}
```

## Key Field Lessons

1. **Verify before commit:** Compute CRC32 over the full staged binary before setting the
   pending-update flag so partial cellular drops never trigger a flash erase.
2. **Watchdog-backed health check:** Require the newly booted application to confirm healthy
   startup (RTOS init + comms check) before marking the image confirmed; otherwise roll back
   automatically on the next reset.
3. **Keep bootloader dependencies minimal:** Avoiding heavy middleware inside the bootloader
   keeps its Flash footprint small and eliminates update risk in the recovery path.
