import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { GraduationCap, Home as HomeIcon, Laptop } from 'lucide-react';

export default function FindTutor() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Find Your Perfect Tutor</h1>
          <p className="text-lg text-muted-foreground">
            Connect with verified tutors for home or online classes across all subjects and grades
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card>
            <CardHeader>
              <HomeIcon className="h-10 w-10 text-saffron mb-2" />
              <CardTitle>Home Tuition</CardTitle>
              <CardDescription>
                Experienced tutors come to your home for personalized, face-to-face learning
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• One-on-one attention</li>
                <li>• Flexible scheduling</li>
                <li>• Safe and convenient</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Laptop className="h-10 w-10 text-navy mb-2" />
              <CardTitle>Online Tuition</CardTitle>
              <CardDescription>
                Learn from anywhere with qualified tutors via video sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Learn from home</li>
                <li>• Access to wider tutor pool</li>
                <li>• Digital learning resources</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-br from-saffron/10 to-navy/10">
          <CardHeader className="text-center">
            <GraduationCap className="h-12 w-12 mx-auto text-saffron mb-4" />
            <CardTitle className="text-2xl">Ready to Find a Tutor?</CardTitle>
            <CardDescription className="text-base">
              Post your tuition requirement and get responses from verified tutors in your area
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/parent/post-requirement">
              <Button size="lg" className="w-full sm:w-auto">
                Post Your Requirement
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Login to Continue
              </Button>
            </Link>
          </CardContent>
        </Card>

        <div className="mt-12 text-center">
          <h2 className="text-2xl font-semibold mb-6">All Subjects Covered</h2>
          <div className="flex flex-wrap gap-2 justify-center">
            {['Mathematics', 'Science', 'English', 'Hindi', 'Social Studies', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accounts'].map((subject) => (
              <span key={subject} className="px-4 py-2 bg-muted rounded-full text-sm">
                {subject}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
