import type { Metadata, Viewport } from "next";
import HomeClient from "./HomeClient";
import { getOpenSlots } from "@/lib/openSlots";
import { getFeatureFlags } from "@/lib/featureFlags";

// v77: título y descripción de la web 2027. La vista previa al compartir (openGraph)
// sigue siendo la del layout.
export const metadata: Metadata = {
  title: "BROT 74 · Pan de masa madre · Sierras Chicas",
  description: "Panes de fermentación natural, por pedido. Entregas los sábados en Zona norte (Mendiolaza, Villa Allende) y Zona sur (Alta Gracia).",
};

export const viewport: Viewport = { themeColor: "#1f3a5f" };

// v59: con "Pedidos online" prendido, la landing muestra si hay una fecha abierta
// (botón "Elegí tu BROT" / "Tu próximo BROT"). El estado se calcula en el servidor con la misma fuente que el flujo de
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
    open: slots.length > 0,
    onlineOrders: flags.onlineOrders,
  };
  return <HomeClient landingStatus={landingStatus} mpCheckout={flags.mpCheckout} />;
}
