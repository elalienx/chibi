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

| Number | Name                                 | Description                                                                                                                              | Notes                                                                                                                                                                                                                                                                                                                                                                      |
| ------ | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1      | Keep the error until the next submit | Don't clear the message on blur; clear it when the form validates on submit. The layout no longer changes between mousedown and mouseup. | Not viable: it contradicts the Lendo UX rules, which keep the error visible until the user corrects it and exits the input (source: [getInputState.ts](src/components/input/helpers/getInputState.ts)).                                                                                                                                                                    |
| 2      | Reserve space for the message        | Always keep an empty slot of fixed height under every field, so nothing moves when the error disappears.                                 | Not viable: it breaks the even spacing between fields that Chibi is built to give. The slot has a fixed height, but the message length is unknown. A slot for one line shows a gap on page load, and longer messages still push the content down by the extra lines. A slot for the longest message avoids the shift, but adds a huge gap under every field in every form. |
| 3      | Overlay the message                  | Show the message with `position: absolute` instead of pushing the content down.                                                          | Not viable: the message can cover the element below it (next field or button), especially when it wraps to two lines.                                                                                                                                                                                                                                                      |
| 4      | Delay the removal by time            | Remove the message a short time after blur (e.g. 500 ms), so the click lands first.                                                      | Keeps the clear-on-blur rule. A normal click takes about 50-150 ms, so 500 ms leaves a wide margin. A press held longer than the delay still loses the click. The short delay could also work with a fade-out.                                                                                                                                                             |
| 5      | Delay the removal until `pointerup`  | If a pointer is down when the field blurs, remove the message on the next `pointerup`. Otherwise remove it right away.                   | Keeps the clear-on-blur rule and has no magic number, so slow presses work too. More code than option 4.                                                                                                                                                                                                                                                                   |

## Related

- Found while adding the old system's loan rules to `src/mvp/mortgage/steps/step-9/components/loan-form/schema.ts` (PR #773).
- Input components: `src/components/input/InputText.tsx`, `InputNumber.tsx` and `InputTelephone.tsx`. All three have the same `onBlur` (it validates through `field.props.onBlur()`) and render the error message in the same way, so all three are affected.
