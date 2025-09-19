# Zustand + NativeWind Demo (React Native / Expo)

This is a simple **Todo App** built with **Zustand** for state management and **NativeWind** for styling with TailwindCSS utilities.  

The app demonstrates:
- **Global state management** with Zustand.  
- **Light/Dark mode support** using NativeWind.  

## Features
- Add todos with a text input.  
- Remove todos by tapping on them.  
- Switch between **Light Mode** and **Dark Mode** with one button.  
- Styled entirely with **Tailwind classes** via NativeWind.  

## Tech Stack
- [Expo](https://expo.dev/) – React Native development platform.  
- [Zustand](https://github.com/pmndrs/zustand) – small, fast global state manager.  
- [NativeWind](https://www.nativewind.dev/) – TailwindCSS in React Native.  
- [TypeScript](https://www.typescriptlang.org/) – type safety.  

## Explaination
**[Zustand]**
1. What is Zustand?
Zustand is a small, fast, and scalable state management library for React (including React Native). It’s an alternative to Redux, Context API, Recoil, etc., but with much simpler APIs.

2. How it Works (Concepts)
- At its core, Zustand:
Creates a store (like a global state container).
- Lets you define:
 + State → variables you want to share across components.
 + Actions → functions to update that state.
Components can subscribe to pieces of the store, so when only that piece changes, the component re-renders (very efficient). Unlike Context API, it avoids unnecessary re-renders by using a subscription mechanism.

3. Middleware
Plugins for Zustand in short. 

Some of them:
- persist → Save state in localStorage/AsyncStorage.
- devtools → Debug with Redux DevTools.
- immer → Write mutable-looking code that’s safe.
- subscribeWithSelector → Advanced subscription control.

**[Nativewind]**
1. What is Nativewind?
NativeWind is a library that brings TailwindCSS-style classes into React Native.
- Instead of writing styles in a separate **StyleSheet.create({...})**,You just write classes like **"bg-blue-500 p-4 rounded-lg"** directly on your components.

2. Comparison
- Without NativeWind: ~10–20 lines in StyleSheet.
- With NativeWind: 1–2 class names.
Reduces duplication, improves readability.

3. Dark Mode
- NativeWind uses React Native’s Appearance API.
- If the device switches to dark mode, classes with **dark:** apply automatically. So No need to write **useColorScheme** manually.