import {useState} from 'react';
import {SparkleStar} from './CelebrationEffects';

interface BirthdayHugSectionProps {
  onHugBurst: () => void;
}

interface MoodOption {
  id: string;
  label: string;
  messageText: string;
  comfortReply: string;
}

const MOOD_OPTIONS: MoodOption[] = [
  {
    id: 'need-hug',
    label: 'محتاجة حضن',
    messageText: 'يا جنة… محتاجة حضن دلوقتي',
    comfortReply: 'أكبر حضن في الدنيا ليكي دلوقتي، وأنا موجودة ليكي في أي وقت.',
  },
  {
    id: 'upset',
    label: 'مضايقة شوية',
    messageText: 'يا جنة… أنا مضايقة شوية ومحتاجة أتكلم معاكي',
    comfortReply: 'ولا يهمك خالص، خدي نفس عميق وابعتيلي… أنا سمعاكي دايماً.',
  },
  {
    id: 'sad',
    label: 'زعلانة',
    messageText: 'يا جنة… أنا زعلانة أوي ومحتاجاكي جنبي',
    comfortReply: 'هتعدّي وهتبقي كويسة، ومش لوحدك أبداً… كلميني دلوقتي فوراً.',
  },
];

const GANNA_EMAIL = 'gannagehad8@gmail.com';
const HUG_COUNT_KEY = 'warwar-hug-count-v1';

