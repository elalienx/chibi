// Node modules
import * as v from "valibot";

// Properties
const MAX_LOAN_AMOUNT = 1_000_000;
const MIN_MONTHLY_COST = 1;
const MAX_MONTHLY_COST = 100_000;

// Messages
const loanTypeMessage = "Ange typ av lån för att lägga till ett lån.";
const loanAmountMessage = "Ange hur stort lånet är för att lägga till ett lån.";
const monthlyCostMessage = "Ange lånets månadskostnad för att lägga till ett lån.";

// Fields
const loan_amount = v.pipe(
  v.string(loanAmountMessage),
  v.nonEmpty(loanAmountMessage),
  v.toNumber("Du kan bara använda dig utav siffror."),
  v.maxValue(
    MAX_LOAN_AMOUNT,
    `Lånet är för högt. Du kan högst ange ett lån på ${MAX_LOAN_AMOUNT.toLocaleString("sv-SE")} kr.`,
  ),
);

const loan_monthly_cost = v.pipe(
  v.string(monthlyCostMessage),
  v.nonEmpty(monthlyCostMessage),
  v.toNumber("Du kan bara använda dig utav siffror."),
  v.minValue(
    MIN_MONTHLY_COST,
    `Månadskostnaden är för låg. Du kan som lägst ange en kostnad på ${MIN_MONTHLY_COST.toLocaleString("sv-SE")} kr/mån.`,
  ),
  v.maxValue(
    MAX_MONTHLY_COST,
    `Månadskostnaden är för hög. Du kan som högst ange en kostnad på ${MAX_MONTHLY_COST.toLocaleString("sv-SE")} kr/mån.`,
  ),
);

// Variants (for loan type)
const studentLoan = v.object({
  loan_type: v.literal("student_loan", loanTypeMessage),
  loan_amount,
  loan_monthly_cost,
});

const otherLoans = v.object({
  loan_type: v.picklist(["credit_card", "unsecured_loan", "other_loan"], loanTypeMessage),
  loan_amount,
});

// Schema
export const loan = v.variant("loan_type", [studentLoan, otherLoans], loanTypeMessage);

/** The Step 9 form keeps the loans in a list, so each sub-form validates one item of it. */
const schema = v.object({
  loans: v.array(loan),
});

export default schema;
