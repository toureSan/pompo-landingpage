import { motion, useReducedMotion } from 'framer-motion';

export function PhoneMockup() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[220px] min-[375px]:max-w-[240px] sm:max-w-[260px] md:max-w-[280px]"
      animate={
        reduceMotion
          ? undefined
          : {
              y: [0, -8, 0],
            }
      }
      transition={
        reduceMotion
          ? undefined
          : {
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }
      }
    >
      <div className="overflow-hidden rounded-[2rem] border-[5px] border-neutral-900 bg-neutral-900 p-[2px] shadow-[0_20px_48px_rgba(0,0,0,0.15)] sm:rounded-[2.25rem] sm:border-[6px] sm:p-[3px] sm:shadow-[0_24px_56px_rgba(0,0,0,0.18)]">
        <div className="aspect-[9/19] overflow-hidden rounded-[1.5rem] bg-black sm:rounded-[1.75rem]">
          <img
            src="/assets/phone-app-screenshot.png"
            alt="Aperçu de l'application Pompo"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </motion.div>
  );
}
