"use client";

import { useState, useEffect, useRef, useCallback } from "react";


const SECTIONS = [
  { name: "About", id: "about" },
  { name: "Experience", id: "work" },
  { name: "Projects", id: "projects" },
  { name: "Research", id: "research" },
  { name: "Skills", id: "skills" },
  { name: "Achievements", id: "achievements" },
  { name: "Terminal", id: "terminal" },
];


export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const backdropRef = useRef(null);


  // filtered results based on query
  const results = SECTIONS.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );


  // reset state when opening
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
      // slight delay so the element is mounted before focusing
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 0);
    }
  }, [isOpen]);


  // clamp active index when results change
  useEffect(() => {
    if (activeIndex >= results.length) {
      setActiveIndex(Math.max(0, results.length - 1));
    }
  }, [results.length, activeIndex]);


  // navigate to section
  const navigateTo = useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "instant" });
      }
      onClose();
    },
    [onClose]
  );


  // keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % results.length);
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        if (results[activeIndex]) {
          navigateTo(results[activeIndex].id);
        }
        return;
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, results, activeIndex, navigateTo]);


  // click outside to close
  function handleBackdropClick(e) {
    if (e.target === backdropRef.current) {
      onClose();
    }
  }


  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] bg-black/60"
    >
      <div className="w-full max-w-lg bg-[var(--bg-secondary)] border-[3px] border-[var(--border)] shadow-brutal font-mono">
        {/* search input */}
        <div className="flex items-center px-4 py-3 border-b-[3px] border-[var(--border)]">
          <span className="text-[var(--accent)] mr-2 text-lg font-bold">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="jump to section..."
            className="flex-1 bg-transparent border-none outline-none text-[var(--text-primary)] font-mono text-sm placeholder:text-[var(--text-comment)]"
            spellCheck={false}
            autoComplete="off"
          />
          <kbd className="text-xs text-[var(--text-comment)] border border-[var(--border)] px-1.5 py-0.5">
            ESC
          </kbd>
        </div>

        {/* results */}
        <div className="max-h-[300px] overflow-y-auto">
          {results.length === 0 && (
            <div className="px-4 py-3 text-sm text-[var(--text-comment)]">
              no results.
            </div>
          )}
          {results.map((item, i) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 transition-colors ${
                i === activeIndex
                  ? "bg-[var(--accent)]/10 text-[var(--accent)]"
                  : "text-[var(--text-primary)] hover:bg-[var(--bg-code)]"
              }`}
            >
              <span className="text-[var(--text-comment)]">#</span>
              <span>{item.name}</span>
              {i === activeIndex && (
                <span className="ml-auto text-xs text-[var(--text-comment)]">
                  enter to jump
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
