import { useState } from "react";
import React from "react";
import Header from "./components/Header/Header.tsx";
import HomePage from "./pages/HomePage/HomePage.tsx";
import Footer from "./components/Footer/Footer.tsx";

function App() {
  return (
    <>
      <Header />

      <main>
        <HomePage />
      </main>
      <Footer />
    </>
  );
}

export default App;
