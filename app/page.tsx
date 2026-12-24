import type { Metadata, Viewport } from "next";
import HomeClient from "./HomeClient";
import { getOpenSlots } from "@/lib/openSlots";
import { getFeatureFlags } from "@/lib/featureFlags";
import { nextBake } from "@/lib/nextBake";
import { ZONA_SUR_VISIBLE } from "@/lib/zones";

// v77: título y descripción de la web 2027. La vista previa al compartir (openGraph)
// sigue siendo la del layout.
export const metadata: Metadata = {
  title: "BROT 74 · Pan de masa madre · Sierras Chicas",
  description: `Panes de fermentación natural, por pedido. Entregas en zona norte${ZONA_SUR_VISIBLE ? " y zona sur" : ""}.`,
};

export const viewport: Viewport = { themeColor: "#1f3a5f" };

// La franja muestra la próxima fecha abierta, y con "Pedidos online" prendido el
// botón depende de si la hay ("Elegí tu BROT" / "Tu próximo BROT"). El estado se calcula en el servidor con la misma fuente que el flujo de
// pedidos (getOpenSlots), así el HTML ya llega con el estado correcto y no parpadea.
export const dynamic = "force-dynamic";

export default async function Page() {
  const [slots, flags] = await Promise.all([
    getOpenSlots(new Date(), 1),
    // BRT-267: los textos de "¿Cómo funciona?" mencionan MP solo con el toggle prendido.
    // v75: onlineOrders decide si la landing lleva al flujo de pedidos o al grupo.
    getFeatureFlags(),
  ]);
  const landingStatus = {
    nextBake: nextBake(slots[0]),
    onlineOrders: flags.onlineOrders,
  };
  return <HomeClient landingStatus={landingStatus} mpCheckout={flags.mpCheckout} />;
}
