// Node modules
import { test, type Locator } from "@playwright/test";

// Project files
import checkSuccessStep from "./mortgage/checkSuccessStep";
import { coApplicant, mainApplicant } from "./mortgage/data/applicants";
import { len, rin } from "./mortgage/data/children";
import { coEmployment, mainEmployment } from "./mortgage/data/employments";
import fillIntroStep from "./mortgage/fillIntroStep";
import fillStep1 from "./mortgage/fillStep1";
import fillStep2 from "./mortgage/fillStep2";
import fillStep3 from "./mortgage/fillStep3";
import fillStep4 from "./mortgage/fillStep4";
import fillStep5 from "./mortgage/fillStep5";
import fillStep6 from "./mortgage/fillStep6";
import fillStep7 from "./mortgage/fillStep7";
import fillStep9 from "./mortgage/fillStep9";

// Properties
let form: Locator;

test.beforeEach(async ({ mount }) => {
  form = await mount("mvp/mortgage/FormManager/Default");
});

test.describe("Single applicant", () => {
  test("Should be able to apply for a house", async () => {
    await fillIntroStep(form);
    await fillStep1(form, { propertyType: "Villa" });
    await fillStep2(form, { squareMeters: 100, rooms: 4, operatingCost: 10_000 });
    await fillStep3(form, { ...mainApplicant, hasCoApplicant: "Nej" });
    await fillStep5(form, mainEmployment);
    await fillStep7(form, { adults: 1 });
    await fillStep9(form);
    await checkSuccessStep(form);
  });

  test("Should be able to apply for an apartment", async () => {
    await fillIntroStep(form);
    await fillStep1(form, { propertyType: "Lägenhet" });
    await fillStep2(form, { squareMeters: 36, rooms: 1, monthlyFee: 3_125 });
    await fillStep3(form, { ...mainApplicant, hasCoApplicant: "Nej" });
    await fillStep5(form, mainEmployment);
    await fillStep7(form, { adults: 1 });
    await fillStep9(form);
    await checkSuccessStep(form);
  });

  test("Should be able to apply for a terraced house (as rental)", async () => {
    await fillIntroStep(form);
    await fillStep1(form, { propertyType: "Radhus" });
    await fillStep2(form, { tenancyType: "Bostadsrätt", squareMeters: 36, rooms: 1, monthlyFee: 3_125 });
    await fillStep3(form, { ...mainApplicant, hasCoApplicant: "Nej" });
    await fillStep5(form, mainEmployment);
    await fillStep7(form, { adults: 1 });
    await fillStep9(form);
    await checkSuccessStep(form);
  });

  test("Should be able to apply for a terraced house (as ownership)", async () => {
    await fillIntroStep(form);
    await fillStep1(form, { propertyType: "Radhus" });
    await fillStep2(form, { squareMeters: 100, rooms: 4, operatingCost: 10_000 });
    await fillStep3(form, { ...mainApplicant, hasCoApplicant: "Nej" });
    await fillStep5(form, mainEmployment);
    await fillStep7(form, { adults: 1 });
    await fillStep9(form);
    await checkSuccessStep(form);
  });

  test("Should be able to apply for a holiday home (same options as house)", async () => {
    await fillIntroStep(form);
    await fillStep1(form, { propertyType: "Fritidshus" });
    await fillStep2(form, { squareMeters: 100, rooms: 4, operatingCost: 10_000 });
    await fillStep3(form, { ...mainApplicant, hasCoApplicant: "Nej" });
    await fillStep5(form, mainEmployment);
    await fillStep7(form, { adults: 1 });
    await fillStep9(form);
    await checkSuccessStep(form);
  });
});

test.describe("With co-applicant", () => {
  test("Should be able to apply for an apartment", async () => {
    await fillIntroStep(form);
    await fillStep1(form, { propertyType: "Lägenhet" });
    await fillStep2(form, { squareMeters: 36, rooms: 1, monthlyFee: 3_125 });
    await fillStep3(form, { ...mainApplicant, hasCoApplicant: "Ja" });
    await fillStep4(form, coApplicant);
    await fillStep5(form, mainEmployment);
    await fillStep6(form, coEmployment);
    await fillStep7(form, { adults: 2, children: [rin, len] });
    await fillStep9(form);
    await checkSuccessStep(form);
  });
});
