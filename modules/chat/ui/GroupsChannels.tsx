import React from 'react';
import { Hash, Users } from 'lucide-react';
import { Button, Card } from '../../../components/ui/Primitives';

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