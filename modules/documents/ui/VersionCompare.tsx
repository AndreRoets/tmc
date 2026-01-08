import React from 'react';
import { GitBranch } from 'lucide-react';
import { Card, Button } from '../../../components/ui/Primitives';

export const VersionComparison = () => (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
             <h1 className="text-2xl font-bold text-slate-900">Version Comparison</h1>
             <Button variant="outline" icon={GitBranch}>Change Versions</Button>
        </div>
        <div className="grid grid-cols-2 gap-4 h-[600px]">
            <Card title="Version 1.0 (Original)" className="h-full overflow-hidden flex flex-col">
                <div className="bg-red-50 p-4 flex-1 font-serif text-sm leading-relaxed overflow-y-auto">
                    <p className="bg-red-200 line-through decoration-red-600">The deposit shall be paid within 7 days.</p>
                    <p>The purchaser acknowledges receipt of the property rules.</p>
                </div>
            </Card>
             <Card title="Version 1.1 (Current)" className="h-full overflow-hidden flex flex-col">
                 <div className="bg-emerald-50 p-4 flex-1 font-serif text-sm leading-relaxed overflow-y-auto">
                    <p className="bg-emerald-200">The deposit shall be paid within 48 hours of signature.</p>
                     <p>The purchaser acknowledges receipt of the property rules.</p>
                </div>
            </Card>
        </div>
    </div>
);