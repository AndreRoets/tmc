import { MOCK_COMPLIANCE_RECORDS } from '../../../mock/index';
import { ComplianceRecord } from '../types';

export const getComplianceRecords = async (): Promise<ComplianceRecord[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_COMPLIANCE_RECORDS), 500));
};
