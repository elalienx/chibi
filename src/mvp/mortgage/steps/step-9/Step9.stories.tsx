// Node modules
import { useForm } from "@formisch/react";

// Project files
import preview from "../../../../../.storybook/preview";
import type loanTypes from "../../data/loanTypes";
import LoanForm from "./components/loan-form/LoanForm";
import loanSchema from "./components/loan-form/schema";
import Step9 from "./Step9";

// Metadata
const meta = preview.meta({
  title: "MVP Mortgage/Step 9: Other loans",
  component: Step9,
});

// Types
type LoanType = (typeof loanTypes)[number]["value"];

// Methods
function onDelete() {
  alert("Dummy method. In real life this removes the loan");
}

// Components
/** Gives the loan sub-form its own Formisch form, so each story can start with a different loan type selected. */
function LoanFormStory({ loanType }: { loanType?: LoanType }) {
  const form = useForm({
    schema: loanSchema,
    validate: "blur",
    revalidate: "blur",
    initialInput: { loans: [{ loan_type: loanType }] },
  });

  return <LoanForm form={form} index={0} title="Lån 1" onDelete={onDelete} />;
}

// Stories
export const Default = meta.story({
  name: "Step 9: Other loans",
  render: () => <Step9 />,
});

export const LoanFormEmptyStory = meta.story({
  name: "Loan Form: No loan type",
  render: () => <LoanFormStory />,
});

export const LoanFormCreditCardStory = meta.story({
  name: "Loan Form: Credit card",
  render: () => <LoanFormStory loanType="credit_card" />,
});

export const LoanFormUnsecuredLoanStory = meta.story({
  name: "Loan Form: Unsecured loan",
  render: () => <LoanFormStory loanType="unsecured_loan" />,
});

export const LoanFormStudentLoanStory = meta.story({
  name: "Loan Form: Student loan",
  render: () => <LoanFormStory loanType="student_loan" />,
});

export const LoanFormOtherLoanStory = meta.story({
  name: "Loan Form: Other loan",
  render: () => <LoanFormStory loanType="other_loan" />,
});

export default meta;
