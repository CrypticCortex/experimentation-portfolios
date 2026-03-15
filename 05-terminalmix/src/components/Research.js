import { papers } from "@/lib/data";
import SectionHeading from "./SectionHeading";


export default function Research() {
  return (
    <section>
      <SectionHeading id="research" title="Research" />
      <div className="border-l-3 border-accent pl-6 space-y-5">
        {papers.map((paper) => (
          <div key={paper.id} className="relative">
            <div className="flex items-start gap-3">
              <span className="text-accent font-bold text-sm shrink-0">
                [{paper.id}]
              </span>
              <div>
                <div className="text-sm">
                  <span className="text-text-primary font-medium">
                    M.K. Sundaram et al. &quot;{paper.title}&quot;
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-xs text-text-secondary">
                    {paper.venue}, {paper.year}.
                  </span>
                  <span
                    className={`text-xs font-bold ${
                      paper.status === "Published"
                        ? "text-green"
                        : "text-accent animate-blink"
                    }`}
                  >
                    [{paper.status}]
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
