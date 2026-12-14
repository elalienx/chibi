// Node modules
import { getInput, type FormStore } from "@formisch/react";

// Project files
import Input from "components/input/Input";
import InputField from "components/input-field/InputField";
import Label from "components/label/Label";
import Select from "components/select/Select";
import SelectGroup from "components/select-group/SelectGroup";
import SelectOption from "components/select-option/SelectOption";
import loanTypes from "../../../../data/loanTypes";
import LoanTooltips from "../../Tooltips";
import type schema from "./schema";
import "./loan-form.css";

interface Props {
  /** The Step 9 form this sub-form belongs to. */
  form: FormStore<typeof schema>;

  /** Position of this loan in the list, used in the path of each field and in the title as "Lån 1", "Lån 2", etc. */
  index: number;
}

export default function LoanForm({ form, index }: Props) {
  // Derived state
  const loanNumber = index + 1;
  const loanType = getInput(form, { path: ["loans", index, "loan_type"] });
  const hasLoanType = Boolean(loanType);
  const hasMonthlyCost = loanType === "student_loan";
  const className = hasMonthlyCost ? "loan-form student-loan" : "loan-form";

  return (
    <article className={className}>
      <h5>Lån {loanNumber}</h5>

      <SelectGroup form={form} id={["loans", index, "loan_type"]}>
        <Label tooltip={LoanTooltips.loan_type}>Typ av lån</Label>
        <Select>Välj typ av lån</Select>
        {loanTypes.map(({ label, value }) => (
          <SelectOption key={value} value={value}>
            {label}
          </SelectOption>
        ))}
      </SelectGroup>

      {hasLoanType && (
        <InputField form={form} id={["loans", index, "loan_amount"]}>
          <Label tooltip={LoanTooltips.loan_amount}>Storlek på ert lån idag</Label>
          <Input type="number" suffix="kr" />
        </InputField>
      )}

      {hasMonthlyCost && (
        <InputField form={form} id={["loans", index, "loan_monthly_cost"]}>
          <Label tooltip={LoanTooltips.loan_monthly_cost}>Månadskostnad</Label>
          <Input type="number" suffix="kr/mån" />
        </InputField>
      )}
    </article>
  );
}
