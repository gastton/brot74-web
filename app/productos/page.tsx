import type { Metadata, Viewport } from "next";
import ProductosPage, { type ProductoEditorial } from "@/components/productos/ProductosPage";
import { prisma } from "@/lib/db";
import { getFeatureFlags } from "@/lib/featureFlags";
import { nextBake } from "@/lib/nextBake";
import { getOpenSlots } from "@/lib/openSlots";

// Catálogo fijo de productos, siempre igual (el flujo de pedidos solo los muestra
// con una fecha abierta). Sin precios ni stock: cambian por tanda. El botón de pedir
// depende de "Pedidos online" y de si hay fecha abierta (misma fuente que la landing).
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panes · BROT 74",
  description: "Los panes de masa madre de BROT 74.",
};

export const viewport: Viewport = { themeColor: "#1f3a5f" };

export default async function Page() {
  const [products, openSlots, flags] = await Promise.all([
    prisma.product.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
    getOpenSlots(new Date(), 1),
    getFeatureFlags(),
  ]);

  const items: ProductoEditorial[] = products.map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    weight: p.weight,
    ingredients: p.ingredients,
    flourType: p.flourType,
    imageUrl: p.imageUrl,
    focalX: p.focalX,
    focalY: p.focalY,
    imageScale: p.imageScale,
  }));

  return <ProductosPage products={items} status={{ onlineOrders: flags.onlineOrders, nextBake: nextBake(openSlots[0]) }} />;
}
