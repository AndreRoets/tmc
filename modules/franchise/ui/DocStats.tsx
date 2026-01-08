import React from 'react';
import { Card } from '../../../components/ui/Primitives';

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