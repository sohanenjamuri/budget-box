'use client';

import BudgetForm from '@/components/BudgetForm';
import Dashboard from '@/components/Dashboard';
import SyncIndicator from '@/components/SyncIndicator';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-4 sm:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-4 rounded-lg shadow-sm">
          <div>
            <h1 className="text-3xl font-extrabold text-blue-900 tracking-tight">BudgetBox</h1>
            <p className="text-gray-500 text-sm mt-1">Private, Offline-First Budgeting</p>
          </div>
          <SyncIndicator />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section>
                <BudgetForm />
            </section>
            
            <section>
                <Dashboard />
            </section>
        </div>
      </div>
    </main>
  );
}
