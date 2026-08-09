# iOS Mobile Debug & Response Guide

This directory contains instructions and technical details for inspecting, debugging, and optimizing the Anniversary Web Application on iOS devices (iPhone, iPad, Safari Mobile, Chrome for iOS).

---

## 1. Remote Debugging iOS Safari via Mac Web Inspector

To debug live CSS layouts, safe areas, WebAudio, and console logs on an iPhone/iPad using macOS Safari:

1. **Enable Web Inspector on iOS Device**:
   - On your iPhone / iPad, go to **Settings > Safari > Advanced**.
   - Turn on **Web Inspector**.

2. **Enable Develop Menu in Mac Safari**:
   - Open Safari on your Mac.
   - Go to **Safari > Settings (or Preferences) > Advanced**.
   - Check **"Show features for web developers"** (or **"Show Develop menu in menu bar"**).

3. **Connect iOS Device to Mac**:
   - Connect your iPhone/iPad via Lightning or USB-C cable.
   - Trust the computer on your iPhone if prompted.

4. **Inspect the Mobile Page**:
   - In Mac Safari's menu bar, click **Develop > [Your iPhone's Name] > [localhost / Page Title]**.
   - A full Web Inspector window will open displaying DOM tree, CSS styles, console, network requests, and touch event timelines.

---

## 2. iOS Specific Features & Solutions

### A. Dynamic Island & Top Notch Safe Areas
- **Issue**: Content placed at `top: 0` can hide under the iPhone notch or Dynamic Island.
- **Solution**:
  - `viewport-fit=cover` specified in `<meta name="viewport">` in `index.html`.
  - Top header padding handles notch inset using `pt-[max(0.75rem,env(safe-area-inset-top))]`.

### B. iOS Safari Audio Unlock Policy
- **Issue**: iOS Safari strictly blocks background audio playback unless triggered by a synchronous user gesture (`click` or `touchstart`).
- **Solution**:
  - `audioSynth.start()` is called inside the `onClick` handler of the "ENTER OUR STORY" button on `IntroScreen`.
  - Uses `HTMLAudioElement` with loop enabled and low volume (`0.20` / 20%).

### C. Rubber-Banding Scroll & Viewport Height (`100vh`)
- **Issue**: Mobile Safari's address bar collapses/expands on scroll, causing jumpy layout if using static `100vh`.
- **Solution**: Sections use `min-h-screen` and flexible flexbox/grid containers.

### D. Tap Highlight & Double-Tap Delay
- **Issue**: Default iOS tap highlight box and 300ms double-tap zoom delay.
- **Solution**:
  - `-webkit-tap-highlight-color: transparent;` applied globally in `src/index.css`.
  - `touch-action: manipulation;` applied to interactive buttons.

---

## 3. Supported iOS Devices & Screen Dimensions

| Model | Viewport Dimensions | Notch / Dynamic Island |
| :--- | :--- | :--- |
| **iPhone SE (2nd/3rd gen)** | 375 x 667 | Standard Header |
| **iPhone 12 / 13 / 14 / 15 / 16** | 390 x 844 – 393 x 852 | Notch / Dynamic Island |
| **iPhone Pro Max Series** | 428 x 926 – 430 x 932 | Dynamic Island |
| **iPad Air / Pro** | 820 x 1180 – 1024 x 1366 | Full Tablet View |

---

## 4. Local Wi-Fi Testing Command

Run the dev server exposed to local network:
```bash
npm run dev -- --host 0.0.0.0
```
Then open `http://<YOUR-MAC-LOCAL-IP>:5173` on iPhone Safari.
