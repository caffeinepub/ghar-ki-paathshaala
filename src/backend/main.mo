import Text "mo:core/Text";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile type for the authorization system
  public type UserProfile = {
    name : Text;
    userType : Text; // "Parent", "Tutor", or "Admin"
  };

  type TutorProfile = {
    tutorId : Principal;
    name : Text;
    subjects : [Text];
    grades : [Text];
    experience : Text;
    mode : [Text]; // online/home
    availability : Text;
    city : Text;
    verificationStatus : Text;
    credits : Nat;
    planStatus : Text;
  };

  type Lead = {
    leadId : Text;
    parentId : Principal;
    grade : Text;
    subjects : [Text];
    mode : Text;
    city : Text;
    area : Text;
    pincode : Text;
    preferredTime : Text;
    monthlyBudget : Nat;
    status : Text;
    createdAt : Time.Time;
  };

  type UnlockHistory = {
    tutorId : Principal;
    leadId : Text;
    timestamp : Time.Time;
  };

  type CreditHistory = {
    tutorId : Principal;
    creditsUsed : Nat;
    timestamp : Time.Time;
    planType : Text;
  };

  type AdminLog = {
    adminId : Principal;
    action : Text;
    targetId : Text;
    timestamp : Time.Time;
    details : Text;
  };

  type PurchaseIntent = {
    tutorId : Principal;
    planType : Text;
    amount : Nat;
    timestamp : Time.Time;
    status : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let tutorProfiles = Map.empty<Principal, TutorProfile>();
  let leads = Map.empty<Text, Lead>();
  let unlockHistories = Map.empty<Text, [UnlockHistory]>();
  let creditHistories = Map.empty<Principal, [CreditHistory]>();
  let adminLogs = Map.empty<Text, AdminLog>();
  let purchaseIntents = Map.empty<Text, PurchaseIntent>();

  var leadIdIterator : Nat = 0;
  var purchaseIntentIdIterator : Nat = 0;

  func generateLeadId() : Text {
    let currentId : Nat = leadIdIterator;
    leadIdIterator += 1;
    "lead_" # currentId.toText();
  };

  func generatePurchaseIntentId() : Text {
    let currentId : Nat = purchaseIntentIdIterator;
    purchaseIntentIdIterator += 1;
    "purchase_" # currentId.toText();
  };

  // User Profile Management (required by authorization system)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Helper function to check if tutor has already unlocked a lead
  func hasUnlockedLead(tutorId : Principal, leadId : Text) : Bool {
    switch (unlockHistories.get(leadId)) {
      case (null) { false };
      case (?histories) {
        let found = histories.find(func(h : UnlockHistory) : Bool { h.tutorId == tutorId });
        switch (found) {
          case (null) { false };
          case (?_) { true };
        };
      };
    };
  };

  // Helper function to check if lead matches tutor profile
  func leadMatchesTutor(lead : Lead, tutor : TutorProfile) : Bool {
    // Must match city
    if (lead.city != tutor.city) {
      return false;
    };

    // Must match mode (at least one common mode)
    let modeMatch = tutor.mode.find(func(m : Text) : Bool { m == lead.mode });
    if (modeMatch == null) {
      return false;
    };

    return true;
  };

  // Tutor Profile Management
  public shared ({ caller }) func createTutorProfile(name : Text, subjects : [Text], grades : [Text], experience : Text, mode : [Text], availability : Text, city : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create tutor profiles");
    };

    // Check if profile already exists
    switch (tutorProfiles.get(caller)) {
      case (?_) { Runtime.trap("Tutor profile already exists") };
      case (null) {};
    };

    let profile : TutorProfile = {
      tutorId = caller;
      name;
      subjects;
      grades;
      experience;
      mode;
      availability;
      city;
      verificationStatus = "Pending";
      credits = 0;
      planStatus = "None";
    };

    tutorProfiles.add(caller, profile);

    // Update user profile to mark as tutor
    userProfiles.add(caller, { name; userType = "Tutor" });
  };

  public shared ({ caller }) func updateTutorProfile(subjects : [Text], grades : [Text], experience : Text, mode : [Text], availability : Text, city : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update tutor profiles");
    };

    let existingProfile = switch (tutorProfiles.get(caller)) {
      case (null) { Runtime.trap("Tutor profile not found") };
      case (?profile) { profile };
    };

    tutorProfiles.add(
      caller,
      {
        existingProfile with
        subjects;
        grades;
        experience;
        mode;
        availability;
        city;
      },
    );
  };

  public query ({ caller }) func getTutorProfile(tutorId : Principal) : async ?TutorProfile {
    if (caller != tutorId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own tutor profile");
    };
    tutorProfiles.get(tutorId);
  };

  public query ({ caller }) func getMyTutorProfile() : async ?TutorProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view tutor profiles");
    };
    tutorProfiles.get(caller);
  };

  // Lead Management
  public shared ({ caller }) func createLead(grade : Text, subjects : [Text], mode : Text, city : Text, area : Text, pincode : Text, preferredTime : Text, monthlyBudget : Nat) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create leads");
    };

    let leadId = generateLeadId();

    let lead : Lead = {
      leadId;
      parentId = caller;
      grade;
      subjects;
      mode;
      city;
      area;
      pincode;
      preferredTime;
      monthlyBudget;
      status = "Open";
      createdAt = Time.now();
    };

    leads.add(leadId, lead);

    // Update user profile to mark as parent if not already set
    switch (userProfiles.get(caller)) {
      case (null) {
        userProfiles.add(caller, { name = ""; userType = "Parent" });
      };
      case (?_) {};
    };

    leadId;
  };

  public shared ({ caller }) func updateLeadStatus(leadId : Text, newStatus : Text) : async () {
    let lead = switch (leads.get(leadId)) {
      case (null) { Runtime.trap("Lead not found") };
      case (?l) { l };
    };

    // Only the parent who created the lead or an admin can update status
    if (caller != lead.parentId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only the lead owner or admin can update status");
    };

    leads.add(
      leadId,
      {
        lead with
        status = newStatus;
      },
    );
  };

  // Get leads for parent (only their own leads)
  public query ({ caller }) func getMyLeads() : async [Lead] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view leads");
    };

    leads.values().toArray().filter(func(lead : Lead) : Bool { lead.parentId == caller });
  };

  // Get leads for tutors (only matching leads, with blurred details if not unlocked)
  public query ({ caller }) func getMatchingLeads() : async [Lead] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view leads");
    };

    let tutorProfile = switch (tutorProfiles.get(caller)) {
      case (null) { Runtime.trap("Tutor profile not found") };
      case (?profile) { profile };
    };

    leads.values().toArray().filter(
      func(lead : Lead) : Bool {
        lead.status == "Open" and leadMatchesTutor(lead, tutorProfile);
      }
    );
  };

  // Get full lead details (only if unlocked by tutor or owned by parent or admin)
  public query ({ caller }) func getLeadDetails(leadId : Text) : async ?Lead {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view lead details");
    };

    let lead = switch (leads.get(leadId)) {
      case (null) { return null };
      case (?l) { l };
    };

    // Admin can see all
    if (AccessControl.isAdmin(accessControlState, caller)) {
      return ?lead;
    };

    // Parent can see their own leads
    if (lead.parentId == caller) {
      return ?lead;
    };

    // Tutor can see if they unlocked it
    if (hasUnlockedLead(caller, leadId)) {
      return ?lead;
    };

    Runtime.trap("Unauthorized: Lead not unlocked or not owned by you");
  };

  // Unlock lead (tutor only, must be verified, must have credits, must match profile)
  public shared ({ caller }) func unlockLead(leadId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can unlock leads");
    };

    let tutorProfile = switch (tutorProfiles.get(caller)) {
      case (null) { Runtime.trap("Tutor profile not found") };
      case (?profile) { profile };
    };

    // Check verification status
    if (tutorProfile.verificationStatus != "Verified") {
      Runtime.trap("Unauthorized: Tutor must be verified to unlock leads");
    };

    // Check if lead exists and is open
    let lead = switch (leads.get(leadId)) {
      case (null) { Runtime.trap("Lead not found") };
      case (?l) { l };
    };

    if (lead.status != "Open") {
      Runtime.trap("Lead is not open");
    };

    // Check if already unlocked
    if (hasUnlockedLead(caller, leadId)) {
      Runtime.trap("Lead already unlocked");
    };

    // Check if lead matches tutor profile
    if (not leadMatchesTutor(lead, tutorProfile)) {
      Runtime.trap("Lead does not match your profile");
    };

    // Check credits (unless unlimited plan)
    if (tutorProfile.planStatus != "Unlimited" and tutorProfile.credits <= 0) {
      Runtime.trap("Not enough credits");
    };

    // Deduct credit if not unlimited
    if (tutorProfile.planStatus != "Unlimited") {
      tutorProfiles.add(
        caller,
        {
          tutorProfile with
          credits = tutorProfile.credits - 1;
        },
      );
    };

    // Add to unlock history
    let newUnlock : UnlockHistory = {
      tutorId = caller;
      leadId;
      timestamp = Time.now();
    };

    let existingUnlocks = switch (unlockHistories.get(leadId)) {
      case (null) { [] };
      case (?histories) { histories };
    };

    unlockHistories.add(leadId, existingUnlocks.concat([newUnlock]));

    // Add to credit history
    let creditEntry : CreditHistory = {
      tutorId = caller;
      creditsUsed = 1;
      timestamp = Time.now();
      planType = tutorProfile.planStatus;
    };

    let existingCreditHistory = switch (creditHistories.get(caller)) {
      case (null) { [] };
      case (?history) { history };
    };

    creditHistories.add(caller, existingCreditHistory.concat([creditEntry]));
  };

  // Purchase Intent Management
  public shared ({ caller }) func createPurchaseIntent(planType : Text, amount : Nat) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create purchase intents");
    };

    // Verify tutor profile exists
    switch (tutorProfiles.get(caller)) {
      case (null) { Runtime.trap("Tutor profile not found") };
      case (?_) {};
    };

    let intentId = generatePurchaseIntentId();

    let intent : PurchaseIntent = {
      tutorId = caller;
      planType;
      amount;
      timestamp = Time.now();
      status = "Pending";
    };

    purchaseIntents.add(intentId, intent);
    intentId;
  };

  public query ({ caller }) func getMyPurchaseIntents() : async [PurchaseIntent] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view purchase intents");
    };

    purchaseIntents.values().toArray().filter(func(intent : PurchaseIntent) : Bool { intent.tutorId == caller });
  };

  // Admin Functions
  public shared ({ caller }) func approvePurchaseIntent(intentId : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can approve purchase intents");
    };

    let intent = switch (purchaseIntents.get(intentId)) {
      case (null) { Runtime.trap("Purchase intent not found") };
      case (?i) { i };
    };

    if (intent.status != "Pending") {
      Runtime.trap("Purchase intent already processed");
    };

    let tutorProfile = switch (tutorProfiles.get(intent.tutorId)) {
      case (null) { Runtime.trap("Tutor profile not found") };
      case (?profile) { profile };
    };

    // Apply credits based on plan
    let (newCredits, newPlanStatus) = switch (intent.planType) {
      case ("Basic") { (tutorProfile.credits + 5, "Basic") };
      case ("Standard") { (tutorProfile.credits + 15, "Standard") };
      case ("Premium") { (tutorProfile.credits, "Unlimited") };
      case (_) { Runtime.trap("Invalid plan type") };
    };

    tutorProfiles.add(
      intent.tutorId,
      {
        tutorProfile with
        credits = newCredits;
        planStatus = newPlanStatus;
      },
    );

    purchaseIntents.add(
      intentId,
      {
        intent with
        status = "Approved";
      },
    );

    // Log admin action
    let logId = intent.tutorId.toText() # "_" # Time.now().toText();
    adminLogs.add(
      logId,
      {
        adminId = caller;
        action = "ApprovePurchase";
        targetId = intent.tutorId.toText();
        timestamp = Time.now();
        details = "Approved " # intent.planType # " plan purchase";
      },
    );
  };

  public shared ({ caller }) func verifyTutor(tutorId : Principal, status : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can verify tutors");
    };

    let tutorProfile = switch (tutorProfiles.get(tutorId)) {
      case (null) { Runtime.trap("Tutor profile not found") };
      case (?profile) { profile };
    };

    tutorProfiles.add(
      tutorId,
      {
        tutorProfile with
        verificationStatus = status;
      },
    );

    let logId = tutorId.toText() # "_" # Time.now().toText();
    adminLogs.add(
      logId,
      {
        adminId = caller;
        action = "VerifyTutor";
        targetId = tutorId.toText();
        timestamp = Time.now();
        details = "Set verification status to " # status;
      },
    );
  };

  public shared ({ caller }) func addCredits(tutorId : Principal, credits : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add credits");
    };

    let tutorProfile = switch (tutorProfiles.get(tutorId)) {
      case (null) { Runtime.trap("Tutor profile not found") };
      case (?profile) { profile };
    };

    tutorProfiles.add(
      tutorId,
      {
        tutorProfile with
        credits = tutorProfile.credits + credits;
      },
    );

    let logId = tutorId.toText() # "_" # Time.now().toText();
    adminLogs.add(
      logId,
      {
        adminId = caller;
        action = "AddCredits";
        targetId = tutorId.toText();
        timestamp = Time.now();
        details = "Added " # credits.toText() # " credits";
      },
    );
  };

  public shared ({ caller }) func refundCredits(tutorId : Principal, credits : Nat, reason : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can refund credits");
    };

    let tutorProfile = switch (tutorProfiles.get(tutorId)) {
      case (null) { Runtime.trap("Tutor profile not found") };
      case (?profile) { profile };
    };

    tutorProfiles.add(
      tutorId,
      {
        tutorProfile with
        credits = tutorProfile.credits + credits;
      },
    );

    let logId = tutorId.toText() # "_" # Time.now().toText();
    adminLogs.add(
      logId,
      {
        adminId = caller;
        action = "RefundCredits";
        targetId = tutorId.toText();
        timestamp = Time.now();
        details = "Refunded " # credits.toText() # " credits. Reason: " # reason;
      },
    );
  };

  public shared ({ caller }) func markLeadFakeDuplicate(leadId : Text, reason : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can mark leads as fake/duplicate");
    };

    let lead = switch (leads.get(leadId)) {
      case (null) { Runtime.trap("Lead not found") };
      case (?l) { l };
    };

    leads.add(
      leadId,
      {
        lead with
        status = "Fake/Duplicate";
      },
    );

    adminLogs.add(
      leadId,
      {
        adminId = caller;
        action = "MarkLeadFakeDuplicate";
        targetId = leadId;
        timestamp = Time.now();
        details = reason;
      },
    );
  };

  public query ({ caller }) func getAllLeads() : async [Lead] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all leads");
    };
    leads.values().toArray();
  };

  public query ({ caller }) func getFilteredLeads(city : ?Text, subject : ?Text, grade : ?Text, status : ?Text) : async [Lead] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can filter all leads");
    };

    let filtered = List.empty<Lead>();

    for ((_key, lead) in leads.entries()) {
      let cityMatch = switch (city) {
        case (null) { true };
        case (?preferredCity) { preferredCity == lead.city };
      };

      let subjectMatch = switch (subject) {
        case (null) { true };
        case (?preferredSubject) {
          let subjectFound = lead.subjects.find(func(s : Text) : Bool { s == preferredSubject });
          subjectFound != null;
        };
      };

      let gradeMatch = switch (grade) {
        case (null) { true };
        case (?preferredGrade) { preferredGrade == lead.grade };
      };

      let statusMatch = switch (status) {
        case (null) { true };
        case (?preferredStatus) { preferredStatus == lead.status };
      };

      if (cityMatch and subjectMatch and gradeMatch and statusMatch) {
        filtered.add(lead);
      };
    };

    filtered.toArray();
  };

  public query ({ caller }) func getAllTutors() : async [TutorProfile] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all tutors");
    };
    tutorProfiles.values().toArray();
  };

  public query ({ caller }) func getPendingPurchaseIntents() : async [PurchaseIntent] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view pending purchase intents");
    };
    purchaseIntents.values().toArray().filter(func(intent : PurchaseIntent) : Bool { intent.status == "Pending" });
  };

  public query ({ caller }) func getUnlockHistory(leadId : ?Text) : async [UnlockHistory] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view unlock history");
    };

    switch (leadId) {
      case (null) {
        // Return all unlock histories
        let allUnlocks = List.empty<UnlockHistory>();
        for ((_key, histories) in unlockHistories.entries()) {
          for (history in histories.vals()) {
            allUnlocks.add(history);
          };
        };
        allUnlocks.toArray();
      };
      case (?id) {
        switch (unlockHistories.get(id)) {
          case (null) { [] };
          case (?histories) { histories };
        };
      };
    };
  };

  public query ({ caller }) func getTutorCreditHistory(tutorId : Principal) : async [CreditHistory] {
    // Tutors can view their own history, admins can view any
    if (caller != tutorId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own credit history");
    };

    switch (creditHistories.get(tutorId)) {
      case (null) { [] };
      case (?history) { history };
    };
  };

  public query ({ caller }) func getAdminLogs() : async [AdminLog] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view admin logs");
    };
    adminLogs.values().toArray();
  };

  public query ({ caller }) func getDashboardStats() : async {
    openLeads : Nat;
    closedLeads : Nat;
    pendingTutors : Nat;
    pendingPurchases : Nat;
  } {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view dashboard stats");
    };

    var openLeads = 0;
    var closedLeads = 0;
    var pendingTutors = 0;
    var pendingPurchases = 0;

    for ((_key, lead) in leads.entries()) {
      if (lead.status == "Open") {
        openLeads += 1;
      } else {
        closedLeads += 1;
      };
    };

    for ((_key, tutor) in tutorProfiles.entries()) {
      if (tutor.verificationStatus == "Pending") {
        pendingTutors += 1;
      };
    };

    for ((_key, intent) in purchaseIntents.entries()) {
      if (intent.status == "Pending") {
        pendingPurchases += 1;
      };
    };

    {
      openLeads;
      closedLeads;
      pendingTutors;
      pendingPurchases;
    };
  };
};
