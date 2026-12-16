'use client';

import { useState } from 'react';
import { Menu, Phone, Plus, X } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function HeaderNav({ lang, onToggleLang, copy, store }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#intro', label: copy.nav.intro },
    { href: '#licence', label: copy.nav.regulatory },
    { href: '#stock', label: copy.nav.stock },
    { href: '#contact', label: copy.nav.contact },
    { href: '#faqs', label: copy.nav.faqs },
  ];

  const brandName = lang === 'hi' ? store.business.hindiName : store.business.name;
  const brandSub =
    lang === 'hi' ? 'रामघाट रोड, अलीगढ़' : 'Ramghat Road, Aligarh';

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border/90 bg-card/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F5132] to-[#0D9488] text-white shadow-xs transition-transform duration-300 group-hover:scale-105"
          >
            <Plus className="h-5 w-5 stroke-[2.75]" />
          </span>
          <span className="leading-tight">
            <span className="font-display block text-base font-bold tracking-tight text-foreground sm:text-lg">
              {brandName}
            </span>
            <span className="block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
              {brandSub}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#2F3E35] transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 hover:text-primary hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onToggleLang}
            aria-pressed={lang === 'hi'}
            aria-label={
              lang === 'en' ? 'Switch language to Hindi' : 'Switch language to English'
            }
            className="min-h-[40px] border-[#C6D8CE] px-3.5 text-sm"
          >
            {copy.nav.langToggleLabel}
          </Button>

          <a
            href={store.business.phoneHref}
            className={cn(
              buttonVariants({ variant: 'default', size: 'default' }),
              'hidden min-h-[40px] sm:inline-flex'
            )}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{copy.nav.callNow}</span>
          </a>

          <Button
            type="button"
            variant="subtle"
            size="icon"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            className="lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-border bg-card px-4 py-3 lg:hidden"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={store.business.phoneHref}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  buttonVariants({ variant: 'default', size: 'default' }),
                  'w-full'
                )}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>
                  {copy.nav.callNow}: {store.business.phone}
                </span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
