# Feature 01 — Age & Alcohol Warning Screen

**Status:** Need to regression test

## Overview

The first screen the user sees when launching the bourbon-app. Its sole purpose is to display a legal alcohol-consumption disclaimer and gate entry into the app behind an explicit acknowledgment.

---

## Goals

- Clearly communicate that the app contains content related to alcohol.
- Confirm the user is 21 years of age or older (US legal drinking age).
- Block navigation to the rest of the app until the user acknowledges the warning.
- Establish the tone of the app (premium bourbon / whiskey aesthetic).

---

## Screen Layout

```
┌─────────────────────────────────────┐
│                                     │
│           [App Logo / Icon]         │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│         DRINK RESPONSIBLY           │
│                                     │
│  This app contains content related  │
│  to the consumption of alcohol.     │
│                                     │
│  By continuing, you confirm that    │
│  you are 21 years of age or older   │
│  and legally permitted to consume   │
│  alcohol in your jurisdiction.      │
│                                     │
│  Please drink responsibly. Never    │
│  drink and drive.                   │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│       [ I Understand ]  ← button    │
│                                     │
└─────────────────────────────────────┘
```

---

## Components

| Component | Description |
|-----------|-------------|
| `AgeGateScreen` | Root screen component, full-screen layout |
| App logo / icon | Centered at the top; uses `assets/icon.png` |
| Warning heading | Bold text — "DRINK RESPONSIBLY" |
| Warning body | Multi-paragraph disclaimer text |
| `I Understand` button | Primary CTA at the bottom of the text block |

---

## Behavior

1. **On launch** — this screen is always the first screen rendered.
2. **No skip / back** — there is no way to dismiss this screen other than pressing the button. The back gesture is disabled for this route.
3. **"I Understand" press** — navigates to the Home screen (`/home` or the app's main tab navigator). The warning screen is removed from the navigation stack so the user cannot navigate back to it.
4. **Persistence (future consideration)** — optionally store acknowledgment in `AsyncStorage` so returning users are not shown the screen on every launch (out of scope for v1).

---

## Navigation

```
AgeGateScreen  →  (replace stack)  →  HomeScreen
```

Use `router.replace('/home')` (Expo Router) or `navigation.replace('Home')` (React Navigation) so the warning screen is not kept in the back stack.

---

## Styling Notes

- Background: dark (`#1A0F00` or similar deep brown/black) to match a premium bourbon aesthetic.
- Text: off-white / cream (`#F5ECD7`).
- Button: amber/gold accent (`#C8860A`) with dark text, full-width or wide centered, rounded corners.
- Font: serif or slab-serif for headings to reinforce the whiskey brand feel.
- Adequate padding so the text is comfortable to read on all device sizes.

---

## Acceptance Criteria

- [x] Screen is displayed immediately on app launch, before any other content.
- [x] Warning text contains age (21+) and responsible-drinking language.
- [x] "I Understand" button is visible and tappable.
- [x] Pressing the button navigates to the Home screen.
- [x] The warning screen is not accessible via the back button / swipe after acknowledgment.
- [ ] Screen renders correctly on iOS and Android (portrait orientation).
