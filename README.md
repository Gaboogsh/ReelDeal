# Reel Deal

Reel Deal is a retro-inspired movie discovery and community application developed as a school project with React Native and Expo.

It combines a polished dark theater interface with local account management, persistent user data, movie browsing, search and filtering, reviews, comments, favorites, watchlists, and profile analytics.

## Highlights

- Create and sign in to a local account
- Browse a curated movie collection
- Search movies and filter by tags
- View detailed movie information and image galleries
- Like movies, add favorites, and build a watchlist
- Add, edit, and delete personal reviews
- Comment on movies, reply to comments, and save discussions
- Edit profile details and avatar
- Review favorites, watchlist, reviews, and saved comments
- Persist account and app data with AsyncStorage
- Navigate through custom stack and bottom-tab flows

## Technology

- React Native
- Expo
- React Navigation
- AsyncStorage
- Expo Linear Gradient
- Expo Haptics
- Expo Image Picker
- Expo Vector Icons
- JavaScript

## Project Structure

```text
movie/
├── App.js
├── app.json
├── assets/
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   └── screens/
└── package.json
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the Expo development server:

```bash
npm start
```

3. Open the app with Expo Go, an Android emulator, an iOS simulator, or a web browser.

## Notes

This repository contains a school-project implementation. Account information and app state are stored locally on the device through AsyncStorage rather than a remote backend.
