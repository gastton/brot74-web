// "¿Cómo funciona?": los 3 pasos que muestran la landing y el panel de la
// pantalla de fechas. BRT-267: el paso de pago depende del toggle mpCheckout
// (lib/featureFlags.ts). Con el toggle apagado el texto es el de siempre, así
// nadie lee "Mercado Pago" mientras el pago con MP no está disponible.
export interface HowItWorksStep {
  n: string;
  t: string;
  d: string;
  /** Palabra de `d` que se muestra como link (solo la landing la usa). */
  link?: { text: string; href: string };
}

const PAY_ALIAS: HowItWorksStep = {
  n: "2",
  t: "Pagá por transferencia",
  d: "Confirmás con una transferencia. Sin filas, sin efectivo, a tu ritmo.",
};

const PAY_MP: HowItWorksStep = {
  n: "2",
  t: "Pagá con Mercado Pago o transferencia",
  d: "Con dinero en tu cuenta de Mercado Pago el pedido se confirma al instante. Si preferís, transferís al alias y lo confirmamos nosotros.",
};

const RETIRO: HowItWorksStep = {
  n: "3",
  t: "Retiralo o recibilo",
  d: "Según la fecha, pasás a buscarlo o te lo llevamos, en la franja horaria indicada. Horneamos por tandas, no hay local abierto.",
};

// La landing también ofrece el grupo de WhatsApp (/grupo) como canal de pedidos;
// el panel de la pantalla de fechas no, porque ahí ya se está pidiendo online.
const CHOOSE_WEB = "Elegís la fecha y armás tu pedido online, según lo que haya disponible para esa tanda.";
const CHOOSE_WEB_OR_GROUP =
  "Elegís la fecha y armás tu pedido online, o lo pedís por privado desde el grupo de WhatsApp cuando avisamos la tanda.";

export function howItWorksSteps(mpCheckout: boolean, { whatsappGroup = false } = {}): HowItWorksStep[] {
  return [
    whatsappGroup
      ? { n: "1", t: "Elegí tu BROT", d: CHOOSE_WEB_OR_GROUP, link: { text: "WhatsApp", href: "/grupo" } }
      : { n: "1", t: "Elegí tu BROT", d: CHOOSE_WEB },
    mpCheckout ? PAY_MP : PAY_ALIAS,
    RETIRO,
  ];
}

// v75: con "Pedidos online" apagado (lib/featureFlags.ts → onlineOrders) la
// landing cuenta el pedido por el grupo de WhatsApp de cada zona. El paso 1
// depende de si ya hay link al grupo de Zona sur (WHATSAPP_GROUP_INVITE_URL_SUR).
// El pedido queda reservado recién con el pago acreditado (paso 3).
// El panel del flujo de pedidos (HowItWorksSheet) sigue con howItWorksSteps.
const GROUP_LINK = { text: "grupo de WhatsApp", href: "/grupo" };

export function groupHowItWorksSteps(surGroup: boolean): HowItWorksStep[] {
  return [
    surGroup
      ? {
          n: "1",
          t: "Sumate al grupo de tu zona",
          d: "Hay un grupo de WhatsApp por zona: Norte y Sur. Ahí avisamos cada tanda.",
          link: GROUP_LINK,
        }
      : {
          n: "1",
          t: "Sumate al grupo",
          d: "Avisamos cada tanda en el grupo de WhatsApp de Zona norte. Muy pronto, Zona sur.",
          link: GROUP_LINK,
        },
    { n: "2", t: "Pedí por privado", d: "Nos escribís por privado hasta la fecha límite de cada tanda." },
    {
      n: "3",
      t: "Pagá por transferencia",
      d: "Te pasamos el alias por privado. Cuando el pago se acredita, te avisamos por WhatsApp que tu BROT está reservado.",
    },
    { ...RETIRO, n: "4" },
  ];
}
