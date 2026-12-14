# Step 9: Other loans and credits

Step 9 asks if the applicants have any private loans, credits or student loans. Answering **Ja** opens one loan sub-form per loan. Each loan asks for different information, so its fields change with the loan type:

- a student loan has a monthly cost
- the other loan types only ask for the loan amount

Step 9 starts with one empty loan. "Lägg till ytterligare lån" adds another one after the current loans are valid, and the trash icon removes a loan. Answering **Nej** saves an empty `loans` list.

## What triggers the variants

The variant depends on the **loan type** chosen at the top of the sub-form (the "Typ av lån" select). That answer is saved under the key `loan_type` of each item in the `loans` list:

```tsx
// components/loan-form/LoanForm.tsx
const loanType = getInput(form, { path: ["loans", index, "loan_type"] });
```

The other fields stay hidden until a loan type is chosen.

From there, two files work together:

- [`components/loan-form/LoanForm.tsx`](./components/loan-form/LoanForm.tsx) decides which fields to show.
- [`components/loan-form/schema.ts`](./components/loan-form/schema.ts) uses a Valibot `variant` on `loan_type`, so only the visible fields are validated.

## Variants

The 4 loan types in [`data/loanTypes.ts`](../../data/loanTypes.ts) are grouped as 2 variants.

| Variant          | Loan types                                    | Fields                                  |
| :--------------- | :-------------------------------------------- | :-------------------------------------- |
| **Student loan** | `student_loan`                                | Loan amount (kr), monthly cost (kr/mån) |
| **Other loans**  | `credit_card`, `unsecured_loan`, `other_loan` | Loan amount (kr)                        |

| Field                             | Key                 | Suffix |
| :-------------------------------- | :------------------ | :----- |
| Storlek på ert lån idag           | `loan_amount`       | kr     |
| Månadskostnad (student loan only) | `loan_monthly_cost` | kr/mån |

## See them in action

Each loan type has its own story. Run Storybook from the project root:

```sh
pn storybook
```

Then open **MVP Mortgage → Step 9: Other loans** to see the empty sub-form and one story per loan type.
