import React from 'react';
import { FinancialData } from '../types';
import { DollarSign, Percent, Calendar, TrendingUp } from 'lucide-react';

interface ControlsProps {
  data: FinancialData;
  onChange: (newData: FinancialData) => void;
  result: { totalValue: number; totalPrincipal: number; totalInterest: number };
}

const formatCurrency = (val: number) => 
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

export const Controls: React.FC<ControlsProps> = ({ data, onChange, result }) => {
  const handleChange = (key: keyof FinancialData, value: number) => {
    onChange({ ...data, [key]: value });
  };

  return (
    <div className="absolute top-0 left-0 h-full w-full md:w-96 p-6 z-10 pointer-events-none flex flex-col justify-center">
      <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl pointer-events-auto text-white flex flex-col gap-6 ring-1 ring-white/5">
        
        {/* Header Section */}
        <div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-amber-300">
            Compound Galaxy
          </h1>
          <p className="text-sm text-slate-400 mt-1">Visualize wealth as a growing universe.</p>
        </div>

        {/* Results Display */}
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Value</div>
          <div className="text-4xl font-light text-white tracking-tight">
            {formatCurrency(result.totalValue)}
          </div>
          <div className="flex gap-4 text-xs mt-2">
            <div>
              <span className="text-cyan-400 block mb-0.5">Principal</span>
              <span className="font-mono text-slate-200">{formatCurrency(result.totalPrincipal)}</span>
            </div>
            <div className="w-px bg-white/10"></div>
            <div>
              <span className="text-amber-400 block mb-0.5">Interest</span>
              <span className="font-mono text-slate-200">{formatCurrency(result.totalInterest)}</span>
            </div>
          </div>
        </div>

        <hr className="border-white/10" />

        {/* Inputs */}
        <div className="space-y-5">
          
          {/* Initial Deposit */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-300">
                <DollarSign className="w-4 h-4 text-cyan-500" /> Initial Deposit
              </label>
              <span className="font-mono text-cyan-200">{formatCurrency(data.initialDeposit)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="100000"
              step="1000"
              value={data.initialDeposit}
              onChange={(e) => handleChange('initialDeposit', Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500 hover:accent-cyan-400 transition-all"
            />
          </div>

          {/* Monthly Contribution */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-300">
                <TrendingUp className="w-4 h-4 text-cyan-500" /> Monthly Contribution
              </label>
              <span className="font-mono text-cyan-200">{formatCurrency(data.monthlyContribution)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="5000"
              step="100"
              value={data.monthlyContribution}
              onChange={(e) => handleChange('monthlyContribution', Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500 hover:accent-cyan-400 transition-all"
            />
          </div>

          {/* Interest Rate */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-300">
                <Percent className="w-4 h-4 text-amber-500" /> Interest Rate
              </label>
              <span className="font-mono text-amber-200">{data.interestRate}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="0.5"
              value={data.interestRate}
              onChange={(e) => handleChange('interestRate', Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500 hover:accent-amber-400 transition-all"
            />
          </div>

          {/* Time Horizon */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-300">
                <Calendar className="w-4 h-4 text-purple-500" /> Time Horizon
              </label>
              <span className="font-mono text-purple-200">{data.years} Years</span>
            </div>
            <input
              type="range"
              min="1"
              max="50"
              step="1"
              value={data.years}
              onChange={(e) => handleChange('years', Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400 transition-all"
            />
          </div>

        </div>

        <div className="text-xs text-slate-500 mt-2 text-center">
          Adjust sliders to evolve the galaxy.
        </div>
      </div>
    </div>
  );
};