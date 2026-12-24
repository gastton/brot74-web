import Image from "next/image";
import Link from "next/link";
import { GROUP_STEPS, howItWorksSteps } from "@/lib/howItWorks";
import { ZONA_SUR_VISIBLE } from "@/lib/zones";
import { INSTAGRAM_URL } from "@/components/web2027/links";
import PedirLink, { type PedirStatus } from "@/components/web2027/PedirLink";
import SiteShell from "@/components/web2027/SiteShell";

// Estado calculado en el servidor (app/page.tsx).
export type LandingStatus = PedirStatus;

const IMG = "/assets/web-2027/img";

const INSTAGRAM_PHOTOS = [
  { src: `${IMG}/ig-1-hogaza.jpg`, alt: "Hogaza cortada al medio, con la miga a la vista", width: 900, height: 900 },
  { src: `${IMG}/ig-2-semillas.jpg`, alt: "Pancito con semillas en un plato, con luz de ventana", width: 900, height: 900 },
  { src: `${IMG}/ig-3-baguette.jpg`, alt: "Baguette de masa madre sobre una mesa de madera clara", width: 900, height: 900 },
  { src: `${IMG}/ig-4-dtox.jpg`, alt: "Bollitos de cúrcuma recién salidos del horno", width: 900, height: 900 },
  { src: `${IMG}/ig-5-pandulce.jpg`, alt: "Porción de pan dulce en un plato", width: 900, height: 900 },
];

// v82 · Landing 2027. Referencia: _design/design_cambios_v82/pantallas_actualizadas/landing.html.
export default function HomeLanding({ status, mpCheckout }: { status: LandingStatus; mpCheckout: boolean }) {
  // Con "Pedidos online" prendido los pasos son los del flujo de fechas.
  const steps = status.onlineOrders ? howItWorksSteps(mpCheckout) : GROUP_STEPS;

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
            alt="Hogaza de masa madre sobre una tabla de madera oscura"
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
            <p>Buscábamos una palabra que hablara de pan y tuviera identidad propia. <b>Brot</b> significa pan en alemán, y en Alemania el pan es cultura, tradición y vida cotidiana.</p>
            <p><b>74</b> es la hidratación de nuestra masa madre. Nuestra identidad está en ese número.</p>
          </div>
        </div>
        <div className="nombre__par">
          <div className="foto aparece">
            <Image src={`${IMG}/landing-rebanada-aire.jpg`} alt="Rebanada de EL BROT servida en un plato" fill sizes="(min-width: 861px) 35vw, 50vw" />
          </div>
          {/* La rebanada del logo coincide en tamaño y altura con la de la foto: si cambia la foto, ajustar .nombre__logo img. "-aire": la foto de la entrega con margen de madera agregado, para que el plato no toque el borde. */}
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

      <section className="tres" aria-label="Cómo trabajamos">
        <div>
          <h2 className="titulo titulo--2">Pocos panes</h2>
          <p>Horneamos por tandas y para fechas fijas.</p>
          <Link href="/productos">Ver los panes</Link>
        </div>
        <div>
          <h2 className="titulo titulo--2">Por pedido</h2>
          <p>Nos pedís antes, así tu BROT sale recién hecho.</p>
        </div>
        <div>
          <h2 className="titulo titulo--2">En tu casa</h2>
          <p>Te lo llevamos el día de entrega. Si preferís, pasás a buscarlo.</p>
        </div>
      </section>

      <section className="fila pedir" id="pedir">
        <div className="foto aparece">
          <Image src={`${IMG}/landing-bolsa.jpg`} alt="Bolsa kraft con bollitos, lista para entregar" fill sizes="(min-width: 861px) 42vw, 100vw" />
        </div>
        <div className="pedir__texto">
          <div>
            <p className="medio">ZONA NORTE{ZONA_SUR_VISIBLE && " · ZONA SUR"}</p>
            <h2 className="titulo">Cómo <br />pedir</h2>
          </div>
          <div>
            <ol className="pasos">
              {steps.map(({ n, t, d }) => (
                <li key={n}><span aria-hidden="true">0{n}</span><div><h3>{t}</h3><p>{d}</p></div></li>
              ))}
            </ol>
            <PedirLink status={status} measure />
          </div>
        </div>
      </section>

      <section className="fila madre" aria-labelledby="madre">
        <div className="madre__texto">
          <div>
            <p className="medio">NUESTRA <b>MASA MADRE</b></p>
            <h2 className="titulo" id="madre">La reina<br />madre</h2>
          </div>
          <div className="principal">
            <p><b>Harina, agua y tiempo.</b> Está viva, la alimentamos y es la que hace crecer cada pan.</p>
            <p>De ella salen la miga, el sabor y el aroma. No se la puede apurar: el tiempo y la paciencia hacen el resto.</p>
          </div>
          <p className="medio madre__cierre">ASÍ DE SIMPLE. <b>COMO EL PAN.</b></p>
        </div>
        <div className="foto aparece">
          <Image src={`${IMG}/landing-masa-madre.jpg`} alt="Masa madre estirándose en hilos al levantar la tapa del frasco" fill sizes="(min-width: 861px) 42vw, 100vw" />
        </div>
      </section>

      <section className="ig" aria-labelledby="ig">
        <div className="ig__cab">
          <h2 className="titulo titulo--2" id="ig">Seguinos en Instagram</h2>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="BROT 74 en Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2.1" y="2.1" width="19.8" height="19.8" rx="5.6" />
              <circle cx="12" cy="12" r="4.6" />
              <circle cx="17.9" cy="6.1" r="1.45" fill="currentColor" stroke="none" />
            </svg>
            brot.74
          </a>
        </div>
        <div className="ig__fotos aparece">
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
