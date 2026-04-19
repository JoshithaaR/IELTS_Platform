"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrainCircuit, Mic, PenLine, Home, BookOpen, Headphones } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "Speaking", href: "/speaking", icon: Mic },
    { name: "Writing", href: "/writing", icon: PenLine },
    { name: "Reading", href: "/reading", icon: BookOpen },
    { name: "Listening", href: "/listening", icon: Headphones },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-border transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg text-white group-hover:scale-105 transition-transform">
            <BrainCircuit size={20} />
          </div>
          <span className="font-bold text-lg tracking-tight">IELTS Copilot</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all
                  ${isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-foreground/70 hover:bg-surface hover:text-foreground"
                  }`}
              >
                <Icon size={16} />
                <span className="hidden sm:inline">{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
