import { useGetMyLeads, useUpdateLeadStatus, useGetUnlockHistoryForLead } from '../../hooks/useQueries';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Link } from '@tanstack/react-router';
import { Plus, Clock, MapPin, DollarSign, BookOpen, Users } from 'lucide-react';
import { formatTimestamp } from '../../utils/formatters';
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import type { Lead } from '../../backend';

export default function ParentDashboard() {
  const { data: leads = [], isLoading } = useGetMyLeads();
  const updateStatus = useUpdateLeadStatus();
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const handleCloseLead = async (leadId: string) => {
    try {
      await updateStatus.mutateAsync({ leadId, status: 'Closed' });
    } catch (error: any) {
      console.error('Failed to close lead:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your requirements...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Parent Dashboard</h1>
            <p className="text-muted-foreground">Manage your tuition requirements</p>
          </div>
          <Link to="/parent/post-requirement">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Post New Requirement
            </Button>
          </Link>
        </div>

        {leads.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center py-12">
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No Requirements Posted Yet</h3>
              <p className="text-muted-foreground mb-6">
                Post your first tuition requirement to connect with verified tutors
              </p>
              <Link to="/parent/post-requirement">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Post Your First Requirement
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {leads.map((lead) => (
              <Card key={lead.leadId}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-xl">Lead #{lead.leadId}</CardTitle>
                        <Badge variant={lead.status === 'Open' ? 'default' : 'secondary'}>
                          {lead.status}
                        </Badge>
                      </div>
                      <CardDescription>
                        Posted {formatTimestamp(lead.createdAt)}
                      </CardDescription>
                    </div>
                    {lead.status === 'Open' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCloseLead(lead.leadId)}
                        disabled={updateStatus.isPending}
                      >
                        Close Requirement
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-2">
                      <BookOpen className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Grade & Subjects</p>
                        <p className="text-sm text-muted-foreground">
                          {lead.grade} - {lead.subjects.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Location</p>
                        <p className="text-sm text-muted-foreground">
                          {lead.area}, {lead.city} - {lead.pincode}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Preferred Time</p>
                        <p className="text-sm text-muted-foreground">{lead.preferredTime}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <DollarSign className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Monthly Budget</p>
                        <p className="text-sm text-muted-foreground">₹{lead.monthlyBudget.toString()}</p>
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedLead(lead)}
                    >
                      <Users className="h-4 w-4 mr-2" />
                      View Tutor Responses
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {selectedLead && (
        <LeadUnlocksDialog
          lead={selectedLead}
          open={!!selectedLead}
          onClose={() => setSelectedLead(null)}
        />
      )}
    </>
  );
}

function LeadUnlocksDialog({ lead, open, onClose }: { lead: Lead; open: boolean; onClose: () => void }) {
  const { data: unlocks = [], isLoading } = useGetUnlockHistoryForLead(lead.leadId);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Tutor Responses for Lead #{lead.leadId}</DialogTitle>
          <DialogDescription>
            Tutors who have unlocked and viewed your requirement
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
              <p className="text-sm text-muted-foreground">Loading responses...</p>
            </div>
          ) : unlocks.length === 0 ? (
            <div className="text-center py-8">
              <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No tutors have unlocked this lead yet</p>
            </div>
          ) : (
            unlocks.map((unlock, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">Tutor ID: {unlock.tutorId.toString().slice(0, 20)}...</p>
                      <p className="text-sm text-muted-foreground">
                        Unlocked {formatTimestamp(unlock.timestamp)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
