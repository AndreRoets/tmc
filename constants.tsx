import {
  LayoutDashboard,
  FileText,
  ShieldCheck,
  Eye,
  GraduationCap,
  MessageSquare,
  Globe,
  Settings,
  Briefcase
} from 'lucide-react';
import { NavItem, Document, ComplianceRecord } from './types';

export const APP_NAME = 'Nexus OS';

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/dashboard/home'
  },
  {
    id: 'documents',
    label: 'Documents',
    icon: FileText,
    children: [
      { id: 'doc-create', label: 'Create Document', path: '/documents/create' },
      { id: 'doc-lib', label: 'Document Library', path: '/documents/library' },
      { id: 'doc-clause', label: 'Clause Library', path: '/documents/clauses' },
      { id: 'doc-builder', label: 'Document Builder', path: '/documents/builder' },
      { id: 'doc-approve', label: 'Approval Queue', path: '/documents/approvals' },
      { id: 'doc-compare', label: 'Version Comparison', path: '/documents/version-compare' },
      { id: 'doc-upload', label: 'Upload Signed', path: '/documents/upload-signed' },
      { id: 'doc-audit', label: 'Audit Results', path: '/documents/audit-results' },
    ]
  },
  {
    id: 'compliance',
    label: 'Compliance',
    icon: ShieldCheck,
    children: [
      { id: 'comp-fica', label: 'FICA Checklist', path: '/compliance/fica' },
      { id: 'comp-risk', label: 'Risk Rating', path: '/compliance/risk-rating' },
      { id: 'comp-pep', label: 'PEP / Sanctions', path: '/compliance/pep' },
      { id: 'comp-score', label: 'Compliance Score', path: '/compliance/score' },
      { id: 'comp-branch', label: 'Branch Dashboard', path: '/compliance/branch-dashboard' },
    ]
  },
  {
    id: 'supervision',
    label: 'Supervision',
    icon: Eye,
    children: [
      { id: 'sup-log', label: 'Candidate Logs', path: '/supervision/logs' },
      { id: 'sup-review', label: 'Approvals & Corrections', path: '/supervision/review' },
      { id: 'sup-report', label: 'Supervisory Reports', path: '/supervision/reports' },
    ]
  },
  {
    id: 'training',
    label: 'Training (LMS)',
    icon: GraduationCap,
    children: [
      { id: 'lms-lib', label: 'Training Library', path: '/training/library' },
      { id: 'lms-video', label: 'Video Lessons', path: '/training/lessons' },
      { id: 'lms-quiz', label: 'Quizzes', path: '/training/quiz' },
      { id: 'lms-cert', label: 'Certificates', path: '/training/certificates' },
      { id: 'lms-prog', label: 'Agent Progress', path: '/training/progress' },
    ]
  },
  {
    id: 'communication',
    label: 'Communication',
    icon: MessageSquare,
    children: [
      { id: 'comm-chat', label: 'Internal Chat', path: '/communication/chat' },
      { id: 'comm-groups', label: 'Groups & Channels', path: '/communication/groups' },
      { id: 'email-inbox', label: 'Email Inbox', path: '/email/inbox' },
      { id: 'email-sent', label: 'Sent Items', path: '/email/sent' },
      { id: 'email-compose', label: 'Compose Email', path: '/email/compose' },
    ]
  },
  {
    id: 'portal',
    label: 'Client Portal',
    icon: Globe,
    children: [
      { id: 'cli-doc', label: 'View Document', path: '/client/document' },
      { id: 'cli-upload', label: 'Upload Signed', path: '/client/upload' },
      { id: 'cli-out', label: 'Outstanding Items', path: '/client/outstanding' },
    ]
  },
  {
    id: 'franchise',
    label: 'Franchise Admin',
    icon: Briefcase,
    children: [
      { id: 'fran-dash', label: 'Franchise Dashboard', path: '/franchise/dashboard' },
      { id: 'fran-branch', label: 'Branch Dashboard', path: '/franchise/branch' },
      { id: 'fran-flags', label: 'Red Flags', path: '/franchise/red-flags' },
      { id: 'fran-train', label: 'Training Compliance', path: '/franchise/training' },
      { id: 'fran-stats', label: 'Document Stats', path: '/franchise/document-stats' },
      { id: 'fran-audit', label: 'Audit Logs', path: '/franchise/audit-logs' },
    ]
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    children: [
        { id: 'set-users', label: 'User Management', path: '/settings/users' },
        { id: 'set-branches', label: 'Branch Management', path: '/settings/branches' },
        { id: 'set-fran', label: 'Franchise Management', path: '/settings/franchises' },
        { id: 'set-temp', label: 'Template Management', path: '/settings/templates' },
        { id: 'set-clause', label: 'Clause Management', path: '/settings/clauses' },
        { id: 'set-brand', label: 'Branding', path: '/settings/branding' },
        { id: 'set-sys', label: 'System Settings', path: '/settings/system' },
    ]
  }
];

export const MOCK_DOCS: Document[] = [
  { id: '1', title: 'Offer to Purchase - 12 Oak Lane', type: 'Contract', status: 'Pending Approval', author: 'Sarah Jenkins', updatedAt: '2 mins ago' },
  { id: '2', title: 'Mandate Agreement - Unit 404', type: 'Mandate', status: 'Signed', author: 'Mike Ross', updatedAt: '4 hours ago' },
  { id: '3', title: 'FICA Declaration - J. Doe', type: 'FICA', status: 'Draft', author: 'Sarah Jenkins', updatedAt: '1 day ago' },
  { id: '4', title: 'Lease Agreement - 55 Main St', type: 'Contract', status: 'Rejected', author: 'Harvey Specter', updatedAt: '2 days ago' },
];

export const MOCK_COMPLIANCE: ComplianceRecord[] = [
  { id: 'c1', entityName: 'BlueSky Prop Pty Ltd', riskRating: 'Low', ficaStatus: 'Complete', pepMatch: false, lastAudit: '2023-10-15' },
  { id: 'c2', entityName: 'John Smith Trust', riskRating: 'High', ficaStatus: 'Pending', pepMatch: true, lastAudit: '2023-11-01' },
  { id: 'c3', entityName: 'Susan Venter', riskRating: 'Medium', ficaStatus: 'Expired', pepMatch: false, lastAudit: '2023-09-20' },
];