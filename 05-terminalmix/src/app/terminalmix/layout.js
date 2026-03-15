import TopBar from "@/components/TopBar";

export const metadata = {
  title: "kalyan // terminalmix",
  description: "Brutalist portfolio. Software Engineer I at Guidewire.",
};

export default function TerminalmixLayout({ children }) {
  return (
    <div className="terminalmix-theme font-mono">
      <TopBar />
      {children}
    </div>
  );
}
