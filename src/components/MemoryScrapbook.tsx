import {useEffect, useRef, useState} from 'react';
import {
  CATEGORY_LABELS,
  type MemoryCategory,
  type MemoryItem,
} from '../data/memories';

interface MemoryScrapbookProps {
  memories: MemoryItem[];
  onAddPhoto: (item: MemoryItem) => void;
  onCardClick: () => void;
}

function toArabicDigits(num: number): string {
  return String(num).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
}

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            obs.unobserve(e.target);
          }
        }
      },
      {threshold: 0.12, rootMargin: '0px 0px -4% 0px'},
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return {ref, shown};
}

function PolaroidCard({
  item,
  index,
  onOpen,
}: {
  item: MemoryItem;
  index: number;
  onOpen: () => void;
}) {
  const {ref, shown} = useReveal();
  const [failed, setFailed] = useState(false);
  const isLandscape = item.orientation === 'landscape';

  return (
    <div
      ref={ref}
      className={`party-reveal ${shown ? 'is-in' : ''} ${
        isLandscape ? 'sm:col-span-2 lg:col-span-2' : 'sm:col-span-1 lg:col-span-1'
      }`}
      style={{transitionDelay: `${(index % 4) * 65}ms`}}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`افتحي الصورة ${item.number}: ${item.caption}`}
        style={{['--tilt' as string]: `${item.tilt}deg`}}
        className="polaroid-card group relative flex w-full cursor-zoom-in flex-col rounded-[4px] p-3 pb-5 text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-berry sm:p-3.5 sm:pb-6"
      >
        {/* Translucent decorative washi tape at top center */}
        <span
          aria-hidden="true"
          className="washi-tape pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-2 rounded-[2px]"
        />

        {/* Photo container with proper aspect ratio so faces never crop awkwardly */}
        <div
          className={`relative w-full overflow-hidden rounded-[2px] bg-blush-soft ${
            isLandscape ? 'aspect-[16/10]' : 'aspect-[3/4]'
          }`}
        >
          {failed ? (
            <div className="flex h-full w-full items-center justify-center p-4 text-center font-sans text-sm text-ink-muted">
              {item.caption}
            </div>
          ) : (
            <img
              src={item.src}
              alt={item.caption}
              loading={index < 4 ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              style={{objectPosition: item.objectPosition ?? '50% 30%'}}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}
        </div>

        {/* Polaroid birthday-card caption + quiet number */}
        <div className="mt-4 flex items-start justify-between gap-3 px-1">
          <p
            dir="auto"
            className="flex-1 text-start font-display text-[15px] leading-[1.52] font-semibold text-ink sm:text-[16.5px]"
          >
            {item.caption}
          </p>
          <span className="shrink-0 pt-0.5 font-sans text-xs font-bold text-berry tabular-nums">
            {item.number}
          </span>
        </div>
      </button>
    </div>
  );
}

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1000;
        let {width, height} = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height / width) * maxDim);
            width = maxDim;
          } else {
            width = Math.round((width / height) * maxDim);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(String(reader.result));
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function MemoryScrapbook({
  memories,
  onAddPhoto,
  onCardClick,
}: MemoryScrapbookProps) {
  const [filter, setFilter] = useState<MemoryCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const visible =
    filter === 'all' ? memories : memories.filter((m) => m.category === filter);

  const activeItem = lightboxIdx !== null ? visible[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowLeft' && lightboxIdx < visible.length - 1) {
        setLightboxIdx(lightboxIdx + 1);
      } else if (e.key === 'ArrowRight' && lightboxIdx > 0) {
        setLightboxIdx(lightboxIdx - 1);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, visible.length]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);

    try {
      const dataUrl = await compressImage(file);
      const probe = new Image();
      probe.onload = () => {
        const orientation = probe.width > probe.height ? 'landscape' : 'portrait';
        const nextNum = toArabicDigits(memories.length + 1).padStart(2, '٠');
        onAddPhoto({
          id: `custom-${Date.now()}`,
          src: dataUrl,
          caption: 'ذكرى جديدة حلوة لينا سوا',
          number: nextNum,
          category: 'together',
          orientation,
          tilt: memories.length % 2 === 0 ? -1.8 : 1.9,
          objectPosition: '50% 30%',
        });
      };
      probe.src = dataUrl;
    } catch {
      setUploadError('حصلت مشكلة في قراءة الصورة، جربي صورة تانية.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <section
      id="memories-section"
      className="relative overflow-hidden bg-blush-bg px-5 py-20 sm:px-10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <span className="font-sans text-xs font-bold tracking-[0.14em] text-berry">
            ذكرياتنا بالصور · {toArabicDigits(memories.length)} صورة
          </span>
          <h2 className="mt-2 font-display text-[clamp(2.2rem,6vw,3.6rem)] leading-[1.2] font-bold text-ink">
            ألبوم صورنا
          </h2>
          <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-ink-muted sm:text-base">
            كل صورة وليها ذكرى حلوة
          </p>

          {/* Interactive category filter controls + add-photo button */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {CATEGORY_LABELS.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setFilter(cat.id);
                    setLightboxIdx(null);
                  }}
                  className={`min-h-[42px] whitespace-nowrap rounded-full px-5 py-2 font-sans text-sm font-bold transition-all ${
                    active
                      ? 'bg-berry text-white shadow-[0_8px_20px_-6px_rgba(201,42,87,0.5)]'
                      : 'border border-line bg-blush-card text-ink-muted hover:border-berry/40 hover:text-berry'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[42px] whitespace-nowrap rounded-full border border-dashed border-gold bg-gold-light/25 px-5 py-2 font-sans text-sm font-bold text-plum transition-all hover:bg-gold-light/45"
            >
              + أضيفي صورة كمان
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label="أضيفي صورة جديدة للألبوم"
            />
          </div>

          {uploadError && (
            <p className="mt-3 font-sans text-xs font-semibold text-berry-dark">{uploadError}</p>
          )}
        </div>

        {/* Playful Tilted Polaroid Scrapbook Grid */}
        <div className="mt-14 grid grid-cols-1 items-start gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item, idx) => (
            <PolaroidCard
              key={item.id}
              item={item}
              index={idx}
              onOpen={() => {
                onCardClick();
                setLightboxIdx(idx);
              }}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`صورة ${activeItem.number}`}
          onClick={() => setLightboxIdx(null)}
          className="lightbox-enter fixed inset-0 z-[80] flex flex-col justify-between bg-plum-deep/95 px-4 py-5 text-white backdrop-blur-md sm:px-8 sm:py-7"
        >
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-sans text-sm font-bold text-gold-light tabular-nums">
              {activeItem.number} / {toArabicDigits(visible.length)}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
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
            <div className="rounded-[6px] bg-white p-2.5 pb-4 shadow-2xl sm:p-3 sm:pb-5">
              <img
                src={activeItem.src}
                alt={activeItem.caption}
                referrerPolicy="no-referrer"
                className="max-h-[65svh] w-auto max-w-[88vw] rounded-[2px] object-contain"
              />
              <p
                dir="auto"
                className="mt-3 max-w-lg text-center font-display text-lg leading-[1.5] font-semibold text-ink sm:text-xl"
              >
                {activeItem.caption}
              </p>
            </div>
          </div>

          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              disabled={lightboxIdx <= 0}
              onClick={() => setLightboxIdx(lightboxIdx - 1)}
              className="flex min-h-[44px] items-center gap-2 rounded-full bg-white/10 px-5 font-sans text-sm font-bold text-white transition-colors hover:bg-berry disabled:opacity-30"
            >
              <span>السابقة</span>
            </button>
            <button
              type="button"
              disabled={lightboxIdx >= visible.length - 1}
              onClick={() => setLightboxIdx(lightboxIdx + 1)}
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
