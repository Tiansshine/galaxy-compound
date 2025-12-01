export interface FinancialData {
  initialDeposit: number;
  monthlyContribution: number;
  interestRate: number;
  years: number;
}

export interface CalculatedResult {
  totalPrincipal: number;
  totalInterest: number;
  totalValue: number;
  breakdown: {
    year: number;
    principal: number;
    interest: number;
  }[];
}

export const DEFAULTS: FinancialData = {
  initialDeposit: 10000,
  monthlyContribution: 500,
  interestRate: 8,
  years: 30,
};

export const PRESETS = {
  SAVER: { initialDeposit: 5000, monthlyContribution: 1000, interestRate: 5, years: 10 },
  INVESTOR: { initialDeposit: 25000, monthlyContribution: 1500, interestRate: 8, years: 25 },
  TYCOON: { initialDeposit: 100000, monthlyContribution: 5000, interestRate: 12, years: 40 },
};