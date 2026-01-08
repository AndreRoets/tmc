import React from 'react';
import { Users, Save } from 'lucide-react';
import { Button, Card } from '../../../components/ui/Primitives';

const SettingsLayout: React.FC<{ children: React.ReactNode, title: string, description: string }> = ({ children, title, description }) => (
    <div className="max-w-4xl mx-auto space-y-6">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
            <p className="text-slate-500">{description}</p>
        </div>
        <Card className="p-6">
            {children}
            <div className="pt-6 mt-6 border-t border-slate-100 flex justify-end">
                <Button icon={Save}>Save Changes</Button>
            </div>
        </Card>
    </div>
);

export const UserManagement = () => (
    <SettingsLayout title="User Management" description="Manage access, roles, and permissions for system users.">
        <div className="space-y-4">
             <div className="flex justify-end mb-4"><Button variant="outline" icon={Users}>Add User</Button></div>
             <div className="border border-slate-200 rounded-lg divide-y divide-slate-200">
                 {[1,2,3].map(i => (
                     <div key={i} className="p-4 flex items-center justify-between">
                         <div className="flex items-center">
                             <div className="h-10 w-10 rounded-full bg-slate-200 mr-4"></div>
                             <div>
                                 <p className="font-medium text-slate-900">User Name {i}</p>
                                 <p className="text-sm text-slate-500">user{i}@example.com</p>
                             </div>
                         </div>
                         <div className="flex items-center gap-4">
                             <select className="text-sm border-slate-300 rounded"><option>Admin</option><option>Agent</option><option>Manager</option></select>
                             <Button size="sm" variant="ghost">Remove</Button>
                         </div>
                     </div>
                 ))}
             </div>
        </div>
    </SettingsLayout>
);