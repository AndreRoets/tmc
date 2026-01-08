import React from 'react';
import { Badge, Card, Table } from '../../../components/ui/Primitives';

export const AgentProgress = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Training Progress</h1>
        <Card>
            <Table headers={['Module', 'Status', 'Score', 'Due Date']}>
                <tr className="border-b border-slate-100">
                    <td className="p-4 font-medium">Ethics & Conduct 2024</td>
                    <td className="p-4"><Badge variant="success">Completed</Badge></td>
                    <td className="p-4 text-emerald-600 font-bold">100%</td>
                    <td className="p-4 text-slate-500">N/A</td>
                </tr>
                 <tr className="border-b border-slate-100">
                    <td className="p-4 font-medium">Cyber Security Awareness</td>
                    <td className="p-4"><Badge variant="warning">In Progress</Badge></td>
                    <td className="p-4 text-slate-500">-</td>
                    <td className="p-4 text-slate-500">Tomorrow</td>
                </tr>
                 <tr className="border-b border-slate-100">
                    <td className="p-4 font-medium">New Lease Act</td>
                    <td className="p-4"><Badge variant="danger">Not Started</Badge></td>
                    <td className="p-4 text-slate-500">-</td>
                    <td className="p-4 text-red-500 font-medium">Overdue</td>
                </tr>
            </Table>
        </Card>
    </div>
);