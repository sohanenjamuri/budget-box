import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { set, get, del } from 'idb-keyval';

// Custom IDB storage adapter
const idbStorage = {
    getItem: async (name: string) => {
        const value = await get(name);
        return value || null;
    },
    setItem: async (name: string, value: string) => {
        await set(name, value);
    },
    removeItem: async (name: string) => {
        await del(name);
    },
};

export type SyncStatus = 'local' | 'pending' | 'synced';

interface BudgetState {
    income: number;
    expenses: {
        bills: number;
        food: number;
        transport: number;
        subscriptions: number;
        miscellaneous: number;
    };
    syncStatus: SyncStatus;
    setIncome: (amount: number) => void;
    setExpense: (category: keyof BudgetState['expenses'], amount: number) => void;
    setSyncStatus: (status: SyncStatus) => void;
    loadBudget: (data: Partial<BudgetState>) => void;
}

export const useBudgetStore = create<BudgetState>()(
    persist(
        (set) => ({
            income: 0,
            expenses: {
                bills: 0,
                food: 0,
                transport: 0,
                subscriptions: 0,
                miscellaneous: 0,
            },
            syncStatus: 'local',
            setIncome: (amount) => set({ income: amount, syncStatus: 'pending' }),
            setExpense: (category, amount) =>
                set((state) => ({
                    expenses: { ...state.expenses, [category]: amount },
                    syncStatus: 'pending',
                })),
            setSyncStatus: (status) => set({ syncStatus: status }),
            loadBudget: (data) => set((state) => ({ ...state, ...data })),
        }),
        {
            name: 'budget-store',
            storage: createJSONStorage(() => idbStorage),
            // Only persist specific fields if needed, but here we want all state
        }
    )
);
