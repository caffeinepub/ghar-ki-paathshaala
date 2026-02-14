import { useGetMyPurchaseIntents } from '../../hooks/useQueries';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { CreditCard } from 'lucide-react';
import { formatTimestamp } from '../../utils/formatters';

export default function PurchaseIntentList() {
  const { data: intents = [], isLoading } = useGetMyPurchaseIntents();

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
        <p className="text-sm text-muted-foreground">Loading purchases...</p>
      </div>
    );
  }

  if (intents.length === 0) {
    return (
      <div className="text-center py-8">
        <CreditCard className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-muted-foreground">No purchase history yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {intents.map((intent, index) => (
        <Card key={index}>
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-semibold">{intent.planType} Plan</p>
                  <Badge
                    variant={
                      intent.status === 'Approved'
                        ? 'default'
                        : intent.status === 'Pending'
                        ? 'secondary'
                        : 'destructive'
                    }
                  >
                    {intent.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Amount: ₹{intent.amount.toString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  {formatTimestamp(intent.timestamp)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
