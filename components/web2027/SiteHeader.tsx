"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PedirLink, { type PedirStatus } from "./PedirLink";

// Tiempo que dura el desplazamiento suave hasta un ancla.
const ANCHOR_SCROLL_MS = 1200;

// Franja y encabezado. El encabezado queda fijo: se esconde al bajar y vuelve al
// subir; después de ir a un ancla queda escondido. En celular (≤860px) la navegación
// se abre con "Menú"; ahí no va el botón de pedir, que está en la portada y en la barra.
export default function SiteHeader({ page, status }: { page: "home" | "productos"; status: PedirStatus }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const quietUntil = useRef(0);
  const isHome = page === "home";
  const bake = status.nextBake;
  const close = () => setOpen(false);

  useEffect(() => {
    const goToAnchor = (hash: string) => {
      quietUntil.current = Date.now() + ANCHOR_SCROLL_MS;
      setHidden(hash !== "#inicio");
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
      if (link) goToAnchor(link.hash);
    };
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const quiet = Date.now() <= quietUntil.current;
      if (!quiet && y < 200) setHidden(false);
      // Hasta pasar los 4px se conserva la referencia, así un movimiento lento también suma.
      if (!quiet && Math.abs(y - last) <= 4) return;
      if (!quiet && y >= 200) setHidden(y > last);
      last = y;
    };
    // Se llegó con un ancla en la dirección (por ejemplo, desde /productos).
    // Al cargar la página directo en el ancla, a veces queda arriba de todo: se la lleva.
    const { hash } = window.location;
    if (hash) goToAnchor(hash);
    const anchorTimer = hash
      ? window.setTimeout(() => {
          if (window.scrollY === 0) document.getElementById(hash.slice(1))?.scrollIntoView();
        }, 200)
      : undefined;
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(anchorTimer);
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <div className="franja" id="inicio">
        {bake ? (
          <>
            <b>Próxima horneada: {bake.day}.</b>
            {bake.cutoff && <span className="solo-ancho"> Pedidos hasta el {bake.cutoff}.</span>}
          </>
        ) : (
          "La próxima fecha la avisamos en el grupo."
        )}
      </div>
      <header className={hidden && !open ? "cab oculta" : "cab"}>
        <Link className="cab__logo" href={isHome ? "#inicio" : "/"} aria-label="BROT 74, inicio">
          <Image src="/assets/web-2027/logo/logo-horizontal-navy.svg" alt="BROT 74" width={2637} height={1520} loading="eager" unoptimized />
        </Link>
        <button className="cab__menu" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Cerrar" : "Menú"}
        </button>
        <nav id="menu" aria-label="Principal" className={open ? "abierto" : undefined}>
          <Link href="/productos" aria-current={isHome ? undefined : "page"} onClick={close}>Panes</Link>
          <Link href={isHome ? "#nombre" : "/#nombre"} onClick={close}>Por qué BROT 74</Link>
          <Link href={isHome ? "#pedir" : "/#pedir"} onClick={close}>Cómo pedir</Link>
          <PedirLink status={status} variant="boton-menu" measure={isHome} />
        </nav>
      </header>
    </>
  );
}
