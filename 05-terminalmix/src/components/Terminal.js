"use client";

import { useState, useRef, useEffect } from "react";
import { processCommand } from "@/lib/commands";


const PROMPT = "kalyan@portfolio:~$ ";


export default function Terminal() {
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");
  const [commandLog, setCommandLog] = useState([]);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);


  // auto-scroll to bottom when history changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);


  // auto-focus on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);


  function handleSubmit(e) {
    e.preventDefault();

    const trimmed = input.trim();
    const output = processCommand(trimmed, commandLog);

    // clear command
    if (output.length === 1 && output[0] === "__CLEAR__") {
      setHistory([]);
      setCommandLog((prev) => [...prev, trimmed]);
      setInput("");
      return;
    }

    // history command -- show all previous inputs
    if (output.length === 1 && output[0] === "__HISTORY__") {
      const historyLines = commandLog.map((cmd, i) => `  ${i + 1}  ${cmd}`);
      setHistory((prev) => [
        ...prev,
        { input: trimmed, output: historyLines.length ? historyLines : ["no history yet."] },
      ]);
      setCommandLog((prev) => [...prev, trimmed]);
      setInput("");
      return;
    }

    // normal command
    setHistory((prev) => [...prev, { input: trimmed, output }]);
    setCommandLog((prev) => [...prev, trimmed]);
    setInput("");
  }


  function handleTerminalClick() {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }


  return (
    <section id="terminal" className="w-full">
      <div className="bg-[var(--bg-code)] border-t-[3px] border-[var(--border)]">
        {/* title bar */}
        <div className="flex items-center gap-2 px-4 py-2 border-b-[3px] border-[var(--border)] bg-[var(--bg-secondary)]">
          <span className="w-3 h-3 bg-[#FF5F57] inline-block" />
          <span className="w-3 h-3 bg-[#FEBC2E] inline-block" />
          <span className="w-3 h-3 bg-[#28C840] inline-block" />
          <span className="ml-4 text-sm text-[var(--text-secondary)] font-mono">
            terminal -- kalyan@portfolio
          </span>
        </div>

        {/* terminal body */}
        <div
          ref={scrollRef}
          onClick={handleTerminalClick}
          className="min-h-[300px] max-h-[400px] overflow-y-auto p-4 font-mono text-sm cursor-text"
        >
          {/* welcome message */}
          <div className="text-[var(--text-secondary)] mb-2">
            type &apos;help&apos; to see available commands.
          </div>

          {/* history */}
          {history.map((entry, i) => (
            <div key={i} className="mb-1">
              {/* input line */}
              <div className="text-[var(--green)]">
                <span>{PROMPT}</span>
                <span>{entry.input}</span>
              </div>
              {/* output lines */}
              {entry.output.map((line, j) => (
                <div key={j} className="text-[var(--text-primary)] whitespace-pre-wrap">
                  {line || "\u00A0"}
                </div>
              ))}
            </div>
          ))}

          {/* input line */}
          <form onSubmit={handleSubmit} className="flex items-center">
            <span className="text-[var(--green)] whitespace-pre">{PROMPT}</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-[var(--green)] font-mono text-sm p-0 m-0"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
            />
            <span className="w-2 h-4 bg-[var(--green)] animate-blink inline-block" />
          </form>
        </div>
      </div>
    </section>
  );
}
