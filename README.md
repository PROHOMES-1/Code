# Home Concierge

A production-ready **React Native + Expo (SDK 58)** TypeScript mobile application for vacation-home and multi-property owners to monitor their residences, review home health inspections, coordinate trusted professionals, manage property-manager permissions, and approve maintenance work from anywhere.

## Features

1. **Login / Sign Up** – Polished onboarding with one-tap demo sign-in (`Eleanor Vance`) and account creation.
2. **Home Dashboard** – Prominent property photography, live residence status & climate telemetry, next scheduled visit, latest inspection score, pending repair approvals, and quick actions.
3. **Properties** – Multi-property portfolio switcher, property detail views, manager assignments, and add-property flow.
4. **Home Health Reports** – Inspection history timeline, room/system observations, inspection photos, and interactive seasonal readiness checklists.
5. **Maintenance Requests** – Submit requests with photo attachments (`expo-image-picker` + built-in sample gallery), property selection, trusted pro preference, status timeline tracking, and homeowner quote approval.
6. **Trusted Professionals** – Curated personal roster across Plumbing, HVAC, Electrical, Roofing, Cleaning, and Landscaping with primary/backup flags and add-contractor modal.
7. **Permission Center** – Granular property-manager access levels, repair approval spending limits, contractor-choice lock, smart-lock/camera permissions, and notification preferences.
8. **Contractor Directory** – Browse vetted local service providers by trade and add them to your Trusted Professionals roster in one tap.
9. **Profile & Settings** – Account details, security preferences, concierge membership tier, and session controls.

## Tech Stack

- **Expo SDK 58** & **React Native 0.88** (New Architecture)
- **TypeScript** (strict mode)
- **Expo Router** (file-based navigation with typed routes)
- **AsyncStorage** persistence for seamless state retention across sessions
- **Expo Haptics**, **Expo Image Picker**, **Expo Linear Gradient**, **@expo/vector-icons**

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Verify TypeScript
npm run typecheck

# 3. Start Expo development server
npx expo start
```

Press `i` to open in the iOS Simulator, `a` to open in the Android Emulator, or scan the QR code with a development build / Expo Go.
