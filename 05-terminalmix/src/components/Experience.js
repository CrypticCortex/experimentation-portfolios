import { experiences } from "@/lib/data";
import SectionHeading from "./SectionHeading";


export default function Experience() {
  return (
    <section>
      <SectionHeading id="work" title="Experience" />
      <div className="space-y-0">
        {experiences.map((exp, i) => (
          <div
            key={exp.hash}
            className={
              i < experiences.length - 1
                ? "pb-6 mb-6 border-b border-dashed border-border"
                : "pb-2"
            }
          >
            {/* commit line */}
            <div className="text-sm">
              <span className="text-accent font-bold">commit</span>{" "}
              <span className="text-text-primary">{exp.hash}</span>
              {exp.head && (
                <span className="text-green"> (HEAD -&gt; main)</span>
              )}
            </div>

            {/* author / date */}
            <div className="text-sm text-text-comment">
              Author: kalyan &lt;152802887+CrypticCortex@users.noreply.github.com&gt;
            </div>
            <div className="text-sm text-text-comment">
              Date:   {exp.period}
            </div>

            {/* role */}
            <div className="mt-3 ml-4 text-text-primary font-bold text-sm">
              {exp.role} @ {exp.company}
            </div>

            {/* points */}
            <div className="mt-1 ml-4 space-y-1">
              {exp.points.map((point, j) => (
                <div key={j} className="text-sm text-text-secondary">
                  - {point}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
