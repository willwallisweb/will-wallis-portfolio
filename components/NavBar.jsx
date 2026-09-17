'use client';

import { useState } from 'react';

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/#about' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Media', href: '/media' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Contact', href: '/#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/60 bg-white/75 backdrop-blur-md shadow-sm dark:border-white/10 dark:bg-ink-700/90">
      <nav className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between" aria-label="Primary navigation">
        <a href="/" className="text-xl font-bold tracking-tight text-ink-500 dark:text-white hover:text-accent transition-colors">
          Will Wallis
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-700 transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent/60 dark:text-neutral-300 dark:hover:text-accent dark:focus-visible:outline-white/60"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden flex flex-col gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent/60"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <div className={`h-0.5 w-5 bg-neutral-900 dark:bg-neutral-50 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`h-0.5 w-5 bg-neutral-900 dark:bg-neutral-50 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`h-0.5 w-5 bg-neutral-900 dark:bg-neutral-50 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div id="mobile-navigation" className="absolute top-16 left-0 right-0 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 md:hidden">
            <div className="flex flex-col gap-4 p-6" role="menu">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-neutral-700 dark:text-neutral-300 hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent/60"
                  onClick={() => setMenuOpen(false)}
                  role="menuitem"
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
