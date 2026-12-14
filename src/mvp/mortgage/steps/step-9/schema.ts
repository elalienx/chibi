// Node modules
import * as v from "valibot";

// Fields
const has_other_loans = v.pipe(
  v.string("Svara ja eller nej för att gå vidare."),
  v.nonEmpty("Svara ja eller nej för att gå vidare."),
  v.transform((value) => value === String(true)),
);

// Schema
const schema = v.object({
  has_other_loans,
});

export default schema;
