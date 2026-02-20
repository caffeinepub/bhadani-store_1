import { useState } from 'react';
import { ProductForm } from './ProductForm';
import { AdminDashboard } from './AdminDashboard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Package, Plus } from 'lucide-react';

export function AdminSection() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Admin Panel</h2>
        <p className="text-muted-foreground">Manage your store products</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="dashboard" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            Products
          </TabsTrigger>
          <TabsTrigger value="add" className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add New
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="mt-6">
          <AdminDashboard onEdit={() => setActiveTab('dashboard')} />
        </TabsContent>

        <TabsContent value="add" className="mt-6">
          <ProductForm onSuccess={() => setActiveTab('dashboard')} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
