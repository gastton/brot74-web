import type { ReactNode } from "react";

// v84: glifos propios de los pasos de /grupo. Decorativos; el azul sale de
// currentColor y los calados son del crema del fondo.
function Glifo({ children }: { children: ReactNode }) {
  return (
    <span className="glifo" aria-hidden="true">
      <svg viewBox="0 0 256 256" fill="currentColor">{children}</svg>
    </span>
  );
}

export function GlifoAviso() {
  return (
    <Glifo>
      <g transform="translate(-4 6) rotate(-16 128 128)">
        <path d="M40 92H62V164H40A22 22 0 0 1 18 142V114A22 22 0 0 1 40 92z" />
        <path d="M36 174H64V216A14 14 0 0 1 36 216z" />
        <path d="M73 91C104 86 132 70 156 46V210C132 186 104 170 73 165z" />
        <ellipse cx="160" cy="128" rx="25" ry="86" stroke="#f2ece0" strokeWidth="9" paintOrder="stroke" />
        <path d="M158 102C176 102 176 154 158 154" fill="none" stroke="#f2ece0" strokeWidth="10" strokeLinecap="round" />
        <path d="M204 84L226 62M212 128H242M204 172L226 194" fill="none" stroke="currentColor" strokeWidth="13" strokeLinecap="round" />
      </g>
    </Glifo>
  );
}

export function GlifoPedido() {
  return (
    <Glifo>
      <path d="M58 34H198A32 32 0 0 1 230 66V152A32 32 0 0 1 198 184H114L66 222V184H58A32 32 0 0 1 26 152V66A32 32 0 0 1 58 34z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
      <g fill="#f2ece0">
        <circle cx="82" cy="109" r="14" />
        <circle cx="128" cy="109" r="14" />
        <circle cx="174" cy="109" r="14" />
      </g>
    </Glifo>
  );
}

export function GlifoPago() {
  return (
    <Glifo>
      <path d="M31.2 92.8A103 103 0 0 1 219.8 81.2" fill="none" stroke="currentColor" strokeWidth="17" strokeLinecap="round" />
      <path d="M199.1 85.3L233.4 64.7L225.8 121.2Z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
      <path d="M224.8 163.2A103 103 0 0 1 36.2 174.8" fill="none" stroke="currentColor" strokeWidth="17" strokeLinecap="round" />
      <path d="M56.9 170.7L22.6 191.3L30.2 134.8Z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
      <circle cx="128" cy="128" r="62" />
      <path transform="translate(128 128) scale(.94) translate(-128 -128)" d="M152 107c-3-11-12-15.500-24-15.500-14 0-24.500 7-24.500 18 0 12 10.500 15.500 24.500 18s24.500 6.500 24.500 19c0 11.500-10.500 17.500-24.500 17.500-12.500 0-22-4.500-25-15.500M128 78v13M128 165v13" fill="none" stroke="#f2ece0" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
    </Glifo>
  );
}

export function GlifoEntrega() {
  return (
    <Glifo>
      <g stroke="currentColor" strokeWidth="10" strokeLinejoin="round">
        <path d="M14 58H150V188H14z" />
        <path d="M168 92H206L242 134V188H168z" />
      </g>
      <path d="M182 106H200L222 133H182z" fill="#f2ece0" stroke="#f2ece0" strokeWidth="5" strokeLinejoin="round" />
      <path transform="translate(82 116) scale(1.45)" d="M-20 24V-3C-31 -8 -28 -25 -12 -25H12C28 -25 31 -8 20 -3V24z" fill="#f2ece0" stroke="#f2ece0" strokeWidth="5" strokeLinejoin="round" />
      <g stroke="#f2ece0" strokeWidth="11">
        <circle cx="62" cy="194" r="27" />
        <circle cx="196" cy="194" r="27" />
      </g>
      <g fill="#f2ece0">
        <circle cx="62" cy="194" r="9" />
        <circle cx="196" cy="194" r="9" />
      </g>
    </Glifo>
  );
}
