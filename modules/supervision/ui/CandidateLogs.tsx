import React from 'react';
import { Badge, Button, Card, Table } from '../../../components/ui/Primitives';

export const CandidateLogs = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Candidate Supervision Logs</h1>
        <Card>
            <Table headers={['Candidate', 'Activity Date', 'Task Type', 'Status', 'Mentor', 'Actions']}>
                {[1,2,3].map(i => (
                    <tr key={i} className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-900">Candidate {i}</td>
                        <td className="px-6 py-4 text-slate-500">2024-03-1{i}</td>
                        <td className="px-6 py-4 text-slate-500">Property Viewing</td>
                        <td className="px-6 py-4"><Badge variant="warning">Pending Sign-off</Badge></td>
                        <td className="px-6 py-4 text-slate-500">John Doe</td>
                        <td className="px-6 py-4"><Button size="sm" variant="secondary">Review</Button></td>
                    </tr>
                ))}
            </Table>
        </Card>
    </div>
);