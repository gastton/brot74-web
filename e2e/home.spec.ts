import { test, expect } from "@playwright/test";

/**
 * Smoke test de BRT-122, actualizado en BRT-136 (v31) y v50 para la landing
 * nueva (v3.3): confirma que Playwright está bien cableado end-to-end
 * (server + browser + CI) contra la home real de BROT74. Sin lógica de
 * negocio todavía — eso lo cubren los tickets de E2E que dependen de
 * este setup.
 */
test("la home carga y muestra el hero de la landing", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /Panes de fermentación natural/i })).toBeVisible();
  await expect(page.locator(".hero-card .eyebrow")).toHaveText("Micropanadería de masa madre");
});

// v75: con "Pedidos online" apagado (default, sin fila en la base) el CTA de la
// landing es "Pedí tu BROT" y lleva a /grupo, donde se elige la zona. Hay uno en
// el menú, uno en el hero y uno en la barra mobile; se prueba el del hero. El
// flujo de fechas sigue andando por URL (lo usa checkout-mp.spec.ts).
test("el CTA 'Pedí tu BROT' del hero lleva a /grupo", async ({ page }) => {
  await page.goto("/");

  const cta = page.locator(".hero-card").getByRole("link", { name: "Pedí tu BROT" });
  await expect(cta).toHaveAttribute("href", "/grupo");
  await cta.click();
  await expect(page).toHaveURL(/\/grupo$/);
});

test("con pedidos online apagado, la landing no muestra el estado de pedidos ni 'Elegí tu BROT'", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator(".brot-landing")).not.toHaveClass(/cerrado/);
  await expect(page.getByText(/Elegí tu BROT|Tu próximo BROT/)).toHaveCount(0);
  await expect(page.locator("#pedir")).toContainText("Pedí por privado");
});

test("el pie de la landing muestra dónde y el Instagram", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("footer.ft")).toContainText("Mendiolaza · Córdoba");
  await expect(page.locator("footer.ft").getByRole("link", { name: "@brot.74" })).toBeVisible();
});
