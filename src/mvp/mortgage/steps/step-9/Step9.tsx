// Node modules
import { Form, getInput, useForm } from "@formisch/react";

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
import schema from "./schema";
import "./step-9.css";

export default function Step9() {
  // Global state
  const { application, updateApplication } = useApplication();
  const { setStep, goPreviousStep } = useFormNavigation();

  // Local state
  const form = useForm({
    schema,
    validate: "blur",
    revalidate: "blur",
    initialInput: cleanInitialInput({ input: application }),
  });

  // Derived state
  const fieldOtherLoans = getInput(form, { path: ["has_other_loans"] });
  const answeredNoLoans = fieldOtherLoans === String(false);

  // Methods
  function submitForm(values: object) {
    updateApplication(values);
    setStep("success-step");
  }

  return (
    <Form of={form} onSubmit={submitForm} id="step-9" className="mortgage-form">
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
      </section>

      <hr />

      <footer>
        <Button type="submit">
          Nästa <Icon name="arrow-right" />
        </Button>
      </footer>
    </Form>
  );
}
