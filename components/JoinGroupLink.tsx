"use client";

import { track } from "@vercel/analytics";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import type { GroupZone } from "@/lib/whatsappGroup";

interface Props {
  href: string;
  zone: GroupZone;
  zoneName: string;
  /** v84: botón a todo el ancho, para cuando hay una sola zona. */
  ancho?: boolean;
}

/** Link real (funciona sin JS); el onClick solo mide (con la zona) y no frena la navegación. */
export default function JoinGroupLink({ href, zone, zoneName, ancho = false }: Props) {
  return (
    <a
      href={href}
      rel="noopener"
      onClick={() => track("grupo_join_click", { zona: zone })}
      className={`boton ${ancho ? "boton--grupo" : "boton--zona"}`}
      aria-label={`Unirme al grupo de ${zoneName}`}
    >
      <WhatsAppIcon size={20} />
      {ancho ? "Unirme al grupo" : "Unirme"}
    </a>
  );
}
