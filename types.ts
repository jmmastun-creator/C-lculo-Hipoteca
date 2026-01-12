export interface MortgageInputs {
  income: number;
  housePrice: number;
  landValue: number;
  downPayment: number;
  termYears: number;
  interestRate: number;
}

export interface AmortizationRow {
  month: number;
  payment: number;
  interest: number;
  principal: number;
  remainingBalance: number;
}

export interface CalculationResult {
  monthlyPayment: number;
  borrowingCapacity: number;
  isAffordable: boolean;
  totalInterest: number;
  totalPayment: number;
  loanAmount: number;
  amortizationSchedule: AmortizationRow[];
}