import React from 'react';
import { UserCheck, Flag, FileCheck } from 'lucide-react';
import { Card, Button } from '../../../components/ui/Primitives';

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