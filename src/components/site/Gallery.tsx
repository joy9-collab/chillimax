import { useEffect, useState } from "react";
import { X } from "lucide-react";
import fam from "@/assets/fam.jpg.asset.json";
import dish2 from "@/assets/dish2.jpg.asset.json";
import braai from "@/assets/braii.png.asset.json";
import dish from "@/assets/dish.jpg.asset.json";
import picture from "@/assets/picture.jpg.asset.json";
import friends from "@/assets/photo-727468.jpg.asset.json";
import table from "@/assets/photo-727814.jpg.asset.json";
import wines from "@/assets/photo-733499.jpg.asset.json";
import event from "@/assets/photo-750428.jpg.asset.json";
import { GoldDivider } from "./Decor";

const images = [
  { src: fam.url, alt: "A busy evening in the Chillmax dining room" },
  { src: friends.url, alt: "Friends sharing drinks around a Chillmax table" },
  { src: braai.url, alt: "T-bone steak with onion rings and chips" },
  { src: picture.url, alt: "Guests posing with the Chillmax photo frame" },
  { src: dish2.url, alt: "Sharing platter with biltong, droëwors and sliders" },
  { src: table.url, alt: "Regulars enjoying wine at the bar tables" },
  { src: wines.url, alt: "Vergelegen wine tasting display at Chillmax" },
  { src: dish.url, alt: "Wine pairing plate with cheese, fruit and pretzels" },
  { src: event.url, alt: "A wine tasting evening event at Chillmax" },
];


export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="gallery" className="botanical-veil paper-grain relative py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-6">
        <div data-reveal className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow text-olive">In the room</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Gallery</h2>
          <GoldDivider className="mt-6" />
        </div>

        <div data-reveal className="reveal mt-14 columns-2 gap-5 md:columns-3 [&>*]:mb-5">
          {images.map((img, i) => (
            <button
              key={img.alt}
              type="button"
              onClick={() => setOpen(i)}
              className="group block w-full overflow-hidden rounded-[1.5rem] shadow-soft focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
              aria-label={`View larger: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={1024}
                height={768}
                className={`w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110 ${
                  i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={images[open].alt}
          onClick={() => setOpen(null)}
          className="animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 p-6"
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close image"
            className="absolute top-6 right-6 flex h-12 w-12 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:border-gold"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={images[open].src}
            alt={images[open].alt}
            className="max-h-[85vh] w-auto rounded-[1.5rem] object-contain shadow-lift"
          />
        </div>
      )}
    </section>
  );
}
