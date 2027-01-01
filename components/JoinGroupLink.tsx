"use client";

import { track } from "@vercel/analytics";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import type { GroupZone } from "@/lib/whatsappGroup";

/** Link real (funciona sin JS); el onClick solo mide (con la zona) y no frena la navegación. */
export default function JoinGroupLink({ href, zone, zoneName }: { href: string; zone: GroupZone; zoneName: string }) {
  return (
    <a
      href={href}
      rel="noopener"
      onClick={() => track("grupo_join_click", { zona: zone })}
      className="boton boton--zona"
      aria-label={`Unirme al grupo de ${zoneName}`}
    >
      <WhatsAppIcon size={20} />
      Unirme
    </a>
  );
}
