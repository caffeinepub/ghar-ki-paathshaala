import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { BookOpen, MapPin, Clock, DollarSign, Eye } from 'lucide-react';
import type { Lead } from '../../backend';

interface LeadCardProps {
  lead: Lead;
  blurred?: boolean;
  onViewDetails?: () => void;
}

export default function LeadCard({ lead, blurred = false, onViewDetails }: LeadCardProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Lead #{lead.leadId}</span>
            <Badge variant={lead.status === 'Open' ? 'default' : 'secondary'}>
              {lead.status}
            </Badge>
          </div>
          {onViewDetails && (
            <Button variant="outline" size="sm" onClick={onViewDetails}>
              <Eye className="h-4 w-4 mr-2" />
              View Details
            </Button>
          )}
        </div>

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
                {blurred ? (
                  <span className="blur-sm select-none">Hidden Area, {lead.city}</span>
                ) : (
                  `${lead.area}, ${lead.city} - ${lead.pincode}`
                )}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Clock className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">Preferred Time</p>
              <p className="text-sm text-muted-foreground">
                {blurred ? (
                  <span className="blur-sm select-none">Hidden Time</span>
                ) : (
                  lead.preferredTime
                )}
              </p>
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

        <div className="mt-4 pt-4 border-t">
          <p className="text-xs text-muted-foreground">
            Mode: <span className="font-medium">{lead.mode}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
