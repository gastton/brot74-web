import { FLOUR_LABELS, FLOUR_TYPES, flourLevel, type FlourType } from "@/lib/flourType";

// v73 · Escala de harina chica (3 pasos que se llenan + nombre), para las tarjetas
// del flujo de pedido. Sin dato cargado no se muestra.
const STEP_COLORS = ["#E3D3B4", "#B08156", "#5E3F2A"];

export default function FlourScale({ value }: { value: string }) {
  const level = flourLevel(value);
  if (level === 0) return null;
  return (
    <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[.14em] text-stone">
      <span className="flex gap-[3px]" aria-hidden="true">
        {FLOUR_TYPES.map((t, i) => (
          <span
            key={t}
            className="block h-[6px] w-4"
            style={i < level ? { background: STEP_COLORS.at(i) } : { boxShadow: "inset 0 0 0 1px rgba(14,35,60,.22)" }}
          />
        ))}
      </span>
      {FLOUR_LABELS[value as FlourType]}
    </span>
  );
}
