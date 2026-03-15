import HeroCard from "@/components/bento/HeroCard";
import ExperienceCard from "@/components/bento/ExperienceCard";
import ProjectsCard from "@/components/bento/ProjectsCard";
import ResearchCard from "@/components/bento/ResearchCard";
import SkillsCard from "@/components/bento/SkillsCard";
import AchievementsCard from "@/components/bento/AchievementsCard";
import GitHubCard from "@/components/bento/GitHubCard";
import WeatherCard from "@/components/bento/WeatherCard";
import ContactCard from "@/components/bento/ContactCard";
import TerminalmixCard from "@/components/bento/TerminalmixCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF9F6]" style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 auto-rows-auto">
          {/* row 1: hero (2x2) + skills (1x1) + achievements (1x1) */}
          <div className="md:col-span-2 md:row-span-2">
            <HeroCard />
          </div>
          <div>
            <SkillsCard />
          </div>
          <div>
            <AchievementsCard />
          </div>

          {/* row 2 right side: github (1x1) + weather (1x1) */}
          <div>
            <GitHubCard />
          </div>
          <div>
            <WeatherCard />
          </div>

          {/* row 3: experience (2x1) + contact (2x1) */}
          <div className="md:col-span-2">
            <ExperienceCard />
          </div>
          <div className="md:col-span-2">
            <ContactCard />
          </div>

          {/* row 4: projects (2x2) + research (2x1) stacked with terminalmix */}
          <div className="md:col-span-2 md:row-span-2">
            <ProjectsCard />
          </div>
          <div className="md:col-span-2">
            <ResearchCard />
          </div>
          <div className="md:col-span-1">
            <TerminalmixCard />
          </div>
        </div>
      </main>
    </div>
  );
}
