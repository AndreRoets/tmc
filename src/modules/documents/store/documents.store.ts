import { create } from 'zustand';
import { Document } from '../types';
import { getDocuments } from '../services/documents.api';

interface DocumentsState {
  documents: Document[];
  isLoading: boolean;
  loadDocuments: () => Promise<void>;
}

export const useDocumentsStore = create<DocumentsState>((set) => ({
  documents: [],
  isLoading: false,
  loadDocuments: async () => {
    set({ isLoading: true });
    const docs = await getDocuments();
    set({ documents: docs, isLoading: false });
  },
}));
