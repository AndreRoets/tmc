import React from 'react';
import { Award } from 'lucide-react';
import { Button, Card } from '../../../components/ui/Primitives';

export const Certificates = () => (
    <div className="space-y-6">
         <h1 className="text-2xl font-bold text-slate-900">My Certificates</h1>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Card className="flex items-center p-6 border-l-8 border-l-yellow-400">
                 <Award className="h-12 w-12 text-yellow-500 mr-4" />
                 <div>
                     <h3 className="font-bold text-lg">NQF 4 Real Estate</h3>
                     <p className="text-sm text-slate-500">Issued: 12 Jan 2023</p>
                     <Button size="sm" variant="ghost" className="mt-2 text-indigo-600 p-0 hover:bg-transparent">Download PDF</Button>
                 </div>
             </Card>
             <Card className="flex items-center p-6 border-l-8 border-l-emerald-500">
                 <Award className="h-12 w-12 text-emerald-500 mr-4" />
                 <div>
                     <h3 className="font-bold text-lg">PDE 4 Competency</h3>
                     <p className="text-sm text-slate-500">Issued: 15 Mar 2023</p>
                     <Button size="sm" variant="ghost" className="mt-2 text-indigo-600 p-0 hover:bg-transparent">Download PDF</Button>
                 </div>
             </Card>
         </div>
    </div>
);