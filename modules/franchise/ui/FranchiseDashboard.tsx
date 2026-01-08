import React from 'react';
import { Activity, AlertTriangle, Users } from 'lucide-react';
import { Card } from '../../../components/ui/Primitives';

export const FranchiseDashboard = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Franchise Dashboard</h1>
         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                <div className="p-4">
                    <p className="text-indigo-100 text-sm font-medium">Total Revenue (YTD)</p>
                    <h3 className="text-3xl font-bold mt-1">R 45.2m</h3>
                </div>
            </Card>
             <Card>
                <div className="p-4">
                    <div className="flex justify-between">
                         <p className="text-slate-500 text-sm font-medium">Active Agents</p>
                         <Users className="h-5 w-5 text-indigo-500" />
                    </div>
                    <h3 className="text-2xl font-bold mt-1 text-slate-900">142</h3>
                </div>
            </Card>
             <Card>
                <div className="p-4">
                    <div className="flex justify-between">
                         <p className="text-slate-500 text-sm font-medium">Compliance Rate</p>
                         <Activity className="h-5 w-5 text-emerald-500" />
                    </div>
                    <h3 className="text-2xl font-bold mt-1 text-emerald-600">94%</h3>
                </div>
            </Card>
             <Card>
                <div className="p-4">
                    <div className="flex justify-between">
                         <p className="text-slate-500 text-sm font-medium">Pending Audits</p>
                         <AlertTriangle className="h-5 w-5 text-amber-500" />
                    </div>
                    <h3 className="text-2xl font-bold mt-1 text-amber-600">8</h3>
                </div>
            </Card>
        </div>
    </div>
);