'use client';

import { useBudgetStore } from '@/store/useBudgetStore';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function Dashboard() {
  const { income, expenses } = useBudgetStore();

  const totalExpenses = Object.values(expenses).reduce((acc, curr) => acc + curr, 0);
  const burnRate = income > 0 ? (totalExpenses / income) * 100 : 0;
  const savings = income - totalExpenses;
  
  const data = [
    { name: 'Bills', value: expenses.bills },
    { name: 'Food', value: expenses.food },
    { name: 'Transport', value: expenses.transport },
    { name: 'Subscriptions', value: expenses.subscriptions },
    { name: 'Misc', value: expenses.miscellaneous },
  ].filter(d => d.value > 0);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  // Anomaly warnings
  const warnings = [];
  if (income > 0) {
      if ((expenses.food / income) > 0.4) warnings.push("Food spend is over 40% of income.");
      if ((expenses.subscriptions / income) > 0.3) warnings.push("Subscriptions are over 30% of income.");
      if (savings < 0) warnings.push("Your expenses exceed income!");
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-6 md:mt-0 h-fit">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Dashboard</h2>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 p-4 rounded text-center">
            <h3 className="text-sm text-gray-500">Burn Rate</h3>
            <p className={`text-xl font-bold ${burnRate > 100 ? 'text-red-500' : 'text-green-600'}`}>
                {burnRate.toFixed(1)}%
            </p>
        </div>
        <div className="bg-gray-50 p-4 rounded text-center">
            <h3 className="text-sm text-gray-500">Savings</h3>
             <p className={`text-xl font-bold ${savings < 0 ? 'text-red-500' : 'text-green-600'}`}>
                ${savings.toLocaleString()}
            </p>
        </div>
      </div>

      {data.length > 0 ? (
           <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                >
                    {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
      ) : (
          <p className="text-center text-gray-400 py-10">Add expenses to see breakdown</p>
      )}
     
      {warnings.length > 0 && (
          <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <div className="flex">
                  <div className="ml-3">
                      <h3 className="text-sm text-yellow-700 font-bold">Warnings</h3>
                      <div className="mt-2 text-sm text-yellow-700">
                          <ul className="list-disc pl-5 space-y-1">
                              {warnings.map((w, i) => <li key={i}>{w}</li>)}
                          </ul>
                      </div>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
}
