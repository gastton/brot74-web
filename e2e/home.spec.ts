import { test, expect } from "@playwright/test";

/**
 * Landing y /productos de la web 2027 (v82), con "Pedidos online" apagado
 * (default, sin fila en la base): todos los botones de pedir llevan a /grupo.
 * El flujo de fechas sigue andando por URL (lo usa checkout-mp.spec.ts).
 */
test("la home carga y muestra la portada", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /Panes de\s*fermentación\s*natural/i })).toBeVisible();
  await expect(page.locator(".hero .medio")).toHaveText("MICROPANADERÍA DE MASA MADRE");
});

test("el botón 'Pedí por WhatsApp' de la portada lleva a /grupo", async ({ page }) => {
  await page.goto("/");

  const cta = page.locator(".hero").getByRole("link", { name: "Pedí por WhatsApp" });
  await expect(cta).toHaveAttribute("href", "/grupo");
  await cta.click();
  await expect(page).toHaveURL(/\/grupo$/);
});

test("con pedidos online apagado, la landing cuenta el pedido por el grupo", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText(/Elegí tu BROT|Tu próximo BROT/)).toHaveCount(0);
  await expect(page.locator(".pasos li")).toHaveCount(4);
  await expect(page.locator("#pedir")).toContainText("Pedí por privado");
  // Zona sur está oculta hasta nuevo aviso (lib/zones.ts).
  await expect(page.locator("#pedir .medio")).toHaveText("ZONA NORTE");
  await expect(page.getByText(/zona sur|norte y sur/i)).toHaveCount(0);
  await expect(page.locator("#pedir").getByRole("link", { name: "Pedí por WhatsApp" })).toHaveAttribute("href", "/grupo");
});

test("el pie de la landing muestra la localidad y el Instagram", async ({ page }) => {
  await page.goto("/");

  const footer = page.locator("footer.pie");
  await expect(footer).toContainText("Mendiolaza, Córdoba");
  await expect(footer.getByRole("link", { name: "Instagram" })).toHaveAttribute("href", "https://www.instagram.com/brot.74");
});

test("la sección de Instagram muestra las cinco fotos y el link a la cuenta", async ({ page }) => {
  await page.goto("/");

  const link = page.locator(".ig__cab").getByRole("link", { name: "BROT 74 en Instagram" });
  await expect(link).toHaveText("brot.74");
  await expect(link).toHaveAttribute("href", "https://www.instagram.com/brot.74");
  await expect(page.locator(".ig__fotos img")).toHaveCount(5);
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
  await expect(page.locator(".cierre").getByRole("link", { name: "Pedí por WhatsApp" })).toHaveAttribute("href", "/grupo");
  await page.locator("#menu").getByRole("link", { name: "Por qué BROT 74" }).click();
  await expect(page).toHaveURL(/\/#nombre$/);
  await expect(page.locator("#nombre")).toBeInViewport();
});

test("la franja muestra la próxima horneada, o avisa que la fecha sale en el grupo", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator(".franja")).toHaveText(
    /^(Próxima horneada: .+ de .+\.|La próxima fecha la avisamos en el grupo\.)$/
  );
});

test("el encabezado se esconde al bajar y vuelve al subir", async ({ page }) => {
  await page.goto("/");

  const header = page.locator("header.cab");
  // Se repite el gesto: el primero puede llegar antes de que hidrate la página.
  await expect(async () => {
    await page.mouse.wheel(0, 500);
    await expect(header).not.toBeInViewport({ timeout: 600 });
  }).toPass();
  await page.mouse.wheel(0, -300);
  await expect(header).toBeInViewport();
});

test("en celular la barra de pedir aparece solo si no hay otro botón a la vista", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const bar = page.locator(".barra");
  await expect(bar).toBeHidden();
  await page.locator("#nombre").scrollIntoViewIfNeeded();
  await page.locator(".tres").scrollIntoViewIfNeeded();
  await expect(bar).toBeVisible();
  await expect(bar.getByRole("link", { name: "Pedí por WhatsApp" })).toHaveAttribute("href", "/grupo");
  await page.locator("#pedir .boton").scrollIntoViewIfNeeded();
  await expect(bar).toBeHidden();
});

test("al abrir la landing directo en un ancla, llega a la sección", async ({ page }) => {
  await page.goto("/#pedir");

  await expect(page.locator("#pedir")).toBeInViewport({ ratio: 0.5 });
});

test("subiendo muy despacio, el encabezado también vuelve", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("header.cab");

  // Se repite el gesto: el primero puede llegar antes de que hidrate la página.
  await expect(async () => {
    await page.mouse.wheel(0, 600);
    await expect(header).toHaveClass(/oculta/, { timeout: 600 });
  }).toPass();
  for (let i = 0; i < 10; i++) {
    await page.evaluate(() => new Promise((resolve) => {
      window.scrollBy({ top: -2, behavior: "instant" });
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    }));
  }
  await expect(header).not.toHaveClass(/oculta/);
});

test("la landing tiene su vista previa al compartir el link", async ({ page }) => {
  await page.goto("/");

  const og = (property: string) => page.locator(`meta[property="og:${property}"]`);
  await expect(og("description")).toHaveAttribute("content", "Micropanadería de masa madre en Mendiolaza, Córdoba");
  await expect(og("image")).toHaveAttribute("content", /^https?:\/\/[^/]+\/opengraph-image/);
  await expect(og("image:alt")).toHaveAttribute("content", /^BROT 74, pan de masa madre/);
});
