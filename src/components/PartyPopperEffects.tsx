import {useState} from 'react';

interface BurstDotSpec {
  dx: string;
  dy: string;
  color: string;
  size: number;
  delay: string;
  shape: 'circle' | 'star' | 'rect';
}

const LEFT_BURST_DOTS: BurstDotSpec[] = [
  {dx: '32px', dy: '-44px', color: '#63B3ED', size: 13, delay: '0s', shape: 'circle'},
  {dx: '54px', dy: '-30px', color: '#FFD166', size: 16, delay: '0.08s', shape: 'star'},
  {dx: '22px', dy: '-62px', color: '#F48FB1', size: 12, delay: '0.12s', shape: 'rect'},
  {dx: '64px', dy: '-50px', color: '#68D391', size: 13, delay: '0.05s', shape: 'circle'},
  {dx: '42px', dy: '-70px', color: '#C92A57', size: 14, delay: '0.15s', shape: 'star'},
];

const RIGHT_BURST_DOTS: BurstDotSpec[] = [
  {dx: '-34px', dy: '-44px', color: '#63B3ED', size: 14, delay: '0.35s', shape: 'star'},
  {dx: '-54px', dy: '-28px', color: '#68D391', size: 12, delay: '0.42s', shape: 'circle'},
  {dx: '-24px', dy: '-62px', color: '#FFD166', size: 13, delay: '0.38s', shape: 'rect'},
  {dx: '-62px', dy: '-50px', color: '#C92A57', size: 12, delay: '0.48s', shape: 'circle'},
  {dx: '-42px', dy: '-70px', color: '#F07D62', size: 15, delay: '0.4s', shape: 'star'},
];

function DotShape({spec}: {spec: BurstDotSpec}) {
  if (spec.shape === 'star') {
    return (
      <svg
        width={spec.size}
        height={spec.size}
        viewBox="0 0 24 24"
        fill={spec.color}
      >
        <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
      </svg>
    );
  }
  if (spec.shape === 'rect') {
    return (
      <span
        className="block rounded-[2px]"
        style={{
          width: spec.size * 0.55,
          height: spec.size * 1.15,
          backgroundColor: spec.color,
        }}
      />
    );
  }
  return (
    <span
      className="block rounded-full"
      style={{
        width: spec.size,
        height: spec.size,
        backgroundColor: spec.color,
      }}
    />
  );
}

interface AnimatedPopperStickerProps {
  variant: 'buddy' | 'cone';
  className?: string;
  onPop?: () => void;
}

export function AnimatedPopperSticker({
  variant,
  className = '',
  onPop,
}: AnimatedPopperStickerProps) {
  const [kicking, setKicking] = useState(false);
  const isBuddy = variant === 'buddy';
  const dots = isBuddy ? LEFT_BURST_DOTS : RIGHT_BURST_DOTS;

  const triggerKick = () => {
    setKicking(false);
    window.requestAnimationFrame(() => setKicking(true));
    onPop?.();
    window.setTimeout(() => setKicking(false), 540);
  };

  return (
    <div
      className={`select-none ${className}`}
      onClick={onPop ? triggerKick : undefined}
      role={onPop ? 'button' : undefined}
      tabIndex={onPop ? 0 : undefined}
      aria-label={onPop ? 'فرقعة زينة واحتفال' : undefined}
      onKeyDown={
        onPop
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerKick();
              }
            }
          : undefined
      }
    >
      <div
        className={`relative ${
          kicking
            ? 'popper-kick'
            : isBuddy
              ? 'popper-idle-left'
              : 'popper-idle-right'
        }`}
      >
        <img
          src={isBuddy ? '/assets/stickers/popper_buddy.png' : '/assets/stickers/popper_cone.png'}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-contain"
        />
        {/* Looping popping confetti bursts shooting from the cone mouth */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute ${
            isBuddy ? 'top-[42%] right-[22%]' : 'top-[38%] left-[28%]'
          }`}
        >
          {dots.map((d, i) => (
            <span
              key={i}
              className="popper-dot pointer-events-none absolute top-0 left-0"
              style={{
                ['--dx' as string]: d.dx,
                ['--dy' as string]: d.dy,
                animationDelay: d.delay,
              }}
            >
              <DotShape spec={d} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

interface CornerPopperBuddyProps {
  onPop: (originX: number, originY: number) => void;
}

export function CornerPopperBuddy({onPop}: CornerPopperBuddyProps) {
  const [kicking, setKicking] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (rect.left + rect.width * 0.72) / window.innerWidth;
    const oy = (rect.top + rect.height * 0.36) / window.innerHeight;
    setKicking(false);
    window.requestAnimationFrame(() => setKicking(true));
    onPop(ox, oy);
    window.setTimeout(() => setKicking(false), 540);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="اضغطي لفرقعة الزينة"
      title="دوسي عليّ أفرقعلك زينة!"
      className="fixed bottom-3 left-3 z-40 h-20 w-20 cursor-pointer bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry sm:bottom-4 sm:left-4 sm:h-24 sm:w-24"
    >
      <div className={`relative h-full w-full ${kicking ? 'popper-kick' : 'popper-idle-left'}`}>
        <img
          src="/assets/stickers/popper_buddy.png"
          alt="شخصية بتفرقع زينة"
          className="h-full w-full object-contain transition-transform hover:scale-105"
        />
        <div aria-hidden="true" className="pointer-events-none absolute top-[38%] right-[24%]">
          {LEFT_BURST_DOTS.slice(0, 4).map((d, i) => (
            <span
              key={i}
              className="popper-dot pointer-events-none absolute top-0 left-0"
              style={{
                ['--dx' as string]: d.dx,
                ['--dy' as string]: d.dy,
                animationDelay: d.delay,
              }}
            >
              <DotShape spec={d} />
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
