import React from 'react';
import { Card, Table, Badge, Button } from '../../../components/ui/Primitives';

export const ApprovalQueue = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Approval Queue</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="md:col-span-3">
                <Table headers={['Document', 'Agent', 'Submitted', 'Risk Score', 'Actions']}>
                    {[1,2,3].map(i => (
                        <tr key={i} className="hover:bg-slate-50">
                            <td className="px-6 py-4">
                                <p className="font-medium text-slate-900">Offer to Purchase {i}</p>
                                <p className="text-xs text-slate-500">Unit 20{i}, Sea Point</p>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500">Mike Ross</td>
                            <td className="px-6 py-4 text-sm text-slate-500">2 hours ago</td>
                            <td className="px-6 py-4"><Badge variant="warning">Medium</Badge></td>
                            <td className="px-6 py-4 space-x-2">
                                <Button size="sm" variant="success">Approve</Button>
                                <Button size="sm" variant="danger">Reject</Button>
                            </td>
                        </tr>
                    ))}
                </Table>
            </Card>
            <Card title="Quick Filters">
                <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-indigo-50 text-indigo-700 rounded cursor-pointer">
                        <span className="text-sm font-medium">Pending My Review</span>
                        <span className="font-bold">3</span>
                    </div>
                    <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded cursor-pointer text-slate-600">
                        <span className="text-sm">High Risk</span>
                        <span className="font-bold">1</span>
                    </div>
                     <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded cursor-pointer text-slate-600">
                        <span className="text-sm">All Pending</span>
                        <span className="font-bold">12</span>
                    </div>
                </div>
            </Card>
        </div>
    </div>
);