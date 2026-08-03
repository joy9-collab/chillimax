import { useState } from "react";
import { menuCategories } from "@/data/menu";
import { GoldDivider } from "./Decor";

export function MenuSection() {
  const [active, setActive] = useState(menuCategories[0].id);
  const current = menuCategories.find((c) => c.id === active) ?? menuCategories[0];

  return (
    <section id="menu" className="wood-texture relative overflow-hidden py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-6">
        <div data-reveal className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gold">Our kitchen</p>
          <h2 className="mt-4 text-4xl text-cream md:text-5xl">The Menu</h2>
          <GoldDivider className="mt-6" />
          <p className="mt-6 text-cream/70">
            From sunrise breakfasts to steaks over open coals — every plate is made to order.
          </p>
        </div>

        <div
          data-reveal
          className="reveal mt-12 flex snap-x gap-2 overflow-x-auto pb-3 md:flex-wrap md:justify-center"
          role="tablist"
          aria-label="Menu categories"
        >
          {menuCategories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              onClick={() => setActive(c.id)}
              className={`shrink-0 snap-start rounded-full border px-6 py-3 text-sm font-medium transition-all duration-500 ${
                active === c.id
                  ? "border-gold bg-olive text-cream shadow-lift"
                  : "border-cream/20 text-cream/70 hover:border-gold/60 hover:text-cream"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {current.items.map((item) => (
            <article
              key={`${current.id}-${item.name}`}
              className="hover-lift animate-fade-in group overflow-hidden rounded-[1.75rem] border border-cream/12 bg-card"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-52 w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl">{item.name}</h3>
                  <span className="font-display text-lg text-olive-deep">{item.price}</span>
                </div>
                <span className="gold-divider mt-3 block" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
