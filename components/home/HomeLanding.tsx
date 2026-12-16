"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import "./HomeLanding.css";
import { track } from "@vercel/analytics";
import { groupHowItWorksSteps, howItWorksSteps, type HowItWorksStep } from "@/lib/howItWorks";
import WhatsAppIcon from "@/components/WhatsAppIcon";

// v59: estado de pedidos, calculado en el servidor (app/page.tsx) con la misma
// fuente que el flujo de pedidos. open = hay una fecha para pedir.
// v75: onlineOrders = toggle "Pedidos online" del admin (apagado: el CTA lleva a
// /grupo); surGroup = ya hay link al grupo de Zona sur (cambia el paso 1).
export type LandingStatus = { open: boolean; onlineOrders: boolean; surGroup: boolean };

interface HomeLandingProps {
  onReservar: () => void;
  status: LandingStatus;
  mpCheckout: boolean;
}

const INSTAGRAM_URL = "https://www.instagram.com/brot.74";
const SPOTIFY_URL = "https://open.spotify.com/playlist/5THFMx0y0L6i4edzPFUk1b";

// v50: landing v3.3 (nórdico editorial). Conversión a React de
// _design/design_cambios_v50/pantallas_actualizadas/landing.html (fuente de
// verdad de estilos y comportamiento; ver manifest.json → manual_steps).
// Cambios respecto del HTML estático:
// - Los CTA "Elegí tu BROT" son <button onClick={onReservar}> que usan el
//   router del sitio (buildFlowUrl de BRT-95), no un <a href> a un anchor.
// - Las fotos van con next/image en vez de <img> planas.
// - El script de scroll (menú + barra mobile) pasó a un useEffect.
// Pill de estado (menú, hero y barra mobile): punto + texto. Abierto: "Elegí tu BROT"
// con punto ámbar que late. Cerrado: "Avisame cuando abra" con punto terracota fijo.
// Los dos llevan al flujo de pedidos, que con 0 fechas abiertas muestra "Pedidos
// cerrados". El estado se dice con texto, no solo con color.
function StatusButton({ open, onClick, btnRef }: { open: boolean; onClick: () => void; btnRef?: React.Ref<HTMLButtonElement> }) {
  return (
    <button type="button" className="btn st" onClick={onClick} ref={btnRef}>
      <span className="st-dot" aria-hidden="true" />
      {open ? "Elegí tu BROT" : "Tu próximo BROT"}
    </button>
  );
}

// v75: con "Pedidos online" apagado el CTA es un link a /grupo (ahí se elige la
// zona y se entra al grupo de WhatsApp). Sin punto de estado: el estado vive en
// el grupo. Mismo texto en menú, hero y barra mobile.
function GroupButton({ iconSize, btnRef }: { iconSize: number; btnRef?: React.Ref<HTMLAnchorElement> }) {
  return (
    <Link className="btn wa" href="/grupo" ref={btnRef} onClick={() => track("landing_cta_click")}>
      <WhatsAppIcon size={iconSize} />
      Pedí tu BROT
    </Link>
  );
}

// Descripción de un paso; si trae link, esa palabra va linkeada (paso 1 → /grupo).
// Link interno a /grupo (no directo a chat.whatsapp.com) para reusar su respaldo y su medición.
function stepDescription({ d, link }: HowItWorksStep) {
  if (!link) return d;
  const i = d.indexOf(link.text);
  if (i < 0) return d;
  return (
    <>
      {d.slice(0, i)}
      <a href={link.href}>{link.text}</a>
      {d.slice(i + link.text.length)}
    </>
  );
}

