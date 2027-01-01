import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import JoinGroupLink from "@/components/JoinGroupLink";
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

const HOW_IT_WORKS = [
  { lead: "Cada semana aviso", rest: " en el grupo qué panes salen en la tanda." },
  { lead: "Pedís por privado", rest: ", hasta la fecha límite de cada tanda." },
  { lead: "Pagás por transferencia.", rest: " Cuando se acredita, te aviso que tu pedido está reservado." },
  { lead: "Retirás tu pan", rest: " o te lo llevo." },
];

// v75: un grupo por zona. Sin link de una zona, su fila queda en gris con
// "Muy pronto"; sin ningún link, el texto de Instagram. Zona sur se muestra u
// oculta desde lib/zones.ts.
// v82 · Web 2027: una columna pensada para el celular, sin menú ni pie (se llega
// desde un link de WhatsApp). Referencia: _design/design_cambios_v82/pantallas_actualizadas/grupo.html.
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
        <p className="principal">Panes sin conservantes ni aditivos. Preventa semanal.</p>

        {anyInvite ? (
          <>
            <h2 className="medio">{ZONA_SUR_VISIBLE ? <>ELEGÍ <b>TU ZONA</b></> : <>ZONA <b>DE ENTREGA</b></>}</h2>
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
            <p className="grupo__nota">Solo escribo yo. Podés salir cuando quieras.</p>
          </>
        ) : (
          <p className="principal">
            Escribinos por Instagram <a href={INSTAGRAM_URL} rel="noopener">@brot.74</a> para sumarte.
          </p>
        )}

        <h2 className="medio">CÓMO <b>FUNCIONA</b></h2>
        <ol className="funciona">
          {HOW_IT_WORKS.map(({ lead, rest }, i) => (
            <li key={lead}><span aria-hidden="true">0{i + 1}</span><p><b>{lead}</b>{rest}</p></li>
          ))}
        </ol>
      </main>
    </Web2027>
  );
}
