import { useGetMyTutorProfile, useGetMatchingLeads, useUnlockLead, useGetMyPurchaseIntents } from '../../hooks/useQueries';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Link } from '@tanstack/react-router';
import { Shield, CreditCard, BookOpen, Lock, Unlock, Eye } from 'lucide-react';
import { useState } from 'react';
import LeadCard from '../../components/leads/LeadCard';
import PurchaseIntentList from '../../components/purchases/PurchaseIntentList';
import type { Lead } from '../../backend';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { useGetLeadDetails } from '../../hooks/useQueries';
import { toast } from 'sonner';
import { Toaster } from '../../components/ui/sonner';

export default function TutorDashboard() {
  const { data: profile, isLoading: profileLoading } = useGetMyTutorProfile();
  const { data: leads = [], isLoading: leadsLoading } = useGetMatchingLeads();
  const unlockMutation = useUnlockLead();
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const handleUnlock = async (leadId: string) => {
    try {
      await unlockMutation.mutateAsync(leadId);
      toast.success('Lead unlocked successfully!');
      setSelectedLead(null);
    } catch (error: any) {
      toast.error(error.message || 'Failed to unlock lead');
    }
  };

  if (profileLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardContent className="pt-6 text-center py-12">
            <Shield className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Complete Your Profile</h3>
            <p className="text-muted-foreground mb-6">
              Create your tutor profile to start receiving leads
            </p>
            <Link to="/tutor/onboarding">
              <Button>Create Profile</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      <Toaster />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Tutor Dashboard</h1>

        {/* Profile Summary */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Verification Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge
                variant={
                  profile.verificationStatus === 'Verified'
                    ? 'default'
                    : profile.verificationStatus === 'Pending'
                    ? 'secondary'
                    : 'destructive'
                }
                className="text-sm"
              >
                {profile.verificationStatus}
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Credits & Plan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{profile.credits.toString()}</p>
              <p className="text-sm text-muted-foreground">
                Plan: {profile.planStatus}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link to="/tutor/onboarding">
                <Button variant="outline" size="sm" className="w-full">
                  Edit Profile
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" size="sm" className="w-full">
                  Buy Credits
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Matching Leads */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Matching Leads
            </CardTitle>
            <CardDescription>
              Leads that match your profile (city, mode, subjects)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {leadsLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">Loading leads...</p>
              </div>
            ) : leads.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No matching leads available at the moment</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {leads.map((lead) => (
                  <LeadCard
                    key={lead.leadId}
                    lead={lead}
                    blurred={true}
                    onViewDetails={() => setSelectedLead(lead)}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Purchase Intents */}
        <Card>
          <CardHeader>
            <CardTitle>Plans & Purchases</CardTitle>
            <CardDescription>
              Your purchase history and pending requests
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PurchaseIntentList />
          </CardContent>
        </Card>
      </div>

      {selectedLead && (
        <LeadDetailsDialog
          lead={selectedLead}
          open={!!selectedLead}
          onClose={() => setSelectedLead(null)}
          onUnlock={handleUnlock}
          isUnlocking={unlockMutation.isPending}
        />
      )}
    </>
  );
}

function LeadDetailsDialog({
  lead,
  open,
  onClose,
  onUnlock,
  isUnlocking,
}: {
  lead: Lead;
  open: boolean;
  onClose: () => void;
  onUnlock: (leadId: string) => void;
  isUnlocking: boolean;
}) {
  const { data: fullLead } = useGetLeadDetails(lead.leadId);

  const isUnlocked = !!fullLead;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Lead Details - #{lead.leadId}</DialogTitle>
          <DialogDescription>
            {isUnlocked ? 'Full lead details' : 'Unlock to view contact information'}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <LeadCard lead={isUnlocked ? fullLead : lead} blurred={!isUnlocked} />
          {!isUnlocked && (
            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="flex items-start gap-3 mb-4">
                <Lock className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium mb-1">Unlock this lead to view:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Full contact details</li>
                    <li>• Exact location (area, pincode)</li>
                    <li>• Parent's specific requirements</li>
                  </ul>
                </div>
              </div>
              <Button
                onClick={() => onUnlock(lead.leadId)}
                disabled={isUnlocking}
                className="w-full"
              >
                <Unlock className="h-4 w-4 mr-2" />
                {isUnlocking ? 'Unlocking...' : 'Unlock Lead (1 Credit)'}
              </Button>
            </div>
          )}
          {isUnlocked && (
            <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-900">
              <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                <Eye className="h-5 w-5" />
                <p className="font-medium">Lead Unlocked - You can now contact the parent</p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
