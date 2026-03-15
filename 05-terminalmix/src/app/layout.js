import { JetBrains_Mono } from "next/font/google";
import TopBar from "@/components/TopBar";
import "../styles/globals.css";

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata = {
  title: "kalyan",
  description: "Software Engineer I at Guidewire. Building agentic systems, shipping automation tools, publishing papers.",
};

export default function Layout({ children }) {
  return (
    <html lang="en" className={fontMono.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem("theme");if(t==="light")document.documentElement.classList.add("light");})();`,
          }}
        />
      </head>
      <body className="font-mono antialiased">
        <TopBar />
        {children}
      </body>
    </html>
  );
}
