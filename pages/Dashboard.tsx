import React from 'react';
import { 
  Briefcase, 
  FileCheck, 
  AlertTriangle, 
  TrendingUp, 
  Clock, 
  CheckCircle 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Card, Badge, Button } from '../components/ui/Primitives';

const StatCard: React.FC<any> = ({ title, value, change, icon: Icon, color }) => (
  <Card className="hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
      </div>
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <span className="text-emerald-600 font-medium flex items-center">
        <TrendingUp className="h-3 w-3 mr-1" />
        {change}
      </span>
      <span className="text-slate-400 ml-2">from last month</span>
    </div>
  </Card>
);

const chartData = [
  { name: 'Mon', docs: 12, compliance: 98 },
  { name: 'Tue', docs: 19, compliance: 95 },
  { name: 'Wed', docs: 15, compliance: 99 },
  { name: 'Thu', docs: 25, compliance: 92 },
  { name: 'Fri', docs: 32, compliance: 97 },
  { name: 'Sat', docs: 10, compliance: 100 },
  { name: 'Sun', docs: 5, compliance: 100 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <div className="flex space-x-3">
            <Button variant="outline" size="sm">Export Report</Button>
            <Button size="sm">New Transaction</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Active Deals" 
          value="42" 
          change="+12%" 
          icon={Briefcase} 
          color="bg-indigo-500" 
        />
        <StatCard 
          title="Docs Pending" 
          value="18" 
          change="-5%" 
          icon={Clock} 
          color="bg-amber-500" 
        />
        <StatCard 
          title="Compliance Score" 
          value="94%" 
          change="+2%" 
          icon={FileCheck} 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="Outstanding FICA" 
          value="7" 
          change="+1" 
          icon={AlertTriangle} 
          color="bg-rose-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2" title="Transaction Volume & Compliance Trend">
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorDocs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip />
                <Area type="monotone" dataKey="docs" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorDocs)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Approval Queue" action={<Button variant="ghost" size="sm" className="text-xs">View All</Button>}>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                    JD
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Offer to Purchase</p>
                    <p className="text-xs text-slate-500">John Doe • 12 Oak Lane</p>
                  </div>
                </div>
                <Button size="sm" variant="secondary">Review</Button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <Card title="Outstanding FICA Requirements">
            <div className="space-y-4">
               {[1,2].map(i => (
                 <div key={i} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0 border-slate-100">
                    <div className="flex items-center">
                        <AlertTriangle className="h-5 w-5 text-amber-500 mr-3" />
                        <div>
                             <p className="text-sm font-semibold text-slate-800">Proof of Address Expired</p>
                             <p className="text-xs text-slate-500">Client: Susan Smith (Trustee)</p>
                        </div>
                    </div>
                    <Badge variant="warning">Urgent</Badge>
                 </div>
               ))}
            </div>
         </Card>
         <Card title="Recent Activity">
            <div className="space-y-4">
                {[1,2,3].map(i => (
                     <div key={i} className="flex items-start">
                        <div className="mt-1 h-2 w-2 rounded-full bg-indigo-500 mr-3"></div>
                        <div>
                            <p className="text-sm text-slate-700"><span className="font-semibold">Sarah Jenkins</span> uploaded signed mandate for Unit 402.</p>
                            <p className="text-xs text-slate-400 mt-0.5">2 hours ago</p>
                        </div>
                     </div>
                ))}
            </div>
         </Card>
      </div>
    </div>
  );
};
