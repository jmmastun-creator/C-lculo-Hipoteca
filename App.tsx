import React, { useState, useEffect, useMemo } from 'react';
import { Wallet, Home, Calendar, Percent, Banknote, Building2, Layers } from 'lucide-react';
import { InputGroup } from './components/InputGroup';
import { SummaryCard } from './components/SummaryCard';
import { Charts } from './components/Charts';
import { calculateMortgage } from './utils/finance';
import { MortgageInputs } from './types';

const App: React.FC = () => {
  // State initialization with defaults from prompt
  // Initializing landValue as 30% of the initial housePrice (200,000 * 0.3 = 60,000)
  const [inputs, setInputs] = useState<MortgageInputs>({
    income: 3000,
    housePrice: 200000,
    landValue: 60000,
    downPayment: 40000, // 20% default
    termYears: 30, // Default requested by prompt
    interestRate: 1.0, // Default requested by prompt
  });

  // Calculate results efficiently
  const results = useMemo(() => calculateMortgage(inputs), [inputs]);

  const handleInputChange = (field: keyof MortgageInputs, value: number) => {
    setInputs(prev => {
      const updates: Partial<MortgageInputs> = { [field]: value };
      
      // Automatically update Land Value to 30% if House Price changes
      if (field === 'housePrice') {
        updates.landValue = value * 0.30;
      }

      return {
        ...prev,
        ...updates
      };
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <header className="mb-10 text-center sm:text-left sm:flex sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center justify-center sm:justify-start gap-3">
              <Building2 className="h-8 w-8 text-blue-600" />
              Simulador Hipotecario
            </h1>
            <p className="mt-2 text-slate-600 text-lg">
              Calcula tu cuota y evalúa tu capacidad de endeudamiento al instante.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Input Section - Left Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
                <Wallet className="h-5 w-5 text-slate-500" />
                Datos Financieros
              </h2>
              
              <InputGroup
                label="Ingresos Netos Familiares (Mes)"
                value={inputs.income}
                onChange={(val) => handleInputChange('income', val)}
                icon={Banknote}
                suffix="€"
                step={100}
                helperText="Suma de ingresos de todos los titulares."
              />

              <InputGroup
                label="Precio de la Vivienda"
                value={inputs.housePrice}
                onChange={(val) => handleInputChange('housePrice', val)}
                icon={Home}
                suffix="€"
                step={1000}
              />

              <InputGroup
                label="Valor Suelo"
                value={inputs.landValue}
                onChange={(val) => handleInputChange('landValue', val)}
                icon={Layers}
                suffix="€"
                step={1000}
                helperText="Se resta del precio para calcular el préstamo (aprox. 30%)."
              />

              <InputGroup
                label="Entrada / Ahorros Aportados"
                value={inputs.downPayment}
                onChange={(val) => handleInputChange('downPayment', val)}
                icon={Wallet}
                suffix="€"
                step={1000}
                max={inputs.housePrice}
                helperText={`Monto del préstamo: ${Math.max(0, inputs.housePrice - inputs.landValue - inputs.downPayment).toLocaleString()}€`}
              />

              <div className="grid grid-cols-2 gap-4">
                <InputGroup
                  label="Plazo"
                  value={inputs.termYears}
                  onChange={(val) => handleInputChange('termYears', val)}
                  icon={Calendar}
                  suffix="Años"
                  max={40}
                />
                <InputGroup
                  label="Interés Fijo"
                  value={inputs.interestRate}
                  onChange={(val) => handleInputChange('interestRate', val)}
                  icon={Percent}
                  suffix="%"
                  step={0.1}
                />
              </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
               <h3 className="font-semibold text-blue-800 mb-2 text-sm uppercase tracking-wider">Consejo Pro</h3>
               <p className="text-sm text-blue-700">
                 Los expertos recomiendan que tu cuota hipotecaria no supere el 30% de tus ingresos netos mensuales para mantener una salud financiera estable.
               </p>
            </div>
          </div>

          {/* Results Section - Right Column */}
          <div className="lg:col-span-8 space-y-6">
            <SummaryCard result={results} />
            <Charts data={results.amortizationSchedule} />
            
            {/* Amortization Table Preview */}
            {results.amortizationSchedule.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                   <h3 className="text-lg font-semibold text-slate-800">Tabla de Amortización (Primeros 5 Años)</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Año</th>
                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Cuota</th>
                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Interés</th>
                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Capital</th>
                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Saldo</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                      {results.amortizationSchedule
                        .filter(row => row.month % 12 === 0 && row.month <= 60) // Show yearly summary for first 5 years
                        .map((row) => (
                          <tr key={row.month} className="hover:bg-slate-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-medium">
                              {row.month / 12}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 text-right">
                              {row.payment.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 text-right">
                              {row.interest.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 text-right">
                              {row.principal.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-bold text-right">
                              {row.remainingBalance.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;