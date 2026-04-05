import React, { useState } from 'react';
import { StatCard, DataTable } from '../components/DashboardModule';
import { ICONS } from '../constants';
import { useFirestore } from '../services/firestoreService';
import { Modal } from '../components/Modal';
import { DynamicForm, FormField } from '../components/DynamicForm';

interface ModuleConfig {
  title: string;
  description: string;
  collection: string;
  stats: { title: string; key: string; icon: any; color: string; isCurrency?: boolean }[];
  columns: { key: string; label: string; render?: (val: any, row: any) => React.ReactNode }[];
  fields: FormField[];
}

export const ModulePage: React.FC<{ config: ModuleConfig }> = ({ config }) => {
  const { data, loading, add, update, remove } = useFirestore<any>(config.collection);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const handleAdd = () => {
    setSelectedItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: any) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleSubmit = async (formData: any) => {
    try {
      if (selectedItem) {
        await update(selectedItem.id, formData);
      } else {
        await add(formData);
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      alert('Operation failed');
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-2">{config.title}</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm lg:text-base">{config.description}</p>
        </div>
        <button 
          onClick={handleAdd}
          className="w-full sm:w-auto bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
        >
          <ICONS.Plus size={20} />
          Add New
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {config.stats.map((stat, idx) => (
          <StatCard 
            key={idx}
            title={stat.title} 
            value={stat.isCurrency ? `$${(data.length * 1250).toLocaleString()}` : data.length} 
            change="+5%" 
            isPositive={true} 
            icon={stat.icon} 
            color={stat.color} 
          />
        ))}
      </div>

      <DataTable 
        columns={config.columns} 
        data={data} 
        onEdit={handleEdit}
        onDelete={(id) => {
          if (window.confirm('Are you sure?')) {
            remove(id);
          }
        }}
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={selectedItem ? `Edit ${config.title}` : `Add New ${config.title}`}
      >
        <DynamicForm 
          fields={config.fields} 
          initialData={selectedItem} 
          onSubmit={handleSubmit} 
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
