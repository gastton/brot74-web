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

  await expect(page.getByRole("heading", { name: "Zona de entrega" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Unirme al grupo de Zona norte" })).toHaveAttribute(
    "href",
    "https://chat.whatsapp.com/E2E"
  );
  await expect(page.getByRole("link", { name: "Unirme al grupo de Zona sur" })).toHaveCount(0);
  await expect(page.locator(".zona")).toHaveCount(1);
  await expect(page.getByText(/zona sur|alta gracia/i)).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Ver panes y hacer un pedido" })).toHaveCount(0);
});

// v76: quien llega desde "Pedí por WhatsApp" viene a unirse: la zona va antes de "Cómo funciona".
test("/grupo muestra la zona antes de 'Cómo funciona'", async ({ page }) => {
  await page.goto("/grupo");

  await expect(page.getByRole("heading", { level: 2 })).toHaveText(["ZONA DE ENTREGA", "CÓMO FUNCIONA"]);
});
