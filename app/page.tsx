import React from 'react';
import { Mail } from 'lucide-react';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-zinc-800 leading-relaxed">
      {/* Simple Header */}
      <header className="mb-16 pb-8 border-b border-zinc-100 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-black">
            Orbee
          </h1>
          <p className="text-zinc-500 mt-1">Legal Documentation</p>
        </div>
        <a href="mailto:Orbee.in@gmail.com" className="text-sm font-medium hover:text-indigo-600 flex items-center gap-2 transition-colors">
          <Mail size={16} />
          Orbee.in@gmail.com
        </a>
      </header>

      {/* Navigation */}
      <nav className="mb-16 flex flex-wrap gap-6 text-sm font-semibold uppercase tracking-wider text-zinc-400">
        <a href="#privacy" className="hover:text-black transition-colors">Privacy Policy</a>
        <a href="#safety" className="hover:text-black transition-colors">Child Safety</a>
        <a href="#terms" className="hover:text-black transition-colors">Terms & Conditions</a>
      </nav>

      {/* Privacy Policy */}
      <section id="privacy" className="mb-24">
        <h2 className="text-4xl font-extrabold text-black mb-4">Privacy Policy</h2>
        <p className="text-sm text-zinc-500 mb-8 font-medium italic">Last Updated: February 24, 2026</p>

        <div className="space-y-8">
          <p>
            Welcome to Orbee! Your privacy is important to us. This Privacy Policy explains what data we collect, how we use it, and your rights regarding your personal information when you use our app and services.
          </p>

          <div>
            <h3 className="text-xl font-bold text-black mb-4">1. Information We Collect</h3>
            <p className="mb-4">When you use Orbee, we collect the following categories of information:</p>
            <ul className="list-disc pl-5 space-y-3">
              <li><strong>Personal Information:</strong> Name, phone number, date of birth, gender, gender preference, account login details and identifiers.</li>
              <li><strong>Location Data:</strong> Approximate location based on IP or device location services only to provide relevant local content and matches, never precise GPS data.</li>
              <li><strong>User-Generated Content:</strong> Answers to daily prompts, messages and interactions with other users, any content you share through the app.</li>
              <li><strong>Device Information:</strong> Device type, operating system version, and app version, crash reports and diagnostics for performance and security monitoring.</li>
              <li><strong>Usage Data:</strong> Information on how you interact with the app (time spent, features used).</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black mb-4">2. How We Use Your Data</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Provide and improve Orbee’s services and user experience</li>
              <li>Match you with other users based on your prompt responses</li>
              <li>Communicate important updates and respond to support requests</li>
              <li>Protect our platform against abuse, spam, and fraudulent activity</li>
              <li>Comply with legal requirements and law enforcement requests</li>
            </ul>
            <p className="mt-4 font-bold text-black italic">Important: We do not sell or rent your personal information to third parties or advertisers.</p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black mb-4">3. Data Sharing and Storage</h3>
            <p className="mb-3">Your data is stored securely on servers with encryption both at rest and in transit.</p>
            <p className="mb-3">We do not share your personal information or user-generated content with advertisers or marketing partners.</p>
            <p className="mb-3">We may share your information with third-party service providers who help us operate the app, but only under strict confidentiality agreements.</p>
            <p>If required by law or to protect the rights and safety of Orbee or its users, we may disclose your information to legal authorities or in response to legal processes.</p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black mb-4">4. Your Rights and Choices</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Account Management:</strong> You can update your personal details or preferences at any time through your account settings.</li>
              <li><strong>Account Deletion:</strong> You may delete your account within the app, which will remove your profile and associated data from our systems.</li>
              <li><strong>Data Access:</strong> You can request access to the personal data we hold about you.</li>
              <li><strong>Opt-Out:</strong> For certain data usages like in-app notifications or promotional content (if any), you may opt out via your settings.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black mb-4">5. Children's Privacy</h3>
            <p>Orbee is intended solely for users 18 years of age or older. We do not knowingly collect or solicit personal information from anyone under 18. If you believe we have collected data from a child under 18, please contact us immediately so we can delete that information.</p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black mb-4">6. Security</h3>
            <p>We take reasonable technical and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction.</p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black mb-4">7. Updates to This Policy</h3>
            <p>We may update this Privacy Policy from time to time. When we do, we’ll update the “Last Updated” date and notify you via the app or email if necessary.</p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black mb-4">8. Contact Us</h3>
            <p>If you have any questions or concerns about this policy or your data, or for subscription-related questions, please contact: <a href="mailto:teams@secreteye.co.in" className="text-indigo-600">teams@secreteye.co.in</a></p>
          </div>
        </div>
      </section>

      <hr className="border-zinc-100 my-20" />

      {/* Child Safety */}
      <section id="safety" className="mb-24">
        <h2 className="text-4xl font-extrabold text-black mb-4">Child Safety Standards</h2>
        <p className="text-zinc-500 mb-8 font-medium">Commitment to a Safe Social Space</p>

        <div className="space-y-8">
          <p>
            At Orbee, we take child safety extremely seriously. We are committed to creating a safe and respectful platform for all users and have implemented strict policies and tools to prevent and respond to any instance of child sexual abuse material (CSAM) or exploitation (CSAE).
          </p>

          <div className="grid gap-8">
            <div>
              <h3 className="text-xl font-bold text-black mb-2">1. User Eligibility</h3>
              <p>Orbee is strictly intended for users aged 18 and above. During sign-up, users are required to confirm their age. Any accounts found to be created by or impersonating minors will be permanently removed.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-black mb-2">2. Reporting & Moderation Tools</h3>
              <p>Users can report inappropriate content, messages, or profiles directly from within the app. Reports are reviewed manually by our moderation team within 24 hours. We also provide tools for users to block or remove others from their interactions.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-black mb-2">3. Content Review & Prevention</h3>
              <p>We have implemented manual moderation to detect and act on any content that violates our safety policies. Profiles, prompts, and messages are monitored through user reports and moderation sweeps.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-black mb-2">4. Law Enforcement Collaboration</h3>
              <p>We comply with all applicable child safety laws and cooperate with regional and national authorities. In cases involving suspected CSAM, we preserve evidence and report the matter as required by law.</p>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-zinc-100 my-20" />

      {/* Terms and Conditions */}
      <section id="terms" className="mb-24">
        <h2 className="text-4xl font-extrabold text-black mb-4">Terms and Conditions</h2>
        <p className="text-sm text-zinc-500 mb-8 font-medium italic">Last Updated: February 24, 2026</p>

        <div className="space-y-8">
          <p>
            Welcome to Orbee! These Terms and Conditions (“Terms”) govern your access to and use of the Orbee mobile application, its features, and related services. By downloading, accessing, or using Orbee you agree to these Terms, which form a legally binding agreement between you and <strong>SecretEye Co.</strong>.
          </p>

          <div>
            <h3 className="text-xl font-bold text-black mb-4">1. Eligibility</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>You must be at least 18 years old to register for or use Orbee.</li>
              <li>You must provide accurate and complete information during registration.</li>
              <li>You agree to update your information promptly if it changes.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black mb-4">2. User Conduct and Content</h3>
            <p className="mb-4">Actuall is designed for creative, humorous, and authentic engagement. You agree not to:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Post or transmit sexually explicit, abusive, or inappropriate content.</li>
              <li>Impersonate others or create fake accounts.</li>
              <li>Discriminate on the basis of race, gender, religion, etc.</li>
              <li>Spam or use Orbee for commercial purposes without permission.</li>
              <li>Violate any applicable laws.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-black mb-3">Ownership & Rights</h4>
            <p className="text-sm">Orbee’s branding and content are owned/licensed by SecretEye Co. Users retain ownership of their content but grant Orbee limited use rights to moderate and promote it.</p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-black mb-3">Liability & Indemnity</h4>
            <p className="text-sm">Orbee is provided "as-is" without warranties. SecretEye Co. is not liable for user behavior, emotional harm, or disputes. You agree to indemnify SecretEye Co. against claims arising from your use of Orbee.</p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-black mb-3">Governing Law</h4>
            <p className="text-sm">These Terms are governed by the laws of India. Disputes shall be subject to the courts of Delhi, India.</p>
          </div>
        </div>
      </section>

      {/* Basic Footer */}
      <footer className="pt-16 border-t border-zinc-100 text-center text-sm text-zinc-400">
        <p className="mb-4 text-black font-semibold uppercase tracking-wider">Orbee</p>
        <p className="mb-8">Authentic social connections. No filters, no fakes, just you.</p>
        <p>© 2026 SecretEye Co. All rights reserved.</p>
      </footer>
    </div>
  );
}