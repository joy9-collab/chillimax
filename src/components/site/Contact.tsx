import { Mail, MapPin, Phone } from "lucide-react";
import { GoldDivider, OliveBranch } from "./Decor";
import { RippleLink } from "./Button";
import { ORDER_URL } from "@/data/links";


const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "Facebook", href: "https://facebook.com" },
];

export function Contact() {
  return (
    <section id="contact" className="paper-grain relative overflow-hidden py-24 md:py-32">
      <OliveBranch className="pointer-events-none absolute top-14 right-0 h-24 w-64 -scale-x-100 text-olive/20" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div data-reveal className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow text-olive">Come through</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Find Chillmax</h2>
          <GoldDivider className="mt-6" />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div data-reveal className="reveal rounded-[2rem] border border-border bg-card p-9 shadow-soft">
            <ul className="space-y-7">
              <li className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
                <div>
                  <p className="eyebrow text-muted-foreground">Address</p>
                  <address className="mt-1 text-lg not-italic">
                    37 Retief Street
                    <br />
                    Potchefstroom
                  </address>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
                <div>
                  <p className="eyebrow text-muted-foreground">Phone</p>
                  <a href="tel:0716100247" className="mt-1 block text-lg hover:text-olive">
                    071 610 0247
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
                <div>
                  <p className="eyebrow text-muted-foreground">Email</p>
                  <a
                    href="mailto:zoe@chillaxfood.co.za"
                    className="mt-1 block text-lg break-all hover:text-olive"
                  >
                    zoe@chillaxfood.co.za
                  </a>
                </div>
              </li>
            </ul>

            <span className="gold-divider mt-8 block" />

            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-border px-5 py-2.5 text-sm transition-colors duration-500 hover:border-gold hover:text-olive"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <RippleLink href={ORDER_URL}>Reserve a Table</RippleLink>
            </div>

          </div>

          <div
            data-reveal
            className="reveal-scale overflow-hidden rounded-[2rem] border border-border shadow-soft"
          >
            <iframe
              title="Chillmax Restaurant on Google Maps"
              src="https://www.google.com/maps?q=37%20Retief%20Street%2C%20Potchefstroom&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full lg:h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
