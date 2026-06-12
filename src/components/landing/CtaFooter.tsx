import { motion, useReducedMotion } from 'framer-motion';

import { MotionReveal } from '@/components/landing/MotionReveal';
import { SectionContainer } from '@/components/landing/SectionContainer';
import { SiteFooter } from '@/components/landing/SiteFooter';
import { StoreBadges } from '@/components/landing/StoreBadges';
import { easeOut, scaleIn } from '@/lib/motion';

export function CtaFooter() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="w-full bg-pompo-peach pb-8 pt-12 sm:pb-10 sm:pt-16 md:pb-14 md:pt-20">
      <SectionContainer>
        <motion.div
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={scaleIn}
          transition={{ duration: 0.55, ease: easeOut }}
          whileHover={reduceMotion ? undefined : { y: -4 }}
          className="flex flex-col items-center gap-6 rounded-2xl bg-white p-6 text-center shadow-[0_8px_40px_rgba(0,0,0,0.06)] sm:gap-8 sm:rounded-3xl sm:p-8 md:flex-row md:items-center md:p-10 md:text-left"
        >
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:text-left">
            <motion.img
              src="/assets/pompo-app-icon.png"
              alt=""
              className="h-16 w-16 shrink-0 rounded-2xl object-cover sm:h-20 sm:w-20 sm:rounded-3xl md:h-24 md:w-24"
              whileHover={reduceMotion ? undefined : { rotate: [0, -8, 8, 0] }}
              transition={{ duration: 0.5 }}
            />
            <div>
              <h2 className="text-xl font-extrabold leading-snug text-pompo-text sm:text-2xl md:text-3xl">
                Prêt à créer de beaux souvenirs en famille ?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-pompo-muted sm:mt-2.5 sm:text-base md:text-lg">
                Téléchargez Pompo et rejoignez la communauté !
              </p>
            </div>
          </div>

          <StoreBadges className="w-full shrink-0 justify-center md:w-auto md:justify-start" />
        </motion.div>

        <MotionReveal delay={0.15}>
          <SiteFooter />
        </MotionReveal>
      </SectionContainer>
    </section>
  );
}
