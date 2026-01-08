import React from 'react';
import { Send } from 'lucide-react';
import { Button, Card, Input } from '../../../components/ui/Primitives';

export const EmailCompose = () => (
    <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Compose Email</h1>
        <Card className="p-6 space-y-4">
            <Input label="To" placeholder="recipient@example.com" />
            <Input label="Subject" placeholder="Enter subject" />
            <div className="h-64 border border-slate-300 rounded-lg p-4 text-slate-400">
                Type your message here...
            </div>
            <div className="flex justify-end gap-2">
                <Button variant="outline">Discard</Button>
                <Button icon={Send}>Send Message</Button>
            </div>
        </Card>
    </div>
);