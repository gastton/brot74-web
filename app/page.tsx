import HomeClient from "./HomeClient";
import { getOpenSlots } from "@/lib/openSlots";
import { getFeatureFlags } from "@/lib/featureFlags";
import { getGroupInviteUrls } from "@/lib/whatsappGroup";

// v59: la landing muestra si hay una fecha abierta (pill "Elegí tu BROT" / "Tu próximo
// BROT"). El estado se calcula en el servidor con la misma fuente que el flujo de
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
    surGroup: getGroupInviteUrls().sur !== null,
  };
  return <HomeClient landingStatus={landingStatus} mpCheckout={flags.mpCheckout} />;
}
