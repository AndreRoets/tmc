import React from 'react';
import { UploadCloud } from 'lucide-react';
import { Card } from '../../../components/ui/Primitives';

export const ClientUpload = () => (
     <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Upload Signed Documents</h1>
        <Card className="p-10 text-center border-2 border-dashed border-slate-300 hover:bg-slate-50 cursor-pointer">
            <UploadCloud className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium">Drag & Drop Files</h3>
            <p className="text-slate-500">or click to browse</p>
        </Card>
    </div>
);