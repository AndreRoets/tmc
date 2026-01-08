import React from 'react';
import { Briefcase, Activity, AlertTriangle, Users, FileText, BarChart3, TrendingUp, Layers } from 'lucide-react';
import { Card, Table, Badge, Button } from '../components/ui/Primitives';

export const FranchiseDashboard = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Franchise Dashboard</h1>
         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                <div className="p-4">
                    <p className="text-indigo-100 text-sm font-medium">Total Revenue (YTD)</p>
                    <h3 className="text-3xl font-bold mt-1">R 45.2m</h3>
                </div>
            </Card>
             <Card>
                <div className="p-4">
                    <div className="flex justify-between">
                         <p className="text-slate-500 text-sm font-medium">Active Agents</p>
                         <Users className="h-5 w-5 text-indigo-500" />
                    </div>
                    <h3 className="text-2xl font-bold mt-1 text-slate-900">142</h3>
                </div>
            </Card>
             <Card>
                <div className="p-4">
                    <div className="flex justify-between">
                         <p className="text-slate-500 text-sm font-medium">Compliance Rate</p>
                         <Activity className="h-5 w-5 text-emerald-500" />
                    </div>
                    <h3 className="text-2xl font-bold mt-1 text-emerald-600">94%</h3>
                </div>
            </Card>
             <Card>
                <div className="p-4">
                    <div className="flex justify-between">
                         <p className="text-slate-500 text-sm font-medium">Pending Audits</p>
                         <AlertTriangle className="h-5 w-5 text-amber-500" />
                    </div>
                    <h3 className="text-2xl font-bold mt-1 text-amber-600">8</h3>
                </div>
            </Card>
        </div>
    </div>
);

export const BranchDashboard = () => (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">Branch Management</h1>
            <Button>Add Branch</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Sea Point', 'City Bowl', 'Claremont', 'Durbanville', 'Stellenbosch'].map(b => (
                <Card key={b} className="group cursor-pointer hover:border-indigo-400 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-700 text-lg">{b.substring(0,2)}</div>
                        <Badge variant="success">Active</Badge>
                    </div>
                    <h3 className="font-bold text-lg text-slate-900">{b}</h3>
                    <p className="text-sm text-slate-500 mb-4">Principal: John Doe</p>
                    <div className="grid grid-cols-2 gap-4 text-sm bg-slate-50 p-3 rounded">
                        <div>
                            <span className="block text-slate-400 text-xs">Agents</span>
                            <span className="font-medium text-slate-800">24</span>
                        </div>
                        <div>
                            <span className="block text-slate-400 text-xs">Revenue</span>
                            <span className="font-medium text-slate-800">R 2.4m</span>
                        </div>
                    </div>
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
                 <tr className="border-b border-slate-100">
                    <td className="p-4"><Badge variant="warning">Medium</Badge></td>
                    <td className="p-4 font-medium">City Bowl</td>
                    <td className="p-4">Late FICA Submissions (>30 days)</td>
                    <td className="p-4 text-sm">Yesterday</td>
                    <td className="p-4">Open</td>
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
                <p>Training compliance metrics chart placeholder</p>
            </div>
        </Card>
    </div>
);

export const DocStats = () => (
     <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Document Usage Statistics</h1>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Card title="Top Templates Used">
                 <div className="space-y-3 mt-2">
                     <div className="flex justify-between"><span>Offer to Purchase (Residential)</span><span className="font-bold">1,204</span></div>
                     <div className="flex justify-between"><span>Sole Mandate</span><span className="font-bold">845</span></div>
                     <div className="flex justify-between"><span>Lease Agreement</span><span className="font-bold">622</span></div>
                 </div>
             </Card>
              <Card title="Rejection Rate by Branch">
                 <div className="space-y-3 mt-2">
                     <div className="flex justify-between items-center">
                         <span>Stellenbosch</span>
                         <div className="w-32 bg-slate-100 rounded-full h-2"><div className="bg-red-500 h-2 rounded-full" style={{width: '15%'}}></div></div>
                         <span className="font-bold text-red-500">15%</span>
                     </div>
                      <div className="flex justify-between items-center">
                         <span>Sea Point</span>
                         <div className="w-32 bg-slate-100 rounded-full h-2"><div className="bg-emerald-500 h-2 rounded-full" style={{width: '2%'}}></div></div>
                         <span className="font-bold text-emerald-500">2%</span>
                     </div>
                 </div>
             </Card>
         </div>
    </div>
);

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