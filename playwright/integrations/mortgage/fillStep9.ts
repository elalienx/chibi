// Node modules
import { expect, test, type Locator } from "@playwright/test";

export default async function fillStep9(form: Locator) {
  await test.step("Step 9: Other loans", async () => {
    await form.getByRole("heading", { name: "Andra lån och krediter" }).waitFor();

    // Other loans
    await form.getByRole("radio", { name: "Nej" }).check();
    await expect(form.getByText("Är du säker?")).toBeVisible();

    await form.getByRole("button", { name: "Nästa" }).click();
  });
}
