// Node modules
import * as v from "valibot";

// Messages
const loanTypeMessage = "Välj typ av lån för att gå vidare.";

// Fields
const loan_amount = v.pipe(
  v.string("Ange storleken på ert lån för att gå vidare."),
  v.nonEmpty("Ange storleken på ert lån för att gå vidare."),
  v.toNumber("Du kan bara använda dig utav siffror."),
);

const loan_monthly_cost = v.pipe(
  v.string("Ange månadskostnaden för att gå vidare."),
  v.nonEmpty("Ange månadskostnaden för att gå vidare."),
  v.toNumber("Du kan bara använda dig utav siffror."),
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
