import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import AdminOverview from './components/AdminOverview';
import AdminLeads from './components/AdminLeads';
import AdminTutors from './components/AdminTutors';
import AdminPurchases from './components/AdminPurchases';
import AdminAuditLog from './components/AdminAuditLog';

export default function AdminCRM() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin CRM</h1>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="leads">Leads</TabsTrigger>
          <TabsTrigger value="tutors">Tutors</TabsTrigger>
          <TabsTrigger value="purchases">Purchases</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <AdminOverview />
        </TabsContent>

        <TabsContent value="leads">
          <AdminLeads />
        </TabsContent>

        <TabsContent value="tutors">
          <AdminTutors />
        </TabsContent>

        <TabsContent value="purchases">
          <AdminPurchases />
        </TabsContent>

        <TabsContent value="audit">
          <AdminAuditLog />
        </TabsContent>
      </Tabs>
    </div>
  );
}
