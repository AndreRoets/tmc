import React, { useEffect } from 'react';
import { FileText, Plus, Search, Filter, MoreVertical } from 'lucide-react';
import { Card, Button, Input, Badge, Table } from '../../../components/ui/Primitives';
import { useDocumentsStore } from '../store/documents.store';

export const DocumentLibrary = () => {
  const { documents, loadDocuments, isLoading } = useDocumentsStore();

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
          <div>
              <h1 className="text-2xl font-bold text-slate-900">Document Library</h1>
              <p className="text-slate-500">Manage and organize all your legal agreements.</p>
          </div>
          <div className="flex gap-2">
              <Button variant="outline" icon={Filter}>Filter</Button>
              <Button icon={Plus}>New Document</Button>
          </div>
      </div>
      <Card>
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input placeholder="Search documents..." className="pl-10" />
          </div>
        </div>
        {isLoading ? (
            <div className="p-8 text-center text-slate-500">Loading documents...</div>
        ) : (
            <Table headers={['Document Name', 'Type', 'Status', 'Author', 'Last Updated', 'Actions']}>
            {documents.map((doc) => (
                <tr key={doc.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8 bg-indigo-100 rounded flex items-center justify-center text-indigo-600">
                        <FileText className="h-4 w-4" />
                    </div>
                    <div className="ml-4">
                        <div className="text-sm font-medium text-slate-900">{doc.title}</div>
                    </div>
                    </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{doc.type}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={
                    doc.status === 'Signed' ? 'success' : 
                    doc.status === 'Rejected' ? 'danger' : 
                    doc.status === 'Pending Approval' ? 'warning' : 'neutral'
                    }>
                    {doc.status}
                    </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{doc.author}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{doc.updatedAt}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-slate-400 hover:text-slate-600"><MoreVertical className="h-5 w-5" /></button>
                </td>
                </tr>
            ))}
            </Table>
        )}
      </Card>
    </div>
  );
};