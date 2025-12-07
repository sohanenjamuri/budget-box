'use client';

import { useBudgetStore } from '@/store/useBudgetStore';

const categories = [
  { key: 'bills', label: 'Monthly Bills (Rent, EMI, etc.)' },
  { key: 'food', label: 'Food (Groceries + Dining)' },
  { key: 'transport', label: 'Transport (Fuel, Cab)' },
  { key: 'subscriptions', label: 'Subscriptions (OTT, SaaS)' },
  { key: 'miscellaneous', label: 'Miscellaneous' },
] as const;

export default function BudgetForm() {
  const { income, expenses, setIncome, setExpense } = useBudgetStore();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-fit">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Monthly Budget</h2>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Income</label>
        <input
          type="number"
          value={income || ''}
          onChange={(e) => setIncome(Number(e.target.value))}
          className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          placeholder="Enter total income"
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-700 mt-4">Expenses</h3>
        {categories.map((cat) => (
          <div key={cat.key}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{cat.label}</label>
            <input
              type="number"
              value={expenses[cat.key] || ''}
              onChange={(e) => setExpense(cat.key, Number(e.target.value))}
              className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              placeholder={`Amount for ${cat.key}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
