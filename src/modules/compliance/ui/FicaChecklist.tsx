import React from 'react';
import { FileCheck, AlertOctagon } from 'lucide-react';
import { Card, Badge, Button } from '../../../components/ui/Primitives';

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