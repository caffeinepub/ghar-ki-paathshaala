# Specification

## Summary
**Goal:** Build the GHAR KI PAATHSHAALA tutor marketplace MVP on the Internet Computer with Internet Identity auth, parent lead posting, tutor lead unlocking via credits, and an admin CRM for verification and operations.

**Planned changes:**
- Implement a single Motoko backend actor with stable, upgrade-safe persistence for users/roles, tutor profiles, parent tuition requirements (auto lead ID, open/closed), lead unlock records, tutor credits/plan entitlements, purchase intents, and admin audit logs.
- Add Internet Identity login/logout in the frontend and enforce backend authorization (self-only access for parent/tutor records; admin-only methods via backend allowlist).
- Build Parent UI: post tuition requirement form, parent dashboard listing leads with statuses and the ability to close a requirement and view relevant unlock/response info.
- Build Tutor UI: onboarding/profile editor, verification status display, matched lead browsing with blurred vs unlocked detail tiers, unlock flow consuming credits/unlimited entitlement, and unlock/history + credit summary views.
- Enforce backend lead matching and visibility rules (open leads; at least city + mode match; blurred vs full details based on unlock records).
- Implement plans and monetization-ready purchase intents: Pricing page for ₹999/₹1999/₹4999 plans; tutor purchase intent creation and status tracking; admin approval that applies credits/unlimited entitlements.
- Build Admin CRM: overview metrics, lead management (filters, mark fake/duplicate, status), tutor control (approve/reject/verify/suspend), credit refund/adjust operations, and audit log viewing.
- Create required public and protected pages with navigation (Home, Find a Tutor, Become a Tutor, Pricing, Login, dashboards, Admin CRM, About, Contact, Privacy Policy, Terms & Conditions), using English UI text and a mobile-first saffron/white/navy design with trust signals (badges/status chips).
- Add foundational security: backend input validation, application-level rate limiting for sensitive operations (create lead, unlock), and clear error handling surfaced in the UI.
- Generate and include static brand assets under `frontend/public/assets/generated` and reference them directly from the React UI (logo + hero on Home).

**User-visible outcome:** Users can log in with Internet Identity, parents can post and manage tuition requirements, tutors can create profiles and unlock matched leads using credits/unlimited plans, and admins can verify/suspend tutors, manage leads, approve purchase intents, adjust credits, and review audit logs via a dedicated CRM.
