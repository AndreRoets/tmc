import React from 'react';
import { Clock } from 'lucide-react';
import { Button, Card } from '../../../components/ui/Primitives';

export const SupervisorReview = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Approvals & Corrections</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Card title="Pending Review" className="border-l-4 border-indigo-500">
                <div className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <div>
                            <p className="font-semibold text-slate-800">Draft Contract #402</p>
                            <p className="text-xs text-slate-500">Submitted by: Jane Doe</p>
                        </div>
                        <div className="flex gap-2">
                             <Button size="sm" variant="success">Approve</Button>
                             <Button size="sm" variant="danger">Return</Button>
                        </div>
                    </div>
                     <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <div>
                            <p className="font-semibold text-slate-800">Logbook Entry: Open House</p>
                            <p className="text-xs text-slate-500">Submitted by: Mike Ross</p>
                        </div>
                        <div className="flex gap-2">
                             <Button size="sm" variant="success">Approve</Button>
                             <Button size="sm" variant="danger">Return</Button>
                        </div>
                    </div>
                </div>
             </Card>
             <Card title="Corrections Requested">
                  <div className="flex items-center p-3 bg-amber-50 text-amber-800 rounded-lg mb-2">
                      <Clock className="h-5 w-5 mr-3" />
                      <div>
                          <p className="font-medium text-sm">Listing Description - Unit 505</p>
                          <p className="text-xs">Reason: Spelling errors and missing disclaimer.</p>
                      </div>
                  </div>
             </Card>
        </div>
    </div>
);