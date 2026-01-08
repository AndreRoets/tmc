import React from 'react';
import { Card, Button } from '../../../components/ui/Primitives';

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