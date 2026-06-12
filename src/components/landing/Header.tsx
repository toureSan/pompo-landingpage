import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { PompoAnimatedLogo } from '@/components/landing/PompoAnimatedLogo';
import { SectionContainer } from '@/components/landing/SectionContainer';
import { easeOut } from '@/lib/motion';

const navLinks = [
  { label: 'Fonctionnalités', to: '/#fonctionnalites' },
  { label: 'Pour les familles', to: '/#familles' },
  { label: 'Sécurité', to: '/#securite' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: easeOut }}
      className="sticky top-0 z-50 w-full border-b border-black/[0.04] bg-pompo-cream"
    >
      <SectionContainer className="flex h-16 items-center justify-between gap-3 sm:h-[72px] md:h-[80px]">
        <motion.div
          className="flex min-w-0 items-center"
          whileHover={reduceMotion ? undefined : { scale: 1.02 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        >
          <Link to="/" className="flex min-w-0 items-center gap-1 sm:gap-1.5" aria-label="Pompo">
          <img
            src="/assets/pompo-app-icon.png"
            alt=""
            className="h-10 w-10 shrink-0 rounded-xl object-cover shadow-sm sm:h-12 sm:w-12 sm:rounded-2xl"
          />
          <div className="hidden min-[420px]:block -ml-0.5 sm:-ml-1">
            <PompoAnimatedLogo height={40} className="sm:hidden" />
          </div>
          <div className="hidden sm:block -ml-1">
            <PompoAnimatedLogo height={48} />
          </div>
          </Link>
        </motion.div>

        <nav className="hidden items-center gap-6 lg:flex lg:gap-8">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.to}
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: easeOut, delay: 0.1 + index * 0.06 }}
            >
              <Link
                to={link.to}
                className="text-sm font-medium text-pompo-text transition hover:text-pompo-orange"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: easeOut, delay: 0.35 }}
          >
            <Button size="sm" className="hidden min-[480px]:inline-flex">
              Télécharger
            </Button>
          </motion.div>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-pompo-text transition hover:bg-black/5 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </SectionContainer>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="overflow-hidden border-t border-black/[0.06] bg-pompo-cream lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-xl px-3 py-3 text-base font-medium text-pompo-text transition hover:bg-black/5"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button className="mt-3 w-full" onClick={() => setMenuOpen(false)}>
                Télécharger
              </Button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
