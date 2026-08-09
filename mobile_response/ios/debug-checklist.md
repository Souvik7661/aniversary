# iOS Mobile Testing Checklist

Use this checklist when performing manual quality assurance or debugging on iOS devices (iPhone, iPad, Safari Mobile).

- [ ] **Dynamic Island & Top Notch**: Verify top header bar ("OUR STORY — 4 YEARS" & Sound Toggle) sits cleanly below the iPhone top notch / Dynamic Island.
- [ ] **Intro Screen**:
  - [ ] Text reveal sequence plays smoothly.
  - [ ] Tap "ENTER OUR STORY" button and confirm audio starts without delay.
- [ ] **Background Audio**: Confirm background music plays at soft 20% volume continuously while scrolling sections.
- [ ] **Floating Navigation Bar**:
  - [ ] Verify right-hand chapter dots do not obscure text on 375px & 390px iPhone screens.
  - [ ] Tap dots to scroll to chapters smoothly.
- [ ] **Hero Section**:
  - [ ] Confirm visual mode buttons wrap cleanly and scale on mobile.
  - [ ] Check circular couple photo scaling and bottom "4 YEARS" heart badge.
- [ ] **Chronology Timeline**: Confirm left vertical line and heart node icons align cleanly on iOS Safari.
- [ ] **Memory Guessing Game**:
  - [ ] Test option selections with touch taps.
  - [ ] Verify image blur-to-sharp focus transition works smoothly on Mobile Safari.
- [ ] **Memory Constellation (Universe Gallery)**:
  - [ ] Tap memory star nodes and confirm modal popup loads cleanly.
  - [ ] Verify full vertical scrolling (`max-h-[90vh]`) inside modal on small screens.
- [ ] **Playful Quiz**: Test quiz taps, correct/incorrect sound effects, and confetti.
- [ ] **Inside Jokes**: Tap card to flip/unmask and check smooth CSS backdrop-blur performance.
- [ ] **Love Letter**: Verify text reveal animation and signature formatting.
- [ ] **Forever Section**:
  - [ ] Tap "YES ❤️" button and confirm multi-stream gold/wine confetti.
  - [ ] Open "One more thing... 🎁" modal surprise.
