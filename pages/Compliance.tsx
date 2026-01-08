import React from 'react';
import { ShieldCheck, AlertOctagon, UserCheck, Search, Globe, ChevronRight, FileCheck, Flag } from 'lucide-react';
import { Card, Table, Badge, Button, Input } from '../components/ui/Primitives';
import { MOCK_COMPLIANCE } from '../constants';

export const ComplianceScore = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Compliance Scorecard</h1>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title="Overall Risk Profile">
            <div className="flex items-center justify-center py-6">
                    <div className="relative h-32 w-32">
                        <svg className="h-full w-full" viewBox="0 0 36 36">
                            <path className="text-slate-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                            <path className="text-indigo-600" strokeDasharray="85, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center flex-col">
                            <span className="text-2xl font-bold text-slate-900">85%</span>
                            <span className="text-xs text-slate-500 uppercase">Compliant</span>
                        </div>
                    </div>
            </div>
            </Card>
            <Card title="FICA Status Overview">
                <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-600">ID Verified</span>
                        <span className="font-medium text-emerald-600">98%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                        <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '98%' }}></div>
                    </div>
                    <div className="flex justify-between items-center text-sm pt-2">
                        <span className="text-slate-600">Proof of Address</span>
                        <span className="font-medium text-amber-500">84%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                        <div className="bg-amber-500 h-2 rounded-full" style={{ width: '84%' }}></div>
                    </div>
                    <div className="flex justify-between items-center text-sm pt-2">
                        <span className="text-slate-600">Source of Funds</span>
                        <span className="font-medium text-indigo-500">72%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                        <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                    </div>
                </div>
            </Card>
            <Card title="Quick Actions">
                <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start" icon={UserCheck}>New FICA Verification</Button>
                    <Button variant="outline" className="w-full justify-start" icon={Flag}>Report Suspicious Activity</Button>
                    <Button variant="outline" className="w-full justify-start" icon={FileCheck}>Generate Audit Report</Button>
                </div>
            </Card>
        </div>
    </div>
);

export const FicaChecklist = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">FICA Checklist</h1>
        <Card>
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-semibold text-slate-700">Client: James Bond (Trust)</h3>
                <Badge variant="warning">Incomplete</Badge>
            </div>
            <div className="p-6 space-y-4">
                 <div className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                    <div className="flex items-center">
                        <div className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3"><FileCheck className="h-4 w-4" /></div>
                        <span className="text-sm font-medium">Trust Deed Uploaded</span>
                    </div>
                    <Button size="sm" variant="ghost">View</Button>
                 </div>
                 <div className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                    <div className="flex items-center">
                        <div className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3"><FileCheck className="h-4 w-4" /></div>
                        <span className="text-sm font-medium">Letter of Authority</span>
                    </div>
                    <Button size="sm" variant="ghost">View</Button>
                 </div>
                 <div className="flex items-center justify-between p-3 border border-slate-200 rounded-lg bg-red-50 border-red-100">
                    <div className="flex items-center">
                        <div className="h-6 w-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center mr-3"><AlertOctagon className="h-4 w-4" /></div>
                        <span className="text-sm font-medium text-red-800">Proof of Address (Expired)</span>
                    </div>
                    <Button size="sm" variant="outline">Request New</Button>
                 </div>
            </div>
        </Card>
    </div>
);

export const RiskRating = () => (
     <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Risk Rating Assessment</h1>
        <Card title="Risk Calculator">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Client Type</label>
                        <select className="block w-full rounded-md border-slate-300 shadow-sm px-3 py-2 border"><option>Natural Person (Local)</option><option>Foreign National</option><option>Trust / Legal Entity</option></select>
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Transaction Value</label>
                         <select className="block w-full rounded-md border-slate-300 shadow-sm px-3 py-2 border"><option>Under R1m</option><option>R1m - R5m</option><option>Over R5m</option></select>
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Source of Funds</label>
                         <select className="block w-full rounded-md border-slate-300 shadow-sm px-3 py-2 border"><option>Salary / Savings</option><option>Sale of Asset</option><option>Unknown / Cash</option></select>
                     </div>
                </div>
                <div className="flex flex-col items-center justify-center bg-slate-50 rounded-lg p-6 border border-slate-100">
                    <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Calculated Risk</h3>
                    <div className="text-5xl font-bold text-amber-500 my-4">MEDIUM</div>
                    <p className="text-center text-sm text-slate-600">Requires Enhanced Due Diligence (EDD)</p>
                </div>
            </div>
            <div className="mt-6 flex justify-end">
                <Button>Save Assessment</Button>
            </div>
        </Card>
    </div>
);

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