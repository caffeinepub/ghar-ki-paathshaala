import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Lead, TutorProfile, PurchaseIntent, AdminLog, UnlockHistory, CreditHistory } from '../backend';
import { Principal } from '@dfinity/principal';

// Parent Queries
export function useGetMyLeads() {
  const { actor, isFetching } = useActor();

  return useQuery<Lead[]>({
    queryKey: ['myLeads'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateLead() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      grade: string;
      subjects: string[];
      mode: string;
      city: string;
      area: string;
      pincode: string;
      preferredTime: string;
      monthlyBudget: number;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createLead(
        data.grade,
        data.subjects,
        data.mode,
        data.city,
        data.area,
        data.pincode,
        data.preferredTime,
        BigInt(data.monthlyBudget)
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myLeads'] });
    },
  });
}

export function useUpdateLeadStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ leadId, status }: { leadId: string; status: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateLeadStatus(leadId, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myLeads'] });
      queryClient.invalidateQueries({ queryKey: ['allLeads'] });
    },
  });
}

export function useGetUnlockHistoryForLead(leadId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<UnlockHistory[]>({
    queryKey: ['unlockHistory', leadId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUnlockHistory(leadId);
    },
    enabled: !!actor && !isFetching && !!leadId,
  });
}

// Tutor Queries
export function useGetMyTutorProfile() {
  const { actor, isFetching } = useActor();

  return useQuery<TutorProfile | null>({
    queryKey: ['myTutorProfile'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyTutorProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTutorProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      subjects: string[];
      grades: string[];
      experience: string;
      mode: string[];
      availability: string;
      city: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createTutorProfile(
        data.name,
        data.subjects,
        data.grades,
        data.experience,
        data.mode,
        data.availability,
        data.city
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myTutorProfile'] });
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useUpdateTutorProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      subjects: string[];
      grades: string[];
      experience: string;
      mode: string[];
      availability: string;
      city: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateTutorProfile(
        data.subjects,
        data.grades,
        data.experience,
        data.mode,
        data.availability,
        data.city
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myTutorProfile'] });
    },
  });
}

export function useGetMatchingLeads() {
  const { actor, isFetching } = useActor();

  return useQuery<Lead[]>({
    queryKey: ['matchingLeads'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMatchingLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetLeadDetails(leadId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Lead | null>({
    queryKey: ['leadDetails', leadId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getLeadDetails(leadId);
    },
    enabled: !!actor && !isFetching && !!leadId,
  });
}

export function useUnlockLead() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (leadId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.unlockLead(leadId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myTutorProfile'] });
      queryClient.invalidateQueries({ queryKey: ['matchingLeads'] });
      queryClient.invalidateQueries({ queryKey: ['leadDetails'] });
    },
  });
}

// Purchase Queries
export function useCreatePurchaseIntent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ planType, amount }: { planType: string; amount: number }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createPurchaseIntent(planType, BigInt(amount));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myPurchaseIntents'] });
    },
  });
}

export function useGetMyPurchaseIntents() {
  const { actor, isFetching } = useActor();

  return useQuery<PurchaseIntent[]>({
    queryKey: ['myPurchaseIntents'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPurchaseIntents();
    },
    enabled: !!actor && !isFetching,
  });
}

// Admin Queries
export function useGetDashboardStats() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['dashboardStats'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getDashboardStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllLeads() {
  const { actor, isFetching } = useActor();

  return useQuery<Lead[]>({
    queryKey: ['allLeads'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetFilteredLeads(filters: {
  city: string | null;
  subject: string | null;
  grade: string | null;
  status: string | null;
}) {
  const { actor, isFetching } = useActor();

  return useQuery<Lead[]>({
    queryKey: ['filteredLeads', filters],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFilteredLeads(filters.city, filters.subject, filters.grade, filters.status);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllTutors() {
  const { actor, isFetching } = useActor();

  return useQuery<TutorProfile[]>({
    queryKey: ['allTutors'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTutors();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useVerifyTutor() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ tutorId, status }: { tutorId: string; status: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.verifyTutor(Principal.fromText(tutorId), status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allTutors'] });
      queryClient.invalidateQueries({ queryKey: ['dashboardStats'] });
    },
  });
}

export function useAddCredits() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ tutorId, credits }: { tutorId: string; credits: number }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addCredits(Principal.fromText(tutorId), BigInt(credits));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allTutors'] });
      queryClient.invalidateQueries({ queryKey: ['adminLogs'] });
    },
  });
}

export function useRefundCredits() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ tutorId, credits, reason }: { tutorId: string; credits: number; reason: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.refundCredits(Principal.fromText(tutorId), BigInt(credits), reason);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allTutors'] });
      queryClient.invalidateQueries({ queryKey: ['adminLogs'] });
    },
  });
}

export function useMarkLeadFakeDuplicate() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ leadId, reason }: { leadId: string; reason: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.markLeadFakeDuplicate(leadId, reason);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allLeads'] });
      queryClient.invalidateQueries({ queryKey: ['filteredLeads'] });
      queryClient.invalidateQueries({ queryKey: ['adminLogs'] });
    },
  });
}

export function useGetPendingPurchaseIntents() {
  const { actor, isFetching } = useActor();

  return useQuery<PurchaseIntent[]>({
    queryKey: ['pendingPurchaseIntents'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPendingPurchaseIntents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useApprovePurchaseIntent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (intentId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.approvePurchaseIntent(intentId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pendingPurchaseIntents'] });
      queryClient.invalidateQueries({ queryKey: ['allTutors'] });
      queryClient.invalidateQueries({ queryKey: ['dashboardStats'] });
      queryClient.invalidateQueries({ queryKey: ['adminLogs'] });
    },
  });
}

export function useGetAdminLogs() {
  const { actor, isFetching } = useActor();

  return useQuery<AdminLog[]>({
    queryKey: ['adminLogs'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAdminLogs();
    },
    enabled: !!actor && !isFetching,
  });
}
