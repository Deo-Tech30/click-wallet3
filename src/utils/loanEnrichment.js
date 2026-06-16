// src/utils/loanEnrichment.js

/**
 * LOAN ENRICHMENT LAYER
 * Converts raw Firestore loan → banking-ready loan object
 */

export const enrichLoan = (loan, offer = null) => {
  if (!loan) {
  console.warn("LoanEnrichment: missing loan data");
  return null;
}

  // fallback defaults (safe banking assumptions)
 const amount = loan.amount || 1000;
const durationDays = loan.durationDays || 30;
const interestRate = loan.interestRate || 10;
  

  // calculate banking values
  const interest = (amount * interestRate) / 100;
  const totalRepayable = amount + interest;
  const dailyInstallment = totalRepayable / durationDays;

  return {
    ...loan,

    // core banking fields
    amount,
    durationDays,
    interestRate,

    // computed banking layer
    interest,
    totalRepayable,
    dailyInstallment,
  };
};