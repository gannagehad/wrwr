/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useRef, useState} from 'react';
import {BestieMemesSection} from './components/BestieMemesSection';
import {BirthdayCake23} from './components/BirthdayCake23';
import {BirthdayHugSection} from './components/BirthdayHugSection';
import {
  ConfettiCanvas,
  ContinuousPartyRain,
  FestiveBunting,
  FloatingBalloons,
  SparkleStar,
  useBirthdayAudio,
  type ConfettiHandle,
} from './components/CelebrationEffects';
import {DoodleHappyBirthday} from './components/DoodleHappyBirthday';
import {GoldenEraSection} from './components/GoldenEraSection';
import {MemoryScrapbook} from './components/MemoryScrapbook';
import {
  AnimatedPopperSticker,
  CornerPopperBuddy,
} from './components/PartyPopperEffects';
import {WishCards} from './components/WishCards';
import {
  DEFAULT_MEMORIES,
  HERO_FEATURE_PHOTO,
  HUG_FEATURE_PHOTO,
  PARTY_BALLOONS_PHOTO,
  PARTY_CAKE_PHOTO,
  type MemoryItem,
} from './data/memories';

const STORAGE_KEY = 'rawan-23-custom-memories-v1';

export default function App() {
  const confettiRef = useRef<ConfettiHandle | null>(null);
  const {playMelody, playPop} = useBirthdayAudio();

  const [stage, setStage] = useState<'ready' | 'cover' | 'party'>('ready');
  const [exitingReady, setExitingReady] = useState(false);
  const [exitingCover, setExitingCover] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [customMemories, setCustomMemories] = useState<MemoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as MemoryItem[]) : [];
    } catch {
      return [];
    }
  });

  const opened = stage === 'party';
  const allMemories = [...DEFAULT_MEMORIES, ...customMemories];

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const st = window.scrollY || document.documentElement.scrollTop;
      const max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, st / max)) : 0);
      rafId = 0;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [stage]);

  const handleReadyClick = () => {
    if (exitingReady) return;
    setExitingReady(true);
    confettiRef.current?.cannons();
    setTimeout(() => confettiRef.current?.cannons(), 420);
    playMelody(soundOn);
    window.setTimeout(() => {
      setStage('cover');
      setExitingReady(false);
      window.scrollTo({top: 0, behavior: 'auto'});
    }, 620);
  };

  const handleOpenSurprise = () => {
    if (exitingCover) return;
    setExitingCover(true);
    confettiRef.current?.cannons();
    playPop(soundOn);
    window.setTimeout(() => {
      setStage('party');
      setExitingCover(false);
      window.scrollTo({top: 0, behavior: 'auto'});
    }, 680);
  };

  const handleReplayCover = () => {
    setExitingReady(false);
    setExitingCover(false);
    setStage('ready');
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const handleAddPhoto = (item: MemoryItem) => {
    const next = [...customMemories, item];
    setCustomMemories(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage quota fallback — keeps photo live for current session
    }
    confettiRef.current?.burst({originX: 0.5, originY: 0.35, count: 65, power: 14});
    playPop(soundOn);
  };

  const fireCelebration = () => {
    confettiRef.current?.cannons();
    playMelody(soundOn);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <div className="relative min-h-screen bg-blush-bg text-ink">
      {/* Live 60fps Confetti Canvas + Continuous Fluttering Party Rain */}
      <ContinuousPartyRain />
      <ConfettiCanvas ref={confettiRef} />

      {/* Top Scroll Progress Bar (RTL right-to-left) */}
      {opened && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[3px] bg-transparent"
        >
          <div
            className="h-full origin-right bg-gradient-to-l from-berry via-coral to-gold transition-transform duration-150"
            style={{transform: `scaleX(${scrollProgress})`}}
          />
        </div>
      )}

      {/* STAGE 0: ICONIC 'ARE YOU READY?' VINTAGE PHONE INTRO */}
      {stage === 'ready' && (
        <div
          dir="ltr"
          className={`fixed inset-0 z-[60] flex flex-col justify-center overflow-hidden bg-gradient-to-b from-[#FFE6EE] via-[#FDDAE5] to-[#F7CAD9] px-6 sm:px-12 ${
            exitingReady ? 'cover-exit' : ''
          }`}
        >
          {/* Hanging Vintage Burgundy Telephone Handset */}
          <img
            src="/assets/stickers/vintage_phone.png"
            alt=""
            aria-hidden="true"
            className="phone-swing pointer-events-none absolute top-0 left-[4%] h-[42svh] max-h-[420px] w-auto select-none sm:left-[12%] sm:h-[52svh] sm:max-h-[500px] lg:left-[18%]"
          />

          {/* Cute popping party-popper buddy & cone flanking Stage 0 */}
          <AnimatedPopperSticker
            variant="buddy"
            onPop={() => {
              confettiRef.current?.burst({originX: 0.16, originY: 0.72, count: 48, power: 15});
              playPop(soundOn);
            }}
            className="absolute bottom-4 left-3 z-20 h-28 w-28 cursor-pointer sm:bottom-6 sm:left-8 sm:h-40 sm:w-40"
          />
          <AnimatedPopperSticker
            variant="cone"
            onPop={() => {
              confettiRef.current?.burst({originX: 0.84, originY: 0.76, count: 48, power: 15});
              playPop(soundOn);
            }}
            className="absolute right-3 bottom-4 z-20 hidden h-24 w-24 cursor-pointer sm:right-8 sm:bottom-6 sm:block sm:h-32 sm:w-32"
          />

          {/* Bold editorial serif poster typography */}
          <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-end pt-[14svh] text-right sm:items-center sm:pt-0 sm:pl-44 sm:text-left lg:pl-52">
            <h1
              className="font-black leading-[0.92] tracking-[-0.03em] text-[#5B0A14]"
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: 'clamp(3.2rem, 11vw, 6.4rem)',
              }}
            >
              WARWAR,
              <br />
              ARE YOU
              <br />
              READY?
            </h1>

            <p
              dir="rtl"
              className="mt-5 font-sans text-base font-bold text-[#7A2030] sm:text-lg"
            >
              أهلاً بفتاة الميلاد… دوسي وابدئي المفاجأة!
            </p>

            <button
              type="button"
              onClick={handleReadyClick}
              className="cta-celebrate mt-7 flex min-h-[56px] min-w-[190px] items-center justify-center rounded-full bg-[#5B0A14] px-10 py-3.5 font-sans text-lg font-extrabold tracking-[0.14em] text-[#FFE8EF] transition-transform hover:scale-[1.05] hover:bg-[#7A1220] active:scale-[0.96]"
            >
              READY
            </button>

            <p dir="rtl" className="mt-4 font-sans text-xs font-semibold text-[#8A3B4A]">
              شغّلي الصوت الأول علشان الأغنية والزينة
            </p>
          </div>
        </div>
      )}

      {/* STAGE 1: OPENING GIFT COVER CURTAIN */}
      {stage === 'cover' && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#FAF3E8] via-[#F3E7D4] to-[#EBDAC0] text-center text-ink ${
            exitingCover ? 'cover-exit' : ''
          }`}
        >
          <FestiveBunting className="relative z-10 shrink-0" />
          <FloatingBalloons mode="rise" />

          {/* Ambient sparkle stars & Pinterest party stickers */}
          <img
            src="/assets/stickers/disco_ball.png"
            alt=""
            aria-hidden="true"
            className="disco-spin pointer-events-none absolute top-16 left-[5%] h-16 w-16 opacity-90 sm:top-20 sm:left-[8%] sm:h-24 sm:w-24"
          />
          <img
            src="/assets/stickers/pink_heart.png"
            alt=""
            aria-hidden="true"
            className="sticker-float pointer-events-none absolute top-28 right-[4%] h-14 w-14 opacity-95 sm:right-[9%] sm:h-24 sm:w-24"
          />
          <img
            src="/assets/stickers/silver_star.png"
            alt=""
            aria-hidden="true"
            className="sticker-float-alt pointer-events-none absolute bottom-24 left-[4%] h-14 w-14 opacity-95 sm:bottom-28 sm:left-[8%] sm:h-24 sm:w-24"
          />
          <img
            src="/assets/stickers/pink_balloons.png"
            alt=""
            aria-hidden="true"
            className="sticker-sway pointer-events-none absolute right-[2%] bottom-10 hidden h-44 w-auto opacity-90 sm:block lg:h-56"
          />
          {/* Cute popping party-popper buddy & cone shooting confetti around the cover */}
          <AnimatedPopperSticker
            variant="buddy"
            onPop={() => {
              confettiRef.current?.burst({originX: 0.14, originY: 0.72, count: 55, power: 16});
              playPop(soundOn);
            }}
            className="absolute bottom-6 left-2 z-20 h-28 w-28 cursor-pointer sm:bottom-10 sm:left-[5%] sm:h-40 sm:w-40"
          />
          <AnimatedPopperSticker
            variant="cone"
            onPop={() => {
              confettiRef.current?.burst({originX: 0.86, originY: 0.34, count: 55, power: 15});
              playPop(soundOn);
            }}
            className="pointer-events-auto absolute top-24 right-2 z-20 h-20 w-20 cursor-pointer sm:top-44 sm:right-[10%] sm:h-28 sm:w-28"
          />
          <SparkleStar size={24} color="#F3D185" delay="0s" className="absolute top-28 right-[18%]" />
          <SparkleStar size={16} color="#F4B4C6" delay="0.9s" className="absolute top-40 left-[18%]" />
          <SparkleStar size={22} color="#F3D185" delay="1.6s" className="absolute bottom-36 right-[18%]" />
          <SparkleStar size={18} color="#F07D62" delay="0.5s" className="absolute bottom-28 left-[16%]" />

          {/* Ambient warm glow */}
          <div
            aria-hidden="true"
            className="glow-pulse pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-tint/45 blur-[100px] sm:h-[520px] sm:w-[520px]"
          />

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 sm:px-6">
            {/* Doodle patterned HAPPY BIRTHDAY with crown & balloons */}
            <DoodleHappyBirthday className="mb-1 max-w-[330px] sm:max-w-[440px]" />

            {/* ورور's smiling portrait greeting at the opening */}
            <div className="sticker-wiggle mb-3 h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-blush-soft p-1 shadow-[0_14px_32px_rgba(59,21,40,0.22)] sm:h-28 sm:w-28">
              <img
                src="/assets/memories/35cbf248-03d1-4c2d-b328-7cedf73604e9_e82345e5.jpeg"
                alt="ورور"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full object-cover object-[50%_40%]"
              />
            </div>

            <span className="font-sans text-sm font-bold tracking-wide text-berry sm:text-base">
              أهلاً بفتاة الميلاد · ٢٣
            </span>

            <h1 className="mt-1 font-display text-[clamp(2.8rem,9vw,4.8rem)] leading-[1.12] font-bold text-plum">
              ورور
            </h1>

            <p className="mt-2 max-w-md font-sans text-sm font-semibold leading-relaxed text-ink-muted sm:text-base">
              أتمنى تنبسطي معانا في جولتنا الصغيرة اللي هتبدأ
            </p>

            <button
              type="button"
              onClick={handleOpenSurprise}
              className="cta-celebrate mt-6 flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-gradient-to-l from-berry via-[#DE3B68] to-coral px-10 py-3 font-sans text-base font-extrabold text-white transition-transform hover:scale-[1.04] active:scale-[0.98] sm:text-lg"
            >
              <span>افتحي المفاجأة</span>
            </button>
          </div>

          <div className="relative z-10 pb-8 font-sans text-xs font-semibold text-ink-muted">
            شغّلي الصوت علشان تسمعي المفاجأة
          </div>
        </div>
      )}

      {/* MAIN CELEBRATION EXPERIENCE */}
      {opened && (
        <>
          {/* Compact Top Sound Toggle + Replay Cover (lightweight floating icons) */}
          <div className="fixed top-4 left-4 z-40 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !soundOn;
                setSoundOn(next);
                if (next) playPop(true);
              }}
              aria-label={soundOn ? 'كتم الصوت' : 'تشغيل الصوت'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line/80 bg-blush-card/85 text-plum shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-berry hover:text-berry"
            >
              {soundOn ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              )}
            </button>
          </div>

          {/* Single Compact Floating Confetti Button */}
          <button
            type="button"
            onClick={() => {
              confettiRef.current?.cannons();
              playPop(soundOn);
            }}
            aria-label="رمي زينة وكونفيتي"
            className="fixed right-4 bottom-5 z-40 flex min-h-[48px] items-center gap-2 rounded-full border border-gold-light/70 bg-plum px-5 py-2.5 font-sans text-sm font-bold text-gold-light shadow-[0_12px_28px_rgba(59,21,40,0.35)] transition-transform hover:scale-105 active:scale-95"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>
            <span>رمي زينة</span>
          </button>

          {/* Clickable Cute Cartoon Party-Popper Buddy (bottom-left) */}
          <CornerPopperBuddy
            onPop={(ox, oy) => {
              confettiRef.current?.burst({
                originX: ox,
                originY: oy,
                count: 68,
                spread: 95,
                power: 18,
              });
              playPop(soundOn);
            }}
          />

          <main>
            {/* 1. CELEBRATORY HERO */}
            <header className="relative flex min-h-[96svh] flex-col overflow-hidden bg-gradient-to-b from-[#FAF3E8] via-[#F4EBDD] to-[#EFE3CE]">
              {/* Swaying party garland */}
              <FestiveBunting className="relative z-10 shrink-0" />
              <FloatingBalloons mode="ambient" />

              {/* Decorative twinkle stars & animated party stickers */}
              <img
                src="/assets/stickers/disco_ball.png"
                alt=""
                aria-hidden="true"
                className="disco-spin pointer-events-none absolute top-20 left-[3%] hidden h-20 w-20 sm:block lg:h-24 lg:w-24"
              />
              <img
                src="/assets/stickers/pink_balloons.png"
                alt=""
                aria-hidden="true"
                className="sticker-sway pointer-events-none absolute right-[1%] bottom-6 hidden h-44 w-auto opacity-95 lg:block xl:h-56"
              />
              <img
                src="/assets/stickers/pink_heart.png"
                alt=""
                aria-hidden="true"
                className="sticker-float pointer-events-none absolute top-28 right-[4%] h-12 w-12 opacity-90 sm:h-16 sm:w-16"
              />
              <img
                src="/assets/stickers/silver_star.png"
                alt=""
                aria-hidden="true"
                className="sticker-float-alt pointer-events-none absolute bottom-16 left-[3%] h-12 w-12 opacity-90 sm:h-16 sm:w-16"
              />
              <SparkleStar size={20} color="#D99B38" delay="0.1s" className="absolute top-32 right-[12%]" />
              <SparkleStar size={14} color="#C92A57" delay="1.2s" className="absolute top-52 left-[12%]" />

              <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-12 px-6 pt-4 pb-16 sm:px-10 lg:grid-cols-12 lg:gap-10">
                {/* Headline Column */}
                <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-right">
                  <DoodleHappyBirthday className="mb-2 max-w-[340px] sm:max-w-[400px] lg:mx-0" />

                  <div className="flex items-center gap-2 font-sans text-sm font-bold text-berry">
                    <span>٢٣ سنة</span>
                    <span aria-hidden="true">·</span>
                    <span>عيد ميلاد سعيد</span>
                    <span aria-hidden="true">·</span>
                    <span>من جنة</span>
                  </div>

                  <h1 className="mt-4 font-display text-[clamp(3.2rem,10vw,5.8rem)] leading-[1.08] font-bold text-berry-shimmer">
                    ورور
                  </h1>

                  <p className="mt-4 max-w-lg font-display text-[clamp(1.65rem,4.5vw,2.4rem)] leading-[1.45] font-bold text-plum">
                    كل سنة وإنتي طيبة يا ورور
                  </p>

                  <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-ink-muted sm:text-base">
                    ألبوم صورنا، وتورتة ٢٣ شمعة بكل شمعة فيها أمنية ليكي.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                    <button
                      type="button"
                      onClick={() => scrollToSection('cake-section')}
                      className="cta-celebrate flex min-h-[50px] items-center justify-center rounded-full bg-gradient-to-l from-berry to-coral px-7 py-3 font-sans text-sm font-bold text-white transition-transform hover:scale-[1.03] sm:text-base"
                    >
                      انفخي الـ ٢٣ شمعة
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('memories-section')}
                      className="flex min-h-[50px] items-center justify-center rounded-full border-2 border-berry/25 bg-blush-card px-7 py-3 font-sans text-sm font-bold text-plum transition-colors hover:border-berry hover:text-berry sm:text-base"
                    >
                      شوفي ألبومنا
                    </button>
                  </div>
                </div>

                {/* Iconic Hero Photo Collage (Pyramids + Fairy-Lights Hug + Balloons) */}
                <div className="relative mx-auto w-full max-w-[460px] lg:col-span-6 lg:max-w-[520px]">
                  <div className="relative mx-auto aspect-[4/5] w-full">
                    {/* Back left tilted photo: Balloons & Roses */}
                    <div
                      style={{['--tilt' as string]: '-6deg'}}
                      className="polaroid-card absolute top-4 -left-2 z-0 w-[44%] rounded-[4px] p-2 pb-5 sm:-left-6"
                    >
                      <img
                        src={PARTY_BALLOONS_PHOTO}
                        alt="بلالين وورد عيد الميلاد"
                        referrerPolicy="no-referrer"
                        className="aspect-[3/4] w-full rounded-[2px] object-cover"
                      />
                    </div>

                    {/* Centerpiece Hero Photo: Rawan at Pyramids at Night */}
                    <div
                      style={{['--tilt' as string]: '2deg'}}
                      className="polaroid-card relative z-10 mx-auto w-[72%] rounded-[6px] p-3 pb-7 sm:p-3.5 sm:pb-8"
                    >
                      <span
                        aria-hidden="true"
                        className="washi-tape absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-[2px]"
                      />
                      <img
                        src={HERO_FEATURE_PHOTO}
                        alt="ورور"
                        referrerPolicy="no-referrer"
                        className="aspect-[3/4] w-full rounded-[3px] object-cover object-top"
                      />
                      <p dir="ltr" className="mt-3 text-center font-display text-lg font-semibold text-plum sm:text-xl">
                        Happy 23rd, Warwar
                      </p>
                    </div>

                    {/* Front right tilted photo: Blue Dresses Fairy-Lights Hug */}
                    <div
                      style={{['--tilt' as string]: '6deg'}}
                      className="polaroid-card absolute -right-1 bottom-2 z-20 w-[45%] rounded-[4px] p-2 pb-5 sm:-right-4"
                    >
                      <span
                        aria-hidden="true"
                        className="washi-tape absolute -top-2.5 left-1/2 z-20 h-5 w-16 -translate-x-1/2 rotate-3 rounded-[2px]"
                      />
                      <img
                        src={HUG_FEATURE_PHOTO}
                        alt="ورور وجنة بالفساتين الزرقاء تحت النور"
                        referrerPolicy="no-referrer"
                        className="aspect-[3/4] w-full rounded-[2px] object-cover object-top"
                      />
                    </div>

                    {/* Floating sticker accents on hero collage */}
                    <img
                      src="/assets/stickers/pink_bow.png"
                      alt=""
                      aria-hidden="true"
                      className="sticker-bloom pointer-events-none absolute -top-5 right-[16%] z-30 h-14 w-auto sm:h-20"
                    />
                    <img
                      src="/assets/stickers/pink_tulips.png"
                      alt=""
                      aria-hidden="true"
                      className="sticker-sway pointer-events-none absolute -right-3 -bottom-8 z-30 h-20 w-auto sm:-right-10 sm:h-28"
                    />
                    {/* Popping party-popper buddy & cone flanking the hero photo collage */}
                    <AnimatedPopperSticker
                      variant="buddy"
                      onPop={() => {
                        confettiRef.current?.burst({originX: 0.25, originY: 0.45, count: 55, power: 16});
                        playPop(soundOn);
                      }}
                      className="absolute -bottom-8 -left-4 z-30 h-24 w-24 cursor-pointer sm:-left-14 sm:h-32 sm:w-32"
                    />
                    <AnimatedPopperSticker
                      variant="cone"
                      onPop={() => {
                        confettiRef.current?.burst({originX: 0.82, originY: 0.4, count: 50, power: 15});
                        playPop(soundOn);
                      }}
                      className="absolute top-[36%] -right-4 z-30 h-20 w-20 cursor-pointer sm:-right-14 sm:h-28 sm:w-28"
                    />
                  </div>
                </div>
              </div>
            </header>

            {/* 3. GOLDEN ERA BABY PHOTOS */}
            <GoldenEraSection onPhotoClick={() => playPop(soundOn)} />

            {/* 4. SHOWSTOPPER INTERACTIVE 23-CANDLE BIRTHDAY CAKE */}
            <BirthdayCake23
              onCelebrate={fireCelebration}
              onCandlePop={() => {
                playPop(soundOn);
                confettiRef.current?.burst({originX: 0.5, originY: 0.45, count: 18, power: 10});
              }}
            />

            {/* 4. INTERACTIVE POLAROID SCRAPBOOK (ALL 17 REAL PHOTOS!) */}
            <MemoryScrapbook
              memories={allMemories}
              onAddPhoto={handleAddPhoto}
              onCardClick={() => playPop(soundOn)}
            />

            {/* 6. 6 FLIP SURPRISE CARDS */}
            <WishCards
              onFlip={() => {
                playPop(soundOn);
                confettiRef.current?.burst({originX: 0.5, originY: 0.5, count: 24, power: 11});
              }}
            />

            {/* 7. CUTE STICKERS SECTION */}
            <BestieMemesSection
              onLoveBurst={() => {
                playPop(soundOn);
                confettiRef.current?.burst({originX: 0.5, originY: 0.65, count: 40, power: 13});
              }}
            />

            {/* 8. ALWAYS-HERE BIRTHDAY HUG CORNER */}
            <BirthdayHugSection
              onHugBurst={() => {
                playPop(soundOn);
                confettiRef.current?.burst({originX: 0.5, originY: 0.55, count: 48, power: 14});
              }}
            />

            {/* 9. GRAND FINALE LETTER & CAKE VIGNETTE */}
            <footer className="relative overflow-hidden bg-gradient-to-b from-[#F4EBDD] via-[#EDE0CC] to-[#E6D4B8] px-5 py-24 text-center text-ink sm:px-10 sm:py-32">
              <FestiveBunting className="absolute top-0 inset-x-0 opacity-95" />
              <img
                src="/assets/stickers/disco_ball.png"
                alt=""
                aria-hidden="true"
                className="disco-spin pointer-events-none absolute top-24 left-[5%] h-16 w-16 sm:h-24 sm:w-24"
              />
              <img
                src="/assets/stickers/pink_heart.png"
                alt=""
                aria-hidden="true"
                className="sticker-float pointer-events-none absolute top-32 right-[5%] h-14 w-14 sm:h-20 sm:w-20"
              />
              <img
                src="/assets/stickers/pink_tulips.png"
                alt=""
                aria-hidden="true"
                className="sticker-sway pointer-events-none absolute bottom-10 right-[4%] hidden h-36 w-auto sm:block"
              />
              <img
                src="/assets/stickers/silver_star.png"
                alt=""
                aria-hidden="true"
                className="sticker-float-alt pointer-events-none absolute bottom-20 left-[6%] h-14 w-14 sm:h-20 sm:w-20"
              />
              <AnimatedPopperSticker
                variant="buddy"
                onPop={() => {
                  confettiRef.current?.burst({originX: 0.14, originY: 0.72, count: 65, power: 17});
                  playPop(soundOn);
                }}
                className="absolute bottom-6 left-2 z-20 hidden h-28 w-28 cursor-pointer sm:left-[10%] sm:block sm:h-36 sm:w-36"
              />
              <AnimatedPopperSticker
                variant="cone"
                onPop={() => {
                  confettiRef.current?.burst({originX: 0.86, originY: 0.68, count: 65, power: 17});
                  playPop(soundOn);
                }}
                className="absolute right-2 bottom-10 z-20 hidden h-24 w-24 cursor-pointer sm:right-[10%] sm:block sm:h-32 sm:w-32"
              />
              <SparkleStar size={22} color="#C98A28" delay="0.2s" className="absolute top-32 right-[16%]" />
              <SparkleStar size={16} color="#C92A57" delay="1.0s" className="absolute bottom-28 left-[16%]" />

              <div className="relative mx-auto flex max-w-2xl flex-col items-center">
                <div className="mb-8 h-36 w-36 overflow-hidden rounded-full border-4 border-white shadow-[0_18px_42px_rgba(59,21,40,0.2)] sm:h-44 sm:w-44">
                  <img
                    src={PARTY_CAKE_PHOTO}
                    alt="تورتة عيد ميلاد ورور"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <span className="font-sans text-xs font-bold tracking-[0.16em] text-berry">
                  كلمة أخيرة ليكي
                </span>

                <h2 className="mt-3 font-display text-[clamp(2rem,6vw,3.3rem)] leading-[1.35] font-bold text-berry-shimmer">
                  كل سنة وإنتي أحلى ورور
                </h2>

                <p className="mt-6 font-display text-xl leading-[1.85] text-plum sm:text-2xl">
                  يا رب السنة الـ ٢٣ تكون سنة خير عليكي، وكل أيامك الجاية ضحك وفرح ونجاح، وتفضلي دايماً
                  أقرب وأغلى صاحبة ليا، وكل سنة وإحنا بنتصور سوا وبنهزر ومكملين مع بعض العمر كله!
                </p>

                <span aria-hidden="true" className="my-8 h-px w-16 bg-berry/35" />

                <p className="font-display text-4xl font-bold text-plum sm:text-5xl">
                  بحبك أوي… جنة
                </p>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={fireCelebration}
                    className="cta-celebrate flex min-h-[50px] items-center justify-center rounded-full bg-gradient-to-l from-berry to-coral px-8 py-3 font-sans text-sm font-bold text-white transition-transform hover:scale-105 sm:text-base"
                  >
                    احتفلي وارمي زينة تاني
                  </button>
                  <button
                    type="button"
                    onClick={handleReplayCover}
                    className="flex min-h-[50px] items-center justify-center rounded-full border-2 border-berry/30 bg-white/75 px-7 py-3 font-sans text-sm font-bold text-plum transition-colors hover:border-berry hover:text-berry sm:text-base"
                  >
                    عيدي المفاجأة من الأول
                  </button>
                </div>
              </div>
            </footer>
          </main>
        </>
      )}
    </div>
  );
}
