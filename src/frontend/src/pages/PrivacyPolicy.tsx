export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto prose prose-lg">
        <h1>Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

        <h2>Introduction</h2>
        <p>
          GHAR KI PAATHSHAALA ("we", "our", or "us") is committed to protecting your privacy. 
          This Privacy Policy explains how we collect, use, and safeguard your information when you use our platform.
        </p>

        <h2>Information We Collect</h2>
        <h3>Personal Information</h3>
        <p>When you use our platform, we may collect:</p>
        <ul>
          <li>Name and contact information</li>
          <li>Educational background and qualifications (for tutors)</li>
          <li>Learning requirements and preferences (for parents/students)</li>
          <li>Location information (city, area)</li>
          <li>Internet Identity principal (for authentication)</li>
        </ul>

        <h3>Usage Information</h3>
        <p>We automatically collect certain information about your device and how you interact with our platform.</p>

        <h2>How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Facilitate connections between parents and tutors</li>
          <li>Verify tutor credentials and maintain platform quality</li>
          <li>Process transactions and manage subscriptions</li>
          <li>Improve our services and user experience</li>
          <li>Communicate important updates and notifications</li>
        </ul>

        <h2>Data Storage and Security</h2>
        <p>
          Your data is stored on the Internet Computer blockchain, which provides a secure and decentralized 
          infrastructure. We implement role-based access control to ensure that your information is only 
          accessible to authorized parties.
        </p>

        <h3>Access Control</h3>
        <ul>
          <li>Parents can only view their own posted requirements</li>
          <li>Tutors can only access leads they have unlocked</li>
          <li>Admin access is restricted to authorized personnel only</li>
        </ul>

        <h2>Information Sharing</h2>
        <p>We do not sell your personal information. We share information only in the following circumstances:</p>
        <ul>
          <li>With tutors when they unlock a lead (contact details become visible)</li>
          <li>With parents when tutors respond to their requirements</li>
          <li>When required by law or to protect our rights</li>
        </ul>

        <h2>Third-Party Services</h2>
        <p>
          We use Internet Identity for authentication. No third-party messaging integrations (SMS, WhatsApp, email) 
          are currently implemented. Any future integrations will be disclosed in an updated privacy policy.
        </p>

        <h2>Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access your personal information</li>
          <li>Update or correct your information</li>
          <li>Request deletion of your account</li>
          <li>Opt out of certain data collection</li>
        </ul>

        <h2>Children's Privacy</h2>
        <p>
          Our platform is designed for use by parents and tutors. We do not knowingly collect personal 
          information from children under 13 without parental consent.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify you of any changes by 
          posting the new policy on this page and updating the "Last updated" date.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy, please contact us at support@gharkipaathshaala.com
        </p>
      </div>
    </div>
  );
}
