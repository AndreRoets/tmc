import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Card, Button, Table, Badge } from '../../../components/ui/Primitives';

export const AuditResults = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Audit Results</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title="Audit Summary" className="md:col-span-2">
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-100 mb-4">
                    <div className="flex items-center">
                        <AlertTriangle className="h-6 w-6 text-red-500 mr-3" />
                        <div>
                            <h3 className="font-bold text-red-800">Critical Issues Found</h3>
                            <p className="text-sm text-red-600">3 documents require immediate attention.</p>
                        </div>
                    </div>
                    <Button size="sm" variant="danger">Resolve</Button>
                </div>
                 <Table headers={['Document', 'Issue', 'Detected', 'Severity']}>
                     <tr className="border-b border-slate-100">
                         <td className="p-4 font-medium text-sm">Unit 404 Lease</td>
                         <td className="p-4 text-sm">Missing Witness Sig</td>
                         <td className="p-4 text-sm">Auto-Scan</td>
                         <td className="p-4"><Badge variant="danger">Critical</Badge></td>
                     </tr>
                      <tr className="border-b border-slate-100">
                         <td className="p-4 font-medium text-sm">Mandate #223</td>
                         <td className="p-4 text-sm">FICA Expired</td>
                         <td className="p-4 text-sm">System Check</td>
                         <td className="p-4"><Badge variant="warning">Warning</Badge></td>
                     </tr>
                 </Table>
            </Card>
            <Card title="Compliance Health">
                 <div className="flex flex-col items-center justify-center h-48">
                    <div className="text-4xl font-bold text-emerald-600 mb-2">92%</div>
                    <p className="text-slate-500 text-sm">Document Pass Rate</p>
                 </div>
                 <div className="space-y-2">
                     <div className="flex justify-between text-sm"><span>Auto-Approved</span><span className="font-medium">65%</span></div>
                     <div className="flex justify-between text-sm"><span>Manual Review</span><span className="font-medium">35%</span></div>
                 </div>
            </Card>
        </div>
    </div>
);