function FloatingHeart({color, size}: {color: string; size: number}) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export function BirthdayHugSection({onHugBurst}: BirthdayHugSectionProps) {
  const [selectedMood, setSelectedMood] = useState<string>(MOOD_OPTIONS[0].id);
  const [note, setNote] = useState('');
  const [hugOpen, setHugOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hearts, setHearts] = useState<{id: number; right: string; color: string}[]>([]);
  const [hugCount, setHugCount] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(HUG_COUNT_KEY) || '0');
    } catch {
      return 0;
    }
  });

  const mood = MOOD_OPTIONS.find((m) => m.id === selectedMood) ?? MOOD_OPTIONS[0];
  const fullMessage = note.trim()
    ? `${mood.messageText}\n\n«${note.trim()}»`
    : mood.messageText;

  const mailtoHref = `mailto:${GANNA_EMAIL}?subject=${encodeURIComponent(
    `ورور محتاجاكي — ${mood.label}`,
  )}&body=${encodeURIComponent(fullMessage)}`;

  const whatsappHref = `https://api.whatsapp.com/send?text=${encodeURIComponent(fullMessage)}`;

  const triggerHug = () => {
    setHugOpen(true);
    onHugBurst();
    const nextCount = hugCount + 1;
    setHugCount(nextCount);
    try {
      localStorage.setItem(HUG_COUNT_KEY, String(nextCount));
    } catch {
      // Ignore storage quota errors
    }

    const batch = Array.from({length: 7}, (_, i) => ({
      id: Date.now() + i + Math.random(),
      right: `${14 + Math.random() * 72}%`,
      color: ['#C92A57', '#F48FB1', '#E6B655', '#F07D62', '#63B3ED'][i % 5],
    }));
    setHearts((prev) => [...prev, ...batch]);
    window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !batch.some((b) => b.id === h.id)));
    }, 2650);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="hug-section"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF3E8] via-[#F6EBDC] to-[#EFE2CE] px-5 py-20 sm:px-10 sm:py-28"
    >
      <SparkleStar size={20} color="#D99B38" delay="0.2s" className="absolute top-14 right-[10%]" />
      <SparkleStar size={16} color="#C92A57" delay="1.1s" className="absolute bottom-16 left-[10%]" />
      <img
        src="/assets/stickers/pink_heart.png"
        alt=""
        aria-hidden="true"
        className="sticker-float pointer-events-none absolute top-20 left-[4%] hidden h-16 w-16 opacity-90 sm:block"
      />
      <img
        src="/assets/stickers/pink_bow.png"
        alt=""
        aria-hidden="true"
        className="sticker-bloom pointer-events-none absolute right-[5%] bottom-16 hidden h-16 w-auto opacity-90 sm:block"
      />

      {/* Rising virtual hug hearts */}
      {hearts.map((h) => (
        <div
          key={h.id}
          style={{right: h.right}}
          className="heart-float pointer-events-none fixed bottom-24 z-50"
        >
          <FloatingHeart color={h.color} size={28} />
        </div>
      ))}

      <div className="mx-auto max-w-2xl">
        <div className="rounded-[28px] border-2 border-gold/45 bg-[#FFFDF9] px-6 py-10 text-center shadow-[0_22px_54px_-18px_rgba(59,21,40,0.18)] sm:px-10 sm:py-12">
          {/* Stick-figure hug drawing sent by the user */}
          <button
            type="button"
            onClick={triggerHug}
            aria-label="اضغطي هنا علشان تاخدي حضن"
            className="sticker-wiggle group mx-auto block cursor-pointer bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-berry"
          >
            <img
              src="/assets/stickers/birthday_hug.png"
              alt="here's a birthday hug just for you"
              className="mx-auto h-52 w-auto transition-transform duration-300 group-hover:scale-105 group-active:scale-95 sm:h-64"
            />
          </button>

          <p className="mx-auto mt-6 max-w-md font-display text-2xl leading-[1.6] font-bold text-plum sm:text-3xl">
            حضني موجود ليكي دايماً… كل ما تحسي إنك محتاجة حضن اضغطي هنا
          </p>

          <button
            type="button"
            onClick={triggerHug}
            className="cta-celebrate mx-auto mt-6 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-berry via-[#DE3B68] to-coral px-9 py-3 font-sans text-base font-bold text-white transition-transform hover:scale-105 active:scale-95"
          >
            <FloatingHeart color="#FFFFFF" size={18} />
            <span>اضغطي هنا</span>
          </button>

          {/* Revealed after pressing the hug button */}
          {hugOpen && (
            <div className="pop-in mt-8 rounded-2xl border border-rose-tint bg-[#FAF3E8]/90 px-5 py-6 text-center">
              <p className="font-display text-xl leading-[1.6] font-bold text-plum">
                {mood.comfortReply}
              </p>

              {/* Mood options */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {MOOD_OPTIONS.map((opt) => {
                  const active = opt.id === selectedMood;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedMood(opt.id)}
                      className={`min-h-[40px] rounded-full px-4 py-1.5 font-sans text-sm font-bold transition-all ${
                        active
                          ? 'bg-berry text-white shadow-sm'
                          : 'border border-line bg-white text-ink-muted hover:border-berry/50 hover:text-berry'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Optional short note */}
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                maxLength={240}
                placeholder="لو حابة تكتبيلي كلمة زيادة…"
                className="mt-4 w-full resize-none rounded-xl border border-line bg-white px-4 py-3 text-right font-sans text-sm text-ink placeholder:text-ink-muted/70 focus:border-berry focus:outline-none"
              />

              {/* Direct real-world send actions to Ganna */}
              <p className="mt-4 font-sans text-xs font-semibold text-ink-muted">
                علشان يوصّلني إشعارك فوراً على موبايلي:
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1F9E5A] px-6 py-2.5 font-sans text-sm font-bold text-white transition-transform hover:scale-105"
                >
                  <span>ابعتيلي واتساب</span>
                </a>
                <a
                  href={mailtoHref}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-plum px-6 py-2.5 font-sans text-sm font-bold text-gold-light transition-transform hover:scale-105"
                >
                  <span>ابعتيلي إيميل</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex min-h-[44px] items-center justify-center rounded-full border border-line bg-white px-5 py-2.5 font-sans text-sm font-bold text-ink-muted transition-colors hover:border-berry hover:text-berry"
                >
                  {copied ? 'اتنسخت الرسالة' : 'انسخي الرسالة'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
