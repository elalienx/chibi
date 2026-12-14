/**
 * All the possible tooltips available in the loan sub-form.
 * Passed to each Label directly, because the field ids include the loan position (`loans.0.loan_type`).
 */
const LoanTooltips = {
  loan_type: `Redovisa samtliga lån och krediter du och medsökande har idag. Bolån anger du i föregående steg.`,
  loan_amount: `Ange aktuell skuld för lånet (efter eventuell återbetalning).`,
  loan_monthly_cost: `Ange hur mycket du betalar av på din studieskuld (CSN) varje månad.`,
};

export default LoanTooltips;
