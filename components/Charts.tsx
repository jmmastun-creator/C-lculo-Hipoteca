import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { AmortizationRow } from '../types';

interface ChartsProps {
  data: AmortizationRow[];
}

export const Charts: React.FC<ChartsProps> = ({ data }) => {
  // Optimization: Downsample data for better chart performance if term is long
  const chartData = data.filter((_, index) => index % 12 === 0 || index === data.length - 1).map(item => ({
    year: Math.round(item.month / 12),
    principal: item.principal, // Note: This is monthly principal, might want cumulative or balance. Let's show Balance.
    balance: item.remainingBalance,
    interestPaid: item.interest
  }));

  if (data.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-6">Proyección de Deuda</h3>
      {/* min-w-0 is crucial for ResponsiveContainer to work correctly within flex/grid layouts */}
      <div className="h-[300px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
                dataKey="year" 
                tick={{fontSize: 12}} 
                tickLine={false} 
                axisLine={false}
                label={{ value: 'Años', position: 'insideBottomRight', offset: -5 }} 
            />
            <YAxis 
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`} 
                tick={{fontSize: 12}} 
                tickLine={false}
                axisLine={false}
            />
            <Tooltip 
                formatter={(value: number) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value)}
                labelFormatter={(label) => `Año ${label}`}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend verticalAlign="top" height={36}/>
            <Area 
                type="monotone" 
                dataKey="balance" 
                name="Saldo Pendiente" 
                stroke="#3b82f6" 
                fillOpacity={1} 
                fill="url(#colorBalance)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-slate-400 mt-4 text-center">
        * El gráfico muestra la evolución del saldo pendiente del préstamo a lo largo de los años.
      </p>
    </div>
  );
};