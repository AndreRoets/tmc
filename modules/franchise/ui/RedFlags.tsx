import React from 'react';
import { Badge, Card, Table } from '../../../components/ui/Primitives';

export const RedFlags = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Red Flags & Escalations</h1>
        <Card>
            <Table headers={['Severity', 'Branch', 'Issue', 'Date Detected', 'Status']}>
                <tr className="border-b border-slate-100 bg-red-50">
                    <td className="p-4"><Badge variant="danger">High</Badge></td>
                    <td className="p-4 font-medium">Stellenbosch</td>
                    <td className="p-4">Trust Account Discrepancy</td>
                    <td className="p-4 text-sm">Today</td>
                    <td className="p-4 text-red-700 font-bold">Investigating</td>
                </tr>
                 <tr className="border-b border-slate-100">
                    <td className="p-4"><Badge variant="warning">Medium</Badge></td>
                    <td className="p-4 font-medium">City Bowl</td>
                    <td className="p-4">Late FICA Submissions (&gt;30 days)</td>
                    <td className="p-4 text-sm">Yesterday</td>
                    <td className="p-4">Open</td>
                </tr>
            </Table>
        </Card>
    </div>
);