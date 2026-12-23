"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import type { NextBake } from "@/lib/nextBake";

/** onlineOrders = interruptor "Pedidos online" del admin; nextBake = primera fecha abierta (null si no hay). */
export type PedirStatus = { onlineOrders: boolean; nextBake: NextBake | null };

interface PedirLinkProps {
  status: PedirStatus;
  /** "boton": el principal, con ícono. "boton-menu": el del encabezado, navy y sin ícono. */
  variant?: "boton" | "boton-menu";
  /** Mide el clic como landing_cta_click (solo la landing). */
  measure?: boolean;
}

// Botón de pedir de la landing y /productos. Con "Pedidos online" apagado lleva a
// /grupo (ahí se elige la zona); prendido, al flujo de fechas (sin fechas abiertas
// ese flujo muestra "Pedidos cerrados").
export default function PedirLink({ status, variant = "boton", measure = false }: PedirLinkProps) {
  if (status.onlineOrders) {
    return (
      <Link className={variant} href="/?step=slots">
        {status.nextBake ? "Elegí tu BROT" : "Tu próximo BROT"}
      </Link>
    );
  }
  return (
    <Link className={variant} href="/grupo" onClick={measure ? () => track("landing_cta_click") : undefined}>
      {variant === "boton" && <WhatsAppIcon size={20} />}
      Pedí por WhatsApp
    </Link>
  );
}
