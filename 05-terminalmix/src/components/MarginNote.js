export default function MarginNote({ children }) {
  return (
    <aside className="hidden lg:block sticky top-20 text-text-comment text-xs font-mono leading-relaxed">
      {typeof children === "string"
        ? children.split("\n").map((line, i) => (
            <div key={i}>
              <span className="text-text-comment">// {line}</span>
            </div>
          ))
        : <div><span className="text-text-comment">// </span>{children}</div>
      }
    </aside>
  );
}
