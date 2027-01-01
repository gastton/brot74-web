import type { ReactNode } from "react";
import "./web2027.css";
import { web2027Fonts } from "./fonts";

// Raíz de la web 2027 (landing, /productos y /grupo): los estilos y las fuentes
// cuelgan de .w27, así no alcanzan al flujo de pedidos, /admin ni /como-se-hizo.
export default function Web2027({ children }: { children: ReactNode }) {
  return <div className={`w27 ${web2027Fonts}`}>{children}</div>;
}
