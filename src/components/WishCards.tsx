import {useState} from 'react';
import {WISH_CARDS} from '../data/memories';
import {SparkleStar} from './CelebrationEffects';

interface WishCardsProps {
  onFlip: () => void;
}

export function WishCards({onFlip}: WishCardsProps) {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  const toggleCard = (idx: number) => {
    setFlipped((prev) => {
      const next = !prev[idx];
      if (next) onFlip();
      return {...prev, [idx]: next};
    });
  };

  return (
    <section className="relative overflow-hidden bg-blush-soft px-5 py-20 sm:px-10 sm:py-28">
      <SparkleStar size={20} color="#D99B38" delay="0.3s" className="absolute top-12 left-[8%]" />
      <SparkleStar size={16} color="#C92A57" delay="1.2s" className="absolute bottom-14 right-[8%]" />

      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="font-sans text-xs font-bold tracking-[0.14em] text-berry">
            من قلبي ليكي
          </span>
          <h2 className="mt-2 font-display text-[clamp(2rem,5.5vw,3.3rem)] leading-[1.2] font-bold text-ink">
            أسباب بتخلّيني أحبك
          </h2>
          <p className="mt-2 font-sans text-sm text-ink-muted">
            مختلفة عن الكل… اضغطي على كل كارت
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WISH_CARDS.map((card, idx) => {
            const isFlipped = Boolean(flipped[idx]);
            return (
              <div key={card.number} className="flip-scene h-56 sm:h-60">
                <button
                  type="button"
                  onClick={() => toggleCard(idx)}
                  aria-pressed={isFlipped}
                  aria-label={`كارت ${card.number}: ${isFlipped ? card.message : 'اضغطي لفتحه'}`}
                  className={`flip-card cursor-pointer rounded-3xl text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-berry ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                >
                  {/* Front face */}
                  <div
                    className="flip-face flex flex-col items-center justify-center rounded-3xl border border-gold-light/60 p-6 text-center shadow-[0_14px_34px_-12px_rgba(59,21,40,0.2)]"
                    style={{
                      background: `linear-gradient(145deg, ${card.accent}, #2A101E)`,
                    }}
                  >
                    <span className="font-sans text-sm font-bold tracking-widest text-gold-light tabular-nums">
                      {card.number}
                    </span>
                    <p className="mt-3 font-display text-2xl font-bold text-white">
                      {card.title}
                    </p>
                    <span className="mt-5 font-sans text-xs font-medium text-white/80">
                      اضغطي تفتحي الرسالة
                    </span>
                  </div>

                  {/* Back face */}
                  <div className="flip-face flip-face-back flex flex-col items-center justify-center rounded-3xl border-2 border-gold/45 bg-blush-card p-6 text-center shadow-[0_16px_38px_-14px_rgba(201,42,87,0.2)]">
                    <span
                      className="font-sans text-xs font-bold tabular-nums"
                      style={{color: card.accent}}
                    >
                      {card.number} · {card.title}
                    </span>
                    <p className="mt-3 font-display text-xl leading-[1.6] font-bold text-ink">
                      {card.message}
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
