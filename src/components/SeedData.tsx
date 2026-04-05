import React, { useState } from 'react';
import { seedCollection } from '../services/firestoreService';
import { useAuth } from '../AuthContext';

export const SeedData: React.FC = () => {
  const { isAdmin } = useAuth();
  const [seeding, setSeeding] = useState(false);

  if (!isAdmin) return null;

  const handleSeed = async () => {
    setSeeding(true);
    try {
      // Projects
      await seedCollection('projects', [
        { name: 'Website Redesign', status: 'active', priority: 'high', budget: 5000, endDate: '2026-06-01' },
        { name: 'Mobile App Dev', status: 'planning', priority: 'medium', budget: 12000, endDate: '2026-08-15' },
        { name: 'Cloud Migration', status: 'completed', priority: 'high', budget: 8500, endDate: '2026-03-20' },
        { name: 'Security Audit', status: 'on-hold', priority: 'medium', budget: 3000, endDate: '2026-05-10' },
      ]);

      // CRM Leads
      await seedCollection('leads', [
        { name: 'John Doe', email: 'john@example.com', company: 'TechCorp', status: 'qualified', value: 5000 },
        { name: 'Jane Smith', email: 'jane@example.com', company: 'DesignCo', status: 'new', value: 2500 },
        { name: 'Bob Wilson', email: 'bob@example.com', company: 'BuildIt', status: 'contacted', value: 10000 },
      ]);

      // HRM Employees
      await seedCollection('employees', [
        { firstName: 'Alice', lastName: 'Johnson', email: 'alice@nexus.com', department: 'Engineering', designation: 'Senior Dev', salary: 95000 },
        { firstName: 'Charlie', lastName: 'Brown', email: 'charlie@nexus.com', department: 'Marketing', designation: 'Manager', salary: 75000 },
      ]);

      // Accounting Invoices
      await seedCollection('invoices', [
        { invoiceNumber: 'INV-001', amount: 1200, status: 'paid', dueDate: '2026-04-01' },
        { invoiceNumber: 'INV-002', amount: 3500, status: 'sent', dueDate: '2026-05-01' },
      ]);

      // Sales Products
      await seedCollection('products', [
        { name: 'MacBook Pro', sku: 'MBP-14', price: 1999, stock: 15, category: 'Electronics' },
        { name: 'iPhone 15', sku: 'IP15', price: 999, stock: 45, category: 'Electronics' },
      ]);

      // POS Transactions
      await seedCollection('pos_transactions', [
        { total: 150, paymentMethod: 'card', timestamp: new Date().toISOString() },
        { total: 45, paymentMethod: 'cash', timestamp: new Date().toISOString() },
      ]);

      // LMS Courses
      await seedCollection('courses', [
        { title: 'React Mastery', instructor: 'Dave Gray', duration: '20h', studentsEnrolled: 1200, category: 'Development' },
        { title: 'UI/UX Design', instructor: 'Gary Simon', duration: '15h', studentsEnrolled: 850, category: 'Design' },
      ]);

      // Fleet Vehicles
      await seedCollection('vehicles', [
        { make: 'Tesla', model: 'Model 3', licensePlate: 'ABC-123', status: 'available' },
        { make: 'Ford', model: 'F-150', licensePlate: 'XYZ-789', status: 'in-use' },
      ]);

      // CMMS Inventory
      await seedCollection('inventory_items', [
        { name: 'Brake Pads', quantity: 50, location: 'Shelf A1', minStock: 10 },
        { name: 'Oil Filter', quantity: 120, location: 'Shelf B2', minStock: 20 },
      ]);

      // Recruitment Jobs
      await seedCollection('jobs', [
        { title: 'Frontend Engineer', department: 'Engineering', location: 'Remote', type: 'full-time', status: 'open' },
        { title: 'Product Manager', department: 'Product', location: 'New York', type: 'full-time', status: 'open' },
      ]);

      alert('Database seeded successfully!');
    } catch (err) {
      console.error(err);
      alert('Seeding failed.');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <button 
      onClick={handleSeed}
      disabled={seeding}
      className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl z-50 flex items-center gap-2"
    >
      {seeding ? 'Seeding...' : 'Seed Dummy Data'}
    </button>
  );
};
