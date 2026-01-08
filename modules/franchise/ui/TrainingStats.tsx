import React from 'react';
import { BarChart3 } from 'lucide-react';
import { Card } from '../../../components/ui/Primitives';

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