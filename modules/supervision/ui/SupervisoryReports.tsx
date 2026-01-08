import React from 'react';
import { AlertTriangle, Download, FileText } from 'lucide-react';
import { Button, Card } from '../../../components/ui/Primitives';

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