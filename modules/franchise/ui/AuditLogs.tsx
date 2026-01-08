import React from 'react';
import { Card, Table } from '../../../components/ui/Primitives';

export const AuditLogs = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">System Audit Logs</h1>
        <Card>
            <Table headers={['Time', 'User', 'Action', 'Resource', 'IP Address']}>
                {[1,2,3,4,5].map(i => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="p-4 text-sm text-slate-500">2024-03-12 10:4{i}</td>
                        <td className="p-4 font-medium text-slate-800">admin@nexus.co.za</td>
                        <td className="p-4 text-sm">Updated Template</td>
                        <td className="p-4 text-sm text-indigo-600">OTP_v2.docx</td>
                        <td className="p-4 text-sm text-slate-400">192.168.1.{i}</td>
                    </tr>
                ))}
            </Table>
        </Card>
    </div>
);