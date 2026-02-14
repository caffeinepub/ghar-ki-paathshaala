import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Check } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useCreatePurchaseIntent } from '../hooks/useQueries';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';

const plans = [
  {
    name: 'Basic',
    price: 999,
    leads: 5,
    planType: 'Basic',
    features: [
      '5 lead unlocks',
      'Valid for 30 days',
      'Access to matching leads',
      'Profile verification',
    ],
  },
  {
    name: 'Standard',
    price: 1999,
    leads: 15,
    planType: 'Standard',
    features: [
      '15 lead unlocks',
      'Valid for 30 days',
      'Priority support',
      'Profile verification',
      'Best value for money',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: 4999,
    leads: 'Unlimited',
    planType: 'Premium',
    features: [
      'Unlimited lead unlocks',
      'Valid for 30 days',
      'Priority support',
      'Profile verification',
      'Featured tutor badge',
    ],
  },
];

export default function Pricing() {
  const { identity } = useInternetIdentity();
  const createPurchaseIntent = useCreatePurchaseIntent();

  const isAuthenticated = !!identity;

  const handlePurchase = async (planType: string, amount: number) => {
    if (!isAuthenticated) {
      toast.error('Please login to purchase a plan');
      return;
    }

    try {
      await createPurchaseIntent.mutateAsync({ planType, amount });
      toast.success('Purchase request submitted! Our team will review and activate your plan shortly.');
    } catch (error: any) {
      toast.error(error.message || 'Failed to create purchase request');
    }
  };

  return (
    <>
      <Toaster />
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Tutor Pricing Plans</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that works best for you. All plans include access to verified leads matching your profile.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {plans.map((plan) => (
            <Card key={plan.name} className={plan.popular ? 'border-saffron border-2 relative' : ''}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-saffron text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>
                  <span className="text-3xl font-bold text-foreground">₹{plan.price}</span>
                  <span className="text-muted-foreground"> / month</span>
                </CardDescription>
                <div className="text-sm font-semibold text-saffron mt-2">
                  {typeof plan.leads === 'number' ? `${plan.leads} Leads` : plan.leads}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-saffron flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                {isAuthenticated ? (
                  <Button
                    className="w-full"
                    variant={plan.popular ? 'default' : 'outline'}
                    onClick={() => handlePurchase(plan.planType, plan.price)}
                    disabled={createPurchaseIntent.isPending}
                  >
                    {createPurchaseIntent.isPending ? 'Processing...' : 'Purchase Plan'}
                  </Button>
                ) : (
                  <Link to="/login">
                    <Button className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                      Login to Purchase
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div>
                <h4 className="font-semibold text-foreground mb-1">1. Choose Your Plan</h4>
                <p>Select the plan that matches your tutoring goals and budget.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">2. Submit Purchase Request</h4>
                <p>Your purchase request will be reviewed by our admin team.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">3. Get Approved</h4>
                <p>Once approved, credits will be added to your account immediately.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">4. Start Unlocking Leads</h4>
                <p>Browse matching leads and unlock contact details to connect with families.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
