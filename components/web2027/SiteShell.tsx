import type { ReactNode } from "react";
import "./web2027.css";
import { web2027Fonts } from "./fonts";
import type { PedirStatus } from "./PedirLink";
import PedirBar from "./PedirBar";
import RevealOnScroll from "./RevealOnScroll";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

// v77 · Marco de la web 2027 (landing y /productos): los estilos y las fuentes
// cuelgan de .w27, así no alcanzan al flujo de pedidos, /grupo, /admin ni /como-se-hizo.
export default function SiteShell({ page, status, children }: { page: "home" | "productos"; status: PedirStatus; children: ReactNode }) {
  return (
    <div className={`w27 ${web2027Fonts}`}>
      <SiteHeader page={page} status={status} />
      <main>{children}</main>
      <SiteFooter page={page} />
      <PedirBar status={status} measure={page === "home"} />
      <RevealOnScroll />
    </div>
  );
}
