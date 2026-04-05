import React from 'react';
import { StatCard, DataTable } from '../components/DashboardModule';
import { ICONS } from '../constants';
import { useFirestore } from '../services/firestoreService';
import { Project } from '../types';

export const ProjectsPage: React.FC = () => {
  const { data: projects, loading, remove } = useFirestore<Project>('projects');

  const columns = [
    { key: 'name', label: 'Project Name', render: (val: string) => <span className="font-bold text-slate-900">{val}</span> },
    { key: 'status', label: 'Status', render: (val: string) => (
      <span className={cn(
        "px-3 py-1 rounded-full text-xs font-bold uppercase",
        val === 'active' ? "bg-emerald-50 text-emerald-600" : 
        val === 'planning' ? "bg-blue-50 text-blue-600" : "bg-amber-50 text-amber-600"
      )}>
        {val}
      </span>
    )},
    { key: 'priority', label: 'Priority', render: (val: string) => (
      <span className={cn(
        "px-3 py-1 rounded-full text-xs font-bold uppercase",
        val === 'high' ? "bg-rose-50 text-rose-600" : 
        val === 'medium' ? "bg-amber-50 text-amber-600" : "bg-slate-50 text-slate-600"
      )}>
        {val}
      </span>
    )},
    { key: 'budget', label: 'Budget', render: (val: number) => `$${val.toLocaleString()}` },
    { key: 'endDate', label: 'Due Date' },
  ];

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-2">Projects</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm lg:text-base">Manage and track your ongoing projects.</p>
        </div>
        <button className="w-full sm:w-auto bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
          <ICONS.Plus size={20} />
          New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Active Projects" value={projects.filter(p => p.status === 'active').length} change="+2" isPositive={true} icon={ICONS.Briefcase} color="bg-indigo-600" />
        <StatCard title="Total Budget" value={`$${projects.reduce((acc, p) => acc + (p.budget || 0), 0).toLocaleString()}`} change="+15%" isPositive={true} icon={ICONS.DollarSign} color="bg-emerald-600" />
        <StatCard title="Overdue Tasks" value="12" change="+3" isPositive={false} icon={ICONS.AlertCircle} color="bg-rose-600" />
      </div>

      <DataTable 
        columns={columns} 
        data={projects} 
        onDelete={(id) => {
          if (window.confirm('Are you sure you want to delete this project?')) {
            remove(id);
          }
        }}
      />
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
