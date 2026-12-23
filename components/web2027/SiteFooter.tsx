import Link from "next/link";
import { INSTAGRAM_URL, SPOTIFY_URL } from "./links";

export default function SiteFooter({ page }: { page: "home" | "productos" }) {
  const base = page === "home" ? "" : "/";
  return (
    <footer className="pie">
      <div className="pie__cols">
        <p className="titulo titulo--2">Harinas,<br />agua, sal<br />y tiempo.</p>
        <div>
          <b>PEDIR</b>
          <Link href="/grupo">Grupo de WhatsApp</Link>
          <Link href={`${base}#pedir`}>Cómo pedir</Link>
        </div>
        <div className="solo-ancho">
          <b>BROT 74</b>
          <Link href="/productos">Panes</Link>
          <Link href={`${base}#nombre`}>Por qué BROT 74</Link>
        </div>
        <div>
          <b>SEGUINOS</b>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={SPOTIFY_URL} target="_blank" rel="noopener noreferrer">Nuestra playlist</a>
        </div>
      </div>
      <div className="pie__legal"><span>© 2027 BROT 74</span><span>Mendiolaza, Córdoba</span></div>
    </footer>
  );
}
