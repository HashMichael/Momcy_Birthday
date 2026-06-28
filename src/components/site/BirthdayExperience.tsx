import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  Heart,
  Sparkles,
  Quote,
  ArrowUp,
  Share2,
  Sun,
  Moon,
  Music,
  VolumeX,
  Crown,
  Gift,
  Cake,
  Mail,
  Star,
} from "lucide-react";

import portrait from "@/assets/Momcy.png";
import ports from "@/assets/Momcy.png";
import gCake from "@/assets/Momcy1.png";
import gRoses from "@/assets/Momcy3.png";
import gBalloons from "@/assets/Momcy5.png";
import gLetter from "@/assets/Momcy6.png";
import gHands from "@/assets/Momcy7.png";
import gCandle from "@/assets/Momcy9.png";

/* ---------------- Custom cursor ---------------- */
function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let rx = 0, ry = 0, x = 0, y = 0;
    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY; };
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate(${x - 4}px, ${y - 4}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    loop();
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-2 w-2 rounded-full bg-gradient-to-br from-amber-300 to-yellow-600 md:block" />
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-9 w-9 rounded-full border border-amber-400/60 mix-blend-difference md:block" />
    </>
  );
}

/* ---------------- Floating petals ---------------- */
function Petals() {
  const reduce = useReducedMotion();
  const petals = useMemo(() => Array.from({ length: 14 }, (_, i) => i), []);
  if (reduce) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((i) => {
        const left = (i * 73) % 100;
        const delay = (i % 7) * 0.8;
        const dur = 9 + (i % 5);
        const size = 10 + ((i * 3) % 14);
        return (
          <motion.div
            key={i}
            initial={{ y: -40, opacity: 0, rotate: 0 }}
            animate={{ y: "110vh", opacity: [0, 1, 1, 0], rotate: 360 }}
            transition={{ duration: dur, delay, repeat: Infinity, ease: "linear" }}
            style={{ left: `${left}%`, width: size, height: size }}
            className="absolute rounded-full bg-gradient-to-br from-amber-200/70 via-yellow-400/60 to-rose-300/40 blur-[1px]"
          />
        );
      })}
    </div>
  );
}

/* ---------------- Section heading ---------------- */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-3 text-sm uppercase tracking-[0.4em] text-gold">
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-amber-500/60" />
      <span>{children}</span>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-amber-500/60" />
    </div>
  );
}

/* ---------------- HERO ---------------- */
function Hero({ onScroll }: { onScroll: () => void }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-luxury">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={ports}
          alt="A regal portrait honoring Big Mummy"
          className="h-full w-full object-cover opacity-50"
          width={1024}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-purple-950/60 to-background" />
      </motion.div>

      <Petals />

      <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="mb-6 flex justify-center"
        >
          <Crown className="h-10 w-10 text-amber-300" strokeWidth={1.2} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-script text-3xl text-amber-200 sm:text-5xl"
        >
          Happy Birthday,
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-2 text-6xl font-semibold leading-none tracking-tight text-gradient-gold sm:text-8xl md:text-9xl"
        >
          Momcy
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mx-auto mt-8 max-w-xl text-base font-light leading-relaxed text-amber-50/80 sm:text-lg"
        >
          A woman of grace, a heart of gold, a love that raised me into the
          man I am today. This is for you — every word, every pixel, every petal.
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          onClick={onScroll}
          className="group mt-12 inline-flex items-center gap-3 rounded-full border border-amber-300/40 bg-white/5 px-8 py-4 text-sm uppercase tracking-[0.3em] text-amber-100 backdrop-blur transition hover:bg-amber-300/15"
        >
          <Sparkles className="h-4 w-4" />
          Begin the journey
        </motion.button>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-amber-200/60"
      >
        <div className="h-10 w-px bg-gradient-to-b from-amber-200/0 via-amber-200/60 to-transparent" />
      </motion.div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
        >
          <SectionLabel>Who She Is</SectionLabel>
          <h2 className="mt-6 text-center text-4xl font-medium leading-tight text-foreground sm:text-6xl">
            More than Family — <span className="italic text-gradient-gold">by choice, by love.</span>
          </h2>
        </motion.div>

        <div className="mt-20 grid items-center gap-16 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-amber-400/20 via-purple-500/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-amber-300/20 shadow-2xl">
              <img src={portrait} alt="Big Mummy portrait" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 rounded-2xl border border-amber-300/30 bg-card/90 px-6 py-4 shadow-xl backdrop-blur">
              <p className="font-script text-2xl text-gradient-gold">Forever grateful</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15 }}
            className="space-y-6 text-lg leading-relaxed text-muted-foreground"
          >
            <p>
              <span className="font-script text-3xl text-gradient-gold">Momcy</span> — the name
              alone carries a kingdom of warmth. She didn't have to love me, didn't have to
              feed me, didn't have to fight for me. But she did. Every single day.
            </p>
            <p>
              She treated me like her own son when the world had nothing soft left to give.
              She believed in me before I knew how to believe in myself. Her encouragement walked
              ahead of me into rooms I hadn't even entered yet.
            </p>
            <p>
              This page is a small offering for a love that has no measure — a quiet
              thank you, wrapped in gold, on the day the world is lucky enough to celebrate her.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- JOURNEY TIMELINE ---------------- */
