import {useEffect, useRef, useState} from 'react';
import {SparkleStar} from './CelebrationEffects';

interface BirthdayCake23Props {
  onCelebrate: () => void;
  onCandlePop: () => void;
}

const CANDLE_COLORS = ['#C92A57', '#E6B655', '#F4B4C6', '#F07D62', '#FFF4DC'];

// 23 candles arranged cleanly across two gentle curved arcs on top of the cake
const CANDLE_POSITIONS: {x: number; y: number; h: number}[] = [
  // Back arc: 11 candles
  ...Array.from({length: 11}, (_, i) => {
    const t = i / 10;
    const x = 112 + t * 296;
    const y = 178 - Math.sin(t * Math.PI) * 18;
    return {x, y, h: 42};
  }),
  // Front arc: 12 candles
  ...Array.from({length: 12}, (_, i) => {
    const t = i / 11;
    const x = 96 + t * 328;
    const y = 198 - Math.sin(t * Math.PI) * 12;
    return {x, y, h: 36};
  }),
];

const CANDLE_WISHES: readonly string[] = [
  'يا رب كل أيامك الجاية تبقى خفيفة ومليانة راحة بال.',
  'تفضلي دايماً بتضحكي الضحكة اللي بتنور الدنيا دي.',
  'ربنا يحققلك أكبر حلم شايلَاه في قلبك من غير تعب.',
  'السنة دي تجيبلك رزق واسع وفرص أحلى من توقعاتك.',
  'تلاقي دايماً ناس تحبك بجد وتشبه قلبك الأبيض.',
  'نجاح ورا نجاح وتبقي فخورة بنفسك في كل خطوة.',
  'سفر ومغامرات وذكريات حلوة تحكيها طول عمرك.',
  'قلبك ما يدوقش غير الفرح والاطمئنان دايماً.',
  'تفضلي جميلة من جوه ومن بره زي ما إنتي كده.',
  'صحة وعافية وطولة بال لكل اللي بتحبيهم.',
  'كل دعوة بتدعيها بالليل ربنا يستجيبهالك بالخير.',
  'أيام هادية وصباحات مليانة قهوة ومزيكا وحاجات حلوة.',
  'ربنا يبعد عنك أي زعل أو ناس طاقتها تقيلة.',
  'تفضلي دايماً أجدع وأحن صاحبة في الدنيا.',
  'كل تعبك يثمر ويجيبلك أضعاف اللي بتستاهليه.',
  'الضحك مع بعض ما يخلصش أبداً مهما السنين عدّت.',
  'تعيشي أيام كلها حب ودفء وأمان من كل ناحية.',
  'شياكتك وكاريزمتك يفضلوا يخطفوا القلوب في كل مكان.',
  'مفاجآت حلوة تفرح قلبك في أوقات ما تتوقعيهاش.',
  'عيلتك وحبايبك دايماً حوليكي وبألف خير.',
  'ثقتك في نفسك تزيد أكتر وتشوفي قد إيه إنتي عظيمة.',
  'تفضلي قريبة من قلبي ونكمل باقي العمر سوا.',
  'وأحلى أمنية: سنة ٢٣ تبقى بداية أجمل فصل في حياتك يا ورور!',
];

function toArabicDigits(num: number): string {
  return String(num).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
}

