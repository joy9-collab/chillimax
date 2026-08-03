import { useEffect, useState } from "react";
import hero from "@/assets/hero.jpg";
import { RippleLink } from "./Button";
import { GoldDivider, OliveBranch } from "./Decor";
import { ORDER_URL } from "@/data/links";


export function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setOffset(window.scrollY * 0.28));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <img
        src={hero}
        alt="Flame-grilled braai spread on a dark wooden table at Chillmax"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 h-[122%] w-full object-cover"
        style={{ transform: `translate3d(0, ${offset}px, 0)` }}
      />
      <div className="absolute inset-0 bg-charcoal/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/25 to-charcoal" />


      <OliveBranch className="absolute top-28 -left-8 hidden h-28 w-72 rotate-6 text-olive-light/30 md:block" />
      <OliveBranch className="absolute right-0 bottom-28 hidden h-28 w-72 -scale-x-100 text-olive-light/25 md:block" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pt-32 pb-24 text-center">
        <p className="script animate-fade-in text-3xl text-gold md:text-4xl">Enjoy the vibe</p>
        <h1 className="animate-fade-in mt-3 text-5xl leading-[1.05] text-cream md:text-7xl lg:text-8xl">
          Welcome to Chillmax
        </h1>
        <GoldDivider className="mt-8" />
        <p className="animate-fade-in mx-auto mt-8 max-w-xl text-base text-cream/80 md:text-lg">
          Great Food. Great Vibes. Family &amp; Friends Welcome.
        </p>
        <div className="animate-fade-in mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <RippleLink href={ORDER_URL}>Reserve a Table</RippleLink>
        </div>

      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center pb-8">
        <span className="h-14 w-px animate-pulse bg-gradient-to-b from-transparent to-gold/70" />
      </div>
    </section>
  );
}
