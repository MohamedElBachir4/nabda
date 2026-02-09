# نَبضة (Nabda) - Pregnancy Companion App

A comprehensive mobile pregnancy tracking and support application built with React Native and Expo.

## Features

- 🤰 **Week-by-week pregnancy tracking**
- 📚 **Educational library** with WHO-verified information
- 📅 **Appointments and smart reminders**
- 🏥 **Medical records** (blood pressure, sugar, weight tracking)
- 👶 **Birth preparation** guides and checklists
- 💆‍♀️ **Wellness** features (baby names, relaxation, self-care)
- 📝 **Personal journal** with voice recordings
- 🍼 **Postpartum care** and breastfeeding support

## Tech Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **Redux Toolkit** for state management
- **React Navigation** for routing
- **AsyncStorage** for local data persistence
- **RTL support** for Arabic language

## Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn
- Expo CLI (installed automatically)

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on web
npm run web
```

## Project Structure

```
nabda/
├── src/
│   ├── assets/          # Images, audio, videos
│   ├── components/      # Reusable components
│   ├── screens/         # Screen components
│   ├── navigation/      # Navigation configuration
│   ├── store/           # Redux store and slices
│   ├── data/            # Static data
│   ├── utils/           # Utility functions
│   ├── hooks/           # Custom hooks
│   ├── types/           # TypeScript types
│   └── constants/       # App constants (theme, colors)
├── App.tsx              # Root component
└── package.json
```

## Current Progress

✅ **Phase 1: Project Setup** - Complete

- React Native project with TypeScript
- Folder structure
- RTL support for Arabic
- Navigation setup
- Redux state management
- AsyncStorage integration
- Design system and theme

✅ **Phase 2: Onboarding** - Complete

- Welcome screen
- Name input
- LMP date picker
- Pregnancy history
- Health information
- Pregnancy week calculation

✅ **Phase 3: Dashboard** - Complete

- Personalized header
- Progress ring
- Fetus fruit comparison card
- 8-module navigation grid
- Daily tips
- Upcoming notifications

## Next Steps

- [ ] Implement pregnancy tracking screens
- [ ] Build library with content categories
- [ ] Create appointments and reminders system
- [ ] Add medical records tracking
- [ ] Build birth preparation module
- [ ] Implement wellness features
- [ ] Create journal with voice recording
- [ ] Add postpartum care section

## Design

The app uses a soft, calming color palette:

- **Primary**: Purple (#C084C8)
- **Background**: Soft pink (#FFF5F5)
- **Accent**: Pink (#F4A4B4)

All text is in Arabic with full RTL support.

## License

Private project - All rights reserved
