import React from 'react';
import { Inbox, Mail, Send, Star } from 'lucide-react';
import { Badge, Button } from '../../../components/ui/Primitives';

export const EmailInbox = () => (
     <div className="flex h-[calc(100vh-8rem)] bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
         <div className="w-64 border-r border-slate-200 bg-slate-50 flex flex-col p-4 hidden md:flex">
            <Button className="w-full mb-6" icon={Mail}>Compose</Button>
            <div className="space-y-1">
                <div className="flex items-center justify-between px-3 py-2 bg-indigo-50 text-indigo-700 rounded-md text-sm font-medium">
                    <div className="flex items-center"><Inbox className="h-4 w-4 mr-3" /> Inbox</div>
                    <Badge variant="info">4</Badge>
                </div>
                <div className="flex items-center px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md text-sm font-medium cursor-pointer">
                    <Send className="h-4 w-4 mr-3" /> Sent
                </div>
                <div className="flex items-center px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md text-sm font-medium cursor-pointer">
                    <Star className="h-4 w-4 mr-3" /> Starred
                </div>
            </div>
         </div>
         <div className="flex-1 flex flex-col">
             <div className="flex-1 overflow-y-auto">
                 {[1,2,3,4,5].map(i => (
                     <div key={i} className="flex items-center justify-between p-4 border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors group">
                        <div className="flex items-center min-w-0">
                            <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold mr-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">JD</div>
                            <div className="min-w-0">
                                <p className={`text-sm ${i < 3 ? 'font-bold text-slate-900' : 'text-slate-700'}`}>John Doe</p>
                                <p className={`text-sm truncate ${i < 3 ? 'font-semibold text-slate-800' : 'text-slate-500'}`}>New Mandate Agreement - Urgent Review Required</p>
                                <p className="text-xs text-slate-400 truncate">Please see attached the signed mandate for the property at...</p>
                            </div>
                        </div>
                        <div className="text-xs text-slate-400 whitespace-nowrap ml-4">10:30 AM</div>
                     </div>
                 ))}
             </div>
         </div>
    </div>
);