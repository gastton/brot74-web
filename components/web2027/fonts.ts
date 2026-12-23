import localFont from "next/font/local";

// v77: fuentes de la web 2027 (OFL, licencia junto a los woff2). Se cargan acá y
// no en app/layout.tsx para que solo las precarguen la landing y /productos.
const gothic = localFont({
  src: "../../public/assets/web-2027/fonts/special-gothic-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--font-gothic",
  display: "swap",
});

const gothicCondensed = localFont({
  src: "../../public/assets/web-2027/fonts/special-gothic-condensed-one-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-gothic-cond",
  display: "swap",
});

export const web2027Fonts = `${gothic.variable} ${gothicCondensed.variable}`;
