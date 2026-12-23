import { test, expect } from "@playwright/test";

/**
 * Landing y /productos de la web 2027 (v77), con "Pedidos online" apagado
 * (default, sin fila en la base): todos los botones de pedir llevan a /grupo.
 * El flujo de fechas sigue andando por URL (lo usa checkout-mp.spec.ts).
 */
test("la home carga y muestra la portada", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /Panes de\s*fermentación\s*natural/i })).toBeVisible();
  await expect(page.locator(".hero .medio")).toHaveText("MICROPANADERÍA DE MASA MADRE");
});

test("el botón 'Pedí tu BROT' de la portada lleva a /grupo", async ({ page }) => {
  await page.goto("/");

  const cta = page.locator(".hero").getByRole("link", { name: "Pedí tu BROT" });
  await expect(cta).toHaveAttribute("href", "/grupo");
  await cta.click();
  await expect(page).toHaveURL(/\/grupo$/);
});

test("con pedidos online apagado, la landing cuenta el pedido por el grupo", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText(/Elegí tu BROT|Tu próximo BROT/)).toHaveCount(0);
  await expect(page.locator("#pedir")).toContainText("Pedí por privado");
  await expect(page.locator("#pedir").getByRole("link", { name: "Sumate al grupo" })).toHaveAttribute("href", "/grupo");
});

test("el pie de la landing muestra la localidad y el Instagram", async ({ page }) => {
  await page.goto("/");

  const footer = page.locator("footer.pie");
  await expect(footer).toContainText("Mendiolaza, Córdoba");
  await expect(footer.getByRole("link", { name: "Instagram" })).toHaveAttribute("href", "https://www.instagram.com/brot.74");
});

test("en celular el menú abre, y se cierra al tocar un link", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const nav = page.locator("#menu");
  await expect(nav).toBeHidden();
  await page.getByRole("button", { name: "Menú" }).click();
  await expect(page.getByRole("button", { name: "Cerrar" })).toHaveAttribute("aria-expanded", "true");
  await nav.getByRole("link", { name: "Cómo pedir" }).click();
  await expect(nav).toBeHidden();
  await expect(page).toHaveURL(/\/#pedir$/);
  await expect(page.locator("#pedir")).toBeInViewport();
});

test("/productos lleva a /grupo y sus links vuelven a las secciones de la landing", async ({ page }) => {
  await page.goto("/productos");

  await expect(page.getByRole("heading", { level: 1, name: /Lo que sale\s*del horno/i })).toBeVisible();
  await expect(page.locator(".cierre").getByRole("link", { name: "Pedí tu BROT" })).toHaveAttribute("href", "/grupo");
  await page.locator("#menu").getByRole("link", { name: "Por qué BROT 74" }).click();
  await expect(page).toHaveURL(/\/#nombre$/);
  await expect(page.locator("#nombre")).toBeInViewport();
});
