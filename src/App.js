import React, { useState } from 'react';
import './index.css';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'bg-gray-900 text-white min-h-screen' : 'bg-gray-100 text-gray-800 min-h-screen'}>

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 to-blue-500 text-white text-center py-16 shadow-lg relative">
        <h1 className="text-5xl font-extrabold tracking-wide">Jhon Leonard Bersalona</h1>
        <p className="text-xl mt-3 font-light">BSIT Major in Network Administration</p>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="absolute top-4 right-6 bg-white text-blue-700 px-4 py-1 rounded-full text-sm font-bold shadow hover:bg-blue-100 transition"
        >
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </header>

      {/* Navigation */}
      <nav className="bg-blue-800 text-white flex justify-center gap-8 py-3 text-sm font-semibold tracking-wider sticky top-0 z-10 shadow">
        <a href="#about" className="hover:text-blue-300 transition">About</a>
        <a href="#education" className="hover:text-blue-300 transition">Education</a>
        <a href="#experience" className="hover:text-blue-300 transition">Experience</a>
        <a href="#skills" className="hover:text-blue-300 transition">Skills</a>
        <a href="#contact" className="hover:text-blue-300 transition">Contact</a>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div id="about"><AboutMe /></div>
        <div id="education"><Education /></div>
        <div id="experience"><Experience /></div>
        <div id="skills"><Skills /></div>
        <div id="contact"><Contact /></div>
      </main>

      {/* Footer */}
      <footer className="bg-blue-800 text-white text-center py-6 mt-8">
        <p className="text-sm">© 2026 Jhon Leonard Bersalona. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;