'use client';

import { useState } from 'react';

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/#about' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Contact', href: '/#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/60 bg-white/75 backdrop-blur-md shadow-sm dark:border-white/10 dark:bg-ink-700/90">
      <nav className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-xl font-bold tracking-tight text-ink-500 dark:text-white hover:text-accent transition-colors">
          Will Wallis
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-700 transition-colors hover:text-accent dark:text-neutral-300 dark:hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`h-0.5 w-5 bg-neutral-900 dark:bg-neutral-50 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`h-0.5 w-5 bg-neutral-900 dark:bg-neutral-50 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`h-0.5 w-5 bg-neutral-900 dark:bg-neutral-50 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 md:hidden">
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-neutral-700 dark:text-neutral-300 hover:text-accent transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
