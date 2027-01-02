import { test, expect } from "@playwright/test";

// /grupo: vista previa propia en WhatsApp y botón al link de invitación
// (los links de las dos zonas se definen en playwright.config.ts).
test("/grupo responde 200 sin redirect y con su propia vista previa", async ({ page, request }) => {
  const res = await request.get("/grupo", { maxRedirects: 0 });
  expect(res.status()).toBe(200);

  await page.goto("/grupo");
  const og = (property: string) => page.locator(`meta[property="og:${property}"]`);
  await expect(og("title")).toHaveAttribute("content", "BROT 74 · Pan de masa madre");
  await expect(og("description")).toHaveAttribute("content", "Sin conservantes ni aditivos. Preventa semanal · @brot.74");
  await expect(og("url")).toHaveAttribute("content", "https://brot74.com/grupo");
  // En dev la URL absoluta usa localhost; en producción, metadataBase.
  await expect(og("image")).toHaveAttribute("content", /^https?:\/\/[^/]+\/grupo\/opengraph-image/);
  await expect(og("image:width")).toHaveAttribute("content", "1200");
  await expect(og("image:height")).toHaveAttribute("content", "630");
});

// Zona sur está oculta hasta nuevo aviso (lib/zones.ts), aunque su link esté cargado.
test("/grupo tiene el botón al grupo de Zona norte y no muestra Zona sur", async ({ page }) => {
  await page.goto("/grupo");

  await expect(page.getByText("Entregas en Mendiolaza y Villa Allende.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Unirme al grupo de Zona norte" })).toHaveAttribute(
    "href",
    "https://chat.whatsapp.com/E2E"
  );
  await expect(page.getByRole("link", { name: "Unirme al grupo de Zona sur" })).toHaveCount(0);
  await expect(page.locator(".zona")).toHaveCount(0);
  await expect(page.getByText(/zona sur|alta gracia/i)).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Ver panes y hacer un pedido" })).toHaveCount(0);
});

// v76: quien llega desde "Pedí por WhatsApp" viene a unirse: el botón va antes de los pasos
// y se ve sin scrollear, también en un celular chico.
test("/grupo muestra el botón sin scrollear y antes de los cuatro pasos", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/grupo");

  const boton = page.getByRole("link", { name: "Unirme al grupo de Zona norte" });
  await expect(boton).toHaveText("Unirme al grupo");
  await expect(boton).toBeInViewport({ ratio: 1 });

  const pasos = page.getByRole("list", { name: "Cómo funciona" });
  await expect(pasos.getByRole("listitem")).toHaveCount(4);
  await expect(pasos.getByRole("listitem").last()).toHaveText("Te llevo tu pan o lo pasás a buscar.");
  const [b, p] = [await boton.boundingBox(), await pasos.boundingBox()];
  expect(b!.y + b!.height).toBeLessThan(p!.y);
});
