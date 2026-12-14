// Project files
import preview from "../../../.storybook/preview";
import InfoMessage from "./InfoMessage";

// Metadata
const meta = preview.meta({
  title: "Components/Info Message",
  component: InfoMessage,
});

// Stories
export const Default = meta.story({
  name: "Default",
  args: {
    children:
      "Är du säker? Se till att ta med alla lån och krediter, annars kan ditt erbjudande komma att ändras eller dras tillbaka senare.",
  },
});

export default meta;
