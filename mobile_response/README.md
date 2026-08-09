# Mobile Response & Debug Directory

This directory contains device-specific mobile response guides, debugging instructions, and testing checklists for Android and iOS devices.

## Directory Structure

- `android/`: Android Chrome, Samsung Internet, and WebView debugging documentation & testing checklist.
- `ios/`: iOS Safari, Mobile Chrome, and Standalone Web App (PWA) debugging documentation & testing checklist.

---

## Quick Mobile Testing Commands

### Run Dev Server Exposed to Local Network:
```bash
npm run dev -- --host
```
Then open the local IP address (e.g. `http://192.168.1.X:5173`) on your Android phone or iPhone connected to the same Wi-Fi network.
