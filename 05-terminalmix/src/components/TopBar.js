"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "about", href: "#about" },
  { label: "work", href: "#work" },
  { label: "research", href: "#research" },
  { label: "projects", href: "#projects" },
  { label: "terminal", href: "#terminal" },
];


export default function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      document.documentElement.classList.add("light");
      setIsDark(false);
    }
  }, []);

  function toggleTheme() {
    const isLight = document.documentElement.classList.toggle("light");
    setIsDark(!isLight);
    localStorage.setItem("theme", isLight ? "light" : "dark");
  }

  function handleNavClick() {
    setMenuOpen(false);
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-14 bg-bg border-b-3 border-border flex items-center justify-between px-4 font-mono">
        {/* left: terminal prompt */}
        <div className="text-sm flex items-center gap-0">
          <span className="text-green">kalyan@portfolio:~$</span>
          <span className="w-2 h-5 bg-text-primary ml-1 animate-blink inline-block" />
        </div>

        {/* right: nav links (desktop) + theme toggle */}
        <div className="flex items-center gap-1">
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-text-secondary px-2 py-1 hover:bg-accent hover:text-[#0A0A0A]"
                style={{ transition: "none" }}
              >
                [{link.label}]
              </a>
            ))}
          </div>

          {/* theme toggle */}
          <button
            onClick={toggleTheme}
            className="text-sm text-text-secondary px-2 py-1 hover:bg-accent hover:text-[#0A0A0A] ml-1"
            style={{ transition: "none" }}
            aria-label="Toggle theme"
          >
            {isDark ? "[sun]" : "[moon]"}
          </button>

          {/* hamburger (mobile) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-sm text-text-secondary px-2 py-1 hover:bg-accent hover:text-[#0A0A0A] ml-1"
            style={{ transition: "none" }}
            aria-label="Menu"
          >
            {menuOpen ? "[x]" : "[=]"}
          </button>
        </div>
      </nav>

      {/* mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-bg flex flex-col items-start justify-center px-8 font-mono md:hidden">
          <div className="text-text-comment text-sm mb-6">
            $ select destination:
          </div>
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleNavClick}
              className="text-lg text-text-primary py-2 hover:text-accent"
              style={{ transition: "none" }}
            >
              {i + 1}. {link.label}
            </a>
          ))}
          <div className="mt-8 text-text-comment text-sm">
            press [x] to close
          </div>
        </div>
      )}
    </>
  );
}
