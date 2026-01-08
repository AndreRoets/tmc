/**
 * NEXUS OS - BACKEND API CONTRACT
 * 
 * This file defines the expected API endpoints and data shapes for the backend integration.
 * All frontend services currently use mock data but are structured to swap for these endpoints.
 */

// --- DOCUMENTS MODULE ---

// GET /api/v1/documents
// Returns: Document[]
export interface APIDocument {
  id: string;
  title: string;
  type: 'Contract' | 'Addendum' | 'FICA' | 'Mandate';
  status: 'Draft' | 'Pending Approval' | 'Signed' | 'Rejected';
  author: string;
  updatedAt: string; // ISO Date
  url?: string;
}

// POST /api/v1/documents
// Body: { title: string; type: string; templateId?: string; }
// Returns: APIDocument

// GET /api/v1/documents/:id/versions
// Returns: DocumentVersion[]

// --- COMPLIANCE MODULE ---

// GET /api/v1/compliance/score
// Returns: { score: number; details: RiskFactor[] }

// GET /api/v1/compliance/fica/:clientId
// Returns: FicaChecklist

// POST /api/v1/compliance/check-pep
// Body: { name: string; idNumber: string }
// Returns: { isMatch: boolean; details?: string }

// --- SUPERVISION MODULE ---

// GET /api/v1/supervision/logs
// Returns: SupervisionLog[]

// POST /api/v1/supervision/logs/:id/approve
// Body: { supervisorId: string; comment?: string }

// --- TRAINING MODULE ---

// GET /api/v1/training/modules
// Returns: TrainingModule[]

// POST /api/v1/training/progress
// Body: { userId: string; moduleId: string; score: number; status: 'Completed' | 'In Progress' }

// --- COMMUNICATION MODULE ---

// GET /api/v1/chat/channels
// Returns: Channel[]

// GET /api/v1/chat/messages/:channelId
// Returns: ChatMessage[]

// POST /api/v1/email/send
// Body: { to: string; subject: string; body: string; attachments?: string[] }

// --- FRANCHISE MODULE ---

// GET /api/v1/franchise/stats
// Returns: FranchiseStats

// GET /api/v1/franchise/branches
// Returns: Branch[]
