import React from 'react';
import { Button, Card } from '../../../components/ui/Primitives';

export const Quizzes = () => (
    <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-slate-900 text-center">Assessment: FICA Basics</h1>
        <Card>
            <div className="space-y-6">
                <div>
                    <h3 className="font-medium text-lg text-slate-900 mb-4">1. What is the primary purpose of FICA?</h3>
                    <div className="space-y-3">
                        <div className="p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer flex items-center">
                            <div className="h-4 w-4 rounded-full border border-slate-300 mr-3"></div>
                            To regulate estate agent commissions
                        </div>
                        <div className="p-3 border border-indigo-500 bg-indigo-50 rounded-lg cursor-pointer flex items-center">
                            <div className="h-4 w-4 rounded-full border-4 border-indigo-600 mr-3"></div>
                            To combat money laundering and terror financing
                        </div>
                        <div className="p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer flex items-center">
                            <div className="h-4 w-4 rounded-full border border-slate-300 mr-3"></div>
                            To manage property transfers
                        </div>
                    </div>
                </div>
                <div className="flex justify-end pt-4 border-t border-slate-100">
                    <Button>Submit Answer</Button>
                </div>
            </div>
        </Card>
    </div>
);