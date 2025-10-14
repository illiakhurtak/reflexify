"use client";

import { Menu, Star, Newspaper, HelpCircle, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="Reflexify" width={32} height={32} />
            <span className="font-semibold text-[color:var(--fg)]">Reflexify</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:text-brand-blue transition flex items-center gap-2"><Star size={16}/> Фічі</a>
            <a href="#how" className="hover:text-brand-blue transition flex items-center gap-2"><Menu size={16}/> Як це працює</a>
            <a href="#news" className="hover:text-brand-blue transition flex items-center gap-2"><Newspaper size={16}/> Новини</a>
            <a href="#faq" className="hover:text-brand-blue transition flex items-center gap-2"><HelpCircle size={16}/> FAQ</a>
            <a href="#contact" className="hover:text-brand-blue transition flex items-center gap-2"><Mail size={16}/> Контакти</a>
          </nav>
          <div className="hidden md:block">
            <a href="#waitlist" className="inline-flex items-center gap-2 rounded-2xl bg-brand-green px-4 py-2 text-white shadow hover:brightness-95 transition">
              Join waitlist
            </a>
          </div>
          <button className="md:hidden p-2 rounded-lg border border-slate-200" aria-label="Open menu" onClick={()=>setOpen(!open)}>
            <Menu />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-3 space-y-2">
            <a href="#features" className="block">Фічі</a>
            <a href="#how" className="block">Як це працює</a>
            <a href="#news" className="block">Новини</a>
            <a href="#faq" className="block">FAQ</a>
            <a href="#contact" className="block">Контакти</a>
            <a href="#waitlist" className="block font-medium text-brand-green">Join waitlist</a>
          </div>
        </div>
      )}
    </header>
  );
}
