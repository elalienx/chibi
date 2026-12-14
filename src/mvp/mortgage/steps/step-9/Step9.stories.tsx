// Project files
import preview from "../../../../../.storybook/preview";
import Step9 from "./Step9";

// Metadata
const meta = preview.meta({
  title: "MVP Mortgage/Step 9: Other loans",
  component: Step9,
});

// Stories
export const Default = meta.story({
  name: "Step 9: Other loans",
  render: () => <Step9 />,
});

export default meta;
