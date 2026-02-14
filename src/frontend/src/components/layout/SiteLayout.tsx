import { Link, useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '../ui/button';
import { Menu, X, Home as HomeIcon, Search, GraduationCap, DollarSign, LogIn, LogOut, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';
import { useGetCallerUserProfile, useIsCallerAdmin } from '../../hooks/useCurrentUser';
import { Heart } from 'lucide-react';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { identity, clear, login, loginStatus } = useInternetIdentity();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: isAdmin } = useIsCallerAdmin();
  
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
      navigate({ to: '/' });
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
        if (error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const getDashboardLink = () => {
    if (!isAuthenticated || !userProfile) return null;
    
    if (isAdmin) {
      return { to: '/admin/crm', label: 'Admin CRM' };
    }
    
    if (userProfile.userType === 'Tutor') {
      return { to: '/tutor/dashboard', label: 'Tutor Dashboard' };
    }
    
    if (userProfile.userType === 'Parent') {
      return { to: '/parent/dashboard', label: 'Parent Dashboard' };
    }
    
    return null;
  };

  const dashboardLink = getDashboardLink();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src="/assets/generated/gkp-logo.dim_512x256.png" 
                alt="GHAR KI PAATHSHAALA" 
                className="h-10 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1">
                <HomeIcon className="h-4 w-4" />
                Home
              </Link>
              <Link to="/find-tutor" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1">
                <Search className="h-4 w-4" />
                Find a Tutor
              </Link>
              <Link to="/tutor/onboarding" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1">
                <GraduationCap className="h-4 w-4" />
                Become a Tutor
              </Link>
              <Link to="/pricing" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                Pricing
              </Link>
              {dashboardLink && (
                <Link to={dashboardLink.to} className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1">
                  <LayoutDashboard className="h-4 w-4" />
                  {dashboardLink.label}
                </Link>
              )}
            </nav>

            {/* Auth Button */}
            <div className="hidden md:flex items-center space-x-4">
              <Button
                onClick={handleAuth}
                disabled={isLoggingIn}
                variant={isAuthenticated ? 'outline' : 'default'}
                size="sm"
              >
                {isLoggingIn ? (
                  'Logging in...'
                ) : isAuthenticated ? (
                  <>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </>
                ) : (
                  <>
                    <LogIn className="h-4 w-4 mr-2" />
                    Login
                  </>
                )}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <nav className="flex flex-col space-y-3">
                <Link 
                  to="/" 
                  className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <HomeIcon className="h-4 w-4" />
                  Home
                </Link>
                <Link 
                  to="/find-tutor" 
                  className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Search className="h-4 w-4" />
                  Find a Tutor
                </Link>
                <Link 
                  to="/tutor/onboarding" 
                  className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <GraduationCap className="h-4 w-4" />
                  Become a Tutor
                </Link>
                <Link 
                  to="/pricing" 
                  className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <DollarSign className="h-4 w-4" />
                  Pricing
                </Link>
                {dashboardLink && (
                  <Link 
                    to={dashboardLink.to} 
                    className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2 py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    {dashboardLink.label}
                  </Link>
                )}
                <Button
                  onClick={() => {
                    handleAuth();
                    setMobileMenuOpen(false);
                  }}
                  disabled={isLoggingIn}
                  variant={isAuthenticated ? 'outline' : 'default'}
                  size="sm"
                  className="w-full justify-start"
                >
                  {isLoggingIn ? (
                    'Logging in...'
                  ) : isAuthenticated ? (
                    <>
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </>
                  ) : (
                    <>
                      <LogIn className="h-4 w-4 mr-2" />
                      Login
                    </>
                  )}
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-3">GHAR KI PAATHSHAALA</h3>
              <p className="text-sm text-muted-foreground">
                Connecting families with verified tutors across India.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Quick Links</h3>
              <div className="flex flex-col space-y-2 text-sm">
                <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </Link>
                <Link to="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
                <Link to="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms & Conditions
                </Link>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-3">For Tutors</h3>
              <div className="flex flex-col space-y-2 text-sm">
                <Link to="/tutor/onboarding" className="text-muted-foreground hover:text-foreground transition-colors">
                  Become a Tutor
                </Link>
                <Link to="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                  Pricing Plans
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
            <p className="flex items-center justify-center gap-1">
              © {new Date().getFullYear()} GHAR KI PAATHSHAALA. Built with <Heart className="text-red-500 h-4 w-4" /> using{' '}
              <a 
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
