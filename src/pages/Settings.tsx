import React from 'react';
import { Settings, Users, Building, Shield, FileText, Palette, Server, Save } from 'lucide-react';
import { Card, Button, Input } from '../components/ui/Primitives';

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

export const TemplateSettings = () => (
    <SettingsLayout title="Document Templates" description="Manage global document templates and versioning.">
         <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:bg-slate-50 cursor-pointer">
             <FileText className="h-10 w-10 text-slate-400 mx-auto mb-2" />
             <p className="font-medium">Upload New Master Template</p>
             <p className="text-xs text-slate-500">.docx or .pdf formats</p>
         </div>
    </SettingsLayout>
);

export const ClauseSettings = () => (
    <SettingsLayout title="Clause Management" description="Define standard clauses available in the document builder.">
        <p className="text-slate-500 italic">Clause settings panel placeholder.</p>
    </SettingsLayout>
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