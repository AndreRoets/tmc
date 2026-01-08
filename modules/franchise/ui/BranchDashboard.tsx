import React from 'react';
import { Badge, Button, Card } from '../../../components/ui/Primitives';

export const FranchiseBranchDashboard = () => (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">Branch Management</h1>
            <Button>Add Branch</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Sea Point', 'City Bowl', 'Claremont', 'Durbanville', 'Stellenbosch'].map(b => (
                <Card key={b} className="group cursor-pointer hover:border-indigo-400 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-700 text-lg">{b.substring(0,2)}</div>
                        <Badge variant="success">Active</Badge>
                    </div>
                    <h3 className="font-bold text-lg text-slate-900">{b}</h3>
                    <p className="text-sm text-slate-500 mb-4">Principal: John Doe</p>
                    <div className="grid grid-cols-2 gap-4 text-sm bg-slate-50 p-3 rounded">
                        <div>
                            <span className="block text-slate-400 text-xs">Agents</span>
                            <span className="font-medium text-slate-800">24</span>
                        </div>
                        <div>
                            <span className="block text-slate-400 text-xs">Revenue</span>
                            <span className="font-medium text-slate-800">R 2.4m</span>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);