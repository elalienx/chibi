// Node modules
import { useField, type FormStore } from "@formisch/react";

// Project files
import ButtonIcon from "components/button-icon/ButtonIcon";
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

  /** Position of this loan in the list, used in the path of each field. */
  index: number;

  /** The heading of the sub-form, also used in the delete button name. */
  title: string;

  /** Removes this sub-form from the list. */
  onDelete: () => void;
}

export default function LoanForm({ form, index, title, onDelete }: Props) {
  // Local state
  // useField (not getInput) so this card re-renders when the loan type changes, even when other fields render before it.
  const fieldLoanType = useField(form, { path: ["loans", index, "loan_type"] });

  // Derived state
  const loanType = fieldLoanType.input;
  const hasLoanType = Boolean(loanType);
  const hasMonthlyCost = loanType === "student_loan";
  const isFirstLoan = index === 0; // Has no delete button, so "Ja" always keeps at least one loan.
  const className = hasMonthlyCost ? "loan-form student-loan" : "loan-form";

  return (
    <article className={className}>
      <header>
        <h5>{title}</h5>
        {!isFirstLoan && (
          <ButtonIcon icon="trash-xmark" name={`Ta bort ${title}`} onClick={onDelete} variant="danger" />
        )}
      </header>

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
