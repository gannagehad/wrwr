import {useEffect, useState} from 'react';
import {SparkleStar} from './CelebrationEffects';

export interface BabyPhoto {
  id: string;
  src: string;
  number: string;
  title: string;
  caption: string;
  orientation: 'portrait' | 'landscape';
  tilt: number;
  objectPosition?: string;
}

const GOLDEN_ERA_PHOTOS: BabyPhoto[] = [
  {
    id: 'baby-flowers',
    src: '/assets/memories/21bfca04-91df-4e15-ae59-55ec689cf5fd_233825bb.jpeg',
    number: '٠١',
    title: 'إطلالة الورد الأبيض',
    caption: 'A little star from day one — may your life always bloom with soft love and bright joy!',
    orientation: 'portrait',
    tilt: -2.2,
    objectPosition: '50% 25%',
  },
  {
    id: 'baby-attitude',
    src: '/assets/memories/7af99c4b-fddc-426c-89d9-b9e8a54984ba_f75b1b0b.jpeg',
    number: '٠٢',
    title: 'نظرة الملكة الواثقة',
    caption: 'Born with main-character energy! Keep chasing every big dream with that fearless spark.',
    orientation: 'portrait',
    tilt: 2.0,
    objectPosition: '50% 20%',
  },
  {
    id: 'baby-crown',
    src: '/assets/memories/d88ebcc7-2c3e-4564-b1e1-dbd759cbedce_2456624b.jpeg',
    number: '٠٣',
    title: 'التاج الدهبي',
    caption: 'To a birthday star who still wears her crown effortlessly — happy 23rd, sweetest girl!',
    orientation: 'portrait',
    tilt: -1.6,
    objectPosition: '50% 28%',
  },
  {
    id: 'baby-stage',
    src: '/assets/memories/7a58e8f1-986c-43ee-b2fb-b9625fcd4cc6_95fb9cc9.jpeg',
    number: '٠٤',
    title: 'الحفلة الخاصة',
    caption: 'From tiny dances to big dreams — I hope you have the greatest year yet filled with happy applause!',
    orientation: 'landscape',
    tilt: 1.5,
    objectPosition: '50% 24%',
  },
];

interface GoldenEraSectionProps {
  onPhotoClick: () => void;
}

