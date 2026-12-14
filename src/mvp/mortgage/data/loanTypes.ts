/** Used in the loan type select ("Typ av lån") of the Step 9 loan sub-form. */
const loanTypes = [
  { value: "credit_card", label: "Kreditkort" },
  { value: "unsecured_loan", label: "Blancolån" },
  { value: "student_loan", label: "Studielån" },
  { value: "other_loan", label: "Andra lån" },
] as const;

export default loanTypes;
