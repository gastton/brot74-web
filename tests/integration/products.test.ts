import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "@/app/api/products/route";
import { createProduct, createDeliverySlot, createProductStock } from "../helpers/factories";

function getRequest(query = "") {
  return new NextRequest(`http://localhost/api/products${query}`);
}

describe("GET /api/products", () => {
  it("solo devuelve productos activos, ordenados por sortOrder", async () => {
    await createProduct({ name: "Segundo", sortOrder: 2, active: true });
    await createProduct({ name: "Inactivo", sortOrder: 0, active: false });
    await createProduct({ name: "Primero", sortOrder: 1, active: true });

    const res = await GET(getRequest());
    const json = await res.json();

    expect(json.map((p: { name: string }) => p.name)).toEqual(["Primero", "Segundo"]);
  });

  it("sin slotId, devuelve stock null y hasStock true", async () => {
    await createProduct();

    const res = await GET(getRequest());
    const json = await res.json();

    expect(json[0].stock).toBeNull();
    expect(json[0].hasStock).toBe(true);
  });

  it("con slotId, el stock disponible es el total menos lo ya pedido", async () => {
    const product = await createProduct();
    const slot = await createDeliverySlot();
    await createProductStock(product.id, slot.id, { totalStock: 10, reservedStock: 2 });

    const res = await GET(getRequest(`?slotId=${slot.id}`));
    const json = await res.json();

    expect(json[0].stock).toBe(8);
    expect(json[0].hasStock).toBe(true);
  });

  it("con slotId, un producto sin registro de stock queda con stock null y hasStock true", async () => {
    await createProduct();
    const slot = await createDeliverySlot();

    const res = await GET(getRequest(`?slotId=${slot.id}`));
    const json = await res.json();

    expect(json[0].stock).toBeNull();
    expect(json[0].hasStock).toBe(true);
  });

  it("con slotId, hasStock es false cuando el disponible es 0", async () => {
    const product = await createProduct();
    const slot = await createDeliverySlot();
    await createProductStock(product.id, slot.id, { totalStock: 2, reservedStock: 2 });

    const res = await GET(getRequest(`?slotId=${slot.id}`));
    const json = await res.json();

    expect(json[0].stock).toBe(0);
    expect(json[0].hasStock).toBe(false);
  });

  describe("descuento (v53)", () => {
    it("con el descuento ON expone discountPrice", async () => {
      await createProduct({ price: 6800, discountActive: true, discountPrice: 5900 });

      const json = await (await GET(getRequest())).json();

      expect(json[0].price).toBe(6800);
      expect(json[0].discountPrice).toBe(5900);
    });

    it("con el descuento OFF devuelve discountPrice null aunque haya un valor guardado", async () => {
      await createProduct({ price: 6800, discountActive: false, discountPrice: 5900 });

      const json = await (await GET(getRequest())).json();

      expect(json[0].discountPrice).toBeNull();
    });

    it("con el descuento ON pero un precio no menor al original, no lo expone", async () => {
      await createProduct({ price: 6800, discountActive: true, discountPrice: 6800 });

      const json = await (await GET(getRequest())).json();

      expect(json[0].discountPrice).toBeNull();
    });
  });
});

// v73 · la tarjeta del flujo muestra la escala de harina: el endpoint devuelve flourType.
describe("GET /api/products · flourType", () => {
  it("devuelve el tipo de harina del producto, con y sin slotId", async () => {
    const product = await createProduct({ flourType: "integral" });
    const slot = await createDeliverySlot();
    await createProductStock(product.id, slot.id, { totalStock: 5, reservedStock: 0 });

    const sinSlot = await (await GET(getRequest())).json();
    const conSlot = await (await GET(getRequest(`?slotId=${slot.id}`))).json();

    expect(sinSlot[0].flourType).toBe("integral");
    expect(conSlot[0].flourType).toBe("integral");
  });

  it("un producto sin tipo cargado devuelve flourType vacío (la tarjeta no muestra la escala)", async () => {
    await createProduct();

    const json = await (await GET(getRequest())).json();

    expect(json[0].flourType).toBe("");
  });
});
