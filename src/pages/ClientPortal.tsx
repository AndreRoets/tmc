import React from 'react';
import { Globe, Download, UploadCloud, CheckSquare, FileText } from 'lucide-react';
import { Card, Button, Badge } from '../components/ui/Primitives';

export const ClientViewDocument = () => (
    <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">Review Document</h1>
            <Button icon={Download} variant="outline">Download PDF</Button>
        </div>
        <Card className="h-[600px] overflow-y-auto p-8 bg-slate-50 font-serif text-slate-800">
            <div className="max-w-2xl mx-auto space-y-4">
                <h2 className="text-3xl font-bold text-center mb-8 uppercase border-b-2 border-black pb-4">Offer to Purchase</h2>
                <p><strong>1. PARTIES</strong></p>
                <p>The Seller sells to the Purchaser who hereby purchases...</p>
                <div className="h-32"></div>
                <p><strong>2. PURCHASE PRICE</strong></p>
                <p>The purchase price is the sum of R 2,500,000...</p>
                 <div className="h-32"></div>
                 <p className="text-slate-400 italic text-center">--- End of Preview ---</p>
            </div>
        </Card>
        <div className="flex justify-end gap-4">
            <Button variant="danger">Reject</Button>
            <Button>Sign Digitally</Button>
        </div>
    </div>
);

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