import React from 'react';
import { Eye, CheckCircle, Clock, AlertTriangle, FileText, Download } from 'lucide-react';
import { Card, Table, Badge, Button, Input } from '../components/ui/Primitives';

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

export const SupervisorReview = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Approvals & Corrections</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Card title="Pending Review" className="border-l-4 border-indigo-500">
                <div className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <div>
                            <p className="font-semibold text-slate-800">Draft Contract #402</p>
                            <p className="text-xs text-slate-500">Submitted by: Jane Doe</p>
                        </div>
                        <div className="flex gap-2">
                             <Button size="sm" variant="success" className="bg-emerald-600 text-white">Approve</Button>
                             <Button size="sm" variant="danger">Return</Button>
                        </div>
                    </div>
                     <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <div>
                            <p className="font-semibold text-slate-800">Logbook Entry: Open House</p>
                            <p className="text-xs text-slate-500">Submitted by: Mike Ross</p>
                        </div>
                        <div className="flex gap-2">
                             <Button size="sm" variant="success" className="bg-emerald-600 text-white">Approve</Button>
                             <Button size="sm" variant="danger">Return</Button>
                        </div>
                    </div>
                </div>
             </Card>
             <Card title="Corrections Requested">
                  <div className="flex items-center p-3 bg-amber-50 text-amber-800 rounded-lg mb-2">
                      <Clock className="h-5 w-5 mr-3" />
                      <div>
                          <p className="font-medium text-sm">Listing Description - Unit 505</p>
                          <p className="text-xs">Reason: Spelling errors and missing disclaimer.</p>
                      </div>
                  </div>
             </Card>
        </div>
    </div>
);

export const SupervisoryReports = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Supervisory Reports</h1>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <Card className="flex flex-col items-center justify-center p-6 text-center">
                 <FileText className="h-10 w-10 text-indigo-500 mb-4" />
                 <h3 className="font-bold">Monthly Logbook Summary</h3>
                 <p className="text-sm text-slate-500 mb-4">Export PDF of all candidate activities.</p>
                 <Button variant="outline" icon={Download}>Download</Button>
             </Card>
             <Card className="flex flex-col items-center justify-center p-6 text-center">
                 <AlertTriangle className="h-10 w-10 text-amber-500 mb-4" />
                 <h3 className="font-bold">Non-Compliance Report</h3>
                 <p className="text-sm text-slate-500 mb-4">Agents with outstanding regulatory items.</p>
                 <Button variant="outline" icon={Download}>Download</Button>
             </Card>
         </div>
    </div>
);