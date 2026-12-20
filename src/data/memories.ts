export type MemoryCategory = 'all' | 'together' | 'rawan' | 'funny' | 'squad';

export interface MemoryItem {
  id: string;
  src: string;
  caption: string;
  number: string;
  category: Exclude<MemoryCategory, 'all'>;
  orientation: 'portrait' | 'landscape';
  tilt: number;
  objectPosition?: string;
}

export const CATEGORY_LABELS: {id: MemoryCategory; label: string}[] = [
  {id: 'all', label: 'الكل'},
  {id: 'together', label: 'لينا سوا'},
  {id: 'rawan', label: 'ورور القمر'},
  {id: 'funny', label: 'الهبل والضحك'},
  {id: 'squad', label: 'اللمة الحلوة'},
];

export const HERO_FEATURE_PHOTO =
  '/assets/memories/1f3be9f3-6247-4dde-b1f2-09b5262c1ce7_df578458.jpeg';

export const HUG_FEATURE_PHOTO = '/assets/memories/IMG_6873_b3a7e5bb.jpeg';

export const PARTY_BALLOONS_PHOTO =
  '/src/assets/images/party_balloons_bouquet_1797722156091.jpg';

export const PARTY_CAKE_PHOTO =
  '/src/assets/images/party_cake_celebration_1797722156389.jpg';

export const DEFAULT_MEMORIES: MemoryItem[] = [
  {
    id: 'm-hug-lights',
    src: '/assets/memories/IMG_6873_b3a7e5bb.jpeg',
    caption:
      'I love you, sweetest girl! Happy Birthday! May your days be filled with joy and success in everything you do!',
    number: '٠١',
    category: 'together',
    orientation: 'portrait',
    tilt: -2.2,
    objectPosition: '50% 22%',
  },
  {
    id: 'm-pyramids-main',
    src: '/assets/memories/1f3be9f3-6247-4dde-b1f2-09b5262c1ce7_df578458.jpeg',
    caption:
      'To a birthday star: I hope you have the greatest year yet - and that you get to do as many amazing things as you can dream of!',
    number: '٠٢',
    category: 'rawan',
    orientation: 'portrait',
    tilt: 1.8,
    objectPosition: '50% 24%',
  },
  {
    id: 'm-cafe-night',
    src: '/assets/memories/35cbf248-03d1-4c2d-b328-7cedf73604e9_e82345e5.jpeg',
    caption:
      'May your smile stay just this bright all year long, and may every new day give you a sweet reason to celebrate.',
    number: '٠٣',
    category: 'rawan',
    orientation: 'portrait',
    tilt: -1.6,
    objectPosition: '50% 28%',
  },
  {
    id: 'm-pyramid-terrace',
    src: '/assets/memories/efdc7122-11b7-41e3-ae07-115a977f503b_5685b780.jpeg',
    caption:
      'Here is to a year full of soft mornings, big wins, and dreams turning into your favorite memories.',
    number: '٠٤',
    category: 'rawan',
    orientation: 'portrait',
    tilt: 2.3,
    objectPosition: '50% 24%',
  },
  {
    id: 'm-mirror-stripes',
    src: '/assets/memories/6964DB30-26CC-427C-9765-BD1D9FE713F4_54746190.jpeg',
    caption:
      'Sending you the biggest hug on your birthday! Thank you for bringing so much warmth and light wherever you go.',
    number: '٠٥',
    category: 'together',
    orientation: 'portrait',
    tilt: -2.0,
    objectPosition: '50% 26%',
  },
  {
    id: 'm-sunny-street',
    src: '/assets/memories/IMG_3100_113292b1.jpeg',
    caption:
      'Wishing you sunny days, gentle peace of mind, and the sweetest adventures waiting right around the corner.',
    number: '٠٦',
    category: 'together',
    orientation: 'portrait',
    tilt: 1.7,
    objectPosition: '50% 30%',
  },
  {
    id: 'm-mirror-denim',
    src: '/assets/memories/IMG_9702_71cb8f66.jpeg',
    caption:
      'You deserve every pretty thing this world has to offer — love, laughter, and magic in the little moments.',
    number: '٠٧',
    category: 'together',
    orientation: 'portrait',
    tilt: -1.8,
    objectPosition: '50% 34%',
  },
  {
    id: 'm-squad-zalabia',
    src: '/assets/memories/IMG_3099_3971d8b1.jpeg',
    caption:
      'May you always be surrounded by people who adore your heart and cheer the loudest for every step you take.',
    number: '٠٨',
    category: 'squad',
    orientation: 'portrait',
    tilt: 2.1,
    objectPosition: '50% 32%',
  },
  {
    id: 'm-squad-kemes',
    src: '/assets/memories/IMG_3141_6e168110.jpeg',
    caption:
      'Happy birthday to the sweetest soul! Life feels ten times lighter and happier with you in it.',
    number: '٠٩',
    category: 'squad',
    orientation: 'portrait',
    tilt: -1.5,
    objectPosition: '50% 36%',
  },
  {
    id: 'm-mask-one',
    src: '/assets/memories/IMG_9099_486c99a5.jpeg',
    caption:
      'May your 23rd chapter be full of endless giggles, silly memories, and the kind of joy that stays forever.',
    number: '١٠',
    category: 'funny',
    orientation: 'landscape',
    tilt: 2.2,
    objectPosition: '50% 32%',
  },
  {
    id: 'm-mask-two',
    src: '/assets/memories/IMG_9103_0948b39d.jpeg',
    caption:
      'I hope this year brings you brave beginnings, unforgettable nights, and everything you have ever prayed for.',
    number: '١١',
    category: 'funny',
    orientation: 'landscape',
    tilt: -2.4,
    objectPosition: '50% 34%',
  },
  {
    id: 'm-night-bus',
    src: '/assets/memories/IMG_9102_ea7dabeb.jpeg',
    caption:
      'Keep shining your own lovely way, birthday girl — the very best days of your story are still ahead of you.',
    number: '١٢',
    category: 'together',
    orientation: 'landscape',
    tilt: 1.6,
    objectPosition: '50% 35%',
  },
  {
    id: 'm-lecture',
    src: '/assets/memories/IMG_0385_78710237.jpeg',
    caption:
      'Wishing you happiness that overflows, confidence that grows, and success in every single dream you chase.',
    number: '١٣',
    category: 'together',
    orientation: 'landscape',
    tilt: -1.9,
    objectPosition: '50% 35%',
  },
  {
    id: 'm-duck-pink',
    src: '/assets/memories/IMG_9381_3796fe8c.jpeg',
    caption:
      'Never stop being your adorable, glowing self — the world is honestly so lucky to have you in it.',
    number: '١٤',
    category: 'funny',
    orientation: 'landscape',
    tilt: 2.0,
    objectPosition: '50% 30%',
  },
  {
    id: 'm-heart-necklace',
    src: '/assets/memories/IMG_9045_fe23891b.jpeg',
    caption:
      "It's your birthday and I don't know what to write to let you know what you mean to me. You will always be something special in my heart. Happy birthday to the purest heart — no words can describe how much I love you, enjoy your day!",
    number: '١٥',
    category: 'together',
    orientation: 'landscape',
    tilt: -1.7,
    objectPosition: '50% 35%',
  },
  {
    id: 'm-solo-pink',
    src: '/assets/memories/IMG_3088_0869be29.jpeg',
    caption:
      'Happy birthday, gorgeous! May this new year be softer, brighter, and sweeter than anything before.',
    number: '١٦',
    category: 'rawan',
    orientation: 'landscape',
    tilt: 1.9,
    objectPosition: '50% 32%',
  },
  {
    id: 'm-cream-vest',
    src: '/assets/memories/IMG_9380_4867dbdb.jpeg',
    caption:
      'I am always cheering for you, always proud of you, and so grateful for every single memory we share.',
    number: '١٧',
    category: 'together',
    orientation: 'landscape',
    tilt: -1.4,
    objectPosition: '50% 30%',
  },
];

