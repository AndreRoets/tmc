import React from 'react';
import { Button, Card } from '../../../components/ui/Primitives';

export const ClientOutstanding = () => (
    <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Outstanding Items</h1>
        <Card>
            <div className="divide-y divide-slate-100">
                <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mr-4">1</div>
                        <div>
                            <p className="font-medium text-slate-900">Upload ID Copy</p>
                            <p className="text-sm text-slate-500">Required for FICA</p>
                        </div>
                    </div>
                    <Button size="sm">Upload</Button>
                </div>
                 <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mr-4">2</div>
                        <div>
                            <p className="font-medium text-slate-900">Sign Mandate Agreement</p>
                            <p className="text-sm text-slate-500">Unit 404, Sea Point</p>
                        </div>
                    </div>
                    <Button size="sm">Sign Now</Button>
                </div>
            </div>
        </Card>
    </div>
);