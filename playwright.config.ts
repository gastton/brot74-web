import { defineConfig, devices } from "@playwright/test";

/**
 * Setup base de Playwright (BRT-122) — sin escenarios de negocio todavía,
 * eso es alcance de los tickets de E2E que dependen de este (checkout,
 * reserva de stock, botón atrás, sesión de admin).
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [["html", { open: "never" }], ["list"]] : "list",
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    // v75: solo el grupo de Zona norte; el de sur vacío (aunque esté en el entorno local),
    // así /grupo muestra Zona sur "Muy pronto".
    env: { WHATSAPP_GROUP_INVITE_URL: "https://chat.whatsapp.com/E2E", WHATSAPP_GROUP_INVITE_URL_SUR: "" },
  },
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  ],
});
