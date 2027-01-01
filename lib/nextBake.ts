import { AR_TIME_ZONE } from "@/lib/deliverySlots";

/** Textos de la franja "Próxima horneada" (landing y /productos). */
export interface NextBake {
  /** "sábado 9 de enero" */
  day: string;
  /** "jueves 7"; null si la fecha no tiene "Pedidos hasta". */
  cutoff: string | null;
}

function format(date: Date, options: Intl.DateTimeFormatOptions): string {
  return date.toLocaleDateString("es-AR", { ...options, timeZone: AR_TIME_ZONE }).replace(",", "");
}

// v79: recibe la primera fecha de getOpenSlots(). Se arma en el servidor, en hora de Argentina.
export function nextBake(slot: { date: Date; orderCutoff: Date | null } | undefined): NextBake | null {
  if (!slot) return null;
  return {
    day: format(slot.date, { weekday: "long", day: "numeric", month: "long" }),
    cutoff: slot.orderCutoff && format(slot.orderCutoff, { weekday: "long", day: "numeric" }),
  };
}
