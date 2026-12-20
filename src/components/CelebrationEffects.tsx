import {useCallback, useEffect, useImperativeHandle, useRef, forwardRef} from 'react';

export interface ConfettiHandle {
  burst: (options?: {
    originX?: number;
    originY?: number;
    count?: number;
    spread?: number;
    power?: number;
  }) => void;
  cannons: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  vRot: number;
  tilt: number;
  vTilt: number;
  opacity: number;
  shape: 'rect' | 'circle' | 'ribbon';
  gravity: number;
  drag: number;
  life: number;
  maxLife: number;
}

const CONFETTI_COLORS = [
  '#C92A57',
  '#E6B655',
  '#FFF0C2',
  '#F07D62',
  '#F4B4C6',
  '#63B3ED',
  '#68D391',
  '#FFD166',
  '#9D1D43',
  '#FFFFFF',
];

export const ConfettiCanvas = forwardRef<ConfettiHandle>(function ConfettiCanvas(_props, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }, []);

  useEffect(() => {
    resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [resize]);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    ctx.clearRect(0, 0, width, height);

    const alive: Particle[] = [];
    for (const p of particlesRef.current) {
      p.life += 1;
      p.vy += p.gravity;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;
      p.tilt += p.vTilt;

      const lifeRatio = p.life / p.maxLife;
      const alpha = lifeRatio > 0.72 ? (1 - lifeRatio) / 0.28 : 1;

      if (p.life < p.maxLife && p.y < height + 60) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha * p.opacity);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'ribbon') {
          const scaleY = Math.cos(p.tilt);
          ctx.scale(1, Math.max(0.2, Math.abs(scaleY)));
          ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h * 1.9);
        } else {
          const scaleY = Math.cos(p.tilt);
          ctx.scale(1, Math.max(0.18, Math.abs(scaleY)));
          ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
        }

        ctx.restore();
        alive.push(p);
      }
    }

    particlesRef.current = alive;
    if (alive.length > 0) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, width, height);
      rafRef.current = null;
    }
  }, []);

  const spawn = useCallback(
    (
      originX = 0.5,
      originY = 0.4,
      count = 75,
      spreadDeg = 120,
      power = 15,
      angleDeg = -90,
    ) => {
      const x = window.innerWidth * originX;
      const y = window.innerHeight * originY;
      const baseAngle = (angleDeg * Math.PI) / 180;
      const spreadRad = (spreadDeg * Math.PI) / 180;

      for (let i = 0; i < count; i++) {
        const angle = baseAngle + (Math.random() - 0.5) * spreadRad;
        const speed = power * (0.45 + Math.random() * 0.9);
        const shapeRoll = Math.random();
        const shape: Particle['shape'] =
          shapeRoll < 0.22 ? 'circle' : shapeRoll < 0.55 ? 'ribbon' : 'rect';

        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - Math.random() * 3,
          w: 5 + Math.random() * 7,
          h: 4 + Math.random() * 6,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.28,
          tilt: Math.random() * Math.PI * 2,
          vTilt: 0.08 + Math.random() * 0.14,
          opacity: 0.92 + Math.random() * 0.08,
          shape,
          gravity: 0.22 + Math.random() * 0.16,
          drag: 0.985,
          life: 0,
          maxLife: 110 + Math.floor(Math.random() * 85),
        });
      }

      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(animate);
      }
    },
    [animate],
  );

  useImperativeHandle(ref, () => ({
    burst(options) {
      spawn(
        options?.originX ?? 0.5,
        options?.originY ?? 0.45,
        options?.count ?? 85,
        options?.spread ?? 130,
        options?.power ?? 16,
        -90,
      );
    },
    cannons() {
      spawn(0.08, 0.72, 70, 58, 22, -62);
      spawn(0.92, 0.72, 70, 58, 22, -118);
      setTimeout(() => {
        spawn(0.5, 0.25, 65, 160, 14, 90);
      }, 220);
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70]"
    />
  );
});

const FLAG_COLORS = ['#C92A57', '#E6B655', '#F4B4C6', '#F07D62', '#FFF4DC', '#9D1D43'];

