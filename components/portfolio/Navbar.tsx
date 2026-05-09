"use client";

import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  GraduationCap,
  House,
  Mail,
  Moon,
  PenTool,
  Sun,
  UserRound,
} from "lucide-react";
import { NAV, SITE } from "../../app/data/portfolio";
import { cn } from "../../lib/utils";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [light, setLight] = useState(false);
  const mobileNav = [
    { id: "hero", label: "Home", Icon: House },
    { id: "about", label: "About", Icon: UserRound },
    { id: "education", label: "Education", Icon: GraduationCap },
    { id: "skills", label: "Skills", Icon: PenTool },
    { id: "experience", label: "Experience", Icon: BriefcaseBusiness },
    { id: "contact", label: "Contact", Icon: Mail },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
  }, [light]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 hidden md:block transition-all duration-500",
          scrolled ? "py-3" : "py-5"
        )}
      >
        <nav
          className={cn(
            "container flex items-center justify-between rounded-2xl px-5 py-3 transition-all",
            scrolled ? "glass shadow-card" : "bg-transparent"
          )}
        >
          <button onClick={() => go("hero")} className="font-display font-bold text-lg tracking-tight">
            {SITE.name.split(" ")[0]}<span className="text-primary">.</span>
          </button>

          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => go(item.id)}
                  className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLight((v) => !v)}
              aria-label="Toggle theme"
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              {light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <button
              onClick={() => go("contact")}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-medium hover:shadow-glow transition-shadow"
            >
              Let&apos;s talk
            </button>
          </div>
        </nav>
      </header>

      <div className="md:hidden fixed inset-x-0 bottom-0 z-50 px-2 pb-[env(safe-area-inset-bottom)]">
        <div className="glass rounded-2xl shadow-card border border-border/70 px-1.5 py-2">
          <div className="grid grid-cols-7 items-center gap-1">
            {mobileNav.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                aria-label={item.label}
                className="flex items-center justify-center rounded-xl p-2.5 h-10 w-10 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <item.Icon className="h-5 w-5" />
              </button>
            ))}
            <button
              onClick={() => setLight((v) => !v)}
              aria-label="Toggle theme"
              className="flex items-center justify-center rounded-xl p-2.5 h-10 w-10 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              {light ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
