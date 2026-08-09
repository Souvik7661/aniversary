# Android Mobile Debug & Response Guide

This directory contains instructions and resources for inspecting, debugging, and testing the Anniversary Web Application on Android devices (Chrome, Samsung Internet, Firefox Mobile, Android WebView).

---

## 1. Remote Debugging Android via Chrome DevTools

To debug live CSS, layout shifts, audio policies, and JS errors directly on an Android device:

1. **Enable Developer Options on Android**:
   - Go to **Settings > About Phone**.
   - Tap **Build Number** 7 times until Developer Mode is unlocked.
   - Go to **Settings > System / Developer Options** and enable **USB Debugging**.

2. **Connect Android Phone to Computer**:
   - Connect via USB cable.
   - Select "Allow USB Debugging" on your phone when prompted.

3. **Open Chrome Inspect in Desktop Browser**:
   - Open Google Chrome on your computer and navigate to: `chrome://inspect/#devices`
   - Ensure "Discover USB devices" is checked.
   - Your Android phone and active Chrome tabs will appear in the list.

4. **Inspect the Application**:
   - Click **Inspect** next to the `localhost:5173` tab.
   - You can inspect elements, test touch taps, view console logs, and simulate network speeds.

---

## 2. Common Android Web Issues & Solutions

### A. Background Audio Autoplay Policy
- **Behavior**: Android Chrome blocks HTML5 `<audio>` autoplay prior to user interaction.
- **Solution**: The app initial screen (`IntroScreen`) requires the user to tap "ENTER OUR STORY". The background music starts inside this explicit tap event handler, satisfying Android Chrome's user interaction requirement.

### B. Gesture Navigation Bar Overlap
- **Behavior**: Modern Android gesture navigation bars (the small horizontal swipe handle at the bottom) can overlap bottom buttons or fixed footers.
- **Solution**: CSS safe-area insets (`env(safe-area-inset-bottom)`) and responsive bottom padding are enforced across sections.

### C. Touch Tap Highlights & Delays
- **Behavior**: Older Android WebViews cause a grey highlight overlay on tap and a 300ms double-tap zoom delay.
- **Solution**:
  - `-webkit-tap-highlight-color: transparent;` applied globally in `src/index.css`.
  - `touch-action: manipulation;` applied to all buttons and interactive cards.

---

## 3. Responsive Breakpoints for Android Devices

| Device Range | Resolution (px) | Notes |
| :--- | :--- | :--- |
| **Small Android** | 360 x 640 – 360 x 800 | Budget Android devices (Samsung Galaxy A-series, Redmi) |
| **Standard Android** | 390 x 844 – 412 x 915 | Pixel 6/7/8, Samsung S21/S22/S23/S24 |
| **Large / Foldables** | 412 x 960+ / 768px+ | Samsung Galaxy Ultra, Z Fold / Tablets |

---

## 4. Local Testing Server Command

To expose the development server to your Android phone on the local Wi-Fi network:
```bash
npm run dev -- --host 0.0.0.0
```
Then visit `http://<YOUR-LOCAL-IP>:5173` in Android Chrome.
