export interface ComplianceRecord {
  id: string;
  entityName: string;
  riskRating: 'Low' | 'Medium' | 'High';
  ficaStatus: 'Complete' | 'Pending' | 'Expired';
  pepMatch: boolean;
  lastAudit: string;
}