function InstagramIcon({ strokeWidth }: { strokeWidth: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

interface MediaProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}

function Media({ src, alt, sizes, priority }: MediaProps) {
  return (
    <div className="media">
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
    </div>
  );
}

export default function HomeLanding({ onReservar, status, mpCheckout }: HomeLandingProps) {
  const barRef = useRef<HTMLElement>(null);
  const mbarRef = useRef<HTMLDivElement>(null);
  // Botón del hero: <button> con pedidos online, <a> a /grupo sin ellos (v75).
  const heroBtnRef = useRef<HTMLButtonElement>(null);
  const heroLinkRef = useRef<HTMLAnchorElement>(null);
  const online = status.onlineOrders;

  // Menú fijo: transparente sobre el hero → .solid al scrollear (>40px) → .off
  // al bajar pasados 480px (reaparece al subir). Barra mobile (.mbar): aparece
  // recién cuando el botón del hero sale de pantalla. Se togglean clases
  // directo en el DOM (como el script de la referencia) para no re-renderizar
  // en cada evento de scroll.
  useEffect(() => {
    const bar = barRef.current;
    const mbar = mbarRef.current;
    const heroBtn = heroBtnRef.current ?? heroLinkRef.current;
    if (!bar) return;

    let last = window.scrollY;
    function update() {
      const y = window.scrollY;
      if (mbar && heroBtn) mbar.classList.toggle("on", heroBtn.getBoundingClientRect().bottom < 0);
      bar!.classList.toggle("solid", y > 40);
      bar!.classList.toggle("off", y > 480 && y > last + 2);
      if (y < last - 2 || y <= 480) bar!.classList.remove("off");
      last = y;
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className={`brot-landing${online && !status.open ? " cerrado" : ""}`}>
      {/* Menú fijo */}
      <header className="bar" ref={barRef}>
        <div className="wrap">
          <a className="brand" href="#top">
            <Image src="/assets/logo-sello-mono-navy-transparente.png" alt="" width={2400} height={2400} />
            <span>BROT <em>74</em></span>
          </a>
          <nav className="nav">
            <Link className="hide-m" href="/productos">Productos</Link>
            <a className="hide-m" href="#pedir">Cómo pedir</a>
            <a className="ig hide-m" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon strokeWidth={1.6} />
            </a>
            {online ? <StatusButton open={status.open} onClick={onReservar} /> : <GroupButton iconSize={17} />}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <div className="hero" id="top">
        <div className="media">
          <Image
            src="/assets/landing-hero.webp"
            alt="Pan de masa madre recién horneado, con corte y harina"
            fill
            sizes="100vw"
            priority
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="hero-card">
          <div className="rule"></div>
          <div className="eyebrow">Micropanadería de masa madre</div>
          <h1>Panes de fermentación natural, <i>como debe ser.</i></h1>
          <div className="hero-actions">
            {online ? (
              <StatusButton open={status.open} onClick={onReservar} btnRef={heroBtnRef} />
            ) : (
              <GroupButton iconSize={17} btnRef={heroLinkRef} />
            )}
            {/* v70 · acceso al catálogo fijo (/productos): link secundario, el botón sigue siendo el CTA */}
            <Link className="link" href="/productos">Ver productos</Link>
          </div>
        </div>
      </div>

      {/* Idea */}
      <section id="idea">
        <div className="wrap">
          <div className="grid">
            <div className="idea-a">
              <Media
                src="/assets/landing-idea-1.webp"
                alt="Miga abierta de un pan de masa madre cortado al medio"
                sizes="(min-width: 861px) 40vw, 100vw"
              />
              <div className="idea-txt">
                <div className="eyebrow">Idea</div>
                <h2>Pocos panes, mucho tiempo.</h2>
                <p>
                  El concepto es básico: pocos panes, elaborados con productos naturales, sin conservantes ni
                  aditivos. Y el tiempo como parte fundamental del proceso.
                </p>
              </div>
            </div>
            <div className="idea-b">
              <Media
                src="/assets/landing-idea-2.webp"
                alt="Baguette de masa madre sobre mesa de madera"
                sizes="(min-width: 861px) 40vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Frase destacada */}
      <div className="wrap">
        <figure className="quote" style={{ margin: 0 }}>
          <div className="rule"></div>
          <blockquote>Harinas,<br />agua y sal.</blockquote>
          <figcaption>El tiempo y la paciencia hacen el resto</figcaption>
        </figure>
      </div>

      {/* Por qué BROT 74 */}
      <section className="porque" id="porque">
        <div className="wrap">
          <div className="grid">
            <div className="porque-img">
              <Media
                src="/assets/landing-porque.webp"
                alt="Porción servida en plato de cerámica"
                sizes="(min-width: 861px) 40vw, 100vw"
              />
            </div>
            <div className="porque-txt">
              <div className="eyebrow">El nombre</div>
              <h2>¿Por qué BROT 74?</h2>
              <p>
                Buscábamos una palabra que hablara de pan y tuviera identidad propia. Brot significa pan en alemán,
                y en Alemania el pan es cultura, tradición y vida cotidiana.
              </p>
            </div>
            {/* v61: el 74% sale del texto y pasa a ser hermano en la grilla (junto a la foto de masa madre
               en desktop); el cierre "Así de simple. Como el pan." va aparte, sobrio. */}
            <div className="porque-num">
              <div className="num">
                <strong>74<small>%</small></strong>
                <p>Nuestra identidad está en ese número: es la hidratación de nuestra masa madre.</p>
              </div>
            </div>
            <figure className="mm">
              <Media
                src="/assets/landing-masamadre.webp"
                alt="Masa madre estirándose en hilos al levantar la tapa del frasco"
                sizes="(min-width: 861px) 40vw, 100vw"
              />
              <figcaption>La reina madre</figcaption>
            </figure>
            <div className="cierre">
              <p><span>Así de simple.</span><span>Como el pan.</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo pedir */}
      <section id="pedir">
        <div className="wrap">
          <div className="grid">
            <div className="pedir-txt">
              <div className="eyebrow">Cómo pedir</div>
              <h2>Pedís hoy, retirás cuando esté listo.</h2>
              <p>
                Somos una micropanadería: horneamos pocos panes, por tandas y para fechas fijas. Por eso trabajamos
                con pedidos anticipados. Así tu BROT lo retirás recién hecho.
              </p>
              <ol className="steps">
                {(online ? howItWorksSteps(mpCheckout, { whatsappGroup: true }) : groupHowItWorksSteps(status.surGroup)).map((s) => (
                  <li key={s.n} className="step">
                    <span className="step-n">0{s.n}</span>
                    <div>
                      <h3>{s.t}</h3>
                      <p>{stepDescription(s)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="pedir-img">
              <Media
                src="/assets/landing-retiro.png"
                alt="Bolsa kraft con panes lista para retirar"
                sizes="(min-width: 861px) 40vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer (v60): crema, sello navy. v62: playlist e íconos. v67: compacto, bandera de Mendiolaza y "Música" */}
      <footer className="ft" id="contacto">
        <div className="wrap">
          <div className="ft-top">
            <div className="ft-brand">
              <Image src="/ramillete-mono-navy.png" alt="BROT 74" width={832} height={1295} />
              <p>Micropanadería de masa madre.</p>
            </div>
            <dl className="ft-info">
              <div>
                <dt>Dónde</dt>
                <dd className="ico">
                  <Image className="flag" src="/assets/bandera-mendiolaza.png" alt="Bandera de Mendiolaza" width={256} height={195} />
                  <span>Mendiolaza · Córdoba</span>
                </dd>
              </div>
              <div>
                <dt>Seguinos</dt>
                <dd>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="ico">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                      <rect x="2.1" y="2.1" width="19.8" height="19.8" rx="5.6" />
                      <circle cx="12" cy="12" r="4.6" />
                      <circle cx="17.9" cy="6.1" r="1.45" fill="currentColor" stroke="none" />
                    </svg>
                    <span>@brot.74</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt>Pedidos</dt>
                <dd>
                  <a href="/grupo" className="ico">
                    <WhatsAppIcon size={18} />
                    <span>Grupo de WhatsApp</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt>Música</dt>
                <dd>
                  <a href={SPOTIFY_URL} target="_blank" rel="noopener noreferrer" className="ico">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9.9" />
                      <path d="M6.9 9.2c3.4-1 7.2-.7 10.2 1" />
                      <path d="M7.6 12.5c2.8-.8 5.8-.5 8.3.9" />
                      <path d="M8.3 15.7c2.2-.6 4.4-.4 6.3.7" />
                    </svg>
                    <span>Nuestra playlist</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="f-legal">
            <span>© 2026 BROT 74</span>
            <span>Harinas, agua y sal</span>
          </div>
        </div>
      </footer>

      {/* Barra mobile (≤860px): aparece cuando el botón del hero sale de pantalla */}
      <div className="mbar" ref={mbarRef}>
        <a className="ig" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <InstagramIcon strokeWidth={1.8} />
        </a>
        {online ? <StatusButton open={status.open} onClick={onReservar} /> : <GroupButton iconSize={20} />}
      </div>
    </div>
  );
}
