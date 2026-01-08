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

export const BrandingSettings = () => (
     <SettingsLayout title="Branding & White-label" description="Customize the look and feel of the Client Portal.">
         <div className="space-y-6">
             <div className="flex items-center space-x-4">
                 <div className="h-20 w-20 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">Logo</div>
                 <Button variant="outline" size="sm">Upload Logo</Button>
             </div>
             <div className="grid grid-cols-2 gap-4">
                 <Input label="Primary Color" type="color" defaultValue="#4f46e5" className="h-12" />
                 <Input label="Secondary Color" type="color" defaultValue="#10b981" className="h-12" />
             </div>
         </div>
    </SettingsLayout>
);