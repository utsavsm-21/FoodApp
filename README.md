# FoodApp

A small, polished **React Native** mobile application that lists food items from a mock API, shows details, and allows users to save favorites. Built using **React Native CLI** with TypeScript.

---

## **Features**

### Core
- **Home Screen**
  - Fetches food items from a mock API
  - Displays cards with title, image, rating, and category
  - Handles loading, error, and empty states

- **Details Screen**
  - Displays a larger image, title, rating, description, and optional details
  - Allows users to favorite/unfavorite an item

- **Favorites**
  - Favorite/unfavorite items
  - Favorites persist locally using AsyncStorage
  - Favorites remain after app restart

- **Navigation**
  - Stack navigation: Home → Details
  - (Optional) Bottom Tabs: Home & Favorites

- **UI/UX**
  - Consistent spacing and typography
  - Clean, readable layout
  - Meaningful empty states
  - Works on small and large screens

### Nice-to-Have (Bonus)
- Pull-to-refresh
- Skeleton loader or simple animation
- Offline message when no network
- Search/filter functionality

---

## **Tech Stack**
- React Native CLI
- TypeScript
- React Navigation (`@react-navigation/native` + `@react-navigation/native-stack`)
- AsyncStorage (`@react-native-async-storage/async-storage`)
- Jest & React Native Testing Library (for tests)

---

## **Project Structure**
FoodApp/
├─ src/
│ ├─ api/ # API calls
│ ├─ components/ # Reusable components (FoodCard, etc.)
│ ├─ hooks/ # Custom hooks (useFavorites)
│ ├─ screens/ # HomeScreen, DetailsScreen, FavoritesScreen
│ ├─ types/ # TypeScript interfaces
│ └─ utils/ # Helper functions
├─ App.tsx # Entry point
├─ package.json
└─ tsconfig.json

Install dependencies
npm install


Start Metro bundler
npx react-native start


Run on Android
npx react-native run-android


Run on iOS (Mac only)
npx react-native run-ios


Make sure an emulator or physical device is connected.
Testing
Unit Test
npm test


Example: helpers.test.ts testing utility functions
Component Test
Example: HomeScreen.test.tsx testing rendering of Home screen, including empty and error states

Notes
This app uses AsyncStorage for persisting favorites (lightweight, local-only storage)
UI is focused on clarity and usability rather than pixel-perfect design
Offline support and advanced animations are optional features and can be added as needed