export interface WishCardItem {
  number: string;
  title: string;
  message: string;
  accent: string;
}

export const WISH_CARDS: WishCardItem[] = [
  {
    number: '٠١',
    title: 'مختلفة عن الكل',
    message:
      'إنتي مش شبه حد… حقيقية في كل تفاصيلك، ومش بتتصنّعي ولا بتتغيّري علشان ترضي حد.',
    accent: '#C92A57',
  },
  {
    number: '٠٢',
    title: 'أمان مش مجرد صحوبية',
    message:
      'أكتر حاجة نادرة فيكي إني برتاح وأنا معاكي، بتكلم على طبيعتي من غير ما أحسب كلامي ولا أخاف يتفهم غلط.',
    accent: '#D99B38',
  },
  {
    number: '٠٣',
    title: 'بتلاحظي التفاصيل',
    message:
      'بتاخدي بالك من الحاجات الصغيرة اللي محدش بيركّز فيها… وبتفهميني من غير ما أضطر أشرح كتير.',
    accent: '#9D1D43',
  },
  {
    number: '٠٤',
    title: 'صدقك وهدوئك',
    message:
      'كلامك صريح بس بحنية… بتنصحيني لمصلحتي بجد، ووجودك لوحده بيهدّي أي دوشة في دماغي.',
    accent: '#C47E22',
  },
  {
    number: '٠٥',
    title: 'نقاء قلبك',
    message:
      'بتتمني الخير للي حوليكي من قلبك بجد، وده نوع من الطيبة والرقّي بقى نادر أوي دلوقتي.',
    accent: '#F07D62',
  },
  {
    number: '٠٦',
    title: 'أمنيتي ليكي في ٢٣',
    message:
      'ربنا يدّيكي راحة بال تليق بقلبك، وناس تشبهك في صدقك، ويوفّقك في كل خطوة بتسعي ليها.',
    accent: '#3B1528',
  },
];
