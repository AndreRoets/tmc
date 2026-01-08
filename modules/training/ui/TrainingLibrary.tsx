import React from 'react';
import { BookOpen } from 'lucide-react';
import { Badge, Card, Input } from '../../../components/ui/Primitives';

export const TrainingLibrary = () => (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">Training Library</h1>
            <Input placeholder="Search modules..." className="w-64" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
                <Card key={i} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="h-32 bg-slate-200 rounded-t-lg mb-4 flex items-center justify-center">
                        <BookOpen className="h-10 w-10 text-slate-400" />
                    </div>
                    <div className="px-2 pb-2">
                        <Badge variant="info" className="mb-2">Compliance</Badge>
                        <h3 className="font-bold text-slate-800 mb-1">FICA Advanced Course {i}</h3>
                        <p className="text-sm text-slate-500 mb-4">Master the intricacies of the Financial Intelligence Centre Act.</p>
                        <div className="flex justify-between items-center text-xs text-slate-400">
                            <span>45 mins</span>
                            <span>Intermediate</span>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);