import { MOCK_DOCUMENTS } from '../../../mock/index';
import { Document } from '../types';

export const getDocuments = async (): Promise<Document[]> => {
    // TODO: Replace with real API call
    // return axios.get('/api/v1/documents');
    return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK_DOCUMENTS), 500);
    });
};

export const createDocument = async (doc: Partial<Document>): Promise<Document> => {
    return new Promise((resolve) => {
        const newDoc = { 
            ...doc, 
            id: Math.random().toString(), 
            updatedAt: 'Just now' 
        } as Document;
        setTimeout(() => resolve(newDoc), 500);
    });
};
