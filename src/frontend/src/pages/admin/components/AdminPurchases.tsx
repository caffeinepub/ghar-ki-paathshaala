import { useGetPendingPurchaseIntents, useApprovePurchaseIntent } from '../../../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../components/ui/table';
import { toast } from 'sonner';
import { Toaster } from '../../../components/ui/sonner';
import { formatTimestamp, maskPrincipal } from '../../../utils/formatters';

export default function AdminPurchases() {
  const { data: intents = [], isLoading } = useGetPendingPurchaseIntents();
  const approveMutation = useApprovePurchaseIntent();

  const handleApprove = async (intentId: string) => {
    try {
      await approveMutation.mutateAsync(intentId);
      toast.success('Purchase approved successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to approve purchase');
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading purchases...</p>
      </div>
    );
  }

  return (
    <>
      <Toaster />
      <Card>
        <CardHeader>
          <CardTitle>Pending Purchase Intents</CardTitle>
        </CardHeader>
        <CardContent>
          {intents.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No pending purchase intents</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tutor ID</TableHead>
                    <TableHead>Plan Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {intents.map((intent, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-mono text-xs">
                        {maskPrincipal(intent.tutorId.toString())}
                      </TableCell>
                      <TableCell>{intent.planType}</TableCell>
                      <TableCell>₹{intent.amount.toString()}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{intent.status}</Badge>
                      </TableCell>
                      <TableCell>{formatTimestamp(intent.timestamp)}</TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          onClick={() => handleApprove(`purchase_${index}`)}
                          disabled={approveMutation.isPending}
                        >
                          {approveMutation.isPending ? 'Approving...' : 'Approve'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
