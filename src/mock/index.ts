import { Document } from '../modules/documents/types';
import { ComplianceRecord } from '../modules/compliance/types';

export const MOCK_DOCUMENTS: Document[] = [
  { id: '1', title: 'Offer to Purchase - 12 Oak Lane', type: 'Contract', status: 'Pending Approval', author: 'Sarah Jenkins', updatedAt: '2 mins ago' },
  { id: '2', title: 'Mandate Agreement - Unit 404', type: 'Mandate', status: 'Signed', author: 'Mike Ross', updatedAt: '4 hours ago' },
  { id: '3', title: 'FICA Declaration - J. Doe', type: 'FICA', status: 'Draft', author: 'Sarah Jenkins', updatedAt: '1 day ago' },
  { id: '4', title: 'Lease Agreement - 55 Main St', type: 'Contract', status: 'Rejected', author: 'Harvey Specter', updatedAt: '2 days ago' },
];

export const MOCK_COMPLIANCE_RECORDS: ComplianceRecord[] = [
  { id: 'c1', entityName: 'BlueSky Prop Pty Ltd', riskRating: 'Low', ficaStatus: 'Complete', pepMatch: false, lastAudit: '2023-10-15' },
  { id: 'c2', entityName: 'John Smith Trust', riskRating: 'High', ficaStatus: 'Pending', pepMatch: true, lastAudit: '2023-11-01' },
  { id: 'c3', entityName: 'Susan Venter', riskRating: 'Medium', ficaStatus: 'Expired', pepMatch: false, lastAudit: '2023-09-20' },
];

export const MOCK_CHAT_CHANNELS = ['# general', '# compliance', '# leads', '# legal'];

export const MOCK_EMAILS = [
    { id: 1, sender: 'John Doe', subject: 'New Mandate', preview: 'Attached is the signed mandate...', time: '10:30 AM', read: false },
    { id: 2, sender: 'Jane Smith', subject: 'FICA Docs', preview: 'Here are the ID copies...', time: 'Yesterday', read: true },
];

export const MOCK_CANDIDATE_LOGS = [
    { id: 1, candidate: 'Candidate A', date: '2024-03-10', type: 'Viewing', status: 'Pending' },
    { id: 2, candidate: 'Candidate B', date: '2024-03-11', type: 'Contract', status: 'Approved' },
];
