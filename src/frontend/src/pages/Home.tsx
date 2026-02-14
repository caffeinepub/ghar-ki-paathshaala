import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle, Shield, Users, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-saffron/10 via-background to-navy/5 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Har Ghar, Ek Paathshaala
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Connect with verified home and online tutors across India. Quality education, trusted tutors, right at your doorstep.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/parent/post-requirement">
                  <Button size="lg" className="w-full sm:w-auto">
                    Find a Tutor
                  </Button>
                </Link>
                <Link to="/tutor/onboarding">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Become a Tutor
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/gkp-hero.dim_1600x900.png"
                alt="Indian family learning with tutor"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose GHAR KI PAATHSHAALA?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <Shield className="h-12 w-12 mx-auto mb-4 text-saffron" />
                <h3 className="font-semibold mb-2">Verified Tutors</h3>
                <p className="text-sm text-muted-foreground">
                  All tutors are verified by our team for quality and safety
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <Users className="h-12 w-12 mx-auto mb-4 text-saffron" />
                <h3 className="font-semibold mb-2">Trusted Platform</h3>
                <p className="text-sm text-muted-foreground">
                  Connecting families with qualified educators since day one
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <Clock className="h-12 w-12 mx-auto mb-4 text-saffron" />
                <h3 className="font-semibold mb-2">Flexible Timing</h3>
                <p className="text-sm text-muted-foreground">
                  Choose tutors based on your preferred schedule
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <CheckCircle className="h-12 w-12 mx-auto mb-4 text-saffron" />
                <h3 className="font-semibold mb-2">Quality Assured</h3>
                <p className="text-sm text-muted-foreground">
                  Rigorous screening process for every tutor
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">For Parents</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-saffron text-white flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Post Your Requirement</h4>
                    <p className="text-sm text-muted-foreground">
                      Share details about the class, subject, and your preferences
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-saffron text-white flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Receive Responses</h4>
                    <p className="text-sm text-muted-foreground">
                      Verified tutors matching your criteria will respond
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-saffron text-white flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Connect & Start Learning</h4>
                    <p className="text-sm text-muted-foreground">
                      Choose your preferred tutor and begin the learning journey
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">For Tutors</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Create Your Profile</h4>
                    <p className="text-sm text-muted-foreground">
                      Share your expertise, experience, and availability
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Get Verified</h4>
                    <p className="text-sm text-muted-foreground">
                      Our team will verify your credentials
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Browse & Connect</h4>
                    <p className="text-sm text-muted-foreground">
                      View matching leads and connect with families
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-saffron/20 to-navy/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of families and tutors building a brighter future through quality education
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/find-tutor">
              <Button size="lg" className="w-full sm:w-auto">
                Find a Tutor Now
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                View Pricing for Tutors
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
