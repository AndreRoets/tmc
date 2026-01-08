import React from 'react';
import { Phone, Video, MoreHorizontal, Send, Paperclip, Hash, Users } from 'lucide-react';
import { Card, Button, Input } from '../../../components/ui/Primitives';

const ChatSidebar = () => (
    <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50 h-full">
        <div className="p-4 border-b border-slate-200">
            <Input placeholder="Search messages..." className="bg-white" />
        </div>
        <div className="flex-1 overflow-y-auto">
            <div className="p-3">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">Channels</h3>
                {['# general', '# compliance-updates'].map(c => (
                    <div key={c} className="px-3 py-2 text-slate-600 hover:bg-slate-200 hover:text-slate-900 rounded cursor-pointer text-sm flex items-center">
                        <Hash className="h-3 w-3 mr-2 opacity-50" /> {c.replace('# ', '')}
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const ChatArea = () => (
    <div className="flex-1 flex flex-col h-full">
        <div className="h-16 border-b border-slate-200 flex items-center justify-between px-6 bg-white">
            <div className="flex items-center">
                <span className="font-bold text-slate-800">Sarah Jenkins</span>
                <div className="h-2 w-2 rounded-full bg-green-500 ml-2"></div>
            </div>
            <div className="flex space-x-2 text-slate-400">
                <Phone className="h-5 w-5 hover:text-slate-600 cursor-pointer" />
                <Video className="h-5 w-5 hover:text-slate-600 cursor-pointer" />
                <MoreHorizontal className="h-5 w-5 hover:text-slate-600 cursor-pointer" />
            </div>
        </div>
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50">
            <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-lg rounded-tl-none p-3 max-w-md shadow-sm">
                    <p className="text-sm text-slate-800">Hi, I've just uploaded the FICA docs.</p>
                </div>
            </div>
        </div>
        <div className="p-4 bg-white border-t border-slate-200">
            <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-slate-100 rounded-full text-slate-500"><Paperclip className="h-5 w-5" /></button>
                <input type="text" className="flex-1 border-0 focus:ring-0 text-sm bg-slate-50 rounded-lg px-4 py-2" placeholder="Type a message..." />
                <Button size="sm" icon={Send} />
            </div>
        </div>
    </div>
);

export const InternalChat = () => (
    <div className="h-[calc(100vh-8rem)] bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex">
        <ChatSidebar />
        <ChatArea />
    </div>
);

export const GroupsChannels = () => (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
             <h1 className="text-2xl font-bold text-slate-900">Groups & Channels</h1>
             <Button icon={Users}>Create Group</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['General', 'Compliance Updates'].map(g => (
                <Card key={g} className="hover:border-indigo-300 cursor-pointer">
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="h-10 w-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
                            <Hash className="h-5 w-5" />
                        </div>
                        <h3 className="font-bold text-slate-900">{g}</h3>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);