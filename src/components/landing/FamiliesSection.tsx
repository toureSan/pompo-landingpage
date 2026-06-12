import { motion, useReducedMotion } from 'framer-motion';

import { Icons8MapIcon } from '@/components/landing/Icons8MapIcon';
import { MotionReveal } from '@/components/landing/MotionReveal';
import { PhoneMockup } from '@/components/landing/PhoneMockup';
import { SectionContainer } from '@/components/landing/SectionContainer';
import { easeOut, fadeLeft, fadeRight, staggerContainer, viewportOnce } from '@/lib/motion';
import { getActivityMapIconUrl, getUiMapIconUrl } from '@/lib/icons8';

const benefits = [
  {
    iconSrc: getUiMapIconUrl('lock', 128),
    fallback: '🔒',
    title: 'Sécurisée et bienveillante',
    description: 'Des profils vérifiés et un environnement sûr pour vos enfants.',
  },
  {
    iconSrc: getUiMapIconUrl('verified', 128),
    fallback: '⭐',
    title: 'Simple et intuitive',
    description: 'Une interface claire, conçue pour les parents occupés.',
  },
  {
    iconSrc: getActivityMapIconUrl('social_parents', 128),
    fallback: '👨‍👩‍👧',
    title: 'Une vraie communauté',
    description: 'Rejoignez des milliers de familles comme vous.',
  },
];

const ICON_DISPLAY = 56;

export function FamiliesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="familles" className="relative w-full overflow-hidden bg-white pb-14 pt-6 sm:pb-20 sm:pt-8 md:pb-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] sm:h-[75%]" aria-hidden>
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="h-full w-full">
          <path
            fill="#fff0e6"
            d="M0,200 C300,80 500,320 720,240 C940,160 1100,60 1440,140 L1440,600 L0,600 Z"
          />
        </svg>
      </div>

      <SectionContainer className="relative grid items-center gap-10 sm:gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
        <motion.div
          className="text-center md:text-left"
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeLeft}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          <h2 className="text-2xl font-extrabold leading-snug tracking-tight text-pompo-text sm:text-3xl md:text-4xl lg:text-[2.75rem]">
            Pensée pour les familles,{' '}
            <span className="text-pompo-orange">par des parents</span>
          </h2>

          <motion.ul
            className="mt-8 space-y-6 text-left sm:mt-10 sm:space-y-7"
            initial={reduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer(0.12, 0.2)}
          >
            {benefits.map((benefit) => (
              <motion.li
                key={benefit.title}
                variants={fadeLeft}
                transition={{ duration: 0.5, ease: easeOut }}
                className="flex gap-3 sm:gap-4"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center sm:h-16 sm:w-16">
                  <Icons8MapIcon
                    src={benefit.iconSrc}
                    alt=""
                    size={ICON_DISPLAY}
                    fallback={benefit.fallback}
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-pompo-text sm:text-lg lg:text-xl">
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-pompo-muted sm:mt-1.5 sm:text-base lg:text-[17px]">
                    {benefit.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          <MotionReveal delay={0.3}>
            <p className="mt-8 text-lg font-semibold italic text-[#e85d5d] sm:mt-10 sm:text-xl">
              Rejoignez l&apos;aventure !{' '}
              <motion.span
                className="inline-block rotate-12 not-italic"
                animate={reduceMotion ? undefined : { x: [0, 4, 0], y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                ↗
              </motion.span>
            </p>
          </MotionReveal>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeRight}
          transition={{ duration: 0.65, ease: easeOut, delay: 0.1 }}
        >
          <PhoneMockup />
        </motion.div>
      </SectionContainer>
    </section>
  );
}
