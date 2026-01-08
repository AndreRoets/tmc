import React from 'react';
import { Save } from 'lucide-react';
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

export const SystemSettings = () => (
    <SettingsLayout title="System Configuration" description="Technical settings and integrations.">
         <div className="space-y-4">
             <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                 <div>
                     <p className="font-medium">Two-Factor Authentication</p>
                     <p className="text-sm text-slate-500">Require 2FA for all admin users</p>
                 </div>
                 <input type="checkbox" className="toggle text-indigo-600" defaultChecked />
             </div>
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                 <div>
                     <p className="font-medium">API Access</p>
                     <p className="text-sm text-slate-500">Enable external API integrations</p>
                 </div>
                 <input type="checkbox" className="toggle text-indigo-600" />
             </div>
         </div>
    </SettingsLayout>
);