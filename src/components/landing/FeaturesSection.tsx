import { motion, useReducedMotion } from 'framer-motion';

import { Icons8MapIcon } from '@/components/landing/Icons8MapIcon';
import { MotionReveal } from '@/components/landing/MotionReveal';
import { SectionContainer } from '@/components/landing/SectionContainer';
import { easeOut, fadeUp, springSoft, staggerContainer, viewportOnce } from '@/lib/motion';
import { getActivityMapIconUrl } from '@/lib/icons8';

const features = [
  {
    activityId: 'listing_hours',
    fallback: '📅',
    title: 'Organisez facilement des playdates',
    description: 'Créez des sorties en quelques secondes et invitez d\'autres familles.',
  },
  {
    activityId: 'listing_location',
    fallback: '📍',
    title: 'Trouvez des activités près de chez vous',
    description: 'Des idées de sorties adaptées aux enfants, tout près de chez vous.',
  },
  {
    activityId: 'edu_langues',
    fallback: '💬',
    title: 'Échangez avec des parents de confiance',
    description: 'Discutez, partagez des bons plans et créez des liens durables.',
  },
  {
    activityId: 'social_fete',
    fallback: '❤️',
    title: 'Des moments vraiment inoubliables',
    description: 'Parce que chaque sortie est une nouvelle aventure à partager.',
  },
];

const ICON_DISPLAY = 64;
const ICON_FETCH = 128;

export function FeaturesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="fonctionnalites" className="relative w-full bg-white pb-14 pt-6 sm:pb-20 sm:pt-4 md:pb-28">
      <SectionContainer>
        <MotionReveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold leading-snug tracking-tight text-pompo-text sm:text-3xl md:text-4xl lg:text-[2.75rem]">
            Tout ce dont vous avez besoin{' '}
            <span className="relative inline-block text-pompo-orange">
              pour des moments inoubliables
              <svg
                className="absolute -bottom-1 left-0 w-full text-pompo-orange"
                viewBox="0 0 260 10"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M3 7 C50 3, 100 9, 150 5 S220 3, 257 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </MotionReveal>

        <motion.div
          className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.1, 0.15)}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              transition={{ duration: 0.5, ease: easeOut }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              className="text-center sm:text-left"
            >
              <motion.div
                className="mx-auto mb-4 inline-flex h-[72px] w-[72px] items-center justify-center sm:mx-0 sm:mb-5"
                whileHover={reduceMotion ? undefined : { scale: 1.08, rotate: 3 }}
                transition={springSoft}
              >
                <Icons8MapIcon
                  src={getActivityMapIconUrl(feature.activityId, ICON_FETCH)}
                  alt=""
                  size={ICON_DISPLAY}
                  fallback={feature.fallback}
                />
              </motion.div>
              <h3 className="text-base font-bold leading-snug text-pompo-text sm:text-lg lg:text-xl">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-pompo-muted sm:mt-2.5 sm:text-base lg:text-[17px]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </SectionContainer>
    </section>
  );
}