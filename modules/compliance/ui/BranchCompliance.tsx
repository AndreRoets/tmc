import React from 'react';
import { Card, Table, Badge, Button } from '../../../components/ui/Primitives';

export const BranchCompliance = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Branch Compliance Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
                { name: 'Sea Point', score: 98, status: 'success' },
                { name: 'City Bowl', score: 82, status: 'warning' },
                { name: 'Claremont', score: 95, status: 'success' },
                { name: 'Constantia', score: 76, status: 'danger' },
            ].map(b => (
                <Card key={b.name} className="flex flex-col items-center justify-center p-6 hover:shadow-lg transition-shadow">
                    <h3 className="font-bold text-lg text-slate-800 mb-2">{b.name}</h3>
                    <div className={`text-3xl font-bold mb-1 ${b.status === 'success' ? 'text-emerald-600' : b.status === 'warning' ? 'text-amber-500' : 'text-red-600'}`}>{b.score}%</div>
                    <span className="text-xs text-slate-400">Compliance Score</span>
                </Card>
            ))}
        </div>
        <Card title="Detailed Branch Registry">
            <Table headers={['Branch', 'Principal', 'Audit Due', 'Open Issues', 'Actions']}>
                 <tr className="border-b border-slate-100">
                     <td className="p-4 font-medium">Sea Point</td>
                     <td className="p-4 text-sm">Mike Ross</td>
                     <td className="p-4 text-sm">15 Nov 2024</td>
                     <td className="p-4"><Badge variant="neutral">0</Badge></td>
                     <td className="p-4"><Button size="sm" variant="ghost">Audit</Button></td>
                 </tr>
                  <tr className="border-b border-slate-100">
                     <td className="p-4 font-medium">Constantia</td>
                     <td className="p-4 text-sm">Harvey Specter</td>
                     <td className="p-4 text-sm text-red-600 font-bold">Overdue</td>
                     <td className="p-4"><Badge variant="danger">5</Badge></td>
                     <td className="p-4"><Button size="sm" variant="outline">View Alerts</Button></td>
                 </tr>
            </Table>
        </Card>
    </div>
);