import React from 'react';
import { Mail, Inbox, Send, Star } from 'lucide-react';
import { Card, Button, Input, Badge } from '../../../components/ui/Primitives';

export const EmailInbox = () => (
     <div className="flex h-[calc(100vh-8rem)] bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
         <div className="w-64 border-r border-slate-200 bg-slate-50 flex flex-col p-4">
            <Button className="w-full mb-6" icon={Mail}>Compose</Button>
            <div className="space-y-1">
                <div className="flex items-center justify-between px-3 py-2 bg-indigo-50 text-indigo-700 rounded-md text-sm font-medium">
                    <div className="flex items-center"><Inbox className="h-4 w-4 mr-3" /> Inbox</div>
                    <Badge variant="info">4</Badge>
                </div>
                <div className="flex items-center px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md text-sm font-medium cursor-pointer">
                    <Send className="h-4 w-4 mr-3" /> Sent
                </div>
            </div>
         </div>
         <div className="flex-1 flex flex-col">
             <div className="flex-1 overflow-y-auto">
                 {[1,2,3].map(i => (
                     <div key={i} className="flex items-center justify-between p-4 border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors group">
                        <div className="flex items-center min-w-0">
                            <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold mr-4">JD</div>
                            <div className="min-w-0">
                                <p className="text-sm font-bold text-slate-900">John Doe</p>
                                <p className="text-sm truncate font-semibold text-slate-800">Urgent Review Required</p>
                            </div>
                        </div>
                     </div>
                 ))}
             </div>
         </div>
    </div>
);

export const EmailSent = () => (
     <div className="flex h-[calc(100vh-8rem)] bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-10 flex flex-col items-center justify-center w-full text-slate-400">
            <Send className="h-16 w-16 mb-4 text-slate-300" />
            <p>Sent Items folder content...</p>
        </div>
     </div>
);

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

export const EmailThread = () => (<EmailInbox />);