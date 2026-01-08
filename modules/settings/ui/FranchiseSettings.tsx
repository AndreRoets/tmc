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

export const FranchiseSettings = () => (
     <SettingsLayout title="Franchise Configuration" description="Global settings for the franchise network.">
         <div className="space-y-4">
             <Input label="Franchise Legal Name" defaultValue="Nexus Property Group Ltd" />
             <Input label="VAT Number" defaultValue="4920123456" />
             <div>
                 <label className="flex items-center space-x-2">
                     <input type="checkbox" className="rounded text-indigo-600" defaultChecked />
                     <span className="text-sm text-slate-700">Enforce centralized compliance checking</span>
                 </label>
             </div>
         </div>
    </SettingsLayout>
);