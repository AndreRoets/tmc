import React from 'react';
import { Users, Activity, AlertTriangle, BarChart3 } from 'lucide-react';
import { Card, Table, Badge, Button } from '../../../components/ui/Primitives';

export const FranchiseDashboard = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Franchise Dashboard</h1>
         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                <div className="p-4">
                    <p className="text-indigo-100 text-sm font-medium">Total Revenue</p>
                    <h3 className="text-3xl font-bold mt-1">R 45.2m</h3>
                </div>
            </Card>
        </div>
    </div>
);

export const FranchiseBranchDashboard = () => (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">Branch Management</h1>
            <Button>Add Branch</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Sea Point', 'City Bowl'].map(b => (
                <Card key={b} className="group cursor-pointer hover:border-indigo-400 transition-colors">
                    <h3 className="font-bold text-lg text-slate-900">{b}</h3>
                    <Badge variant="success">Active</Badge>
                </Card>
            ))}
        </div>
    </div>
);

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
            </Table>
        </Card>
    </div>
);

export const TrainingStats = () => (
     <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Network Training Compliance</h1>
        <Card className="h-96 flex items-center justify-center bg-slate-50 border-dashed">
            <div className="text-center text-slate-400">
                <BarChart3 className="h-16 w-16 mx-auto mb-4" />
                <p>Training metrics chart</p>
            </div>
        </Card>
    </div>
);

export const DocStats = () => (
     <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Document Usage Statistics</h1>
        <Card title="Top Templates Used">
            <div className="p-4">Stats placeholder...</div>
        </Card>
    </div>
);

export const AuditLogs = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">System Audit Logs</h1>
        <Card>
            <Table headers={['Time', 'User', 'Action', 'Resource', 'IP Address']}>
                {[1,2].map(i => (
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