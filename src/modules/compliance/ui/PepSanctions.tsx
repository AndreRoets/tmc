import React from 'react';
import { AlertOctagon } from 'lucide-react';
import { Card, Button, Table, Badge } from '../../../components/ui/Primitives';

export const PepSanctions = () => (
     <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">PEP & Sanctions Screening</h1>
        <Card className="border-l-4 border-l-rose-500" title="Recent Alerts">
            <div className="space-y-4">
                <div className="flex items-start bg-rose-50 p-4 rounded-md">
                    <AlertOctagon className="h-5 w-5 text-rose-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                        <p className="text-sm font-semibold text-rose-800">Possible Match Found</p>
                        <p className="text-xs text-rose-700 mt-1">Client: John Smith Trust</p>
                        <p className="text-xs text-rose-600 mt-1">List: UN Sanctions List (Partial Name)</p>
                        <div className="mt-2 flex space-x-2">
                            <Button size="sm" variant="danger">Confirm Match</Button>
                            <Button size="sm" variant="outline" className="bg-white">Dismiss (False Positive)</Button>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
        <Card title="Screening History">
             <Table headers={['Entity', 'Date Checked', 'Database', 'Result', 'Screener']}>
                 <tr className="border-b border-slate-100">
                     <td className="p-4 font-medium text-sm">Sarah Jones</td>
                     <td className="p-4 text-sm text-slate-500">Today, 10:00 AM</td>
                     <td className="p-4 text-sm text-slate-500">Global Watchlist</td>
                     <td className="p-4"><Badge variant="success">Clear</Badge></td>
                     <td className="p-4 text-sm text-slate-500">System</td>
                 </tr>
                 <tr className="border-b border-slate-100">
                     <td className="p-4 font-medium text-sm">Omega Holdings</td>
                     <td className="p-4 text-sm text-slate-500">Yesterday</td>
                     <td className="p-4 text-sm text-slate-500">Sanctions</td>
                     <td className="p-4"><Badge variant="warning">Review</Badge></td>
                     <td className="p-4 text-sm text-slate-500">Admin</td>
                 </tr>
             </Table>
        </Card>
    </div>
);