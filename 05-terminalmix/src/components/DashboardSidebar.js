"use client";

import Clock from "./widgets/Clock";
import Status from "./widgets/Status";
import GitHubActivity from "./widgets/GitHubActivity";
import Weather from "./widgets/Weather";


// Widget wrapper -- border box with consistent spacing
function Widget({ children }) {
  return (
    <div
      className={
        "border-[3px] border-[var(--border)] p-3 " +
        // desktop: stack vertically with bottom margin
        "mb-3 " +
        // mobile/tablet: fixed min width, no shrink
        "flex-shrink-0 min-w-[220px] xl:min-w-0"
      }
    >
      {children}
    </div>
  );
}


export default function DashboardSidebar() {
  return (
    <aside
      className={
        // mobile: horizontal scroll row
        "flex flex-row overflow-x-auto gap-3 p-3 " +
        // tablet (768-1199): horizontal strip above content
        "md:flex-row md:overflow-x-auto " +
        // desktop (>=1200px): fixed right column
        "xl:fixed xl:right-0 xl:top-0 xl:h-screen xl:w-[280px] " +
        "xl:flex-col xl:overflow-y-auto xl:overflow-x-hidden " +
        "xl:border-l-[3px] xl:border-[var(--border)] " +
        "xl:p-4 xl:gap-0 " +
        "bg-[var(--bg)]"
      }
    >
      <Widget>
        <Clock />
      </Widget>
      <Widget>
        <Status />
      </Widget>
      <Widget>
        <GitHubActivity />
      </Widget>
      <Widget>
        <Weather />
      </Widget>
    </aside>
  );
}
