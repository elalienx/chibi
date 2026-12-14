// Node modules
import type { SubmitEvent } from "react";
import { getInput, handleSubmit, insert, remove, reset, useFieldArray, useForm } from "@formisch/react";
import * as v from "valibot";

// Project files
import ArrowGoBack from "components/arrow-go-back/ArrowGoBack";
import Button from "components/button/Button";
import Icon from "components/icon/Icon";
import InfoMessage from "components/info-message/InfoMessage";
import Label from "components/label/Label";
import RadioGroup from "components/radio-group/RadioGroup";
import RadioOption from "components/radio-option/RadioOption";
import cleanInitialInput from "helpers/cleanInitialInput";
import useApplication from "../../state/useApplication";
import useFormNavigation from "../../state/useFormNavigation";
import LoanForm from "./components/loan-form/LoanForm";
import loansSchema from "./components/loan-form/schema";
import schema from "./schema";
import "./step-9.css";

// Properties
const INITIAL_LOAN = { loan_type: undefined };
const CLEAR_SUBMIT_STATE = { keepInput: true, keepTouched: true, keepEdited: true };

export default function Step9() {
  // Global state
  const { application, updateApplication } = useApplication();
  const { setStep, goPreviousStep } = useFormNavigation();

  // Derived state (needed by local state)
  const savedLoans = application.loans.map((loan) => cleanInitialInput({ input: loan }));
  const initialLoans = savedLoans.length > 0 ? savedLoans : [INITIAL_LOAN]; // Answering "Ja" shows one empty loan.

  // Local state
  const form = useForm({
    schema,
    validate: "blur",
    revalidate: "blur",
    initialInput: cleanInitialInput({ input: application }),
  });
  const loansForm = useForm({
    schema: loansSchema,
    validate: "blur",
    revalidate: "blur",
    initialInput: { loans: initialLoans },
  });
  const loans = useFieldArray(loansForm, { path: ["loans"] });

  // Derived state
  const fieldOtherLoans = getInput(form, { path: ["has_other_loans"] });
  const answeredYesLoans = fieldOtherLoans === String(true);
  const answeredNoLoans = fieldOtherLoans === String(false);

  // Methods
  async function addLoan() {
    await handleSubmit(loansForm, () => {})();

    // Safeguard
    if (!loansForm.isValid) return;

    insert(loansForm, { path: ["loans"], initialInput: INITIAL_LOAN });
    reset(loansForm, CLEAR_SUBMIT_STATE);
  }

  async function validateForms(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    await handleSubmit(form, () => {})();
    if (answeredYesLoans) await handleSubmit(loansForm, () => {})();

    // Safeguard
    if (!form.isValid) return;
    if (answeredYesLoans && !loansForm.isValid) return;

    submitForms();
  }

  function submitForms() {
    // Both forms are already valid, so parsing only converts the strings back to numbers and booleans.
    const stepInput = getInput(form);
    const loansInput = getInput(loansForm);
    const stepValues = v.parse(schema, stepInput);
    const loanValues = answeredYesLoans ? v.parse(loansSchema, loansInput).loans : []; // "Nej" clears loans saved on a previous visit.

    updateApplication({ ...stepValues, loans: loanValues });
    setStep("success-step");
  }

  return (
    <form noValidate onSubmit={validateForms} id="step-9" className="mortgage-form">
      <header>
        <ArrowGoBack onClick={goPreviousStep} />
        <h4>9. Andra lån och krediter</h4>
      </header>

      <section>
        <RadioGroup form={form} id={["has_other_loans"]}>
          <Label>Har ni några privatlån, krediter eller studielån?</Label>
          <RadioOption value={true}>Ja</RadioOption>
          <RadioOption value={false}>Nej</RadioOption>
        </RadioGroup>

        {answeredNoLoans && (
          <InfoMessage>
            Är du säker? Se till att ta med alla lån och krediter, annars kan ditt erbjudande komma att ändras eller
            dras tillbaka senare.
          </InfoMessage>
        )}

        {answeredYesLoans && (
          <div className="loans">
            {loans.items.map((key, index) => (
              <LoanForm
                key={key}
                form={loansForm}
                index={index}
                title={`Lån ${index + 1}`}
                onDelete={() => remove(loansForm, { path: ["loans"], at: index })}
              />
            ))}

            <Button variant="borderless" onClick={addLoan}>
              Lägg till ytterligare lån <Icon name="circle-plus" />
            </Button>
          </div>
        )}
      </section>

      <hr />

      <footer>
        <Button type="submit">
          Nästa <Icon name="arrow-right" />
        </Button>
      </footer>
    </form>
  );
}
