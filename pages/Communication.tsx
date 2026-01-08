import React from 'react';
import { Send, Paperclip, Search, Mail, Phone, Video, Star, MoreHorizontal, Inbox, Hash, Users, MessageSquare } from 'lucide-react';
import { Card, Button, Input, Badge } from '../components/ui/Primitives';

// --- Shared Components for Layout ---

const ChatSidebar = () => (
    <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50 h-full">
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

// --- Page Components ---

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
            {['General', 'Compliance Updates', 'Leads', 'Water Cooler', 'Legal Team', 'Managers'].map(g => (
                <Card key={g} className="hover:border-indigo-300 cursor-pointer">
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="h-10 w-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
                            <Hash className="h-5 w-5" />
                        </div>
                        <h3 className="font-bold text-slate-900">{g}</h3>
                    </div>
                    <p className="text-sm text-slate-500 mb-4">Active discussions and updates for the {g.toLowerCase()} team.</p>
                    <div className="flex -space-x-2">
                         {[1,2,3].map(i => <div key={i} className="h-8 w-8 rounded-full bg-slate-200 border-2 border-white"></div>)}
                         <div className="h-8 w-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-xs text-slate-500">+5</div>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);

// --- Email Components ---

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

export const EmailThread = () => (
    <EmailInbox />
);