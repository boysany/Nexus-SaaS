import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, PieChart, Pie, Cell 
} from 'recharts';
import { StatCard } from '../components/DashboardModule';
import { ICONS } from '../constants';

const data = [
  { name: 'Jan', revenue: 4000, projects: 24 },
  { name: 'Feb', revenue: 3000, projects: 13 },
  { name: 'Mar', revenue: 2000, projects: 98 },
  { name: 'Apr', revenue: 2780, projects: 39 },
  { name: 'May', revenue: 1890, projects: 48 },
  { name: 'Jun', revenue: 2390, projects: 38 },
  { name: 'Jul', revenue: 3490, projects: 43 },
];

const pieData = [
  { name: 'Completed', value: 400 },
  { name: 'Active', value: 300 },
  { name: 'On Hold', value: 100 },
];

const COLORS = ['#6366f1', '#10b981', '#f59e0b'];

export const Overview: React.FC = () => {
  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-2">Dashboard Overview</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm lg:text-base">Welcome back! Here's what's happening across your modules.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="$128,430" change="+12.5%" isPositive={true} icon={ICONS.DollarSign} color="bg-indigo-600" />
        <StatCard title="Active Projects" value="42" change="+4.2%" isPositive={true} icon={ICONS.Briefcase} color="bg-emerald-600" />
        <StatCard title="Total Tasks" value="1,284" change="-2.1%" isPositive={false} icon={ICONS.CheckCircle2} color="bg-amber-600" />
        <StatCard title="New Leads" value="156" change="+18.7%" isPositive={true} icon={ICONS.UserCheck} color="bg-rose-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Revenue Growth</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-800" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#1e293b' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Project Status</h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
