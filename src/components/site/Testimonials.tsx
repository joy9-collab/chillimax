import { Quote, Star } from "lucide-react";
import { GoldDivider } from "./Decor";

const testimonials = [
  {
    quote:
      "The braai platter is the best in Potch. We came for one drink and stayed the whole evening.",
    name: "Lerato M.",
    role: "Regular since 2022",
  },
  {
    quote:
      "Budget meals have changed our week. Proper home cooking, ready when I finish work, and the price is unbeatable.",
    name: "Johan v. R.",
    role: "Weekly collector",
  },
  {
    quote:
      "Beautiful space, warm staff, and the kids were welcomed like family. Our new Sunday spot.",
    name: "Nadia K.",
    role: "Family diner",
  },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-secondary/50 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow text-olive">Kind words</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Guests on the vibe</h2>
          <GoldDivider className="mt-6" />
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              data-reveal
              className="reveal hover-lift rounded-[1.75rem] border border-border bg-card p-8 shadow-soft"
            >
              <Quote className="h-8 w-8 text-gold" aria-hidden="true" />
              <blockquote className="mt-5 font-display text-lg leading-relaxed">
                “{t.quote}”
              </blockquote>
              <div className="mt-6 flex gap-1" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                ))}
              </div>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{t.name}</span> · {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
