export interface Document {
  id: string;
  title: string;
  type: 'Contract' | 'Addendum' | 'FICA' | 'Mandate';
  status: 'Draft' | 'Pending Approval' | 'Signed' | 'Rejected';
  author: string;
  updatedAt: string;
}

export interface Clause {
    id: string;
    title: string;
    category: string;
    content: string;
    lastModified: string;
}
