export default function CodeBlock({ filename, children }) {
  return (
    <div className="border-3 border-border bg-bg-code overflow-hidden">
      {/* top bar */}
      <div className="flex items-center gap-2 px-4 py-2 border-b-3 border-border bg-bg-secondary">
        <span className="w-2 h-2 bg-[#FF5F56] inline-block" />
        <span className="w-2 h-2 bg-[#FFBD2E] inline-block" />
        <span className="w-2 h-2 bg-[#27C93F] inline-block" />
        {filename && (
          <span className="ml-3 text-xs text-text-comment">{filename}</span>
        )}
      </div>
      {/* content */}
      <div className="p-4 overflow-x-auto text-sm leading-relaxed">
        {children}
      </div>
    </div>
  );
}
