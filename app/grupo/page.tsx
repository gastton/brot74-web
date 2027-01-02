import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import JoinGroupLink from "@/components/JoinGroupLink";
import { GlifoAviso, GlifoEntrega, GlifoPago, GlifoPedido } from "@/components/web2027/GrupoGlifos";
import { INSTAGRAM_URL } from "@/components/web2027/links";
import Web2027 from "@/components/web2027/Web2027";
import { getGroupInviteUrls, type GroupZone } from "@/lib/whatsappGroup";
import { ZONA_SUR_VISIBLE } from "@/lib/zones";

// Link único para compartir el grupo de WhatsApp con vista previa propia.
// No agregar un redirect del servidor a chat.whatsapp.com: el bot de WhatsApp
// lo seguiría y mostraría la vista previa genérica del grupo.
// La imagen sale de opengraph-image.jpg / twitter-image.jpg de esta carpeta.
const OG_TITLE = "BROT 74 · Pan de masa madre";
const OG_DESCRIPTION = "Sin conservantes ni aditivos. Preventa semanal · @brot.74";
const DESCRIPTION = "Pan de masa madre hecho con harina, agua, sal y tiempo. Avisamos cada hornada por acá.";

// El openGraph de la ruta reemplaza entero al del layout: se repiten siteName, locale y type.
export const metadata: Metadata = {
  title: "Sumate al grupo de BROT 74",
  description: DESCRIPTION,
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: "/grupo",
    siteName: "BROT 74",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
  },
};

export const viewport: Viewport = { themeColor: "#1f3a5f" };

const NOTA = "Solo escribo yo. Podés salir cuando quieras.";

const HOW_IT_WORKS = [
  { Glifo: GlifoAviso, lead: "Cada semana aviso", rest: " en el grupo qué panes salen en la tanda." },
  { Glifo: GlifoPedido, lead: "Pedís por privado", rest: ", hasta la fecha límite de cada tanda." },
  { Glifo: GlifoPago, lead: "Pagás por transferencia.", rest: " Cuando se acredita, te aviso que tu pedido está reservado." },
  { Glifo: GlifoEntrega, lead: "Te llevo tu pan", rest: " o lo pasás a buscar." },
];

// v75: un grupo por zona. Zona sur se muestra u oculta desde lib/zones.ts.
// v84: con una sola zona, un botón a todo el ancho. Con las dos, la lista para
// elegir (sin link, la fila queda en gris con "Muy pronto"). Sin ningún link,
// el texto de Instagram.
// Una columna pensada para el celular, sin menú ni pie (se llega desde un link
// de WhatsApp). Referencia: _design/design_cambios_v84/pantallas_actualizadas/grupo.html.
export default function GrupoPage() {
  const inviteUrls = getGroupInviteUrls();
  const zones: { zone: GroupZone; name: string; localities: string; href: string | null }[] = [
    { zone: "norte", name: "Zona norte", localities: "Mendiolaza\u00a0/ Villa Allende", href: inviteUrls.norte },
    ...(ZONA_SUR_VISIBLE
      ? [{ zone: "sur" as const, name: "Zona sur", localities: "Alta Gracia\u00a0/ RP C45", href: inviteUrls.sur }]
      : []),
  ];
  const anyInvite = zones.some(({ href }) => href);

  return (
    <Web2027>
      <main className="grupo">
        <Link className="grupo__logo" href="/" aria-label="BROT 74, ir a la web">
          <Image src="/assets/web-2027/logo/logo-horizontal-navy.svg" alt="BROT 74" width={2637} height={1520} loading="eager" unoptimized />
        </Link>
        <h1 className="titulo">Sumate<br />al grupo</h1>
        <p className="principal">
          Pan de masa madre, por pedido.
          {!ZONA_SUR_VISIBLE && <> Entregas en <b>Mendiolaza</b> y <b>Villa&nbsp;Allende</b>.</>}
        </p>

        {!anyInvite ? (
          <p className="principal">
            Escribinos por Instagram <a href={INSTAGRAM_URL} rel="noopener">@brot.74</a> para sumarte.
          </p>
        ) : ZONA_SUR_VISIBLE ? (
          <>
            <h2 className="medio">ELEGÍ <b>TU ZONA</b></h2>
            <ul className="zonas">
              {zones.map(({ zone, name, localities, href }) => (
                <li key={zone} className={href ? "zona" : "zona zona--pronto"}>
                  <div>
                    <h3>{name}</h3>
                    <p>{localities}</p>
                  </div>
                  {href ? <JoinGroupLink href={href} zone={zone} zoneName={name} /> : <span className="zona__pronto">Muy pronto</span>}
                </li>
              ))}
            </ul>
            <p className="grupo__nota grupo__nota--zonas">{NOTA}</p>
          </>
        ) : (
          <>
            {inviteUrls.norte && <JoinGroupLink href={inviteUrls.norte} zone="norte" zoneName="Zona norte" ancho />}
            <p className="grupo__nota">{NOTA}</p>
          </>
        )}

        <ol className="funciona" aria-label="Cómo funciona">
          {HOW_IT_WORKS.map(({ Glifo, lead, rest }) => (
            <li key={lead}><Glifo /><p><b>{lead}</b>{rest}</p></li>
          ))}
        </ol>
      </main>
    </Web2027>
  );
}
