import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/chillmax-logo.jpg.asset.json";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Budget Meals", href: "#budget-meals" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "wood-texture border-b border-olive-deep/40 py-2 shadow-lift"
          : "border-b border-transparent py-4"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-10"
        aria-label="Main"
      >
        <a href="#home" className="flex items-center gap-3">
          <img
            src={logo.url}
            alt="Chillmax Restaurant logo"
            width={56}
            height={56}
            className="h-11 w-11 rounded-full object-cover ring-1 ring-gold/60 md:h-14 md:w-14"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-wide text-cream md:text-xl">
              Chillmax
            </span>
            <span className="eyebrow mt-1 text-[0.58rem] text-gold">Restaurant &amp; Bar</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-sm font-medium text-cream/85 transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:text-cream hover:after:origin-left hover:after:scale-x-100"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="btn-base btn-primary px-6 py-3 text-xs"
              aria-label="Order now from Chillmax"
            >
              Order Now
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:border-gold lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={`wood-texture overflow-hidden transition-[max-height,opacity] duration-500 lg:hidden ${
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 pt-4 pb-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-4 font-display text-xl text-cream/90 transition-colors hover:bg-olive-deep/40 hover:text-cream"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-3 px-4">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-base btn-primary w-full"
            >
              Order Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
