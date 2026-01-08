import React from 'react';
import { Hash, MoreHorizontal, Paperclip, Phone, Send, Video } from 'lucide-react';
import { Button, Input } from '../../../components/ui/Primitives';

const ChatSidebar = () => (
    <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50 h-full hidden md:flex">
        <div className="p-4 border-b border-slate-200">
            <Input placeholder="Search messages..." className="bg-white" />
        </div>
        <div className="flex-1 overflow-y-auto">
            <div className="p-3">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">Channels</h3>
                {['# general', '# compliance-updates', '# leads', '# water-cooler'].map(c => (
                    <div key={c} className="px-3 py-2 text-slate-600 hover:bg-slate-200 hover:text-slate-900 rounded cursor-pointer text-sm flex items-center">
                        <Hash className="h-3 w-3 mr-2 opacity-50" /> {c.replace('# ', '')}
                    </div>
                ))}
            </div>
             <div className="p-3">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">Direct Messages</h3>
                {['Sarah Jenkins', 'Mike Ross', 'Admin Support'].map((u, i) => (
                    <div key={u} className={`flex items-center px-3 py-2 rounded cursor-pointer text-sm ${i===0 ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-200'}`}>
                        <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                        {u}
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
                    <p className="text-sm text-slate-800">Hi, I've just uploaded the FICA docs for the 12 Oak Lane deal. Can you review?</p>
                    <span className="text-xs text-slate-400 block mt-1">10:42 AM</span>
                </div>
            </div>
             <div className="flex justify-end">
                <div className="bg-indigo-600 text-white rounded-lg rounded-tr-none p-3 max-w-md shadow-sm">
                    <p className="text-sm">Sure thing, checking it now. Give me 5 mins.</p>
                     <span className="text-xs text-indigo-200 block mt-1">10:44 AM</span>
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