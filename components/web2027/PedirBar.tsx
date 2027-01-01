"use client";

import { useEffect, useState } from "react";
import PedirLink, { type PedirStatus } from "./PedirLink";

// Barra de celular (≤860px): el botón de pedir queda a mano abajo cuando no hay
// otro igual a la vista. En desktop la oculta el CSS (.barra).
export default function PedirBar({ status, measure }: { status: PedirStatus; measure: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const otherInView = [...document.querySelectorAll(".w27 main .boton")].some((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        return bottom > 0 && top < window.innerHeight;
      });
      setVisible(window.scrollY > 240 && !otherInView);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className={visible ? "barra visible" : "barra"}>
      <PedirLink status={status} measure={measure} />
    </div>
  );
}
