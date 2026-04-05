import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import { ThemeProvider } from './ThemeContext';
import { Layout } from './components/Layout';
import { Overview } from './pages/Overview';
import { ProjectsPage } from './pages/Projects';
import { ModulePage } from './pages/ModulePage';
import { SeedData } from './components/SeedData';
import { ICONS } from './constants';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Overview />} />
              <Route path="/projects" element={<ProjectsPage />} />
              
              <Route path="/crm" element={
                <ModulePage config={{
                  title: 'CRM Leads',
                  description: 'Manage your customer relationships and leads.',
                  collection: 'leads',
                  stats: [
                    { title: 'Total Leads', key: 'leads', icon: ICONS.UserCheck, color: 'bg-blue-500' },
                    { title: 'Pipeline Value', key: 'value', icon: ICONS.DollarSign, color: 'bg-emerald-500', isCurrency: true },
                    { title: 'Conversion Rate', key: 'rate', icon: ICONS.TrendingUp, color: 'bg-indigo-500' }
                  ],
                  columns: [
                    { key: 'name', label: 'Name', render: (v) => <span className="font-bold text-slate-900">{v}</span> },
                    { key: 'company', label: 'Company' },
                    { key: 'status', label: 'Status', render: (v) => <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold uppercase">{v}</span> },
                    { key: 'value', label: 'Value', render: (v) => `$${v?.toLocaleString()}` }
                  ],
                  fields: [
                    { name: 'name', label: 'Lead Name', type: 'text', required: true },
                    { name: 'email', label: 'Email', type: 'email', required: true },
                    { name: 'company', label: 'Company', type: 'text' },
                    { name: 'status', label: 'Status', type: 'select', required: true, options: [
                      { label: 'New', value: 'new' },
                      { label: 'Contacted', value: 'contacted' },
                      { label: 'Qualified', value: 'qualified' },
                      { label: 'Lost', value: 'lost' },
                    ]},
                    { name: 'value', label: 'Deal Value', type: 'number' },
                  ]
                }} />
              } />

              <Route path="/hrm" element={
                <ModulePage config={{
                  title: 'HRM Employees',
                  description: 'Manage employee records and departments.',
                  collection: 'employees',
                  stats: [
                    { title: 'Total Employees', key: 'employees', icon: ICONS.Users, color: 'bg-emerald-500' },
                    { title: 'Departments', key: 'depts', icon: ICONS.Briefcase, color: 'bg-blue-500' },
                    { title: 'Monthly Payroll', key: 'payroll', icon: ICONS.CreditCard, color: 'bg-rose-500', isCurrency: true }
                  ],
                  columns: [
                    { key: 'firstName', label: 'First Name' },
                    { key: 'lastName', label: 'Last Name' },
                    { key: 'department', label: 'Department' },
                    { key: 'designation', label: 'Designation' },
                    { key: 'salary', label: 'Salary', render: (v) => `$${v?.toLocaleString()}` }
                  ],
                  fields: [
                    { name: 'firstName', label: 'First Name', type: 'text', required: true },
                    { name: 'lastName', label: 'Last Name', type: 'text', required: true },
                    { name: 'email', label: 'Email', type: 'email', required: true },
                    { name: 'department', label: 'Department', type: 'text', required: true },
                    { name: 'designation', label: 'Designation', type: 'text' },
                    { name: 'salary', label: 'Salary', type: 'number' },
                  ]
                }} />
              } />

              <Route path="/accounting" element={
                <ModulePage config={{
                  title: 'Accounting Invoices',
                  description: 'Track billing and financial records.',
                  collection: 'invoices',
                  stats: [
                    { title: 'Total Invoiced', key: 'total', icon: ICONS.DollarSign, color: 'bg-rose-500', isCurrency: true },
                    { title: 'Pending Invoices', key: 'pending', icon: ICONS.Clock, color: 'bg-amber-500' },
                    { title: 'Paid Invoices', key: 'paid', icon: ICONS.CheckCircle2, color: 'bg-emerald-500' }
                  ],
                  columns: [
                    { key: 'invoiceNumber', label: 'Invoice #' },
                    { key: 'amount', label: 'Amount', render: (v) => `$${v?.toLocaleString()}` },
                    { key: 'status', label: 'Status', render: (v) => <span className="px-2 py-1 bg-slate-100 rounded-lg text-xs font-bold uppercase">{v}</span> },
                    { key: 'dueDate', label: 'Due Date' }
                  ],
                  fields: [
                    { name: 'invoiceNumber', label: 'Invoice Number', type: 'text', required: true },
                    { name: 'amount', label: 'Amount', type: 'number', required: true },
                    { name: 'status', label: 'Status', type: 'select', required: true, options: [
                      { label: 'Draft', value: 'draft' },
                      { label: 'Sent', value: 'sent' },
                      { label: 'Paid', value: 'paid' },
                      { label: 'Overdue', value: 'overdue' },
                    ]},
                    { name: 'dueDate', label: 'Due Date', type: 'date' },
                  ]
                }} />
              } />

              <Route path="/sales" element={
                <ModulePage config={{
                  title: 'Sales Products',
                  description: 'Manage product inventory and sales.',
                  collection: 'products',
                  stats: [
                    { title: 'Total Products', key: 'products', icon: ICONS.Package, color: 'bg-amber-500' },
                    { title: 'Low Stock Items', key: 'low', icon: ICONS.AlertCircle, color: 'bg-rose-500' },
                    { title: 'Inventory Value', key: 'value', icon: ICONS.DollarSign, color: 'bg-indigo-500', isCurrency: true }
                  ],
                  columns: [
                    { key: 'name', label: 'Product Name' },
                    { key: 'sku', label: 'SKU' },
                    { key: 'price', label: 'Price', render: (v) => `$${v?.toLocaleString()}` },
                    { key: 'stock', label: 'Stock' },
                    { key: 'category', label: 'Category' }
                  ],
                  fields: [
                    { name: 'name', label: 'Product Name', type: 'text', required: true },
                    { name: 'sku', label: 'SKU', type: 'text', required: true },
                    { name: 'price', label: 'Price', type: 'number', required: true },
                    { name: 'stock', label: 'Stock Quantity', type: 'number', required: true },
                    { name: 'category', label: 'Category', type: 'text' },
                  ]
                }} />
              } />

              <Route path="/pos" element={
                <ModulePage config={{
                  title: 'POS Transactions',
                  description: 'Real-time point of sale monitoring.',
                  collection: 'pos_transactions',
                  stats: [
                    { title: 'Daily Sales', key: 'daily', icon: ICONS.ShoppingCart, color: 'bg-orange-500', isCurrency: true },
                    { title: 'Transactions', key: 'count', icon: ICONS.TrendingUp, color: 'bg-blue-500' },
                    { title: 'Avg Ticket', key: 'avg', icon: ICONS.CreditCard, color: 'bg-emerald-500', isCurrency: true }
                  ],
                  columns: [
                    { key: 'id', label: 'Transaction ID' },
                    { key: 'total', label: 'Total', render: (v) => `$${v?.toLocaleString()}` },
                    { key: 'paymentMethod', label: 'Method' },
                    { key: 'timestamp', label: 'Time', render: (v) => new Date(v).toLocaleTimeString() }
                  ],
                  fields: [
                    { name: 'total', label: 'Total Amount', type: 'number', required: true },
                    { name: 'paymentMethod', label: 'Payment Method', type: 'select', required: true, options: [
                      { label: 'Cash', value: 'cash' },
                      { label: 'Card', value: 'card' },
                      { label: 'Online', value: 'online' },
                    ]},
                  ]
                }} />
              } />

              <Route path="/lms" element={
                <ModulePage config={{
                  title: 'LMS Courses',
                  description: 'Manage online learning and courses.',
                  collection: 'courses',
                  stats: [
                    { title: 'Active Courses', key: 'courses', icon: ICONS.GraduationCap, color: 'bg-cyan-500' },
                    { title: 'Total Students', key: 'students', icon: ICONS.Users, color: 'bg-indigo-500' },
                    { title: 'Course Revenue', key: 'rev', icon: ICONS.DollarSign, color: 'bg-emerald-500', isCurrency: true }
                  ],
                  columns: [
                    { key: 'title', label: 'Course Title' },
                    { key: 'instructor', label: 'Instructor' },
                    { key: 'studentsEnrolled', label: 'Students' },
                    { key: 'category', label: 'Category' }
                  ],
                  fields: [
                    { name: 'title', label: 'Course Title', type: 'text', required: true },
                    { name: 'instructor', label: 'Instructor Name', type: 'text', required: true },
                    { name: 'duration', label: 'Duration (e.g. 20h)', type: 'text' },
                    { name: 'studentsEnrolled', label: 'Students Enrolled', type: 'number' },
                    { name: 'category', label: 'Category', type: 'text' },
                  ]
                }} />
              } />

              <Route path="/fleet" element={
                <ModulePage config={{
                  title: 'Fleet Management',
                  description: 'Track vehicles and logistics.',
                  collection: 'vehicles',
                  stats: [
                    { title: 'Total Vehicles', key: 'vehicles', icon: ICONS.Truck, color: 'bg-slate-500' },
                    { title: 'In Use', key: 'use', icon: ICONS.Clock, color: 'bg-blue-500' },
                    { title: 'Maintenance', key: 'maint', icon: ICONS.AlertCircle, color: 'bg-rose-500' }
                  ],
                  columns: [
                    { key: 'make', label: 'Make' },
                    { key: 'model', label: 'Model' },
                    { key: 'licensePlate', label: 'License' },
                    { key: 'status', label: 'Status' }
                  ],
                  fields: [
                    { name: 'make', label: 'Make', type: 'text', required: true },
                    { name: 'model', label: 'Model', type: 'text', required: true },
                    { name: 'licensePlate', label: 'License Plate', type: 'text', required: true },
                    { name: 'status', label: 'Status', type: 'select', required: true, options: [
                      { label: 'Available', value: 'available' },
                      { label: 'In Use', value: 'in-use' },
                      { label: 'Maintenance', value: 'maintenance' },
                    ]},
                  ]
                }} />
              } />

              <Route path="/cmms" element={
                <ModulePage config={{
                  title: 'Inventory / CMMS',
                  description: 'Maintenance and inventory tracking.',
                  collection: 'inventory_items',
                  stats: [
                    { title: 'Inventory Items', key: 'items', icon: ICONS.Package, color: 'bg-teal-500' },
                    { title: 'Reorder Needed', key: 'reorder', icon: ICONS.AlertCircle, color: 'bg-rose-500' },
                    { title: 'Total Value', key: 'val', icon: ICONS.DollarSign, color: 'bg-emerald-500', isCurrency: true }
                  ],
                  columns: [
                    { key: 'name', label: 'Item Name' },
                    { key: 'quantity', label: 'Quantity' },
                    { key: 'location', label: 'Location' },
                    { key: 'minStock', label: 'Min Stock' }
                  ],
                  fields: [
                    { name: 'name', label: 'Item Name', type: 'text', required: true },
                    { name: 'quantity', label: 'Quantity', type: 'number', required: true },
                    { name: 'location', label: 'Location', type: 'text' },
                    { name: 'minStock', label: 'Min Stock Level', type: 'number' },
                  ]
                }} />
              } />

              <Route path="/recruitment" element={
                <ModulePage config={{
                  title: 'Recruitment Jobs',
                  description: 'Manage job postings and applications.',
                  collection: 'jobs',
                  stats: [
                    { title: 'Open Jobs', key: 'jobs', icon: ICONS.Search, color: 'bg-violet-500' },
                    { title: 'Total Applicants', key: 'apps', icon: ICONS.Users, color: 'bg-indigo-500' },
                    { title: 'Hired This Month', key: 'hired', icon: ICONS.CheckCircle2, color: 'bg-emerald-500' }
                  ],
                  columns: [
                    { key: 'title', label: 'Job Title' },
                    { key: 'department', label: 'Department' },
                    { key: 'location', label: 'Location' },
                    { key: 'status', label: 'Status' }
                  ],
                  fields: [
                    { name: 'title', label: 'Job Title', type: 'text', required: true },
                    { name: 'department', label: 'Department', type: 'text', required: true },
                    { name: 'location', label: 'Location', type: 'text' },
                    { name: 'type', label: 'Job Type', type: 'select', required: true, options: [
                      { label: 'Full-time', value: 'full-time' },
                      { label: 'Part-time', value: 'part-time' },
                      { label: 'Contract', value: 'contract' },
                    ]},
                    { name: 'status', label: 'Status', type: 'select', required: true, options: [
                      { label: 'Open', value: 'open' },
                      { label: 'Closed', value: 'closed' },
                      { label: 'Draft', value: 'draft' },
                    ]},
                  ]
                }} />
              } />

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
            <SeedData />
          </Layout>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
