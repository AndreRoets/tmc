import React from 'react';
import { Send } from 'lucide-react';

export const EmailSent = () => (
     <div className="flex h-[calc(100vh-8rem)] bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-10 flex flex-col items-center justify-center w-full text-slate-400">
            <Send className="h-16 w-16 mb-4 text-slate-300" />
            <p>Sent Items folder content...</p>
        </div>
     </div>
);