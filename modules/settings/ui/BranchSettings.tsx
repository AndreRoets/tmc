import React from 'react';
import { Save } from 'lucide-react';
import { Button, Card, Input } from '../../../components/ui/Primitives';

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

export const BranchSettings = () => (
    <SettingsLayout title="Branch Settings" description="Configure branch details and regional settings.">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Input label="Default Operating City" defaultValue="Cape Town" />
             <Input label="Regional Code" defaultValue="CPT-01" />
             <div className="md:col-span-2">
                 <label className="block text-sm font-medium text-slate-700 mb-2">Branch Operating Hours</label>
                 <Input defaultValue="08:00 - 17:00" />
             </div>
         </div>
    </SettingsLayout>
);