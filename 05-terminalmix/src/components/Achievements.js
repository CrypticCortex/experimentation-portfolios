import { achievements } from "@/lib/data";
import SectionHeading from "./SectionHeading";


// group achievements by year descending
function groupByYear(items) {
  const groups = {};
  items.forEach((item) => {
    if (!groups[item.year]) groups[item.year] = [];
    groups[item.year].push(item);
  });
  return Object.entries(groups).sort(([a], [b]) => Number(b) - Number(a));
}


const TAG_COLORS = {
  AWARD: "text-accent",
  CERT: "text-accent",
  EVENT: "text-blue",
};


export default function Achievements() {
  const grouped = groupByYear(achievements);

  return (
    <section>
      <SectionHeading id="achievements" title="Achievements" />
      <div className="space-y-6">
        {grouped.map(([year, items]) => (
          <div key={year}>
            <div className="text-lg font-bold text-text-primary mb-3">
              ## v{year}
            </div>
            <div className="space-y-2 ml-2">
              {items.map((item, i) => (
                <div key={i} className="text-sm">
                  <span className="text-text-comment">- </span>
                  <span className={`font-bold ${TAG_COLORS[item.tag] || "text-text-secondary"}`}>
                    [{item.tag}]
                  </span>
                  <span className="text-text-secondary"> {item.text}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
