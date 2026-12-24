import { ZONA_SUR_VISIBLE } from "./zones";

// "¿Cómo funciona?": los 3 pasos del panel de la pantalla de fechas; la landing
// los repite en "Cómo pedir". BRT-267: el paso de pago depende del toggle mpCheckout
// (lib/featureFlags.ts). Con el toggle apagado el texto es el de siempre, así
// nadie lee "Mercado Pago" mientras el pago con MP no está disponible.
export interface HowItWorksStep {
  n: string;
  t: string;
  d: string;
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

export function howItWorksSteps(mpCheckout: boolean): HowItWorksStep[] {
  return [
    { n: "1", t: "Elegí tu BROT", d: "Elegís la fecha y armás tu pedido online, según lo que haya disponible para esa tanda." },
    mpCheckout ? PAY_MP : PAY_ALIAS,
    RETIRO,
  ];
}

// v79: con "Pedidos online" apagado (lib/featureFlags.ts → onlineOrders) la landing
// cuenta el pedido por el grupo de WhatsApp.
export const GROUP_STEPS: HowItWorksStep[] = [
  ZONA_SUR_VISIBLE
    ? { n: "1", t: "Sumate al grupo de tu zona", d: "Hay un grupo de WhatsApp por zona: Norte y Sur. Ahí avisamos cada tanda." }
    : { n: "1", t: "Sumate al grupo", d: "Es un grupo de WhatsApp. Ahí avisamos cada tanda." },
  { n: "2", t: "Pedí por privado", d: "Nos escribís hasta la fecha límite de cada tanda." },
  { n: "3", t: "Pagá por transferencia", d: "Te pasamos el alias. Cuando se acredita, te confirmamos que tu BROT está reservado." },
  { n: "4", t: "Retiralo o recibilo", d: "Según la fecha, pasás a buscarlo o te lo llevamos, en la franja horaria indicada." },
];
