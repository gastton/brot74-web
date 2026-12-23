"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import PedirLink, { type PedirStatus } from "./PedirLink";

// Franja y encabezado. En celular (≤860px) la navegación se abre con "Menú"; ahí no
// va el botón de pedir, que ya se ve en la portada.
export default function SiteHeader({ page, status }: { page: "home" | "productos"; status: PedirStatus }) {
  const [open, setOpen] = useState(false);
  const isHome = page === "home";
  const close = () => setOpen(false);

  return (
    <>
      <div className="franja">
        <span className="solo-ancho">Horneamos por pedido. Entregas: </span>Zona norte, sábados · Zona sur, miércoles de 17 a 20
      </div>
      <header className="cab" id="inicio">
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
