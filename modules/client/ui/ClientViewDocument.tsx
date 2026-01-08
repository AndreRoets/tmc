import React from 'react';
import { Download } from 'lucide-react';
import { Button, Card } from '../../../components/ui/Primitives';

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