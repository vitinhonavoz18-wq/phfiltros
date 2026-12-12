"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * Vitrine do hero: purificadores recortados (fundo transparente) que se
 * alternam um a um. Troca a cada INTERVAL_MS; a transição usa só opacity e
 * transform (aceleradas pela GPU), leve inclusive em celulares.
 * Pausa fora da tela, com a aba oculta e para quem prefere menos movimento.
 */
const INTERVAL_MS = 1000;

const ITEMS = [
  { src: "/produtos/recorte/ibbl-fr600-exclusive-prata.webp", w: 742, h: 1000, label: "IBBL FR600 Exclusive", href: "/produtos/purificadores/purificador-ibbl-fr600-exclusive" },
  { src: "/produtos/recorte/soft-star-preto.webp", w: 614, h: 821, label: "Soft Everest Star", href: "/produtos/purificadores/purificador-soft-everest-star" },
  { src: "/produtos/recorte/superzon-toplife-vermelho.webp", w: 748, h: 886, label: "Superzon Toplife", href: "/produtos/purificadores/purificador-superzon-toplife-alcalina-gelada" },
  { src: "/produtos/recorte/ibbl-due-grafite.webp", w: 728, h: 1000, label: "IBBL Due", href: "/produtos/purificadores/purificador-ibbl-due-compressor" },
  { src: "/produtos/recorte/soft-slim-cereja.webp", w: 619, h: 793, label: "Soft Everest Slim", href: "/produtos/purificadores/purificador-soft-everest-slim" },
  { src: "/produtos/recorte/superzon-blueoxi.webp", w: 861, h: 658, label: "Superzon BlueOxi", href: "/produtos/purificadores/purificador-superzon-blueoxi-alcalina-natural" },
  { src: "/produtos/recorte/ibbl-vivax-pro-prata.webp", w: 746, h: 1000, label: "IBBL Viváx Pro", href: "/produtos/purificadores/purificador-ibbl-vivax-pro" },
  { src: "/produtos/recorte/soft-fit-cereja.webp", w: 715, h: 705, label: "Soft Everest Fit", href: "/produtos/purificadores/purificador-soft-everest-fit" },
  { src: "/produtos/recorte/ibbl-e-due-prata.webp", w: 772, h: 1000, label: "IBBL E-Due", href: "/produtos/purificadores/purificador-ibbl-e-due" },
];

export function HeroShowcase() {
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let visible = true;
    const tick = () => setActive((i) => (i + 1) % ITEMS.length);
    const sync = () => {
      window.clearInterval(timer);
      if (visible && !document.hidden) timer = window.setInterval(tick, INTERVAL_MS);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    if (box.current) io.observe(box.current);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      window.clearInterval(timer);
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const current = ITEMS[active];
  return (
    <div ref={box} className="relative mx-auto w-full max-w-[600px] select-none">
      {/* Brilho e reflexo no "chão" */}
      <div aria-hidden className="absolute left-1/2 top-[46%] size-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,200,245,.26),rgba(0,123,219,.12)_55%,transparent_75%)]" />
      <div aria-hidden className="absolute bottom-[7%] left-1/2 h-[7%] w-[62%] -translate-x-1/2 rounded-[50%] bg-black/55 blur-2xl" />

      <Link href={current.href} aria-label={`Ver ${current.label}`} className="relative block aspect-[1/1] w-full">
        {ITEMS.map((it, i) => {
          const on = i === active;
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={it.src}
              src={it.src}
              alt={on ? `Purificador ${it.label}` : ""}
              aria-hidden={!on}
              width={it.w}
              height={it.h}
              decoding="async"
              {...(i === 0 ? { fetchPriority: "high" as const } : {})}
              className="absolute inset-x-0 bottom-[9%] mx-auto h-[82%] w-auto max-w-[92%] object-contain drop-shadow-[0_30px_45px_rgba(0,0,0,.45)] transition-[opacity,transform] duration-300 ease-out will-change-[opacity,transform]"
              style={{ opacity: on ? 1 : 0, transform: on ? "translate3d(0,0,0) scale(1)" : "translate3d(0,14px,0) scale(.94)" }}
            />
          );
        })}
      </Link>

      {/* Nome discreto + indicador */}
      <div className="relative -mt-2 flex flex-col items-center gap-3">
        <p aria-live="off" className="h-5 font-display text-sm font-semibold tracking-wide text-white/70 [contain:strict] w-full text-center">
          {current.label}
        </p>
        <div aria-hidden className="flex gap-0.5">
          {ITEMS.map((it, i) => (
            <span key={it.src} className={`h-1 w-4 origin-center rounded-full transition-[transform,background-color] duration-300 ${i === active ? "scale-x-100 bg-crystal" : "scale-x-[.35] bg-white/25"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
