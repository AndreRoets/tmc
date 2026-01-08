import React from 'react';
import { Users, Save, FileText } from 'lucide-react';
import { Card, Button, Input } from '../../../components/ui/Primitives';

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
    <SettingsLayout title="User Management" description="Manage access, roles, and permissions.">
        <div className="space-y-4">
             <div className="flex justify-end mb-4"><Button variant="outline" icon={Users}>Add User</Button></div>
        </div>
    </SettingsLayout>
);

export const BranchSettings = () => (
    <SettingsLayout title="Branch Settings" description="Configure branch details.">
         <Input label="Default Operating City" defaultValue="Cape Town" />
    </SettingsLayout>
);

export const FranchiseSettings = () => (
     <SettingsLayout title="Franchise Configuration" description="Global settings.">
         <Input label="Franchise Legal Name" defaultValue="Nexus Property Group Ltd" />
    </SettingsLayout>
);

export const TemplateSettings = () => (
    <SettingsLayout title="Document Templates" description="Manage global document templates.">
         <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:bg-slate-50 cursor-pointer">
             <FileText className="h-10 w-10 text-slate-400 mx-auto mb-2" />
             <p className="font-medium">Upload New Master Template</p>
         </div>
    </SettingsLayout>
);

export const ClauseSettings = () => (
    <SettingsLayout title="Clause Management" description="Define standard clauses.">
        <p className="text-slate-500 italic">Clause settings panel.</p>
    </SettingsLayout>
);

export const BrandingSettings = () => (
     <SettingsLayout title="Branding & White-label" description="Customize look and feel.">
         <Input label="Primary Color" type="color" defaultValue="#4f46e5" className="h-12" />
    </SettingsLayout>
);

export const SystemSettings = () => (
    <SettingsLayout title="System Configuration" description="Technical settings.">
         <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
             <div><p className="font-medium">API Access</p></div>
             <input type="checkbox" className="toggle text-indigo-600" />
         </div>
    </SettingsLayout>
);