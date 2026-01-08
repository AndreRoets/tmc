import React from 'react';
import { Plus } from 'lucide-react';
import { Card, Button, Table, Badge } from '../../../components/ui/Primitives';

export const ClauseLibrary = () => (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
             <h1 className="text-2xl font-bold text-slate-900">Clause Library</h1>
             <Button icon={Plus}>Add Clause</Button>
        </div>
        <Card>
            <Table headers={['Clause Title', 'Category', 'Last Modified', 'Usage Count', 'Actions']}>
                <tr className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">Standard Beetle Clause</td>
                    <td className="px-6 py-4"><Badge>Compliance</Badge></td>
                    <td className="px-6 py-4 text-slate-500">2 days ago</td>
                    <td className="px-6 py-4 text-slate-500">145</td>
                    <td className="px-6 py-4 flex gap-2">
                        <Button size="sm" variant="ghost">Edit</Button>
                    </td>
                </tr>
                 <tr className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">Voetstoots (Updated 2024)</td>
                    <td className="px-6 py-4"><Badge>Legal</Badge></td>
                    <td className="px-6 py-4 text-slate-500">1 week ago</td>
                    <td className="px-6 py-4 text-slate-500">892</td>
                    <td className="px-6 py-4 flex gap-2">
                        <Button size="sm" variant="ghost">Edit</Button>
                    </td>
                </tr>
            </Table>
        </Card>
    </div>
);