1. Membuat Project React + Vite
npm create vite@latest


Pilih:

Framework > React

Variant > JavaScript

Masuk ke folder project:

cd nama-project

2. Install TailwindCSS v4
npm install tailwindcss @tailwindcss/vite


Aktifkan Tailwind di vite.config.js:

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/nama-repo-github/",   // WAJIB untuk GitHub Pages
});


Tambahkan Tailwind ke src/index.css:

@import "tailwindcss";

3. Install React Router
npm install react-router-dom


Di main.jsx, ubah menjadi HashRouter untuk GitHub Pages:

import { HashRouter } from "react-router-dom";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <HashRouter>
    <App />
  </HashRouter>
);


Contoh routing dasar App.jsx:

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}


4. Build Project (membuat folder dist)
npm run build


Folder dist/ otomatis muncul.

5. Deploy ke GitHub Pages
Install gh-pages
npm install gh-pages --save-dev

Tambahkan script deploy di package.json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "deploy": "gh-pages -d dist"
}

Deploy
npm run build
npm run deploy

6. Hubungkan ke Repository GitHub

Jika belum inisialisasi:

git init
git branch -M main
git remote add origin https:...........


Push project:

git add .
git commit -m "initial commit"
git push origin main --force
