import React from "react";
import About from "./sections/About";
import Work from "./sections/Work";
import Contact from "./sections/Contact";
import Skills from "./sections/Skills";

export default function App() {
  return (
    <div className="container">
      <nav className="navbar">
        <a href="#about">about me</a>
        <a href="#work">work</a>
        <a href="#contact">contact</a>
      </nav>

      <main>
        <About />
        <Work />
        <Contact />
        <Skills />
      </main>
    </div>
  );
}
