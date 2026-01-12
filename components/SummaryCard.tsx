import React from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { formatCurrency } from '../utils/finance';
import { CalculationResult } from '../types';

interface SummaryCardProps {
  result: CalculationResult;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ result }) => {
  const capacityPercentage = (result.monthlyPayment / result.borrowingCapacity) * 30;

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-6 border-b border-slate-100 pb-2">
          Análisis Financiero
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
            <p className="text-sm text-blue-600 font-medium mb-1">Cuota Mensual Estimada</p>
            <p className="text-3xl font-bold text-blue-900">{formatCurrency(result.monthlyPayment)}</p>
          </div>
          
          <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
            <p className="text-sm text-slate-600 font-medium mb-1">Capacidad de Endeudamiento (30%)</p>
            <p className="text-2xl font-bold text-slate-700">{formatCurrency(result.borrowingCapacity)}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className={`flex items-start p-4 rounded-lg border ${result.isAffordable ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            {result.isAffordable ? (
              <CheckCircle className="h-6 w-6 text-green-600 mt-0.5 flex-shrink-0" />
            ) : (
              <AlertTriangle className="h-6 w-6 text-red-600 mt-0.5 flex-shrink-0" />
            )}
            <div className="ml-3">
              <h4 className={`text-base font-semibold ${result.isAffordable ? 'text-green-800' : 'text-red-800'}`}>
                {result.isAffordable ? 'Crédito Viable' : 'Riesgo Alto'}
              </h4>
              <p className={`text-sm mt-1 ${result.isAffordable ? 'text-green-700' : 'text-red-700'}`}>
                {result.isAffordable 
                  ? 'La cuota mensual está dentro de su capacidad de endeudamiento sugerida (30% de sus ingresos).'
                  : `La cuota supera su capacidad máxima recomendada de ${formatCurrency(result.borrowingCapacity)}. Considere aumentar el plazo o la entrada.`}
              </p>
            </div>
          </div>

          <div className="mt-4">
             <div className="flex justify-between text-sm mb-1">
               <span className="font-medium text-slate-600">Nivel de Endeudamiento</span>
               <span className="font-medium text-slate-800">{Math.min(100, (result.monthlyPayment / (result.borrowingCapacity / 0.3)) * 100).toFixed(1)}%</span>
             </div>
             <div className="w-full bg-slate-200 rounded-full h-2.5">
               <div 
                  className={`h-2.5 rounded-full ${result.isAffordable ? 'bg-green-500' : 'bg-red-500'}`} 
                  style={{ width: `${Math.min(100, (result.monthlyPayment / (result.borrowingCapacity / 0.3)) * 100)}%` }}
               ></div>
             </div>
             <p className="text-xs text-slate-500 mt-1 text-right">Límite saludable: 30%</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 gap-4 text-center">
            <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide">Total Intereses</p>
                <p className="text-lg font-semibold text-slate-700">{formatCurrency(result.totalInterest)}</p>
            </div>
            <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide">Total a Pagar</p>
                <p className="text-lg font-semibold text-slate-700">{formatCurrency(result.totalPayment)}</p>
            </div>
        </div>
      </div>
    </div>
  );
};