export function BirthdayCake23({onCelebrate, onCandlePop}: BirthdayCake23Props) {
  const [lit, setLit] = useState<boolean[]>(() => Array(23).fill(true));
  const [smoke, setSmoke] = useState<number[]>([]);
  const [wished, setWished] = useState(false);
  const [isBlowingAll, setIsBlowingAll] = useState(false);
  const [latestCandle, setLatestCandle] = useState<number | null>(null);
  const [unlocked, setUnlocked] = useState<number[]>([]);
  const timeoutsRef = useRef<number[]>([]);

  const remaining = lit.filter(Boolean).length;

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const triggerWishCelebration = () => {
    setWished(true);
    setIsBlowingAll(false);
    onCelebrate();
  };

  const unlockCandleWish = (index: number) => {
    setLatestCandle(index);
    setUnlocked((prev) => (prev.includes(index) ? prev : [...prev, index]));
  };

  const extinguishOne = (index: number) => {
    if (!lit[index]) return;
    onCandlePop();
    unlockCandleWish(index);
    setLit((prev) => {
      const next = [...prev];
      next[index] = false;
      const stillLit = next.filter(Boolean).length;
      if (stillLit === 0 && !wished) {
        window.setTimeout(triggerWishCelebration, 260);
      }
      return next;
    });
    setSmoke((prev) => [...prev, index]);
    window.setTimeout(() => {
      setSmoke((prev) => prev.filter((id) => id !== index));
    }, 1350);
  };

  const blowAllCandles = () => {
    if (remaining === 0 || isBlowingAll) return;
    setIsBlowingAll(true);

    const litIndices = lit
      .map((isOn, idx) => (isOn ? idx : -1))
      .filter((idx) => idx !== -1);

    litIndices.forEach((candleIdx, step) => {
      const tId = window.setTimeout(() => {
        setLit((prev) => {
          const next = [...prev];
          next[candleIdx] = false;
          return next;
        });
        unlockCandleWish(candleIdx);
        setSmoke((prev) => [...prev, candleIdx]);
        window.setTimeout(() => {
          setSmoke((prev) => prev.filter((id) => id !== candleIdx));
        }, 1250);

        if (step % 4 === 0) onCandlePop();

        if (step === litIndices.length - 1) {
          window.setTimeout(triggerWishCelebration, 320);
        }
      }, step * 110);
      timeoutsRef.current.push(tId);
    });
  };

  const relightAll = () => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
    setLit(Array(23).fill(true));
    setSmoke([]);
    setWished(false);
    setIsBlowingAll(false);
    setLatestCandle(null);
    setUnlocked([]);
  };

  return (
    <section
      id="cake-section"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4EBDD] via-[#ECE0CC] to-[#F4EBDD] px-5 py-20 text-ink sm:px-10 sm:py-28"
    >
      {/* Ambient golden candlelight glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-1000 sm:h-[640px] sm:w-[640px] ${
          remaining > 0 ? 'glow-pulse bg-gold/25 blur-[90px]' : wished ? 'bg-berry/18 blur-[110px]' : 'bg-gold/10 blur-[80px]'
        }`}
      />

      {/* Animated disco ball, metallic heart & star party stickers */}
      <img
        src="/assets/stickers/disco_ball.png"
        alt=""
        aria-hidden="true"
        className="disco-spin pointer-events-none absolute top-10 left-[5%] h-16 w-16 opacity-90 sm:top-14 sm:left-[10%] sm:h-24 sm:w-24"
      />
      <img
        src="/assets/stickers/pink_heart.png"
        alt=""
        aria-hidden="true"
        className="sticker-float pointer-events-none absolute top-24 right-[4%] h-14 w-14 opacity-90 sm:right-[10%] sm:h-20 sm:w-20"
      />
      <img
        src="/assets/stickers/silver_star.png"
        alt=""
        aria-hidden="true"
        className="sticker-float-alt pointer-events-none absolute bottom-16 left-[5%] h-14 w-14 opacity-90 sm:left-[10%] sm:h-20 sm:w-20"
      />
      <img
        src="/assets/stickers/pink_lily.png"
        alt=""
        aria-hidden="true"
        className="sticker-bloom pointer-events-none absolute right-[4%] bottom-14 hidden h-20 w-20 opacity-90 sm:block"
      />

      {/* Twinkling stars */}
      <SparkleStar size={18} color="#F3D185" delay="0.2s" className="absolute top-14 right-[18%]" />
      <SparkleStar size={14} color="#F4B4C6" delay="1.1s" className="absolute top-28 left-[18%]" />
      <SparkleStar size={20} color="#F3D185" delay="0.7s" className="absolute bottom-24 right-[16%]" />
      <SparkleStar size={15} color="#F07D62" delay="1.8s" className="absolute bottom-36 left-[14%]" />
      <SparkleStar size={12} color="#FFF4DC" delay="2.1s" className="absolute top-44 right-[28%]" />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="font-sans text-xs font-bold tracking-[0.14em] text-berry">
          تمنّي أمنية يا ورور
        </span>

        <h2 className="mt-3 font-display text-[clamp(2.25rem,6vw,3.6rem)] leading-[1.2] font-bold text-berry-shimmer">
          ٢٣ شمعة منوّرة ليكي
        </h2>

        <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-ink-muted sm:text-base">
          {remaining > 0
            ? 'دوسي على كل شمعة علشان تطفيها، أو اضغطي الزر تحت وخلي الأمنية تتحقق!'
            : 'كل سنة وإنتي أحلى وأغلى حاجة في حياتنا يا ورور!'}
        </p>

        {/* Interactive Counter */}
        <div className="mt-5 font-sans text-sm font-bold text-plum tabular-nums">
          الشموع المنوّرة: {toArabicDigits(remaining)} / ٢٣
        </div>

        {/* Rich Multi-Tier Interactive SVG Birthday Cake */}
        <div className="relative mt-6 w-full max-w-[520px] select-none">
          <svg
            viewBox="0 0 520 420"
            className="h-auto w-full overflow-visible drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
            role="img"
            aria-label={`تورتة عيد ميلاد ورور وعليها ${remaining} شمعة منوّرة من ٢٣`}
          >
            <defs>
              <linearGradient id="cakeFrostTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF7F2" />
                <stop offset="100%" stopColor="#F9D9DF" />
              </linearGradient>
              <linearGradient id="cakeBodyUpper" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#E68EA8" />
                <stop offset="35%" stopColor="#F7C2CF" />
                <stop offset="70%" stopColor="#F0A8BC" />
                <stop offset="100%" stopColor="#C9597C" />
              </linearGradient>
              <linearGradient id="cakeBodyLower" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9D1D43" />
                <stop offset="35%" stopColor="#D6416E" />
                <stop offset="68%" stopColor="#C92A57" />
                <stop offset="100%" stopColor="#7C1433" />
              </linearGradient>
              <linearGradient id="standGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#B67A1E" />
                <stop offset="38%" stopColor="#FFF0B8" />
                <stop offset="65%" stopColor="#D99B38" />
                <stop offset="100%" stopColor="#8C5912" />
              </linearGradient>
              <radialGradient id="flameGlow" cx="50%" cy="60%" r="55%">
                <stop offset="0%" stopColor="#FFB830" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#F58216" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#F58216" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Pedestal stand */}
            <ellipse cx="260" cy="390" rx="110" ry="16" fill="url(#standGold)" opacity="0.9" />
            <path d="M236 336 L284 336 L296 388 L224 388 Z" fill="url(#standGold)" />
            <ellipse cx="260" cy="336" rx="198" ry="28" fill="url(#standGold)" />
            <ellipse cx="260" cy="330" rx="188" ry="23" fill="#FFF7F2" opacity="0.96" />

            {/* Lower tier */}
            <path
              d="M84 252 L84 320 C84 338 436 338 436 320 L436 252 Z"
              fill="url(#cakeBodyLower)"
            />
            <ellipse cx="260" cy="252" rx="176" ry="24" fill="#F9D2DC" />

            {/* Gold pearl belt on lower tier */}
            {Array.from({length: 19}, (_, i) => {
              const t = i / 18;
              const px = 96 + t * 328;
              const py = 320 + Math.sin(t * Math.PI) * 14;
              return <circle key={i} cx={px} cy={py} r="6.5" fill="#F3D185" />;
            })}

            {/* Upper tier */}
            <path
              d="M112 184 L112 246 C112 262 408 262 408 246 L408 184 Z"
              fill="url(#cakeBodyUpper)"
            />
            {/* Cream frosting drips on upper tier */}
            <path
              d="M112 184 C112 206 130 206 130 218 C130 228 144 228 144 210 C144 198 164 198 164 220 C164 234 180 234 180 208 C180 198 202 198 202 224 C202 238 218 238 218 212 C218 200 242 200 242 226 C242 238 258 238 258 214 C258 200 282 200 282 224 C282 236 298 236 298 210 C298 198 320 198 320 226 C320 238 336 238 336 212 C336 198 358 198 358 220 C358 232 374 232 374 210 C374 196 392 196 392 214 C392 224 408 218 408 184 Z"
              fill="#FFF6F1"
            />
            <ellipse cx="260" cy="184" rx="148" ry="26" fill="url(#cakeFrostTop)" />

            {/* Decorative gold badge "٢٣" on front of lower tier */}
            <circle cx="260" cy="292" r="24" fill="#FFF7F2" stroke="#F3D185" strokeWidth="3" />
            <text
              x="260"
              y="300"
              textAnchor="middle"
              fill="#9D1D43"
              fontSize="22"
              fontWeight="800"
              fontFamily="Cairo, sans-serif"
            >
              ٢٣
            </text>

            {/* Decorative sprinkles on lower tier */}
            <rect x="130" y="280" width="9" height="4" rx="2" fill="#F3D185" transform="rotate(-18 130 280)" />
            <rect x="172" y="302" width="9" height="4" rx="2" fill="#FFF7F2" transform="rotate(24 172 302)" />
            <rect x="206" y="282" width="8" height="4" rx="2" fill="#F4B4C6" transform="rotate(-30 206 282)" />
            <rect x="310" y="284" width="9" height="4" rx="2" fill="#F3D185" transform="rotate(22 310 284)" />
            <rect x="350" y="304" width="9" height="4" rx="2" fill="#FFF7F2" transform="rotate(-16 350 304)" />
            <rect x="386" y="282" width="9" height="4" rx="2" fill="#F4B4C6" transform="rotate(35 386 282)" />

            {/* 23 Interactive Candles */}
            {CANDLE_POSITIONS.map((c, idx) => {
              const color = CANDLE_COLORS[idx % CANDLE_COLORS.length];
              const isLit = lit[idx];
              const isSmoking = smoke.includes(idx);

              return (
                <g
                  key={idx}
                  role="button"
                  tabIndex={0}
                  aria-label={`شمعة رقم ${idx + 1} ${isLit ? 'منوّرة، اضغطي لإطفائها' : 'مطفية'}`}
                  onClick={() => extinguishOne(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      extinguishOne(idx);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  {/* Generous invisible hitbox for easy phone tapping */}
                  <rect
                    x={c.x - 10}
                    y={c.y - c.h - 24}
                    width="20"
                    height={c.h + 26}
                    fill="transparent"
                  />

                  {/* Candle body */}
                  <rect
                    x={c.x - 3.6}
                    y={c.y - c.h}
                    width="7.2"
                    height={c.h}
                    rx="3"
                    fill={color}
                  />
                  {/* Stripe highlight */}
                  <rect
                    x={c.x - 1.6}
                    y={c.y - c.h + 2}
                    width="1.6"
                    height={c.h - 4}
                    rx="1"
                    fill="#FFFFFF"
                    opacity="0.45"
                  />
                  {/* Wick */}
                  <line
                    x1={c.x}
                    y1={c.y - c.h}
                    x2={c.x}
                    y2={c.y - c.h - 6}
                    stroke="#240B18"
                    strokeWidth="1.4"
                  />

                  {/* Lit flame + warm halo */}
                  {isLit && (
                    <g>
                      <circle cx={c.x} cy={c.y - c.h - 14} r="18" fill="url(#flameGlow)" />
                      <g
                        className="candle-flame"
                        style={{animationDelay: `${(idx % 7) * 0.14}s`}}
                      >
                        <path
                          d={`M${c.x} ${c.y - c.h - 23} C${c.x + 5.5} ${c.y - c.h - 14} ${c.x + 4.8} ${c.y - c.h - 6} ${c.x} ${c.y - c.h - 6} C${c.x - 4.8} ${c.y - c.h - 6} ${c.x - 5.5} ${c.y - c.h - 14} ${c.x} ${c.y - c.h - 23} Z`}
                          fill="#FFB830"
                        />
                        <path
                          d={`M${c.x} ${c.y - c.h - 16} C${c.x + 2.8} ${c.y - c.h - 11} ${c.x + 2.4} ${c.y - c.h - 7} ${c.x} ${c.y - c.h - 7} C${c.x - 2.4} ${c.y - c.h - 7} ${c.x - 2.8} ${c.y - c.h - 11} ${c.x} ${c.y - c.h - 16} Z`}
                          fill="#FFF9CC"
                        />
                      </g>
                    </g>
                  )}

                  {/* Smoke puff after blowing out */}
                  {isSmoking && (
                    <circle
                      cx={c.x}
                      cy={c.y - c.h - 10}
                      r="5"
                      fill="#EAE2E6"
                      className="candle-smoke"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Action buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {remaining > 0 ? (
            <button
              type="button"
              onClick={blowAllCandles}
              disabled={isBlowingAll}
              className="cta-celebrate flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-berry to-coral px-8 py-3 font-sans text-base font-bold text-white transition-transform hover:scale-[1.03] active:scale-[0.98] disabled:opacity-80"
            >
              <span>{isBlowingAll ? 'جاري النفخ…' : 'انفخي الـ ٢٣ شمعة'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={relightAll}
              className="flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-berry/35 bg-white/85 px-8 py-3 font-sans text-base font-bold text-plum transition-all hover:border-berry hover:text-berry active:scale-[0.98]"
            >
              <span>ولّعيهم تاني وتمنّي من جديد</span>
            </button>
          )}
        </div>

        {/* Live Wish Popup for the Most Recently Extinguished Candle */}
        {latestCandle !== null && (
          <div
            key={latestCandle}
            className="pop-in mt-8 w-full max-w-lg rounded-3xl border-2 border-gold/55 bg-[#FFFDF8] px-6 py-5 shadow-[0_14px_34px_-12px_rgba(59,21,40,0.16)]"
          >
            <div className="flex items-center justify-center gap-2 font-sans text-xs font-bold tracking-wider text-berry tabular-nums">
              <SparkleStar size={14} color="#C98A28" />
              <span>أمنية الشمعة رقم {toArabicDigits(latestCandle + 1)}</span>
              <SparkleStar size={14} color="#C98A28" />
            </div>
            <p className="mt-2 font-display text-2xl leading-[1.6] font-bold text-plum sm:text-[1.7rem]">
              {CANDLE_WISHES[latestCandle]}
            </p>
          </div>
        )}

        {/* Secret Grand Wish Reveal when all 23 candles are blown out */}
        {wished && (
          <div className="pop-in mt-6 w-full max-w-lg rounded-3xl border-2 border-berry/30 bg-white/90 px-7 py-6 shadow-[0_16px_38px_-14px_rgba(201,42,87,0.2)]">
            <p className="font-sans text-xs font-bold tracking-wider text-berry">
              مبروك يا قمر · فتحتي كل أمنيات الـ ٢٣
            </p>
            <p className="mt-2 font-display text-2xl leading-relaxed font-bold text-plum sm:text-3xl">
              إن شاء الله سنة ٢٣ تكون أحلى سنة في عمرك… كلها ضحك، ونجاح، وراحة بال، وأمنياتك كلها تتحقق!
            </p>
            <p className="mt-2 font-sans text-sm font-bold text-[#9C6715]">
              كل سنة وإنتي منوّرة الدنيا يا ورور — من جنة
            </p>
          </div>
        )}

        {/* Unlocked Wishes Collection */}
        {unlocked.length > 0 && (
          <div className="mt-10 w-full max-w-4xl">
            <p className="mb-4 font-sans text-xs font-bold tracking-wider text-ink-muted tabular-nums">
              الأمنيات اللي ظهرتلك ({toArabicDigits(unlocked.length)} / ٢٣)
            </p>
            <div className="grid grid-cols-1 gap-3 text-right sm:grid-cols-2 lg:grid-cols-3">
              {unlocked.map((candleIdx) => (
                <div
                  key={candleIdx}
                  className="pop-in flex flex-col gap-1.5 rounded-2xl border border-line bg-[#FFFDF8]/95 p-4 shadow-[0_6px_18px_-8px_rgba(59,21,40,0.12)]"
                >
                  <span className="font-sans text-xs font-bold text-berry tabular-nums">
                    شمعة {toArabicDigits(candleIdx + 1)}
                  </span>
                  <p className="font-display text-lg leading-[1.5] font-bold text-plum">
                    {CANDLE_WISHES[candleIdx]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
