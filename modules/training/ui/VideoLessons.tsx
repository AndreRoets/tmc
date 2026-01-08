import React from 'react';
import { PlayCircle } from 'lucide-react';
import { Card } from '../../../components/ui/Primitives';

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