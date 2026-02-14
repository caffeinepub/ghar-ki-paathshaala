import { useEffect, useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useGetCallerUserProfile } from '../hooks/useCurrentUser';
import { useActor } from '../hooks/useActor';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { LogIn } from 'lucide-react';
import type { UserProfile } from '../backend';

export default function Login() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const navigate = useNavigate();
  const { actor } = useActor();
  const queryClient = useQueryClient();
  
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  
  const [name, setName] = useState('');
  const [userType, setUserType] = useState<'Parent' | 'Tutor'>('Parent');

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  const saveProfileMutation = useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      if (userType === 'Tutor') {
        navigate({ to: '/tutor/onboarding' });
      } else {
        navigate({ to: '/parent/dashboard' });
      }
    },
  });

  useEffect(() => {
    if (isAuthenticated && userProfile && !showProfileSetup) {
      if (userProfile.userType === 'Tutor') {
        navigate({ to: '/tutor/dashboard' });
      } else if (userProfile.userType === 'Parent') {
        navigate({ to: '/parent/dashboard' });
      } else {
        navigate({ to: '/' });
      }
    }
  }, [isAuthenticated, userProfile, showProfileSetup, navigate]);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Login error:', error);
    }
  };

  const handleProfileSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    saveProfileMutation.mutate({
      name: name.trim(),
      userType,
    });
  };

  if (showProfileSetup) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Complete Your Profile</CardTitle>
            <CardDescription>
              Tell us a bit about yourself to get started
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleProfileSetup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="userType">I am a</Label>
                <Select value={userType} onValueChange={(value) => setUserType(value as 'Parent' | 'Tutor')}>
                  <SelectTrigger id="userType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Parent">Parent / Student</SelectItem>
                    <SelectItem value="Tutor">Tutor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full" disabled={saveProfileMutation.isPending}>
                {saveProfileMutation.isPending ? 'Saving...' : 'Continue'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <Card className="max-w-md mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome to GHAR KI PAATHSHAALA</CardTitle>
          <CardDescription>
            Login to access your dashboard and connect with tutors or students
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted/50 p-4 rounded-lg text-sm text-muted-foreground">
            <p className="mb-2">
              We use Internet Identity for secure, privacy-focused authentication.
            </p>
            <p>
              No passwords to remember, no personal data shared with third parties.
            </p>
          </div>
          <Button
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="w-full"
            size="lg"
          >
            <LogIn className="h-5 w-5 mr-2" />
            {isLoggingIn ? 'Logging in...' : 'Login with Internet Identity'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
