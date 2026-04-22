# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server at http://localhost:3000
npm run build        # Type-check + production build (outputs to dist/)
npm run preview      # Preview production build locally
npm run type-check   # Run vue-tsc without emitting files
```

No test suite is configured.

## Architecture

Vue 3 + TypeScript + Vite QR code generator. No state management library — all state lives in component `ref()`s.

### Data flow

1. `QRCodeGenerator.vue` holds all state: selected data type, raw `qrData` string, generation options, and the output data URL.
2. A dynamic `<component :is="currentInputComponent">` swaps between five typed input components (`TextInput`, `URLInput`, `EmailInput`, `PhoneInput`, `WiFiInput`) based on the selected data type.
3. Each input component emits its formatted string via `v-model` (`modelValue`). The inputs are responsible for formatting their data to the appropriate encoding standard (e.g., `mailto:`, `tel:`, `WIFI:T:...`).
4. `QRCodeGenerator.vue` calls `generateQRCodeDataUrl()` from `src/utils/qrCodeGenerator.ts` on every change, which wraps the `qrcode` npm package and returns a base64 PNG data URL.
5. The data URL is bound to an `<img>` src for display and used directly for PNG download.

### Adding a new data type

1. Create `src/components/inputs/YourInput.vue` — emit formatted string via `v-model`
2. Add the type to `DataType` union in `src/utils/qrCodeGenerator.ts`
3. Add a `static formatX()` method to `QRDataFormatter` if formatting logic is non-trivial
4. Register the component in the `inputComponents` map in `QRCodeGenerator.vue` and add a `<option>` to the select

### Key files

- `src/utils/qrCodeGenerator.ts` — `generateQRCodeDataUrl()`, `QRDataFormatter`, type definitions (`DataType`, `QRCodeOptions`, `ErrorCorrectionLevel`)
- `src/components/QRCodeGenerator.vue` — orchestrator: state, dynamic component selection, generation trigger, download
- `src/components/inputs/` — one component per data type, each responsible for its own UI and data formatting
