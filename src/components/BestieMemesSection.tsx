import {SparkleStar} from './CelebrationEffects';

interface BestieMemesSectionProps {
  onLoveBurst?: () => void;
}

function CuteBow({color = '#FF6FA1', className = ''}: {color?: string; className?: string}) {
  return (
    <svg
      aria-hidden="true"
      width="44"
      height="26"
      viewBox="0 0 44 26"
      fill="none"
      className={className}
    >
      <path d="M22 13C14 2 2 1 2 11C2 20 14 19 22 13Z" fill={color} />
      <path d="M22 13C30 2 42 1 42 11C42 20 30 19 22 13Z" fill={color} />
      <path d="M20 15L14 25L20 22L22 16Z" fill={color} opacity="0.85" />
      <path d="M24 15L30 25L24 22L22 16Z" fill={color} opacity="0.85" />
      <circle cx="22" cy="13" r="4.2" fill="#FFFDFB" stroke={color} strokeWidth="2" />
    </svg>
  );
}

function HeartIcon({size = 18, color = '#FF4D79', className = ''}: {size?: number; color?: string; className?: string}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export function BestieMemesSection({onLoveBurst}: BestieMemesSectionProps) {
  return (
    <section
      id="cringe-love-section"
      className="relative overflow-hidden bg-gradient-to-b from-[#EFE3CE] via-[#F7ECE0] to-[#F4EBDD] px-5 py-20 sm:px-10 sm:py-28"
    >
      {/* Animated floating flowers, bow, hearts & sparkles */}
      <img
        src="/assets/stickers/pink_bow.png"
        alt=""
        aria-hidden="true"
        className="sticker-bloom pointer-events-none absolute top-10 left-[3%] h-14 w-auto opacity-90 sm:left-[7%] sm:h-20"
      />
      <img
        src="/assets/stickers/pink_lily.png"
        alt=""
        aria-hidden="true"
        className="sticker-float pointer-events-none absolute top-16 right-[3%] h-16 w-16 opacity-95 sm:right-[7%] sm:h-24 sm:w-24"
      />
      <img
        src="/assets/stickers/pink_heart.png"
        alt=""
        aria-hidden="true"
        className="sticker-float-alt pointer-events-none absolute bottom-16 right-[4%] h-14 w-14 opacity-90 sm:right-[8%] sm:h-20 sm:w-20"
      />
      <img
        src="/assets/stickers/silver_star.png"
        alt=""
        aria-hidden="true"
        className="sticker-float pointer-events-none absolute bottom-12 left-[4%] h-14 w-14 opacity-90 sm:left-[8%] sm:h-20 sm:w-20"
      />
      <HeartIcon size={24} color="#FF7BA2" className="sticker-wiggle absolute top-14 right-[16%] opacity-70" />
      <HeartIcon size={18} color="#C92A57" className="sticker-wiggle absolute bottom-20 left-[15%] opacity-60" />
      <SparkleStar size={22} color="#E6B655" delay="0.3s" className="absolute top-24 left-[15%]" />
      <SparkleStar size={16} color="#FF4D79" delay="1.2s" className="absolute bottom-28 right-[15%]" />

      <div className="mx-auto max-w-6xl">
        {/* Cute Animated "IT'S YOUR BIRTHDAY!" Character Centerpiece */}
        <div className="flex flex-col items-center text-center">
          <button
            type="button"
            onClick={onLoveBurst}
            aria-label="It's your birthday"
            className="sticker-wiggle cursor-pointer bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-berry"
          >
            <img
              src="/assets/stickers/its_your_birthday.png"
              alt="It's your birthday"
              className="mx-auto h-48 w-auto drop-shadow-[0_14px_24px_rgba(59,21,40,0.16)] transition-transform hover:scale-105 sm:h-60"
            />
          </button>
        </div>

        {/* Two Sticker Showcase Cards uploaded by the user */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 items-center gap-10 sm:grid-cols-2 sm:gap-12">
          {/* Card 1: Birthday Kitten with Cake & Tulips */}
          <button
            type="button"
            onClick={onLoveBurst}
            style={{['--tilt' as string]: '-2.8deg'}}
            className="polaroid-card relative mx-auto flex w-full max-w-[350px] cursor-pointer flex-col items-center rounded-[28px] border-4 border-dashed border-[#FF99BC] bg-white p-4 pb-6 text-center"
          >
            <CuteBow color="#FF6FA1" className="absolute -top-4 left-1/2 -translate-x-1/2 drop-shadow-sm" />
            <div className="sticker-wiggle mt-2 w-full overflow-hidden rounded-[20px] bg-white">
              <img
                src="/assets/memories/IMG_0517_clean.jpeg"
                alt="قطة عيد الميلاد"
                referrerPolicy="no-referrer"
                className="mx-auto aspect-[3/4] w-full max-w-[290px] object-contain"
              />
            </div>
            <p dir="ltr" className="mt-3 font-display text-lg font-semibold text-plum">
              Happy Birthday, sweetest girl
            </p>
          </button>

          {/* Card 2: Pink Heart Poster uploaded by the user */}
          <button
            type="button"
            onClick={onLoveBurst}
            style={{['--tilt' as string]: '2.5deg'}}
            className="polaroid-card relative mx-auto flex w-full max-w-[350px] cursor-pointer flex-col items-center rounded-[28px] border-4 border-[#FF8FB1] bg-[#FFFDFB] p-4 pb-6 text-center"
          >
            <span
              aria-hidden="true"
              className="washi-tape absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-[2px]"
            />
            <div className="w-full overflow-hidden rounded-[20px]">
              <img
                src="/assets/memories/IMG_0518_9d016bcf.jpeg"
                alt="مش بس صديقتي قسماً بالله"
                referrerPolicy="no-referrer"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <p dir="ltr" className="mt-3 font-display text-lg font-semibold text-plum">
              Always in my heart
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}
