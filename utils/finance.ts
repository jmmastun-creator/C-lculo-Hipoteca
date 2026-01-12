import { AmortizationRow, CalculationResult, MortgageInputs } from '../types';

export const calculateMortgage = (inputs: MortgageInputs): CalculationResult => {
  const { income, housePrice, landValue, downPayment, termYears, interestRate } = inputs;
  
  // Loan amount is House Price minus Land Value minus Down Payment
  const loanAmount = housePrice - landValue - downPayment;
  const borrowingCapacity = income * 0.30; // 30% rule
  
  // Handle edge cases (0% interest or 0 loan)
  if (loanAmount <= 0) {
    return {
      monthlyPayment: 0,
      borrowingCapacity,
      isAffordable: true,
      totalInterest: 0,
      totalPayment: 0,
      loanAmount: 0,
      amortizationSchedule: []
    };
  }

  const months = termYears * 12;
  let monthlyPayment = 0;
  let totalPayment = 0;
  let totalInterest = 0;
  const schedule: AmortizationRow[] = [];

  if (interestRate === 0) {
    monthlyPayment = loanAmount / months;
    totalPayment = loanAmount;
    totalInterest = 0;
    
    let balance = loanAmount;
    for (let i = 1; i <= months; i++) {
      balance -= monthlyPayment;
      schedule.push({
        month: i,
        payment: monthlyPayment,
        interest: 0,
        principal: monthlyPayment,
        remainingBalance: Math.max(0, balance)
      });
    }
  } else {
    const monthlyRate = interestRate / 100 / 12;
    // Formula: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ]
    monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    
    let balance = loanAmount;
    for (let i = 1; i <= months; i++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = monthlyPayment - interestPayment;
      balance -= principalPayment;
      
      schedule.push({
        month: i,
        payment: monthlyPayment,
        interest: interestPayment,
        principal: principalPayment,
        remainingBalance: Math.max(0, balance)
      });
    }
    
    totalPayment = monthlyPayment * months;
    totalInterest = totalPayment - loanAmount;
  }

  return {
    monthlyPayment,
    borrowingCapacity,
    isAffordable: monthlyPayment <= borrowingCapacity,
    totalInterest,
    totalPayment,
    loanAmount,
    amortizationSchedule: schedule
  };
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR', // Using Euro as default based on language, could be USD/COP/MXN
    maximumFractionDigits: 0
  }).format(value);
};