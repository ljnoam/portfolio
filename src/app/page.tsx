"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Terminal } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { StudioSection } from "@/components/sections/studio-section";
import { TimelineSection } from "@/components/sections/timeline-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EasterEggTerminal } from "@/components/easter-egg-terminal";
import { useLanguage, pickText } from "@/lib/i18n";
import { UI_COPY } from "@/data/portfolio-data";

const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function HomePage() {
  const { lang } = useLanguage();
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [konamiTriggered, setKonamiTriggered] = useState(false);

  useEffect(() => {
    let konamiIdx = 0;

    const handleGlobalKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (isTyping) return;

      if (e.key === "`") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      const expected = KONAMI_SEQUENCE[konamiIdx];
      if (e.key.toLowerCase() === expected.toLowerCase()) {
        konamiIdx += 1;
        if (konamiIdx === KONAMI_SEQUENCE.length) {
          konamiIdx = 0;
          setKonamiTriggered(true);
          setTerminalOpen(true);
        }
      } else {
        konamiIdx = 0;
      }
    };

    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, []);

  return (
    <>
      <Navigation onOpenTerminal={() => setTerminalOpen(true)} />

      <main className="flex flex-col">
        <HeroSection open={() => setTerminalOpen(true)} />
        <ProjectsSection />
        <StudioSection />
        <aside className="story">
          <h2>{lang === "fr" ? "Quand je ferme le terminal…" : "When I close the terminal…"}</h2>
          <p>{lang === "fr" ? "J’ouvre le logiciel de mon imprimante 3D. J’aime pouvoir dessiner une pièce sur mesure et, quelques heures plus tard, la tenir dans ma main." : "I open my 3D printing software. I love designing a custom part and holding it in my hand a few hours later."}</p>
          <p>{lang === "fr" ? "J’ai aussi vécu plus de sept ans à l’étranger. Aujourd’hui, je partage mon temps entre l’EFREI Paris, Thales et 3GEEKS." : "I’ve also lived abroad for over seven years. Today I split my time between EFREI Paris, Thales and 3GEEKS."}</p>
        </aside>
        <TimelineSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-border bg-background py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-foreground">
              {pickText(UI_COPY.footer.tagline, lang)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              &copy; {new Date().getFullYear()} Noam Leclapart-Jublot
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="https://github.com/ljnoam"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              GitHub
            </Link>
            <Link
              href="https://www.linkedin.com/in/noam-leclapart-jublot/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              LinkedIn
            </Link>
            <Link
              href="https://3geeks.fr/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              3geeks.fr
            </Link>
            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border px-3 font-mono text-xs text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <Terminal className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{pickText(UI_COPY.footer.easterHint, lang)}</span>
            </button>
          </div>
        </div>
      </footer>

      <EasterEggTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        konamiTriggered={konamiTriggered}
      />
    </>
  );
}
