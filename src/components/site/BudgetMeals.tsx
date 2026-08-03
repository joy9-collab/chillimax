import { Clock, Truck } from "lucide-react";
import { budgetDays, budgetPricing } from "@/data/menu";
import { GoldDivider, OliveBranch } from "./Decor";


export function BudgetMeals() {
  return (
    <section
      id="budget-meals"
      className="paper-grain relative overflow-hidden bg-cream py-24 md:py-32"
    >
      <div className="wood-texture absolute inset-x-0 top-0 h-40" aria-hidden="true" />
      <OliveBranch className="pointer-events-none absolute top-48 -left-10 h-24 w-64 text-olive/25" />
      <OliveBranch className="pointer-events-none absolute right-0 bottom-24 h-24 w-64 -scale-x-100 text-olive/20" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div
          data-reveal
          className="reveal mx-auto max-w-3xl rounded-[2rem] border border-gold/40 px-8 py-10 text-center shadow-lift"
          style={{ background: "var(--gradient-moss)" }}
        >
          <p className="script text-3xl text-gold">Enjoy the vibe</p>
          <h2 className="mt-2 text-4xl text-cream md:text-5xl">Chillmax Budget Meals</h2>
          <GoldDivider className="mt-5" />
          <p className="mt-5 text-sm text-cream/80">
            Order before 10:00 and collect from 12:00 — a home-cooked plate, every weekday.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {budgetDays.map((d) => (
            <article
              key={d.day}
              data-reveal
              className="reveal hover-lift rounded-[1.75rem] border border-border bg-card p-7 shadow-soft"
            >
              <p className="eyebrow text-olive">{d.day}</p>
              <h3 className="mt-3 text-2xl">{d.dish}</h3>
              <span className="gold-divider mt-4 block" />
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{d.description}</p>
            </article>
          ))}

          <article
            data-reveal
            className="reveal flex flex-col justify-center gap-4 rounded-[1.75rem] border border-gold/50 bg-secondary/60 p-7"
          >
            <p className="flex items-center gap-3 text-sm text-foreground">
              <Clock className="h-4 w-4 text-olive" aria-hidden="true" />
              Collection from 12:00
            </p>
            <p className="flex items-center gap-3 text-sm text-foreground">
              <Truck className="h-4 w-4 text-olive" aria-hidden="true" />
              Delivery R45 · 17:00 – 18:00
            </p>
          </article>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {budgetPricing.map((p, i) => (
            <article
              key={p.label}
              data-reveal
              className={`reveal-scale hover-lift rounded-[1.75rem] border-2 border-gold/60 p-8 text-center ${
                i === 2 ? "bg-charcoal text-cream" : "bg-card"
              }`}
            >
              <p className="eyebrow text-gold">{p.label}</p>
              <p className="mt-4 font-display text-5xl">{p.price}</p>
              <p
                className={`mt-3 text-sm ${i === 2 ? "text-cream/70" : "text-muted-foreground"}`}
              >
                {p.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
