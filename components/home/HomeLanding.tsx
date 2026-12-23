import Image from "next/image";
import Link from "next/link";
import { GROUP_STEPS, howItWorksSteps } from "@/lib/howItWorks";
import { INSTAGRAM_URL } from "@/components/web2027/links";
import PedirLink, { type PedirStatus } from "@/components/web2027/PedirLink";
import SiteShell from "@/components/web2027/SiteShell";

// Estado calculado en el servidor (app/page.tsx).
export type LandingStatus = PedirStatus;

const IMG = "/assets/web-2027/img";

const INSTAGRAM_PHOTOS = [
  { src: `${IMG}/ig-1-hogaza.jpg`, alt: "Hogaza sobre una tabla de madera", width: 700, height: 700 },
  { src: `${IMG}/ig-2-masa-madre.jpg`, alt: "Masa madre estirándose en hilos", width: 768, height: 1095 },
  { src: `${IMG}/ig-3-el-brot.jpg`, alt: "EL BROT cortado en rebanadas", width: 700, height: 700 },
  { src: `${IMG}/ig-4-rodajas.jpg`, alt: "Panera con panes en rebanadas", width: 700, height: 700 },
  { src: `${IMG}/ig-5-canasta.jpg`, alt: "Panes enteros en una canasta", width: 700, height: 700 },
];

// v78 · Landing 2027. Referencia: _design/design_cambios_v78/pantallas_actualizadas/landing.html.
export default function HomeLanding({ status, mpCheckout }: { status: LandingStatus; mpCheckout: boolean }) {
  // Con "Pedidos online" prendido los pasos son los del flujo de fechas.
  const steps = status.onlineOrders ? howItWorksSteps(mpCheckout).map((s) => ({ lead: s.t, rest: "" })) : GROUP_STEPS;

  return (
    <SiteShell page="home" status={status}>
      <section className="fila hero">
        <div className="hero__texto">
          <div>
            <p className="medio">MICROPANADERÍA DE <b>MASA MADRE</b></p>
            <h1 className="titulo">Panes de<br />fermentación<br />natural</h1>
          </div>
          <div className="hero__pie">
            <ul className="principal">
              <li><b>Sin conservantes</b> ni aditivos</li>
              <li><b>El tiempo</b> como parte de la receta</li>
              <li><b>El pan</b> como debe ser</li>
            </ul>
            <div className="hero__acciones">
              <PedirLink status={status} measure />
              <Link href="/productos">Ver los panes</Link>
            </div>
          </div>
        </div>
        <div className="foto">
          <Image
            src={`${IMG}/landing-hero.jpg`}
            alt="Hogaza de masa madre sobre la rejilla, recién horneada"
            fill
            sizes="(min-width: 861px) 59vw, 100vw"
            preload
          />
        </div>
      </section>

      <section className="fila nombre sobre-navy" id="nombre">
        <div className="nombre__texto">
          <h2 className="titulo titulo--abre">¿Por qué<br />BROT 74?</h2>
          <div className="principal">
            <p><b>Brot</b> es pan en alemán.</p>
            <p><b>74</b>, la hidratación de nuestra masa madre.</p>
          </div>
        </div>
        <div className="nombre__par">
          <div className="foto">
            <Image src={`${IMG}/landing-rebanada.jpg`} alt="Rebanada de EL BROT servida en un plato" fill sizes="(min-width: 861px) 35vw, 50vw" />
          </div>
          {/* La rebanada del logo coincide en tamaño y altura con la de la foto: si cambia la foto, ajustar .nombre__logo img. */}
          <div className="nombre__logo">
            <Image
              src="/assets/web-2027/logo/logo-apilado-navy.svg"
              alt="Logo de BROT 74: la misma rebanada, con el nombre debajo"
              width={1139}
              height={1562}
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="fila pedir" id="pedir">
        <div className="foto">
          <Image src={`${IMG}/landing-bolsa.jpg`} alt="Bolsa kraft con bollitos, lista para entregar" fill sizes="(min-width: 861px) 42vw, 100vw" />
        </div>
        <div className="pedir__texto">
          <div>
            <p className="medio">ZONA NORTE · ZONA SUR</p>
            <h2 className="titulo">Cómo <br />pedir</h2>
          </div>
          <div>
            <ol className="pasos">
              {steps.map(({ lead, rest }, i) => (
                <li key={lead} className="principal"><span aria-hidden="true">0{i + 1}</span><p><b>{lead}</b>{rest}</p></li>
              ))}
            </ol>
            <PedirLink status={status} label="Sumate al grupo" measure />
          </div>
        </div>
      </section>

      <section className="ig" aria-labelledby="ig">
        <div className="ig__cab">
          <h2 className="titulo titulo--2" id="ig">Seguinos en Instagram</h2>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@brot.74</a>
        </div>
        <div className="ig__fotos">
          {INSTAGRAM_PHOTOS.map((photo) => (
            <a key={photo.src} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <Image {...photo} alt={photo.alt} sizes="(min-width: 861px) 19vw, 50vw" />
            </a>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
