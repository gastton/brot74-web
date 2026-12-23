import localFont from "next/font/local";

// v79: fuentes de la web 2027 (OFL, licencias junto a los woff2). Se cargan acá y
// no en app/layout.tsx para que solo las precarguen la landing, /productos y /grupo.
const anton = localFont({
  src: "../../public/assets/web-2027/fonts/anton-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = localFont({
  src: "../../public/assets/web-2027/fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const web2027Fonts = `${anton.variable} ${inter.variable}`;