export function GoldenEraSection({onPhotoClick}: GoldenEraSectionProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const active = activeIdx !== null ? GOLDEN_ERA_PHOTOS[activeIdx] : null;

  useEffect(() => {
    if (activeIdx === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      else if (e.key === 'ArrowLeft' && activeIdx < GOLDEN_ERA_PHOTOS.length - 1) {
        setActiveIdx(activeIdx + 1);
      } else if (e.key === 'ArrowRight' && activeIdx > 0) {
        setActiveIdx(activeIdx - 1);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIdx]);

  return (
    <section
      id="golden-era-section"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF9EE] via-[#FDF1DA] to-blush-bg px-5 py-20 sm:px-10 sm:py-28"
    >
      {/* Royal golden corner sparkles & animated party stickers */}
      <img
        src="/assets/stickers/pink_bow.png"
        alt=""
        aria-hidden="true"
        className="sticker-bloom pointer-events-none absolute top-10 left-[4%] h-14 w-auto opacity-90 sm:left-[8%] sm:h-20"
      />
      <img
        src="/assets/stickers/pink_tulips.png"
        alt=""
        aria-hidden="true"
        className="sticker-sway pointer-events-none absolute right-[2%] bottom-10 hidden h-32 w-auto opacity-90 sm:block"
      />
      <img
        src="/assets/stickers/silver_star.png"
        alt=""
        aria-hidden="true"
        className="sticker-float-alt pointer-events-none absolute top-24 right-[4%] h-12 w-12 opacity-90 sm:right-[8%] sm:h-16 sm:w-16"
      />
      <SparkleStar size={24} color="#D99B38" delay="0.1s" className="absolute top-14 right-[16%]" />
      <SparkleStar size={16} color="#C92A57" delay="0.9s" className="absolute top-24 left-[16%]" />
      <SparkleStar size={20} color="#D99B38" delay="1.6s" className="absolute bottom-20 left-[12%]" />
      <SparkleStar size={14} color="#F07D62" delay="2.1s" className="absolute bottom-28 right-[14%]" />

      <div className="mx-auto max-w-6xl">
        {/* Heading with royal crown inline SVG */}
        <div className="flex flex-col items-center text-center">
          <svg
            aria-hidden="true"
            width="42"
            height="30"
            viewBox="0 0 42 30"
            fill="none"
            className="mb-3 text-gold drop-shadow-sm"
          >
            <path
              d="M3 25L6 9L14.5 16L21 4L27.5 16L36 9L39 25H3Z"
              fill="currentColor"
              fillOpacity="0.9"
              stroke="#B67A1E"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="21" cy="4" r="2.5" fill="#C92A57" />
            <circle cx="6" cy="9" r="2" fill="#FFF4DC" />
            <circle cx="36" cy="9" r="2" fill="#FFF4DC" />
            <rect x="4" y="25" width="34" height="3.2" rx="1.6" fill="#B67A1E" />
          </svg>

          <span className="font-sans text-xs font-bold tracking-[0.16em] text-[#9C6715]">
            أرشيف القصر الملكي · صور نادرة
          </span>

          <h2 className="mt-2 max-w-2xl font-display text-[clamp(2.1rem,5.8vw,3.5rem)] leading-[1.28] font-bold text-gold-shimmer [text-wrap:balance]">
            أحدث لقطات للملكة في عصرها الذهبي
          </h2>

          <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-ink-muted sm:text-base">
            أحلى لقطات ورور وهي صغيرة
          </p>
        </div>

        {/* Gilded vintage gallery grid */}
        <div className="mt-14 grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {GOLDEN_ERA_PHOTOS.slice(0, 3).map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => {
                onPhotoClick();
                setActiveIdx(idx);
              }}
              aria-label={`افتحي صورة ${photo.title}`}
              style={{['--tilt' as string]: `${photo.tilt}deg`}}
              className="polaroid-card group relative flex w-full cursor-zoom-in flex-col rounded-[6px] border-2 border-gold/50 bg-[#FFFDF8] p-3 pb-6 text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <span
                aria-hidden="true"
                className="washi-tape absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-1 rounded-[2px]"
              />
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[3px] border border-gold/25 bg-[#F5EBDC]">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{objectPosition: photo.objectPosition ?? '50% 25%'}}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 px-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-xs font-bold text-[#9C6715]">{photo.title}</span>
                  <span className="font-sans text-xs font-bold text-berry tabular-nums">{photo.number}</span>
                </div>
                <p
                  dir="ltr"
                  className="mt-1.5 text-left font-display text-[15.5px] leading-[1.52] font-semibold text-ink sm:text-[17px]"
                >
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Wide landscape spotlight card for the iconic yellow tracksuit stage performance */}
        {(() => {
          const stage = GOLDEN_ERA_PHOTOS[3];
          return (
            <div className="mx-auto mt-12 max-w-3xl">
              <button
                type="button"
                onClick={() => {
                  onPhotoClick();
                  setActiveIdx(3);
                }}
                aria-label={`افتحي صورة ${stage.title}`}
                style={{['--tilt' as string]: `${stage.tilt}deg`}}
                className="polaroid-card group relative flex w-full cursor-zoom-in flex-col rounded-[6px] border-2 border-gold/55 bg-[#FFFDF8] p-3 pb-6 text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:p-4 sm:pb-7"
              >
                <span
                  aria-hidden="true"
                  className="washi-tape absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-[2px]"
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px] border border-gold/25 bg-[#F5EBDC]">
                  <img
                    src={stage.src}
                    alt={stage.caption}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{objectPosition: stage.objectPosition ?? '50% 24%'}}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
                <div className="mt-4 flex flex-col gap-1 px-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-sans text-xs font-bold text-[#9C6715]">{stage.title}</span>
                    <p
                      dir="ltr"
                      className="mt-1 text-left font-display text-[16.5px] leading-[1.52] font-semibold text-ink sm:text-lg"
                    >
                      {stage.caption}
                    </p>
                  </div>
                  <span className="shrink-0 font-sans text-xs font-bold text-berry tabular-nums">
                    {stage.number}
                  </span>
                </div>
              </button>
            </div>
          );
        })()}
      </div>

      {/* Lightbox for baby photos */}
      {active && activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActiveIdx(null)}
          className="lightbox-enter fixed inset-0 z-[80] flex flex-col justify-between bg-plum-deep/95 px-4 py-5 text-white backdrop-blur-md sm:px-8 sm:py-7"
        >
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-sans text-sm font-bold text-gold-light tabular-nums">
              {active.number} / ٠٤
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              className="flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 font-sans text-sm font-bold text-white transition-colors hover:bg-berry"
            >
              <span>إغلاق</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="stroke-current">
                <path d="M2 2L12 12M12 2L2 12" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div
            className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-4 py-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-[6px] border-2 border-gold/60 bg-[#FFFDF8] p-2.5 pb-4 shadow-2xl sm:p-3 sm:pb-5">
              <img
                src={active.src}
                alt={active.caption}
                referrerPolicy="no-referrer"
                className="max-h-[65svh] w-auto max-w-[88vw] rounded-[2px] object-contain"
              />
              <p
                dir="ltr"
                className="mt-3 max-w-lg text-center font-display text-lg leading-[1.5] font-semibold text-ink sm:text-xl"
              >
                {active.caption}
              </p>
            </div>
          </div>

          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              disabled={activeIdx <= 0}
              onClick={() => setActiveIdx(activeIdx - 1)}
              className="flex min-h-[44px] items-center gap-2 rounded-full bg-white/10 px-5 font-sans text-sm font-bold text-white transition-colors hover:bg-berry disabled:opacity-30"
            >
              <span>السابقة</span>
            </button>
            <button
              type="button"
              disabled={activeIdx >= GOLDEN_ERA_PHOTOS.length - 1}
              onClick={() => setActiveIdx(activeIdx + 1)}
              className="flex min-h-[44px] items-center gap-2 rounded-full bg-white/10 px-5 font-sans text-sm font-bold text-white transition-colors hover:bg-berry disabled:opacity-30"
            >
              <span>التالية</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
