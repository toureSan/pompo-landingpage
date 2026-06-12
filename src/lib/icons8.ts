/** Marqueurs carte Pompo — pack Icons8 3D (aligné sur `ICONS8_ACTIVITY_PLATFORM_MAP`). */
export const ICONS8_MAP_PLATFORM = '3d-fluency';

/** Slugs activités (sous-ensemble utile à la landing). */
export const ICONS8_ACTIVITY_ICON_IDS: Record<string, string> = {
  listing_hours: 'calendar',
  listing_location: 'map-pin',
  rencontre: 'group',
  social_parents: 'group',
  edu_langues: 'speech-bubble',
  social_fete: 'gift',
  intent_amis: 'handshake',
  nature_parc: 'national-park',
};

/** Slugs UI Icons8 (lock, verified, etc.). */
export const ICONS8_UI_ICON_SLUGS = {
  calendar: 'calendar',
  marker: 'marker',
  mapPin: 'map-pin',
  group: 'group',
  chat: 'chat',
  speechBubble: 'speech-bubble',
  heart: 'like',
  lock: 'lock',
  verified: 'verified-account',
  gift: 'gift',
} as const;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function icons8MapIconUrl(slug: string, sizePx: number): string {
  const id = slug.trim();
  if (!id || !SLUG_PATTERN.test(id)) {
    return '';
  }
  const size = Math.min(512, Math.max(32, Math.round(sizePx)));
  return `https://img.icons8.com/${ICONS8_MAP_PLATFORM}/${size}/${id}.png`;
}

export function getActivityMapIconUrl(activityId: string, sizePx: number): string {
  const slug = ICONS8_ACTIVITY_ICON_IDS[activityId];
  return slug ? icons8MapIconUrl(slug, sizePx) : '';
}

export function getUiMapIconUrl(name: keyof typeof ICONS8_UI_ICON_SLUGS, sizePx: number): string {
  const slug = ICONS8_UI_ICON_SLUGS[name];
  return slug ? icons8MapIconUrl(slug, sizePx) : '';
}
