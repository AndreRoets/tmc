import { create } from 'zustand';
import { ComplianceRecord } from '../types';
import { getComplianceRecords } from '../services/compliance.api';

interface ComplianceState {
  records: ComplianceRecord[];
  isLoading: boolean;
  loadRecords: () => Promise<void>;
}

export const useComplianceStore = create<ComplianceState>((set) => ({
  records: [],
  isLoading: false,
  loadRecords: async () => {
    set({ isLoading: true });
    const records = await getComplianceRecords();
    set({ records, isLoading: false });
  },
}));
