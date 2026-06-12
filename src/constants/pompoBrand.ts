/** Ratio utile du wordmark (bbox du PNG titre) — aligné sur l'app Pompo. */
export const POMPO_LOGO_ASPECT = (1197 - 68) / (349 - 10);

/** Positions normalisées des traits (centre + taille) dans le cadre du logo. */
export const POMPO_LOGO_EAR_LAYOUT = {
  left: { cx: 0.8149, cy: 0.2625, w: 0.0531, h: 0.2537 },
  right: { cx: 0.8649, cy: 0.3555, w: 0.0788, h: 0.2035 },
} as const;

/** Logo seul avant l'animation des traits (splash). */
export const LOGO_HOLD_MS = 700;

/** Décalage entre les deux traits. */
export const EAR_STAGGER_MS = 90;
