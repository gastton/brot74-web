import type { ReactNode } from "react";
import type { PedirStatus } from "./PedirLink";
import PedirBar from "./PedirBar";
import RevealOnScroll from "./RevealOnScroll";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import Web2027 from "./Web2027";

// v77 · Marco de la landing y /productos: franja, encabezado, pie y barra de celular.
export default function SiteShell({ page, status, children }: { page: "home" | "productos"; status: PedirStatus; children: ReactNode }) {
  return (
    <Web2027>
      <SiteHeader page={page} status={status} />
      <main>{children}</main>
      <SiteFooter page={page} />
      <PedirBar status={status} measure={page === "home"} />
      <RevealOnScroll />
    </Web2027>
  );
}
