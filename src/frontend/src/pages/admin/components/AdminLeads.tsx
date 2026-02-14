import { useState } from 'react';
import { useGetAllLeads, useUpdateLeadStatus, useMarkLeadFakeDuplicate } from '../../../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Badge } from '../../../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../../components/ui/dialog';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { toast } from 'sonner';
import { Toaster } from '../../../components/ui/sonner';
import { formatTimestamp } from '../../../utils/formatters';

export default function AdminLeads() {
  const { data: leads = [], isLoading } = useGetAllLeads();
  const updateStatus = useUpdateLeadStatus();
  const markFake = useMarkLeadFakeDuplicate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLead, setSelectedLead] = useState<string | null>(null);
  const [fakeReason, setFakeReason] = useState('');

  const filteredLeads = leads.filter((lead) =>
    lead.leadId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.subjects.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleMarkFake = async () => {
    if (!selectedLead || !fakeReason.trim()) {
      toast.error('Please provide a reason');
      return;
    }

    try {
      await markFake.mutateAsync({ leadId: selectedLead, reason: fakeReason });
      toast.success('Lead marked as fake/duplicate');
      setSelectedLead(null);
      setFakeReason('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to mark lead');
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading leads...</p>
      </div>
    );
  }

  return (
    <>
      <Toaster />
      <Card>
        <CardHeader>
          <CardTitle>All Leads</CardTitle>
          <div className="mt-4">
            <Input
              placeholder="Search by lead ID, city, or subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lead ID</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Subjects</TableHead>
                  <TableHead>City</TableHead>
                  <TableHead>Mode</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLeads.map((lead) => (
                  <TableRow key={lead.leadId}>
                    <TableCell className="font-medium">{lead.leadId}</TableCell>
                    <TableCell>{lead.grade}</TableCell>
                    <TableCell>{lead.subjects.join(', ')}</TableCell>
                    <TableCell>{lead.city}</TableCell>
                    <TableCell>{lead.mode}</TableCell>
                    <TableCell>
                      <Badge variant={lead.status === 'Open' ? 'default' : 'secondary'}>
                        {lead.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{formatTimestamp(lead.createdAt)}</TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedLead(lead.leadId)}
                          >
                            Mark Fake
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Mark Lead as Fake/Duplicate</DialogTitle>
                            <DialogDescription>
                              Provide a reason for marking this lead as fake or duplicate
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="reason">Reason</Label>
                              <Textarea
                                id="reason"
                                value={fakeReason}
                                onChange={(e) => setFakeReason(e.target.value)}
                                placeholder="Enter reason..."
                                rows={4}
                              />
                            </div>
                            <Button
                              onClick={handleMarkFake}
                              disabled={markFake.isPending}
                              className="w-full"
                            >
                              {markFake.isPending ? 'Marking...' : 'Confirm'}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
