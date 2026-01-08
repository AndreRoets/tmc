import React from 'react';
import { Sparkles, FileText, UploadCloud } from 'lucide-react';
import { Card } from '../../../components/ui/Primitives';

export const CreateDocument = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Create New Document</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:border-indigo-500 cursor-pointer transition-colors group">
                <div className="p-4 flex flex-col items-center text-center">
                    <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <Sparkles className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900">Use AI Wizard</h3>
                    <p className="text-sm text-slate-500 mt-2">Generate a compliant contract by answering simple questions.</p>
                </div>
            </Card>
            <Card className="hover:border-indigo-500 cursor-pointer transition-colors group">
                <div className="p-4 flex flex-col items-center text-center">
                    <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <FileText className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900">Select Template</h3>
                    <p className="text-sm text-slate-500 mt-2">Browse the template library and manually fill in details.</p>
                </div>
            </Card>
            <Card className="hover:border-indigo-500 cursor-pointer transition-colors group">
                <div className="p-4 flex flex-col items-center text-center">
                    <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <UploadCloud className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900">Upload External</h3>
                    <p className="text-sm text-slate-500 mt-2">Upload a 3rd party contract for compliance review.</p>
                </div>
            </Card>
        </div>
    </div>
);