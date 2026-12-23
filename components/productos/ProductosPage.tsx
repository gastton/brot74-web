import Image from "next/image";
import PedirLink, { type PedirStatus } from "@/components/web2027/PedirLink";
import SiteShell from "@/components/web2027/SiteShell";

// v80 · /productos 2027: catálogo fijo con los productos y las fotos del admin.
// Referencia: _design/design_cambios_v80/pantallas_actualizadas/productos.html.
export interface ProductoEditorial {
  id: number;
  name: string;
  description: string;
  weight: string;
  imageUrl: string;
  focalX: number;
  focalY: number;
  imageScale: number;
}

function Pan({ p, eager }: { p: ProductoEditorial; eager: boolean }) {
  const focal = `${p.focalX}% ${p.focalY}%`;
  return (
    <article className="pan aparece" id={`producto-${p.id}`}>
      <div className="pan__foto">
        {p.imageUrl ? (
          <Image
            src={p.imageUrl}
            alt={p.name}
            fill
            sizes="(min-width: 1101px) 24vw, (min-width: 601px) 48vw, 100vw"
            loading={eager ? "eager" : "lazy"}
            // Mismo encuadre y zoom que la vista previa del admin (FocalPicker).
            style={p.imageScale < 1
              ? { objectFit: "contain" }
              : { objectFit: "cover", objectPosition: focal, transform: `scale(${p.imageScale})`, transformOrigin: focal }}
          />
        ) : (
          <span className="pan__vacia" aria-hidden="true">{p.name}</span>
        )}
      </div>
      <div className="pan__texto">
        <h2>{p.name}</h2>
        {p.description && <p>{p.description}</p>}
        {p.weight && <p className="pan__peso">{p.weight}</p>}
      </div>
    </article>
  );
}

export default function ProductosPage({ products, status }: { products: ProductoEditorial[]; status: PedirStatus }) {
  return (
    <SiteShell page="productos" status={status}>
      <section className="panes__cab">
        <h1 className="titulo">Lo que sale<br />del horno</h1>
        <p className="principal">
          Harinas, agua, sal y tiempo. Lo que hay en cada hornada depende de la fecha
          {status.onlineOrders ? ": lo ves al elegirla." : " y lo avisamos en el grupo."}
        </p>
      </section>
      <section className="panes" aria-label="Panes">
        {products.map((p, i) => <Pan key={p.id} p={p} eager={i < 2} />)}
      </section>
      <section className="cierre sobre-navy">
        <h2 className="titulo titulo--abre">¿Cuál va a ser tu BROT?</h2>
        <PedirLink status={status} />
      </section>
    </SiteShell>
  );
}
