import React from 'react';
import { FileText, Save } from 'lucide-react';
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

export const TemplateSettings = () => (
    <SettingsLayout title="Document Templates" description="Manage global document templates and versioning.">
         <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:bg-slate-50 cursor-pointer">
             <FileText className="h-10 w-10 text-slate-400 mx-auto mb-2" />
             <p className="font-medium">Upload New Master Template</p>
             <p className="text-xs text-slate-500">.docx or .pdf formats</p>
         </div>
    </SettingsLayout>
);