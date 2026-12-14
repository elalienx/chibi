/** One loan or credit, as saved by the Step 9 loan sub-form. */
export default interface Loan {
  loan_type: "credit_card" | "unsecured_loan" | "student_loan" | "other_loan";
  loan_amount: number;
  loan_monthly_cost?: number /** Only asked for student loans. */;
}
