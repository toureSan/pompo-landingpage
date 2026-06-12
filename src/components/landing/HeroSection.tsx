import { motion, useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';

import { SectionContainer } from '@/components/landing/SectionContainer';
import { StoreBadges } from '@/components/landing/StoreBadges';
import { WaveDivider } from '@/components/landing/WaveDivider';
import { easeOut, fadeUp, staggerContainer } from '@/lib/motion';

const avatars = [
  { src: '/assets/face-1.jpg', alt: 'Parent utilisatrice Pompo' },
  { src: '/assets/face-2.jpg', alt: 'Parent utilisatrice Pompo' },
  { src: '/assets/face-3.jpg', alt: 'Parent utilisatrice Pompo' },
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="w-full bg-pompo-banner">
      <SectionContainer className="grid items-center gap-8 py-10 sm:gap-10 sm:py-12 md:grid-cols-2 md:gap-8 md:py-16 lg:py-20">
        <motion.div
          className="text-center md:text-left"
          initial={reduceMotion ? false : 'hidden'}
          animate="visible"
          variants={staggerContainer(0.12, 0.15)}
        >
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.6, ease: easeOut }}
            className="text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-pompo-text min-[375px]:text-[2rem] sm:text-4xl lg:text-[3.25rem]"
          >
            L&apos;app qui simplifie vos sorties en{' '}
            <motion.span
              className="text-pompo-orange"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: easeOut, delay: 0.45 }}
            >
              famille
            </motion.span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.55, ease: easeOut }}
            className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-pompo-muted sm:text-lg md:mx-0 lg:text-xl"
          >
            Découvrez, organisez et partagez des playdates et activités familiales près de chez vous.
          </motion.p>

          <motion.div variants={fadeUp} transition={{ duration: 0.55, ease: easeOut }}>
            <StoreBadges className="mt-6 justify-center md:mt-7 md:justify-start" />
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.55, ease: easeOut }}
            className="mt-6 flex flex-col items-center gap-2.5 md:mt-7 md:items-start"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {avatars.map((avatar, index) => (
                  <motion.img
                    key={avatar.src}
                    src={avatar.src}
                    alt={avatar.alt}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.5, x: -8 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.45, ease: easeOut, delay: 0.7 + index * 0.1 }}
                    className="relative h-10 w-10 shrink-0 rounded-full border-2 border-white object-cover object-center shadow-sm sm:h-11 sm:w-11"
                    style={{ zIndex: avatars.length - index }}
                  />
                ))}
              </div>
              <motion.div
                className="flex items-center gap-0.5"
                initial={reduceMotion ? false : 'hidden'}
                animate="visible"
                variants={staggerContainer(0.06, 0.85)}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div key={i} variants={fadeUp} transition={{ duration: 0.3 }}>
                    <Star className="h-4 w-4 fill-pompo-orange text-pompo-orange sm:h-5 sm:w-5" />
                  </motion.div>
                ))}
              </motion.div>
            </div>
            <p className="text-sm text-pompo-muted sm:text-base lg:text-lg">
              Plus de 10 000 familles nous font déjà confiance ❤️
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="order-first flex items-center justify-center md:order-none md:justify-end"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.2 }}
        >
          <motion.img
            src="/assets/skin-pompo.png"
            alt="Pompo"
            className="w-full max-w-[220px] object-contain min-[375px]:max-w-[260px] sm:max-w-[300px] md:max-w-[360px] lg:max-w-[460px]"
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, -10, 0],
                  }
            }
            transition={
              reduceMotion
                ? undefined
                : {
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
          />
        </motion.div>
      </SectionContainer>

      <WaveDivider fill="#ffffff" />
    </section>
  );
}
