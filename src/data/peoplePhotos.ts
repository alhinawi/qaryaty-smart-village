// ─── Photos of people used around the site (home hero, people sections, about, donate)
// Files live in /public/img/people as `<id>-<width>.webp`.
//
// Source and license (four category images replaced, see docs/people-photos.md): every photo was made for قريتي with the Sesame Image app on 2026-11-06
// (realistic photo style, Egyptian Delta village setting, every woman in a hijab that covers
// her hair). They are not stock photos and show no real person, so there is no third-party
// license or credit line to keep. Each one was checked with image analysis for the hijab,
// faces and hands, and for text or watermarks. More detail: docs/people-photos.md

export type PeoplePhotoId =
  | 'delivery'
  | 'teacher'
  | 'nurse'
  | 'babysitter'
  | 'cleaner'
  | 'village-market'
  | 'shop-owner'
  | 'volunteers';

export interface PeoplePhotoInfo {
  /** Widths that exist on disk, smallest first. */
  widths: number[];
  /** Optional versioned asset name for cache-safe image replacements. */
  assetName?: string;
  /** Width / height. */
  ratio: [number, number];
  /** Arabic alt text. */
  alt: string;
}

export const PEOPLE_PHOTOS: Record<PeoplePhotoId, PeoplePhotoInfo> = {
  delivery: {
    widths: [480, 960],
    ratio: [4, 3],
    alt: 'راجل على موتوسيكل بيوصّل كراتين بيض في شارع شعبي',
  },
  teacher: {
    widths: [360, 720],
    ratio: [4, 3],
    alt: 'مدرّسة محجبة بتوزّع على أطفال صغيرين في الفصل',
  },
  nurse: {
    widths: [360, 720],
    ratio: [4, 3],
    alt: 'إيد ممرضة بتقيس الضغط لمريض بجهاز الضغط',
  },
  babysitter: {
    widths: [360, 720],
    ratio: [4, 3],
    alt: 'ست محجبة قاعدة على مفرش في الجنينة وبتقرا كتاب لبنت صغيرة',
  },
  cleaner: {
    widths: [360, 720],
    ratio: [4, 3],
    alt: 'إيد لابسة جوانتي أصفر بتمسح رخامة المطبخ',
  },
  'village-market': {
    widths: [640, 1200],
    ratio: [16, 9],
    alt: 'ست محجبة بتنقّي خضار من فرشة في السوق',
  },
  'shop-owner': {
    widths: [480, 960],
    ratio: [4, 3],
    alt: 'صاحب محل بقالة واقف في محله ووراه الرفوف مليانة بضاعة',
  },
  volunteers: {
    assetName: 'volunteers-photo',
    widths: [480, 960],
    ratio: [16, 9],
    alt: 'متطوعة محجبة ومتطوع بيجهزوا كراتين أكل للتبرع',
  },
};

export function peoplePhotoSrc(id: PeoplePhotoId, width: number): string {
  return `/img/people/${PEOPLE_PHOTOS[id].assetName ?? id}-${width}.webp`;
}

export function peoplePhotoSrcSet(id: PeoplePhotoId): string {
  return PEOPLE_PHOTOS[id].widths.map((w) => `${peoplePhotoSrc(id, w)} ${w}w`).join(', ');
}
