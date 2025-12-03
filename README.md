# Pagrin – Dynamic Theme App

A modern React Native mobile application built with **Expo** and **TypeScript**. This project demonstrates advanced global state management, dynamic theming, and local data persistence.

## 📱 Features

- **Dynamic Theme Engine**: Users can select a primary accent color from a predefined palette.
- **Dark Mode Support**: Full system-wide dark/light mode toggle that integrates with the selected accent color.
- **State Persistence**: User preferences (Color & Theme Mode) are saved locally using `AsyncStorage` and persist across app restarts.
- **Modern Navigation**: Utilizes **Expo Router** (File-based routing) with a Bottom Tab layout.
- **Responsive UI**: Custom components (Settings, Profile, Home) that adapt seamlessly to theme changes.

## 🛠 Tech Stack

- **Framework**: React Native (Expo SDK 52)
- **Language**: TypeScript
- **Routing**: Expo Router (File-based routing)
- **State Management**: React Context API
- **Persistence**: @react-native-async-storage/async-storage
- **Icons**: @expo/vector-icons

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js installed on your machine.
- [Expo Go](https://expo.dev/go) app installed on your iOS or Android device (or use a Simulator).

### Installation

1. **Clone the repository**

   ```bash
   git clone <https://github.com/JayHansea/pagrin-project.git>
   cd pagrin-project
   ```

2. **install dependencies**

   ```bash
   npm install
   ```

3. **Start the application**

   ```bash
   npm run start
   ```

4. **Run on Device/Simulator**
   ```bash
   Press i to run on iOS Simulator.
   Press a to run on Android Emulator.
   Scan the QR code using the Expo Go app on your physical device.
   ```

## 📂 Project Structure

This project follows the modern Expo Router structure:

```bash
  ├── app/                  # File-based routing directory
  │   ├── (tabs)/           # Bottom Tab Navigator group
  │   │   ├── _layout.tsx   # Tab configuration & styling
  │   │   ├── index.tsx     # Home Screen
  │   │   ├── profile.tsx   # Profile Screen
  │   │   └── settings.tsx  # Settings (Theme/Color picker)
  │   ├── _layout.tsx       # Root layout & ThemeProvider wrapper
  │   └── +not-found.tsx    # 404 fallback
  ├── context/
  │   └── themeContext.tsx  # Global state logic & persistence
```

## 🧩 Architectural Decisions

### 1. State Management (Context API)

I chose React's built-in **Context API** over Redux or Zustand because the state requirements (Theme Object) are global but relatively simple. It avoids unnecessary boilerplate while ensuring that theme changes trigger re-renders across the entire component tree.

### 2. Theming Logic

The `ThemeContext` computes a `theme` object on the fly based on two state variables:

- `primaryColor` (User selected)
- `isDark` (Boolean)

This allows for **O(1)** complexity when accessing styles in components (e.g., `backgroundColor: theme.background`).

### 3. Persistence

`AsyncStorage` is used to hydrate the state on app launch. A `useEffect` hook loads the saved preferences immediately upon mounting, ensuring the user sees their preferred theme instantly.

---

Built by **[Tochukwu Ezeokafor]** for the Pagrin Mobile Engineer Task.
