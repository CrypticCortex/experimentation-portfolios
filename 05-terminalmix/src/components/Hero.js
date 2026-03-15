import { meta } from "@/lib/data";

const LINES = [
  { text: "\\documentclass{portfolio}", type: "command" },
  { text: `\\author{${meta.name}}`, type: "command" },
  { text: "\\date{March 2026}", type: "command" },
  { text: "", type: "blank" },
  { text: "\\begin{document}", type: "command" },
  { text: "", type: "blank" },
  { text: "\\title{On the Practice of Building Things That Work}", type: "command" },
  { text: "", type: "blank" },
  { text: "\\begin{abstract}", type: "command" },
  { text: meta.bio, type: "content" },
  { text: "\\end{abstract}", type: "command" },
];


function renderLine(line) {
  if (line.type === "blank") return "\u00A0";
  if (line.type === "content") {
    return <span className="text-text-primary">{line.text}</span>;
  }

  // parse command lines: split on { and }
  const parts = line.text.split(/(\{[^}]*\})/);
  return parts.map((part, i) => {
    if (part.startsWith("{") && part.endsWith("}")) {
      return (
        <span key={i}>
          <span className="text-text-comment">{"{"}</span>
          <span className="text-text-primary">{part.slice(1, -1)}</span>
          <span className="text-text-comment">{"}"}</span>
        </span>
      );
    }
    return (
      <span key={i} className="text-text-comment">{part}</span>
    );
  });
}


export default function Hero() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="border-3 border-border bg-bg-code overflow-hidden">
        <div className="flex">
          {/* line numbers */}
          <div className="py-4 px-3 text-right select-none border-r-3 border-border">
            {LINES.map((_, i) => (
              <div key={i} className="text-xs text-text-comment leading-relaxed">
                {i + 1}
              </div>
            ))}
          </div>
          {/* code content */}
          <div className="py-4 px-4 overflow-x-auto">
            {LINES.map((line, i) => (
              <div key={i} className="text-sm leading-relaxed">
                {renderLine(line)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* links */}
      <div className="flex gap-4 mt-4 text-sm">
        <a
          href={meta.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:bg-accent hover:text-[#0A0A0A] px-1"
          style={{ transition: "none" }}
        >
          [github]
        </a>
        <a
          href={meta.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:bg-accent hover:text-[#0A0A0A] px-1"
          style={{ transition: "none" }}
        >
          [linkedin]
        </a>
        <a
          href={`mailto:${meta.email}`}
          className="text-accent hover:bg-accent hover:text-[#0A0A0A] px-1"
          style={{ transition: "none" }}
        >
          [email]
        </a>
      </div>
    </section>
  );
}
