import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Lead {
    status: string;
    subjects: Array<string>;
    monthlyBudget: bigint;
    area: string;
    city: string;
    mode: string;
    createdAt: Time;
    leadId: string;
    grade: string;
    preferredTime: string;
    pincode: string;
    parentId: Principal;
}
export type Time = bigint;
export interface PurchaseIntent {
    status: string;
    timestamp: Time;
    tutorId: Principal;
    amount: bigint;
    planType: string;
}
export interface UnlockHistory {
    leadId: string;
    timestamp: Time;
    tutorId: Principal;
}
export interface TutorProfile {
    grades: Array<string>;
    credits: bigint;
    subjects: Array<string>;
    city: string;
    mode: Array<string>;
    name: string;
    experience: string;
    availability: string;
    tutorId: Principal;
    planStatus: string;
    verificationStatus: string;
}
export interface CreditHistory {
    timestamp: Time;
    tutorId: Principal;
    creditsUsed: bigint;
    planType: string;
}
export interface AdminLog {
    action: string;
    timestamp: Time;
    details: string;
    adminId: Principal;
    targetId: string;
}
export interface UserProfile {
    userType: string;
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCredits(tutorId: Principal, credits: bigint): Promise<void>;
    approvePurchaseIntent(intentId: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createLead(grade: string, subjects: Array<string>, mode: string, city: string, area: string, pincode: string, preferredTime: string, monthlyBudget: bigint): Promise<string>;
    createPurchaseIntent(planType: string, amount: bigint): Promise<string>;
    createTutorProfile(name: string, subjects: Array<string>, grades: Array<string>, experience: string, mode: Array<string>, availability: string, city: string): Promise<void>;
    getAdminLogs(): Promise<Array<AdminLog>>;
    getAllLeads(): Promise<Array<Lead>>;
    getAllTutors(): Promise<Array<TutorProfile>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDashboardStats(): Promise<{
        pendingTutors: bigint;
        closedLeads: bigint;
        pendingPurchases: bigint;
        openLeads: bigint;
    }>;
    getFilteredLeads(city: string | null, subject: string | null, grade: string | null, status: string | null): Promise<Array<Lead>>;
    getLeadDetails(leadId: string): Promise<Lead | null>;
    getMatchingLeads(): Promise<Array<Lead>>;
    getMyLeads(): Promise<Array<Lead>>;
    getMyPurchaseIntents(): Promise<Array<PurchaseIntent>>;
    getMyTutorProfile(): Promise<TutorProfile | null>;
    getPendingPurchaseIntents(): Promise<Array<PurchaseIntent>>;
    getTutorCreditHistory(tutorId: Principal): Promise<Array<CreditHistory>>;
    getTutorProfile(tutorId: Principal): Promise<TutorProfile | null>;
    getUnlockHistory(leadId: string | null): Promise<Array<UnlockHistory>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    markLeadFakeDuplicate(leadId: string, reason: string): Promise<void>;
    refundCredits(tutorId: Principal, credits: bigint, reason: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    unlockLead(leadId: string): Promise<void>;
    updateLeadStatus(leadId: string, newStatus: string): Promise<void>;
    updateTutorProfile(subjects: Array<string>, grades: Array<string>, experience: string, mode: Array<string>, availability: string, city: string): Promise<void>;
    verifyTutor(tutorId: Principal, status: string): Promise<void>;
}
