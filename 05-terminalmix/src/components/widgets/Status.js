export default function Status() {
  return (
    <div>
      <p className="text-center text-[var(--text-comment)] text-xs mb-2">
        ----- STATUS -----
      </p>
      <div className="text-xs font-mono space-y-2">
        <div>
          <p>
            <span className="text-[var(--green)]">{">"}</span>
            <span className="text-[var(--text-primary)]"> working on:</span>
          </p>
          <p className="text-[var(--text-secondary)] pl-4">
            portfolio redesign
          </p>
        </div>
        <div>
          <p>
            <span className="text-[var(--green)]">{">"}</span>
            <span className="text-[var(--text-primary)]"> mood:</span>
          </p>
          <p className="text-[var(--text-secondary)] pl-4">
            mass amounts of mass
          </p>
        </div>
      </div>
    </div>
  );
}
