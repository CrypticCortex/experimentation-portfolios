import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Terminal from "@/components/Terminal";
import DashboardSidebar from "@/components/DashboardSidebar";
import SectionHeading from "@/components/SectionHeading";
import MarginNote from "@/components/MarginNote";

export default function Home() {
  return (
    <div className="max-w-page mx-auto xl:mr-[280px]">
      {/* dashboard sidebar -- fixed on desktop, horizontal on mobile */}
      <DashboardSidebar />

      {/* main content area */}
      <div className="relative">
        {/* 2-column: margin notes + content on large screens */}
        <div className="flex">
          {/* margin notes column (desktop only) */}
          <div className="hidden lg:block w-[200px] flex-shrink-0 border-r-3 border-border">
            <div className="sticky top-20 p-4">
              <MarginNote>
                {`last updated: 2026-03-14\nstatus: actively maintained\nlocation: Bangalore, IN`}
              </MarginNote>
            </div>
          </div>

          {/* main content column */}
          <main className="flex-1 min-w-0">
            <div className="px-6 pt-20 pb-12">
              <section id="about">
                <Hero />
              </section>

              <section id="work" className="mt-16">
                <SectionHeading id="work-heading" title="Experience" />
                <MarginNote className="lg:hidden mb-4">
                  {`4 roles, 3 years`}
                </MarginNote>
                <Experience />
              </section>

              <section id="projects" className="mt-16">
                <SectionHeading id="projects-heading" title="Featured Projects" />
                <Projects />
              </section>

              <section id="research" className="mt-16">
                <SectionHeading id="research-heading" title="Publications" />
                <MarginNote className="lg:hidden mb-4">
                  {`h-index: pending\ncitations: growing`}
                </MarginNote>
                <Research />
              </section>

              <section id="skills" className="mt-16">
                <SectionHeading id="skills-heading" title="Capabilities" />
                <Skills />
              </section>

              <section id="achievements" className="mt-16">
                <SectionHeading id="achievements-heading" title="Changelog" />
                <Achievements />
              </section>
            </div>

            {/* terminal section */}
            <section id="terminal" className="mt-8">
              <Terminal />
            </section>

            {/* footer */}
            <footer className="border-t-3 border-border px-6 py-4">
              <p className="text-xs text-text-comment">
                built with mass amounts of mass // src on{" "}
                <a href="https://github.com/CrypticCortex/portfolio-site" className="text-accent hover:underline">
                  github
                </a>{" "}
                // 2026
              </p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
