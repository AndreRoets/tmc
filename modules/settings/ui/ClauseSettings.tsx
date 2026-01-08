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

export const ClauseSettings = () => (
    <SettingsLayout title="Clause Management" description="Define standard clauses available in the document builder.">
        <p className="text-slate-500 italic">Clause settings panel placeholder.</p>
    </SettingsLayout>
);