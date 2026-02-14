import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import SiteLayout from './components/layout/SiteLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import FindTutor from './pages/FindTutor';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import ParentDashboard from './pages/parent/ParentDashboard';
import PostRequirement from './pages/parent/PostRequirement';
import TutorDashboard from './pages/tutor/TutorDashboard';
import TutorOnboarding from './pages/tutor/TutorOnboarding';
import AdminCRM from './pages/admin/AdminCRM';
import RequireAuth from './components/auth/RequireAuth';
import RequireAdmin from './components/auth/RequireAdmin';

const rootRoute = createRootRoute({
  component: () => (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login,
});

const findTutorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/find-tutor',
  component: FindTutor,
});

const pricingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/pricing',
  component: Pricing,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: About,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: Contact,
});

const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/privacy',
  component: PrivacyPolicy,
});

const termsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/terms',
  component: Terms,
});

const parentDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/parent/dashboard',
  component: () => (
    <RequireAuth>
      <ParentDashboard />
    </RequireAuth>
  ),
});

const postRequirementRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/parent/post-requirement',
  component: () => (
    <RequireAuth>
      <PostRequirement />
    </RequireAuth>
  ),
});

const tutorDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tutor/dashboard',
  component: () => (
    <RequireAuth>
      <TutorDashboard />
    </RequireAuth>
  ),
});

const tutorOnboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tutor/onboarding',
  component: () => (
    <RequireAuth>
      <TutorOnboarding />
    </RequireAuth>
  ),
});

const adminCRMRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/crm',
  component: () => (
    <RequireAuth>
      <RequireAdmin>
        <AdminCRM />
      </RequireAdmin>
    </RequireAuth>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  findTutorRoute,
  pricingRoute,
  aboutRoute,
  contactRoute,
  privacyRoute,
  termsRoute,
  parentDashboardRoute,
  postRequirementRoute,
  tutorDashboardRoute,
  tutorOnboardingRoute,
  adminCRMRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
