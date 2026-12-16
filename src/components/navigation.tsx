"use client";

import React, { useEffect, useRef, useState } from "react";


import { Menu, Terminal, X } from "lucide-react";

import { ThemeToggleButton } from "@/components/theme-toggle-button";
import { useLanguage, pickText } from "@/lib/i18n";
import { UI_COPY } from "@/data/portfolio-data";

interface NavigationProps {
  onOpenTerminal?: () => void;
}

export function Navigation({ onOpenTerminal }: NavigationProps) {
  const { lang, setLang } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileBtnRef = useRef<HTMLButtonElement>(null);

  const navLinks = [
    { id: "projects", href: "#projects", label: pickText(UI_COPY.nav.projects, lang) },
    { id: "studio", href: "#studio", label: pickText(UI_COPY.nav.studio, lang) },
    { id: "timeline", href: "#timeline", label: pickText(UI_COPY.nav.timeline, lang) },
    { id: "skills", href: "#skills", label: pickText(UI_COPY.nav.skills, lang) },
    { id: "contact", href: "#contact", label: pickText(UI_COPY.nav.contact, lang) },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.32;
      let current = "hero";

      for (const item of navLinks) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        mobileBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return <nav className="pocket" aria-label={lang==="fr"?"Navigation principale":"Main navigation"}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setMobileOpen(false)}}>
    <button ref={mobileBtnRef} aria-expanded={mobileOpen} onClick={()=>setMobileOpen(!mobileOpen)}>
      {mobileOpen?<X size={18}/>:<Menu size={18}/>} Menu
    </button>
    <ThemeToggleButton/>
    <button aria-label={lang==="fr"?"Switch to English":"Passer en français"} onClick={()=>setLang(lang==="fr"?"en":"fr")}>{lang==="fr"?"EN":"FR"}</button>
    {mobileOpen && <div className="map-menu">
      {[{id:"hero",href:"#hero",label:"Noam Leclapart-Jublot"},...navLinks].map(link=>
        <a key={link.id} href={link.href} aria-current={activeSection===link.id?"location":undefined}
          onClick={()=>setMobileOpen(false)}>{link.label}</a>)}
      <a href="/cv.pdf" download>CV ↓</a>
      <button onClick={()=>{setMobileOpen(false);onOpenTerminal?.()}}><Terminal size={16}/> Terminal</button>
    </div>}
  </nav>;
}
