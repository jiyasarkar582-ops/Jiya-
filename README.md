# Maison (Jiya) Landing Page — Learning Guide 🚀

Welcome to your new React Single-Page Application! This document is created specifically to help you learn and understand the entire architecture of the minimal e-commerce landing page we just built.

---

## 🏗 Website Structure Overview

Instead of building a massive multi-page application, we constructed a **Single-Page Application (SPA)** using **React** and **Vite**. 

This means that when a user loads the website, the browser downloads one single HTML page, and React uses JavaScript to dynamically inject and update all the UI elements (like the navigation, hero section, and product grids) right into that single page without needing to reload.

All of the visual layout and text you see is housed entirely inside one master component: `App.tsx`.

---

## 📂 Folder & File Meanings

Here is a breakdown of what every file and folder does in your project.

### 1. The Root Directory (`/`)
This is the base folder (`/Users/jiyasarkar/Desktop/LandPage/`) that holds the configuration for how your website gets built.

*   **`index.html`**
    *   **Meaning:** This is the entry point for the browser. It's the bare-bones HTML shell of your website.
    *   **Syntax:** Standard HTML5. It contains a `<div id="root"></div>` tag. This empty `div` is literally the container where React will "inject" the entire application.
*   **`package.json`**
    *   **Meaning:** This is the "manifest" or ID card of your project. It lists all the external code libraries your project needs to run (dependencies like `react` and `vite`), and defines the terminal scripts you can run (like `npm run dev`).
    *   **Syntax:** JSON (JavaScript Object Notation). It's a strict format of `"key": "value"` pairs used for storing configuration data.
*   **`package-lock.json`**
    *   **Meaning:** Automatically generated file. It locks down the exact, specific versions of every dependency so that if someone else downloads your project, it runs identically on their machine. You never edit this manuallly.
*   **`tsconfig.json`** (and related tsconfig files)
    *   **Meaning:** "TypeScript Configuration". Since you requested TypeScript instead of standard JavaScript, these files tell the TypeScript compiler how strict it should be about your code types, and how to convert your TypeScript into standard browser-readable JavaScript.
    *   **Syntax:** JSON format.
*   **`vite.config.ts`**
    *   **Meaning:** The master configuration for "Vite" (our build tool). Vite is the engine that compiles your code and provides that super fast local development server when you run `npm run dev`.
    *   **Syntax:** TypeScript file exporting a configuration object.

### 2. The `node_modules/` Folder
*   **Meaning:** This is a heavily nested folder where all the actual packages from `package.json` are downloaded and stored. It's essentially the engine room of thousands of files written by other people that your app relies on to build. 
*   **Note:** You *never* manually touch this folder. If it breaks, you just delete it and run `npm install` to regenerate it.

### 3. The `public/` Folder
*   **Meaning:** Anything you put in here is served exactly as-is to the browser without being processed or compiled by Vite. Generally, this is where you put static assets like your favicon.ico, heavy videos, or raw fonts.

### 4. The `src/` Folder (Source)
*   **Meaning:** This is where the magic happens. All of the code *we* wrote lives here.

#### 📄 `src/main.tsx`
*   **Meaning:** This is the "bridge" between the HTML and React. Its only job is to grab the empty `<div id="root">` from `index.html` and tell React to render your `App.tsx` component inside of it.
*   **Syntax:** React / TypeScript (`.tsx`). `tsx` is just a file extension meaning "TypeScript mixed with JSX (HTML-like syntax)".

#### 📄 `src/App.tsx`
*   **Meaning:** The brain and body of your landing page. This single file contains every visual piece of the website. 
*   **Syntax & Breakdown:**
    *   **`import React from 'react';`**: Pulls in the React library so we can write components.
    *   **`const GlobalStyle = () => ( <style> ... </style> );`**: This is a React component that we created specifically to hold raw CSS. Inside it, we defined CSS Variables (like `--bg-color`) which allow the site to seamlessly flip between Light mode and Dark mode depending on a user's system preferences. We also put CSS `@keyframes` in here to create the scrolling marquee animation.
    *   **`const App = () => { return ( .... ) };`**: This is the main function. It returns what looks like HTML, but is actually `JSX`. JSX allows us to write HTML-like elements but attach real JavaScript logic to them directly inline.
    *   **Inline Styling:** Notice how elements have `style={{ display: 'flex', ... }}`. Instead of writing external CSS files classes, we used React's inline-style system. The outer `{}` tells React we are writing JavaScript, and the inner `{}` defines a JavaScript object filled with CSS properties using camelCase (like `flexDirection` instead of `flex-direction`).

#### 📄 `src/vite-env.d.ts`
*   **Meaning:** A type declaration file that simply tells the TypeScript compiler about Vite-specific variables so you don't get red squiggly error lines when using Vite features.

---

## 💡 How this teaches you React Constraints
By keeping the entire layout in `App.tsx` with zero external UI libraries (like Tailwind or Bootstrap) and zero external CSS files, you can clearly see the raw power of **component-based architecture**.

If you wanted to take this project further, the very next learning step would be to "Componentize" `App.tsx`. That means you would create isolated files like `src/Hero.tsx`, `src/Nav.tsx`, and `src/Footer.tsx`, move the specific code for those sections into those files, and then simply `<Import>` them back into `App.tsx` to keep the codebase cleaner!