export function FestiveBunting({className = ''}: {className?: string}) {
  const flags = Array.from({length: 14}, (_, i) => i);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 1200 130"
        preserveAspectRatio="none"
        className="bunting-sway block h-16 w-full sm:h-24 lg:h-28"
      >
        <path
          d="M-10,12 Q300,68 600,30 T1210,18"
          fill="none"
          stroke="#D99B38"
          strokeWidth="2.5"
        />
        {flags.map((idx) => {
          const x = 15 + idx * 84;
          const t = (x + 10) / 1220;
          const yCurve =
            t < 0.5
              ? 12 + Math.sin(t * Math.PI * 2) * 32 + 10
              : 30 + Math.sin((t - 0.5) * Math.PI * 2) * -14;
          const color = FLAG_COLORS[idx % FLAG_COLORS.length];
          return (
            <g key={idx}>
              <polygon
                points={`${x},${yCurve - 4} ${x + 64},${yCurve + 2} ${x + 30},${yCurve + 68}`}
                fill={color}
                opacity={0.94}
              />
              <polygon
                points={`${x + 6},${yCurve} ${x + 58},${yCurve + 4} ${x + 30},${yCurve + 58}`}
                fill="none"
                stroke="#FFFDFB"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
              <circle cx={x + 30} cy={yCurve + 68} r="3" fill="#F3D185" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

interface BalloonSpec {
  left: string;
  size: number;
  color: string;
  highlight: string;
  duration: string;
  delay: string;
  opacity: number;
}

const RISING_BALLOONS: BalloonSpec[] = [
  {left: '5%', size: 54, color: '#C92A57', highlight: '#F8A9BE', duration: '15s', delay: '0s', opacity: 0.78},
  {left: '16%', size: 42, color: '#E6B655', highlight: '#FFF3C4', duration: '18s', delay: '4s', opacity: 0.72},
  {left: '28%', size: 48, color: '#F4B4C6', highlight: '#FFFFFF', duration: '21s', delay: '9s', opacity: 0.65},
  {left: '72%', size: 46, color: '#F07D62', highlight: '#FFD6C9', duration: '17s', delay: '2s', opacity: 0.7},
  {left: '84%', size: 58, color: '#D99B38', highlight: '#FFF3C4', duration: '19s', delay: '6s', opacity: 0.76},
  {left: '93%', size: 44, color: '#C92A57', highlight: '#F8A9BE', duration: '16s', delay: '11s', opacity: 0.74},
];

export function FloatingBalloons({mode = 'rise'}: {mode?: 'rise' | 'ambient'}) {
  if (mode === 'ambient') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="balloon-bob absolute top-16 right-[3%] hidden opacity-85 sm:block">
          <BalloonSVG size={68} color="#C92A57" highlight="#F8A9BE" />
        </div>
        <div className="balloon-bob-slow absolute top-32 left-[4%] hidden opacity-85 sm:block">
          <BalloonSVG size={60} color="#E6B655" highlight="#FFF3C4" />
        </div>
        <div className="balloon-bob absolute bottom-16 right-[6%] opacity-65 sm:opacity-80">
          <BalloonSVG size={48} color="#F4B4C6" highlight="#FFFFFF" />
        </div>
        <div className="balloon-bob-slow absolute bottom-28 left-[5%] opacity-65 sm:opacity-80">
          <BalloonSVG size={52} color="#F07D62" highlight="#FFD6C9" />
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {RISING_BALLOONS.map((b, i) => (
        <div
          key={i}
          className="balloon-rise absolute -bottom-24"
          style={{
            left: b.left,
            animationDuration: b.duration,
            animationDelay: b.delay,
            opacity: b.opacity,
          }}
        >
          <BalloonSVG size={b.size} color={b.color} highlight={b.highlight} />
        </div>
      ))}
    </div>
  );
}

function BalloonSVG({
  size,
  color,
  highlight,
}: {
  size: number;
  color: string;
  highlight: string;
}) {
  const id = `b-${color.replace('#', '')}-${size}`;
  return (
    <svg width={size} height={size * 1.95} viewBox="0 0 60 118" fill="none">
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor={highlight} stopOpacity="0.95" />
          <stop offset="55%" stopColor={color} stopOpacity="0.94" />
          <stop offset="100%" stopColor={color} stopOpacity="1" />
        </radialGradient>
      </defs>
      <path
        d="M30 68 C22 82, 38 94, 28 116"
        stroke="#D99B38"
        strokeWidth="1.2"
        strokeOpacity="0.65"
        fill="none"
      />
      <ellipse cx="30" cy="34" rx="26" ry="31" fill={`url(#${id})`} />
      <polygon points="26,64 34,64 30,70" fill={color} />
      <ellipse
        cx="21"
        cy="22"
        rx="5"
        ry="9"
        transform="rotate(-18 21 22)"
        fill="#FFFFFF"
        fillOpacity="0.45"
      />
    </svg>
  );
}

export function SparkleStar({
  size = 18,
  color = '#E6B655',
  className = '',
  delay = '0s',
}: {
  size?: number;
  color?: string;
  className?: string;
  delay?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={`sparkle-twinkle ${className}`}
      style={{animationDelay: delay}}
    >
      <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
    </svg>
  );
}

interface RainPiece {
  left: string;
  size: number;
  color: string;
  duration: string;
  delay: string;
  drift: string;
  kind: 'ribbon' | 'circle' | 'star' | 'heart';
}

const RAIN_PIECES: RainPiece[] = [
  {left: '4%', size: 11, color: '#C92A57', duration: '7.5s', delay: '-1s', drift: '28px', kind: 'ribbon'},
  {left: '10%', size: 12, color: '#63B3ED', duration: '9.2s', delay: '-4s', drift: '-22px', kind: 'star'},
  {left: '17%', size: 9, color: '#FFD166', duration: '6.8s', delay: '-2s', drift: '24px', kind: 'circle'},
  {left: '24%', size: 13, color: '#F48FB1', duration: '8.8s', delay: '-5.5s', drift: '-26px', kind: 'heart'},
  {left: '31%', size: 11, color: '#68D391', duration: '7.9s', delay: '-3.1s', drift: '32px', kind: 'ribbon'},
  {left: '38%', size: 10, color: '#F07D62', duration: '8.2s', delay: '-0.5s', drift: '-20px', kind: 'circle'},
  {left: '46%', size: 12, color: '#E6B655', duration: '9.4s', delay: '-6s', drift: '26px', kind: 'star'},
  {left: '53%', size: 11, color: '#C92A57', duration: '7.1s', delay: '-2.6s', drift: '-30px', kind: 'ribbon'},
  {left: '60%', size: 12, color: '#63B3ED', duration: '8.6s', delay: '-4.8s', drift: '20px', kind: 'heart'},
  {left: '67%', size: 10, color: '#FFD166', duration: '7.4s', delay: '-1.8s', drift: '-24px', kind: 'circle'},
  {left: '74%', size: 13, color: '#68D391', duration: '9.1s', delay: '-3.7s', drift: '28px', kind: 'star'},
  {left: '81%', size: 11, color: '#F48FB1', duration: '7.7s', delay: '-5.2s', drift: '-22px', kind: 'ribbon'},
  {left: '88%', size: 12, color: '#F07D62', duration: '8.4s', delay: '-2.1s', drift: '22px', kind: 'heart'},
  {left: '94%', size: 10, color: '#E6B655', duration: '6.9s', delay: '-0.9s', drift: '-28px', kind: 'circle'},
  {left: '14%', size: 11, color: '#C92A57', duration: '10.2s', delay: '-7.2s', drift: '30px', kind: 'ribbon'},
  {left: '43%', size: 12, color: '#63B3ED', duration: '9.8s', delay: '-6.4s', drift: '-24px', kind: 'star'},
  {left: '71%', size: 11, color: '#FFD166', duration: '10.5s', delay: '-8.1s', drift: '26px', kind: 'ribbon'},
  {left: '85%', size: 10, color: '#68D391', duration: '9.6s', delay: '-4.3s', drift: '-26px', kind: 'circle'},
];

export function ContinuousPartyRain() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[65] overflow-hidden">
      {RAIN_PIECES.map((p, idx) => (
        <span
          key={idx}
          className="confetti-rain-piece"
          style={{
            left: p.left,
            animationDuration: p.duration,
            animationDelay: p.delay,
            ['--drift' as string]: p.drift,
          }}
        >
          {p.kind === 'star' ? (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>
          ) : p.kind === 'heart' ? (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : p.kind === 'ribbon' ? (
            <span
              className="block rounded-[2px]"
              style={{
                width: p.size * 0.45,
                height: p.size * 1.4,
                backgroundColor: p.color,
              }}
            />
          ) : (
            <span
              className="block rounded-full"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
}

// Gentle Web Audio Happy Birthday music-box chime (no external audio files)
export function useBirthdayAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const playMelody = useCallback(
    (enabled: boolean) => {
      if (!enabled || typeof window === 'undefined') return;
      stop();

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
      }
      const ctx = ctxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      // Happy Birthday melody notes (Hz, duration in beats)
      const notes: [number, number][] = [
        [261.63, 0.75], [261.63, 0.25], [293.66, 1.0], [261.63, 1.0], [349.23, 1.0], [329.63, 2.0],
        [261.63, 0.75], [261.63, 0.25], [293.66, 1.0], [261.63, 1.0], [392.0, 1.0], [349.23, 2.0],
        [261.63, 0.75], [261.63, 0.25], [523.25, 1.0], [440.0, 1.0], [349.23, 1.0], [329.63, 1.0], [293.66, 1.5],
        [466.16, 0.75], [466.16, 0.25], [440.0, 1.0], [349.23, 1.0], [392.0, 1.0], [349.23, 2.4],
      ];

      const tempo = 0.34;
      let cursor = ctx.currentTime + 0.08;

      for (const [freq, beats] of notes) {
        const dur = beats * tempo;
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, cursor);

        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, cursor);

        const overGain = ctx.createGain();
        overGain.gain.setValueAtTime(0.03, cursor);

        gain.gain.setValueAtTime(0.0001, cursor);
        gain.gain.exponentialRampToValueAtTime(0.11, cursor + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, cursor + dur * 1.45);

        osc.connect(gain);
        overtone.connect(overGain);
        overGain.connect(gain);
        gain.connect(ctx.destination);

        osc.start(cursor);
        overtone.start(cursor);
        osc.stop(cursor + dur * 1.5);
        overtone.stop(cursor + dur * 1.5);

        cursor += dur;
      }
    },
    [stop],
  );

  const playPop = useCallback((enabled: boolean) => {
    if (!enabled || typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  }, []);

  useEffect(() => () => stop(), [stop]);

  return {playMelody, playPop, stop};
}
