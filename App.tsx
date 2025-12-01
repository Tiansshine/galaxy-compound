import React, { useState, useEffect, useMemo } from 'react';
import { Controls } from './components/Controls';
import { Scene } from './components/Scene';
import { FinancialData, DEFAULTS, CalculatedResult } from './types';

const App: React.FC = () => {
  const [data, setData] = useState<FinancialData>(DEFAULTS);

  // Compound Interest Calculation Logic
  // Formula: A = P(1 + r/n)^(nt)
  // For monthly contributions, we calculate the FV of the series + FV of initial lump sum
  const result = useMemo<CalculatedResult>(() => {
    const { initialDeposit, monthlyContribution, interestRate, years } = data;
    const r = interestRate / 100;
    const n = 12; // Monthly compounding
    const t = years;

    // 1. Future Value of Initial Deposit
    // FV_lump = P * (1 + r/n)^(n*t)
    const fvLump = initialDeposit * Math.pow(1 + r / n, n * t);

    // 2. Future Value of Monthly Contributions
    // FV_series = PMT * [ ((1 + r/n)^(n*t) - 1) / (r/n) ]
    let fvSeries = 0;
    if (interestRate > 0) {
      fvSeries = monthlyContribution * ((Math.pow(1 + r / n, n * t) - 1) / (r / n));
    } else {
      fvSeries = monthlyContribution * n * t;
    }

    const totalValue = fvLump + fvSeries;
    const totalPrincipal = initialDeposit + (monthlyContribution * n * t);
    const totalInterest = totalValue - totalPrincipal;

    return {
      totalValue,
      totalPrincipal,
      totalInterest,
      breakdown: [] // Can populate if we want a chart later
    };
  }, [data]);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Scene data={data} result={result} />
      <Controls data={data} onChange={setData} result={result} />
    </div>
  );
};

export default App;