export default function Terms() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto prose prose-lg">
        <h1>Terms & Conditions</h1>
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing and using GHAR KI PAATHSHAALA ("the Platform"), you accept and agree to be bound by 
          these Terms and Conditions. If you do not agree to these terms, please do not use the Platform.
        </p>

        <h2>2. User Accounts</h2>
        <h3>2.1 Registration</h3>
        <p>
          To use certain features of the Platform, you must register using Internet Identity. You are 
          responsible for maintaining the security of your account.
        </p>

        <h3>2.2 User Types</h3>
        <ul>
          <li><strong>Parents/Students:</strong> Can post tuition requirements and connect with tutors</li>
          <li><strong>Tutors:</strong> Can create profiles, browse leads, and unlock contact information</li>
          <li><strong>Admins:</strong> Manage platform operations, verify tutors, and handle disputes</li>
        </ul>

        <h2>3. For Parents and Students</h2>
        <h3>3.1 Posting Requirements</h3>
        <p>
          When posting a tuition requirement, you agree to provide accurate information about your needs, 
          location, and budget.
        </p>

        <h3>3.2 Tutor Selection</h3>
        <p>
          You are responsible for evaluating and selecting tutors. While we verify tutor credentials, 
          we recommend conducting your own due diligence before engaging a tutor.
        </p>

        <h2>4. For Tutors</h2>
        <h3>4.1 Profile Information</h3>
        <p>
          You agree to provide accurate and truthful information about your qualifications, experience, 
          and availability. Misrepresentation may result in account suspension.
        </p>

        <h3>4.2 Verification Process</h3>
        <p>
          All tutors must undergo verification by our admin team. Verification status may be updated 
          based on ongoing quality checks.
        </p>

        <h3>4.3 Lead Access and Credits</h3>
        <ul>
          <li>Tutors must purchase credits or plans to unlock lead contact information</li>
          <li>Credits are non-refundable except in cases of platform errors or fake/duplicate leads</li>
          <li>Unlocked leads remain accessible to the tutor who unlocked them</li>
          <li>Leads can only be unlocked if they match your profile (city, mode, subjects)</li>
        </ul>

        <h3>4.4 Pricing Plans</h3>
        <p>Current pricing plans:</p>
        <ul>
          <li>Basic: ₹999 for 5 lead unlocks (valid 30 days)</li>
          <li>Standard: ₹1999 for 15 lead unlocks (valid 30 days)</li>
          <li>Premium: ₹4999 for unlimited unlocks (valid 30 days)</li>
        </ul>
        <p>
          Plans are activated after admin approval of your purchase intent. Prices and plans may change 
          with notice.
        </p>

        <h2>5. Payment and Refunds</h2>
        <h3>5.1 Purchase Process</h3>
        <p>
          Tutors submit purchase intents which are reviewed and approved by admins. Credits are added 
          to your account upon approval.
        </p>

        <h3>5.2 Refund Policy</h3>
        <p>
          Refunds may be issued in the following cases:
        </p>
        <ul>
          <li>Platform technical errors preventing lead access</li>
          <li>Leads marked as fake or duplicate by admins</li>
          <li>Other exceptional circumstances at admin discretion</li>
        </ul>

        <h2>6. Prohibited Conduct</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Provide false or misleading information</li>
          <li>Share login credentials or account access</li>
          <li>Attempt to circumvent the lead unlock system</li>
          <li>Harass, abuse, or harm other users</li>
          <li>Use the Platform for any illegal purpose</li>
          <li>Scrape or collect data without authorization</li>
        </ul>

        <h2>7. Platform Responsibilities</h2>
        <h3>7.1 Verification</h3>
        <p>
          We verify tutor credentials to the best of our ability, but we do not guarantee the accuracy 
          of all information or the quality of services provided by tutors.
        </p>

        <h3>7.2 Dispute Resolution</h3>
        <p>
          In case of disputes between parents and tutors, we may assist in mediation but are not 
          responsible for the outcome of such disputes.
        </p>

        <h3>7.3 Platform Availability</h3>
        <p>
          We strive to maintain platform availability but do not guarantee uninterrupted access. 
          We may perform maintenance or updates that temporarily affect service.
        </p>

        <h2>8. Limitation of Liability</h2>
        <p>
          GHAR KI PAATHSHAALA is a marketplace platform connecting parents and tutors. We are not 
          responsible for:
        </p>
        <ul>
          <li>The quality of tutoring services provided</li>
          <li>Any disputes between parents and tutors</li>
          <li>Any harm or damages arising from user interactions</li>
          <li>Loss of data due to technical issues</li>
        </ul>

        <h2>9. Termination</h2>
        <p>
          We reserve the right to suspend or terminate accounts that violate these terms or engage 
          in prohibited conduct. Users may also request account deletion at any time.
        </p>

        <h2>10. Changes to Terms</h2>
        <p>
          We may update these Terms and Conditions from time to time. Continued use of the Platform 
          after changes constitutes acceptance of the new terms.
        </p>

        <h2>11. Governing Law</h2>
        <p>
          These terms are governed by the laws of India. Any disputes shall be subject to the 
          jurisdiction of courts in [City to be specified].
        </p>

        <h2>12. Contact</h2>
        <p>
          For questions about these Terms and Conditions, please contact us at support@gharkipaathshaala.com
        </p>
      </div>
    </div>
  );
}
