import { useState } from 'react';
import { useGetAllTutors, useVerifyTutor, useAddCredits, useRefundCredits } from '../../../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Badge } from '../../../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../../components/ui/dialog';
import { Label } from '../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Textarea } from '../../../components/ui/textarea';
import { toast } from 'sonner';
import { Toaster } from '../../../components/ui/sonner';
import { maskPrincipal } from '../../../utils/formatters';

export default function AdminTutors() {
  const { data: tutors = [], isLoading } = useGetAllTutors();
  const verifyMutation = useVerifyTutor();
  const addCreditsMutation = useAddCredits();
  const refundMutation = useRefundCredits();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTutor, setSelectedTutor] = useState<string | null>(null);
  const [verificationStatus, setVerificationStatus] = useState('');
  const [creditAmount, setCreditAmount] = useState('');
  const [refundReason, setRefundReason] = useState('');

  const filteredTutors = tutors.filter((tutor) =>
    tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tutor.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tutor.subjects.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleVerify = async () => {
    if (!selectedTutor || !verificationStatus) return;

    try {
      await verifyMutation.mutateAsync({ tutorId: selectedTutor, status: verificationStatus });
      toast.success('Tutor verification status updated');
      setSelectedTutor(null);
      setVerificationStatus('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to update verification');
    }
  };

  const handleAddCredits = async () => {
    if (!selectedTutor || !creditAmount) return;

    try {
      await addCreditsMutation.mutateAsync({ tutorId: selectedTutor, credits: parseInt(creditAmount) });
      toast.success('Credits added successfully');
      setSelectedTutor(null);
      setCreditAmount('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to add credits');
    }
  };

  const handleRefund = async () => {
    if (!selectedTutor || !creditAmount || !refundReason.trim()) return;

    try {
      await refundMutation.mutateAsync({
        tutorId: selectedTutor,
        credits: parseInt(creditAmount),
        reason: refundReason,
      });
      toast.success('Credits refunded successfully');
      setSelectedTutor(null);
      setCreditAmount('');
      setRefundReason('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to refund credits');
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading tutors...</p>
      </div>
    );
  }

  return (
    <>
      <Toaster />
      <Card>
        <CardHeader>
          <CardTitle>All Tutors</CardTitle>
          <div className="mt-4">
            <Input
              placeholder="Search by name, city, or subject..."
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
                  <TableHead>Name</TableHead>
                  <TableHead>City</TableHead>
                  <TableHead>Subjects</TableHead>
                  <TableHead>Verification</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTutors.map((tutor) => (
                  <TableRow key={tutor.tutorId.toString()}>
                    <TableCell className="font-medium">{tutor.name}</TableCell>
                    <TableCell>{tutor.city}</TableCell>
                    <TableCell>{tutor.subjects.slice(0, 2).join(', ')}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          tutor.verificationStatus === 'Verified'
                            ? 'default'
                            : tutor.verificationStatus === 'Pending'
                            ? 'secondary'
                            : 'destructive'
                        }
                      >
                        {tutor.verificationStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>{tutor.credits.toString()}</TableCell>
                    <TableCell>{tutor.planStatus}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedTutor(tutor.tutorId.toString())}
                            >
                              Verify
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Update Verification Status</DialogTitle>
                              <DialogDescription>
                                Change the verification status for {tutor.name}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="status">Status</Label>
                                <Select value={verificationStatus} onValueChange={setVerificationStatus}>
                                  <SelectTrigger id="status">
                                    <SelectValue placeholder="Select status" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Verified">Verified</SelectItem>
                                    <SelectItem value="Pending">Pending</SelectItem>
                                    <SelectItem value="Rejected">Rejected</SelectItem>
                                    <SelectItem value="Suspended">Suspended</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <Button
                                onClick={handleVerify}
                                disabled={verifyMutation.isPending}
                                className="w-full"
                              >
                                {verifyMutation.isPending ? 'Updating...' : 'Update Status'}
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedTutor(tutor.tutorId.toString())}
                            >
                              Credits
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Manage Credits</DialogTitle>
                              <DialogDescription>
                                Add or refund credits for {tutor.name}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="credits">Credits</Label>
                                <Input
                                  id="credits"
                                  type="number"
                                  value={creditAmount}
                                  onChange={(e) => setCreditAmount(e.target.value)}
                                  placeholder="Enter amount"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="refundReason">Reason (for refunds)</Label>
                                <Textarea
                                  id="refundReason"
                                  value={refundReason}
                                  onChange={(e) => setRefundReason(e.target.value)}
                                  placeholder="Enter reason for refund..."
                                  rows={3}
                                />
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  onClick={handleAddCredits}
                                  disabled={addCreditsMutation.isPending}
                                  className="flex-1"
                                >
                                  Add Credits
                                </Button>
                                <Button
                                  onClick={handleRefund}
                                  disabled={refundMutation.isPending}
                                  variant="outline"
                                  className="flex-1"
                                >
                                  Refund
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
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
