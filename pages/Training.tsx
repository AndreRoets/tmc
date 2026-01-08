import React from 'react';
import { GraduationCap, PlayCircle, Award, BarChart3, BookOpen, CheckCircle } from 'lucide-react';
import { Card, Table, Badge, Button, Input } from '../components/ui/Primitives';

export const TrainingLibrary = () => (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">Training Library</h1>
            <Input placeholder="Search modules..." className="w-64" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
                <Card key={i} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="h-32 bg-slate-200 rounded-t-lg mb-4 flex items-center justify-center">
                        <BookOpen className="h-10 w-10 text-slate-400" />
                    </div>
                    <div className="px-2 pb-2">
                        <Badge variant="info" className="mb-2">Compliance</Badge>
                        <h3 className="font-bold text-slate-800 mb-1">FICA Advanced Course {i}</h3>
                        <p className="text-sm text-slate-500 mb-4">Master the intricacies of the Financial Intelligence Centre Act.</p>
                        <div className="flex justify-between items-center text-xs text-slate-400">
                            <span>45 mins</span>
                            <span>Intermediate</span>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);

export const VideoLessons = () => (
    <div className="max-w-5xl mx-auto space-y-6">
        <div className="aspect-video bg-black rounded-xl flex items-center justify-center relative">
            <PlayCircle className="h-20 w-20 text-white opacity-80 hover:opacity-100 cursor-pointer" />
            <div className="absolute bottom-4 left-4 text-white">
                <h2 className="text-xl font-bold">Lesson 1: Introduction to Property Law</h2>
                <p className="text-sm opacity-75">Dr. Alan Grant • 15:30</p>
            </div>
        </div>
        <Card title="Lesson Content">
            <p className="text-slate-600 leading-relaxed">In this module, we will explore the fundamental principles of property ownership in South Africa, including the abstract theory of transfer and the role of the Deeds Registry...</p>
        </Card>
    </div>
);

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

export const Certificates = () => (
    <div className="space-y-6">
         <h1 className="text-2xl font-bold text-slate-900">My Certificates</h1>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Card className="flex items-center p-6 border-l-8 border-l-yellow-400">
                 <Award className="h-12 w-12 text-yellow-500 mr-4" />
                 <div>
                     <h3 className="font-bold text-lg">NQF 4 Real Estate</h3>
                     <p className="text-sm text-slate-500">Issued: 12 Jan 2023</p>
                     <Button size="sm" variant="ghost" className="mt-2 text-indigo-600 p-0 hover:bg-transparent">Download PDF</Button>
                 </div>
             </Card>
             <Card className="flex items-center p-6 border-l-8 border-l-emerald-500">
                 <Award className="h-12 w-12 text-emerald-500 mr-4" />
                 <div>
                     <h3 className="font-bold text-lg">PDE 4 Competency</h3>
                     <p className="text-sm text-slate-500">Issued: 15 Mar 2023</p>
                     <Button size="sm" variant="ghost" className="mt-2 text-indigo-600 p-0 hover:bg-transparent">Download PDF</Button>
                 </div>
             </Card>
         </div>
    </div>
);

export const AgentProgress = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Training Progress</h1>
        <Card>
            <Table headers={['Module', 'Status', 'Score', 'Due Date']}>
                <tr className="border-b border-slate-100">
                    <td className="p-4 font-medium">Ethics & Conduct 2024</td>
                    <td className="p-4"><Badge variant="success">Completed</Badge></td>
                    <td className="p-4 text-emerald-600 font-bold">100%</td>
                    <td className="p-4 text-slate-500">N/A</td>
                </tr>
                 <tr className="border-b border-slate-100">
                    <td className="p-4 font-medium">Cyber Security Awareness</td>
                    <td className="p-4"><Badge variant="warning">In Progress</Badge></td>
                    <td className="p-4 text-slate-500">-</td>
                    <td className="p-4 text-slate-500">Tomorrow</td>
                </tr>
                 <tr className="border-b border-slate-100">
                    <td className="p-4 font-medium">New Lease Act</td>
                    <td className="p-4"><Badge variant="danger">Not Started</Badge></td>
                    <td className="p-4 text-slate-500">-</td>
                    <td className="p-4 text-red-500 font-medium">Overdue</td>
                </tr>
            </Table>
        </Card>
    </div>
);