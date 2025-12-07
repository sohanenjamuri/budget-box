'use client';

import { useBudgetStore, SyncStatus } from '@/store/useBudgetStore';
import { Cloud, CloudOff, RefreshCw, CheckCircle, UploadCloud } from 'lucide-react';
import { useState } from 'react';

export default function SyncIndicator() {
  const { syncStatus, setSyncStatus, income } = useBudgetStore();
  // Note: we need expenses too, accessing via store directly in handler or expanding destructure
  const store = useBudgetStore();
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const response = await fetch('http://localhost:5000/budget/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
            income: store.income, 
            expenses: store.expenses,
            timestamp: new Date().toISOString()
        }),
      });

      if (response.ok) {
        setSyncStatus('synced');
      } else {
        console.error("Sync failed");
      }
    } catch (error) {
      console.error("Sync error", error);
    } finally {
      setIsSyncing(false);
    }
  };

  const getStatusIcon = (status: SyncStatus) => {
    if (isSyncing) return <RefreshCw className="text-blue-500 animate-spin" size={20} />;
    
    switch (status) {
      case 'synced': return <CheckCircle className="text-green-500" size={20} />;
      case 'pending': return <UploadCloud className="text-yellow-500" size={20} />;
      case 'local': return <CloudOff className="text-gray-400" size={20} />;
    }
  };

  const getStatusText = (status: SyncStatus) => {
    if (isSyncing) return 'Syncing...';
    switch (status) {
      case 'synced': return 'Synced';
      case 'pending': return 'Unsynced changes';
      case 'local': return 'Offline';
    }
  };

  return (
    <div className="flex items-center space-x-4 bg-white p-2 rounded-full px-4 shadow-sm border border-gray-100">
      <div className="flex items-center space-x-2" title={getStatusText(syncStatus)}>
        {getStatusIcon(syncStatus)}
        <span className="text-sm font-medium text-gray-600 hidden sm:inline">{getStatusText(syncStatus)}</span>
      </div>
      
      {(syncStatus === 'pending' || syncStatus === 'local') && !isSyncing && (
        <button
            onClick={handleSync}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded-full transition-colors flex items-center space-x-1"
        >
             <RefreshCw size={12} />
             <span>Sync</span>
        </button>
      )}
    </div>
  );
}