const TIMELINE = [
  { year: "The Beginning", title: "An Open Door", text: "When I had just finish school and had nowhere to go, she opened her home and made it mine." },
  { year: "The Hard Years", title: "Courage that worth Millions", text: "Through the hard times at shop, she makes me feel comfortable and help me stay strong." },
  { year: "The Turning Point", title: "Trust Louder Than Mine", text: "She entrusted me with the J28 even when others questioned my ability. Her unwavering belief in me became one of my greatest sources of strength." },
  { year: "Today", title: "A Son, Forever Grateful", text: "Everything good in me carries her fingerprints. Every step forward is also for her." },
];

function Journey() {
  return (
    <section className="relative bg-gradient-to-b from-background via-muted/40 to-background px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <SectionLabel>Our Journey</SectionLabel>
          <h2 className="mt-6 text-4xl font-medium sm:text-6xl">Chapters of a love story</h2>
        </div>

        <div className="relative mt-20">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-amber-400/40 to-transparent md:block" />
          <div className="space-y-16">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: i * 0.05 }}
                className={`relative md:grid md:grid-cols-2 md:gap-12 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className={`md:text-right ${i % 2 === 1 ? "md:text-left" : ""}`}>
                  <p className="font-script text-2xl text-gradient-gold">{item.year}</p>
                  <h3 className="mt-2 text-2xl font-medium text-foreground sm:text-3xl">{item.title}</h3>
                </div>
                <div className="relative mt-3 md:mt-0">
                  <div className="absolute left-1/2 top-3 hidden h-3 w-3 -translate-x-[calc(50%+0px)] rounded-full bg-amber-400 shadow-[0_0_20px_oklch(0.78_0.15_75)] md:block"
                       style={{ left: i % 2 === 1 ? "auto" : "-1.625rem", right: i % 2 === 1 ? "-1.625rem" : "auto", transform: "none" }} />
                  <p className="text-lg leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- APPRECIATION QUOTES ---------------- */
const QUOTES = [
  { t: "You are the proof that love doesn't always share a last name.", icon: Heart },
  { t: "Every prayer you whispered for me, life answered back.", icon: Star },
  { t: "If I become half the soul you are, I will have lived well.", icon: Crown },
];

function Appreciation() {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <SectionLabel>Words From My Heart</SectionLabel>
          <h2 className="mt-6 text-4xl font-medium sm:text-6xl">Things I want her to hear, always</h2>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {QUOTES.map(({ t, icon: Icon }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-amber-300/20 bg-card p-8 shadow-lg transition-shadow hover:shadow-2xl"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-amber-300/20 to-transparent blur-2xl transition group-hover:scale-150" />
              <Quote className="h-8 w-8 text-amber-400/70" />
              <p className="mt-6 text-xl font-light italic leading-relaxed text-foreground">"{t}"</p>
              <div className="mt-8 flex items-center gap-2 text-gold">
                <Icon className="h-4 w-4" />
                <span className="text-xs uppercase tracking-[0.3em]">With love</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- GALLERY ---------------- */
const GALLERY = [
  { src: gCake, alt: "Birthday cake with gold leaf" },
  { src: gRoses, alt: "Cream and purple roses" },
  { src: gBalloons, alt: "Gold balloons against a purple sky" },
  { src: gLetter, alt: "Handwritten letter and roses" },
  { src: gHands, alt: "Hands holding tea cups" },
  { src: gCandle, alt: "A glowing birthday candle" },
];

function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="relative bg-gradient-to-b from-background via-muted/30 to-background px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <SectionLabel>A Moodboard For Her</SectionLabel>
          <h2 className="mt-6 text-4xl font-medium sm:text-6xl">Soft moments, gold light</h2>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {GALLERY.map((img, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setActive(i)}
              className={`group relative overflow-hidden rounded-2xl border border-amber-300/20 shadow-lg ${
                i === 0 || i === 4 ? "row-span-2 aspect-[3/4]" : "aspect-square"
              }`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-6 backdrop-blur"
          >
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              src={GALLERY[active].src}
              alt={GALLERY[active].alt}
              className="max-h-[88vh] max-w-[92vw] rounded-2xl border border-amber-300/30 shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- LETTER ---------------- */
function Letter() {
  return (
    <section className="relative overflow-hidden bg-gradient-luxury px-6 py-32 text-amber-50">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-rose-400/20 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="relative mx-auto max-w-3xl"
      >
        <div className="text-center">
          <Mail className="mx-auto h-8 w-8 text-amber-300" />
          <p className="mt-4 text-sm uppercase tracking-[0.4em] text-amber-300/80">An open letter</p>
        </div>

        <div className="mt-10 rounded-[2rem] border border-amber-300/30 bg-amber-50/95 p-10 text-foreground shadow-2xl md:p-14">
          <p className="font-script text-4xl text-gradient-gold">Dear Momcy,</p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed">
            <p>
              There are no words polished enough for what you are to me — and yet, here I am,
              trying. Because silence would be a debt I refuse to owe a love like yours.
            </p>
            <p>
              You took a boy the world wasn't being kind to and you called him son. You encourage and make me feel comfortable during the hard times. You believed in me when belief was the only currency we had.
              You prayed me into a future I couldn't yet see.
            </p>
            <p>
              Today the world celebrates your birthday, but I have been celebrating you in
              quiet every single day. Thank you for the warm meals, the harder lessons, the
              laughter that fixed broken evenings, and the love that never once asked for proof.
            </p>
            <p>
              I pray your years are long, your joys loud, your tears few, and your heart
              forever as soft as the one that made me whole.
            </p>
            <p className="font-script text-3xl text-gradient-gold">
              Happy Birthday, Momcy. I love you — endlessly.
            </p>
            <p className="text-right text-sm uppercase tracking-[0.3em] text-muted-foreground">— Your son</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- COUNTDOWN / CELEBRATION ---------------- */
function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function Celebration() {
  const now = useNow();
  const time = now
    ? now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "--:--:--";
  const date = now ? now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "";

  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-4xl text-center">
        <SectionLabel>Today We Celebrate</SectionLabel>
        <h2 className="mt-6 text-4xl font-medium sm:text-6xl">It's your day, My Queen.</h2>
        <p className="mt-4 text-muted-foreground">{date}</p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-12 inline-flex items-center gap-4 rounded-full border border-amber-300/30 bg-card px-10 py-6 shadow-xl"
        >
          <Cake className="h-7 w-7 text-amber-500" />
          <span className="font-display text-3xl tabular-nums tracking-wider sm:text-5xl">{time}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-16 max-w-2xl rounded-3xl border border-amber-300/30 bg-gradient-luxury p-10 text-amber-50 shadow-2xl"
        >
          <Gift className="mx-auto h-10 w-10 text-amber-300 animate-flicker" />
          <p className="mt-6 font-script text-4xl text-gradient-gold">Happy Birthday</p>
          <p className="mt-2 text-2xl">May this year crown you in joy.</p>
          <p className="mt-6 text-amber-100/80">
            Long life, deep peace, loud laughter, and a love that keeps finding you in every
            corner of every day.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="border-t border-amber-300/20 px-6 py-12 text-center text-sm text-muted-foreground">
      <p className="font-script text-2xl text-gradient-gold">With every beat of my heart,</p>
      <p className="mt-2">A tribute built with love — for Momcy.</p>
      <p className="mt-6 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.3em]">
        <Heart className="h-3 w-3 fill-current text-rose-500" /> Forever your son
      </p>
    </footer>
  );
}

/* ---------------- UTILITY BAR ---------------- */
function UtilityBar() {
  const [dark, setDark] = useState(false);
  const [muted, setMuted] = useState(true);
  const [show, setShow] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMusic = () => {
    const a = audioRef.current;
    if (!a) return;
    if (muted) { a.volume = 0.35; a.play().catch(() => {}); }
    else a.pause();
    setMuted(!muted);
  };

  const share = async () => {
    const data = { title: "Happy Birthday, Big Mummy", text: "A tribute built with love.", url: window.location.href };
    if (navigator.share) { try { await navigator.share(data); } catch {} }
    else { await navigator.clipboard.writeText(window.location.href); alert("Link copied!"); }
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        src="https://cdn.pixabay.com/audio/2022/10/30/audio_347d1ae2e8.mp3"
      />
      <div className="fixed right-4 top-4 z-40 flex flex-col gap-2 md:right-6 md:top-6">
        <IconBtn onClick={() => setDark((d) => !d)} label={dark ? "Light mode" : "Dark mode"}>
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </IconBtn>
        <IconBtn onClick={toggleMusic} label={muted ? "Play music" : "Pause music"}>
          {muted ? <VolumeX className="h-4 w-4" /> : <Music className="h-4 w-4" />}
        </IconBtn>
        <IconBtn onClick={share} label="Share">
          <Share2 className="h-4 w-4" />
        </IconBtn>
      </div>

      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-amber-300/40 bg-card shadow-xl backdrop-blur transition hover:bg-accent"
          >
            <ArrowUp className="h-5 w-5 text-amber-500" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

function IconBtn({ children, onClick, label }: { children: React.ReactNode; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-amber-300/30 bg-card/80 text-foreground shadow-lg backdrop-blur transition hover:bg-accent"
    >
      {children}
    </button>
  );
}

/* ---------------- LOADING SCREEN ---------------- */
function IntroLoader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[200] grid place-items-center bg-gradient-luxury"
    >
      <div className="text-center">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-600 shadow-[0_0_80px_oklch(0.78_0.15_75)]"
        />
        <p className="mt-8 font-script text-4xl text-gradient-gold">For Big Mummy…</p>
        <p className="mt-2 text-sm uppercase tracking-[0.4em] text-amber-200/70">with love</p>
      </div>
    </motion.div>
  );
}

/* ---------------- ROOT ---------------- */
export default function BirthdayExperience() {
  const [loading, setLoading] = useState(true);
  const aboutRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased">
      <AnimatePresence>{loading && <IntroLoader onDone={() => setLoading(false)} />}</AnimatePresence>
      <CustomCursor />
      <UtilityBar />

      <Hero onScroll={() => aboutRef.current?.scrollIntoView({ behavior: "smooth" })} />
      <div ref={aboutRef}>
        <About />
      </div>
      <Journey />
      <Appreciation />
      <Gallery />
      <Letter />
      <Celebration />
      <Footer />
    </div>
  );
}