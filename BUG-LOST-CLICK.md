# Bug: The first click after fixing a field error is lost

When an input field (text, number or phone) shows a validation error and the user fixes the value, the next click on a button below it does nothing. A second click works.

## Steps to reproduce

1. Run `pn storybook` and open **MVP Mortgage → Step 9: Other loans → Step 9: Other loans**.
2. Choose **Ja** (Yes), then **Kreditkort** (Credit card) as the loan type.
3. Type `1000001` in "Storlek på ert lån idag" (Size of your loan today) and click **Lägg till ytterligare lån** (Add another loan). The error "Lånet är för högt…" (The loan is too high…) appears.
4. Change the value to `1000000` (the highest allowed value) and click **Lägg till ytterligare lån** (Add another loan) right away, without leaving the field first.

**Expected:** A second loan ("Lån 2", Loan 2) is added.

**Actual:** Nothing happens. The error disappears, but no loan is added. Clicking the button again adds the loan.

The same happens with the **Nästa** (Next) button.

## Cause

The click is lost because the button moves between mousedown and mouseup:

1. **Mousedown** on the button takes the focus away from the field.
2. The field validates on blur, the value is now valid, and the error message below the field disappears.
3. The content above the button gets shorter, so the button moves up. We measured it moving 37px (from y 840 to 803).
4. **Mouseup** happens at the old position, outside the button. The browser only fires `click` when mousedown and mouseup happen on the same element, so no click event fires.

This is not a validation bug: the form is valid and `handleSubmit` is never called. A click listener on the button counted 0 clicks.

## Workaround

Leaving the field before clicking (pressing Tab, or clicking somewhere else first) makes the error disappear before mousedown, so the click works.

## Scope

The cause is in the shared input components, which remove the error message on blur. Any Chibi form can hit it when:

- an error message sits above a button,
- the user fixes the value and clicks the button without leaving the field first,
- and the layout shift is large enough to move the button away from the pointer.

Long error messages that wrap to two lines make the shift bigger. That is why it shows up in the Step 9 loan sub-form, after the min/max messages from the old system were added. In our tests, Mortgage Step 5 (monthly income above 800 000) did not lose the click.

## Possible fixes

These need a decision, because they change how every form behaves:

- **Keep the error until the next submit.** Don't clear the message on blur; clear it when the form validates on submit. The layout no longer changes between mousedown and mouseup.
- **Reserve space for the message.** Keep the message area's height while it fades out, or overlay it instead of pushing content down.
- **Delay the removal.** Remove the message slightly after blur (e.g. on the next `pointerup`), so the click lands first.

## Related

- Found while adding the old system's loan rules to `src/mvp/mortgage/steps/step-9/components/loan-form/schema.ts` (PR #773).
- Input components: `src/components/input/InputText.tsx`, `InputNumber.tsx` and `InputTelephone.tsx`. All three have the same `onBlur` (it validates through `field.props.onBlur()`) and render the error message in the same way, so all three are affected.
