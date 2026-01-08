import { LucideIcon } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  icon?: LucideIcon;
  path?: string;
  children?: NavItem[];
}

export interface Document {
  id: string;
  title: string;
  type: 'Contract' | 'Addendum' | 'FICA' | 'Mandate';
  status: 'Draft' | 'Pending Approval' | 'Signed' | 'Rejected';
  author: string;
  updatedAt: string;
}

export interface ComplianceRecord {
  id: string;
  entityName: string;
  riskRating: 'Low' | 'Medium' | 'High';
  ficaStatus: 'Complete' | 'Pending' | 'Expired';
  pepMatch: boolean;
  lastAudit: string;
}

export interface Message {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  timestamp: string;
  isMe: boolean;
}

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: LucideIcon;
  color: string;
}
