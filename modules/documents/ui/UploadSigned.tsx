import React from 'react';
import { UploadCloud, FileCheck, AlertTriangle } from 'lucide-react';
import { Card, Button } from '../../../components/ui/Primitives';

export const UploadSigned = () => (
    <div className="space-y-6">
         <h1 className="text-2xl font-bold text-slate-900">Upload Signed Document</h1>
        <div className="max-w-3xl mx-auto">
            <Card title="Upload Final Pack">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 text-center hover:bg-slate-50 transition-colors cursor-pointer group">
                    <UploadCloud className="h-12 w-12 text-slate-400 mx-auto mb-4 group-hover:text-indigo-500 transition-colors" />
                    <h3 className="text-lg font-medium text-slate-900">Drop your signed PDF here</h3>
                    <p className="text-slate-500 mt-2 text-sm">or click to browse files</p>
                </div>
                <div className="mt-8">
                    <h4 className="font-medium text-slate-900 mb-4">AI Audit Results (Demo)</h4>
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
                        <div className="flex items-center text-sm text-emerald-600">
                            <FileCheck className="h-4 w-4 mr-2" />
                            Seller Signature Detected (Page 8)
                        </div>
                        <div className="flex items-center text-sm text-emerald-600">
                            <FileCheck className="h-4 w-4 mr-2" />
                            Purchaser Signature Detected (Page 8)
                        </div>
                        <div className="flex items-center text-sm text-amber-600">
                            <AlertTriangle className="h-4 w-4 mr-2" />
                            Missing Initial on Page 3
                        </div>
                    </div>
                </div>
                <div className="mt-6 flex justify-end">
                    <Button>Submit to Compliance</Button>
                </div>
            </Card>
        </div>
    </div>
);