import { useEffect, useRef, useState } from "react";
import famAsset from "@/assets/fam.jpg.asset.json";
import dish2Asset from "@/assets/dish2.jpg.asset.json";
import braaiAsset from "@/assets/braii.png.asset.json";
import dishAsset from "@/assets/dish.jpg.asset.json";

import { GoldDivider, OrganicShape } from "./Decor";

const blocks = [
  {
    eyebrow: "Our Story",
    title: "A family table in the heart of Potchefstroom",
    body: "Chillmax began with a simple idea: a place where good food, good people and slow evenings belong together. Today our doors open onto a warm, leafy room where every table feels like the best seat in the house.",
    image: famAsset.url,
    alt: "Guests enjoying a full house at the Chillmax dining room",
  },
  {
    eyebrow: "Fresh Ingredients",
    title: "Picked close to home, cooked with care",
    body: "We shop small and cook honestly. Crisp produce, real herbs and cuts we trust — nothing hides behind a heavy sauce. Simplicity, done properly, is our whole philosophy.",
    image: dish2Asset.url,
    alt: "A generous Chillmax sharing platter with droëwors, biltong, sliders and snacks",
  },
  {
    eyebrow: "Braai Culture",
    title: "Open coals, long conversations",
    body: "The braai is where our kitchen begins. Wors coiled over glowing wood, chops kissed by flame, pap and gravy passed around the table. It is the taste of a South African weekend, every day of the week.",
    image: braaiAsset.url,
    alt: "Sizzling T-bone steak with onion rings and chips at 37 Retief Street",
  },
  {
    eyebrow: "Restaurant & Bar",
    title: "Stay for one more glass",
    body: "Our bar pours estate wines, local craft beer and botanical spritzes under low golden light. Whether it is a quiet Tuesday or a full house on Saturday, the vibe stays easy.",
    image: dishAsset.url,
    alt: "Wine tasting plate with cheese, fruit and glasses of white wine",
  },
];

function Counter({ to, label, suffix = "" }: { to: number; label: string; suffix?: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setValue(to);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl text-olive-deep md:text-5xl">
        {value}
        {suffix}
      </p>
      <p className="eyebrow mt-2 text-muted-foreground">{label}</p>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="botanical-veil paper-grain relative overflow-hidden py-24 md:py-32">
      <OrganicShape className="pointer-events-none absolute -top-24 -left-40 h-[28rem] w-[28rem] text-olive/8" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div data-reveal className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow text-olive">Since day one</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Where the vibe lives</h2>
          <GoldDivider className="mt-6" />
        </div>

        <div className="mt-20 space-y-20 md:space-y-28">
          {blocks.map((b, i) => (
            <article
              key={b.title}
              data-reveal
              className={`reveal grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                i % 2 ? "md:[&>figure]:order-2" : ""
              }`}
            >
              <figure className="group overflow-hidden rounded-[2rem] shadow-soft">
                <img
                  src={b.image}
                  alt={b.alt}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-72 w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105 md:h-96"
                />
              </figure>
              <div>
                <p className="eyebrow text-gold">{b.eyebrow}</p>
                <h3 className="mt-3 text-3xl md:text-4xl">{b.title}</h3>
                <p className="mt-5 leading-relaxed text-muted-foreground">{b.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="reveal mt-24 grid grid-cols-2 gap-8 rounded-[2rem] border border-border bg-card/70 p-10 shadow-soft md:grid-cols-4"
        >
          <Counter to={12} suffix="+" label="Years cooking" />
          <Counter to={60} suffix="+" label="Dishes on the menu" />
          <Counter to={5} label="Budget meal days" />
          <Counter to={4800} suffix="+" label="Happy guests" />
        </div>
      </div>
    </section>
  );
}
