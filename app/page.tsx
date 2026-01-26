import React from 'react';

export default function Home() {
  return (
    <div className="space-y-24 animate-in fade-in slide-in-from-bottom-4 duration-700">

      {/* TERMS AND CONDITIONS */}
      <section className="space-y-12">
        <header className="space-y-4 border-b border-slate-200 pb-8">
          <h1 className="text-4xl font-display font-extrabold text-black sm:text-5xl uppercase">
            TERMS AND CONDITIONS
          </h1>
          <p className="text-lg text-black max-w-2xl">
            SecretEye Telematics Pvt Ltd • Last Updated: 26 January 2026
          </p>
        </header>

        <div className="prose prose-slate prose-lg text-black">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-black mb-2">Definitions</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>"App"</strong> refers to the SE Home mobile application.</li>
                <li><strong>"Company"</strong> refers to SecretEye Telematics Pvt Ltd.</li>
                <li><strong>"User"</strong> refers to any individual accessing or using the App.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Eligibility & Age Requirements</h3>
              <p>The App is rated 4+ and may be accessed by minors solely under parental or legal guardian supervision.</p>
              <p>Account creation, consent management, and payments must be conducted by individuals aged 18 years or above.</p>
              <p>Parents or legal guardians accept full legal responsibility for minors added to their accounts.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Scope of Services</h3>
              <p>SE Home is a connectivity and location-based safety assistance tool.</p>
              <p>Services include live location sharing, SOS alerts, family tracking, and in-app messaging.</p>
              <p>The Company does not guarantee uninterrupted service, accuracy, or safety outcomes.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Emergency & No-Assumption Disclaimer</h3>
              <p>SE Home is not a law-enforcement, emergency response, medical, or rescue service.</p>
              <p>Users acknowledge that reliance on the App does not replace contacting local emergency services.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">User Consent & Lawful Use</h3>
              <p>Users must obtain explicit, informed consent before tracking any individual.</p>
              <p>Use of the App for harassment, stalking, surveillance, or unlawful activity is strictly prohibited.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Location Accuracy & Technical Limitations</h3>
              <p>Location data accuracy depends on GPS, device hardware, operating systems, network connectivity, and third-party services.</p>
              <p>Delays, inaccuracies, or service interruptions may occur and are outside the Company’s control.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Third-Party Services & Dependencies</h3>
              <p>The App integrates with third-party services such as mapping providers, telecom networks, and app marketplaces.</p>
              <p>The Company disclaims liability arising from failures or interruptions of such third-party services.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Subscriptions, Billing & Taxes</h3>
              <p>SE Home operates on a freemium model with optional paid yearly subscriptions denominated in INR.</p>
              <p>Subscriptions auto-renew unless cancelled before the billing period ends.</p>
              <p>Applicable taxes may be charged as per Indian law.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">No Refund Policy</h3>
              <p>All subscription fees are non-refundable once activated, irrespective of usage.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Indemnification</h3>
              <p>Users agree to indemnify and hold harmless the Company, its directors, officers, and employees from claims arising from misuse, violation of laws, or breach of these Terms.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Force Majeure</h3>
              <p>The Company shall not be liable for delays or failures caused by events beyond reasonable control including natural disasters, governmental actions, internet outages, or system failures.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Limitation of Liability</h3>
              <p>To the fullest extent permitted by law, the Company’s total liability shall not exceed the subscription fees paid by the User in the preceding twelve months.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Suspension & Termination</h3>
              <p>The Company may suspend or terminate access without notice to protect legal, operational, or security interests.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Arbitration & Dispute Resolution</h3>
              <p>Disputes shall be resolved through arbitration seated in Jaipur, Rajasthan, in accordance with Indian arbitration laws.</p>
              <p>Courts shall have jurisdiction solely for enforcement of arbitral awards.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-2">Governing Law & Jurisdiction</h3>
              <p>These Terms shall be governed by Indian law.</p>
              <p>Exclusive jurisdiction lies with courts of Jaipur, Rajasthan, India.</p>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* PRIVACY POLICY */}
      <section className="space-y-12">
        <header className="space-y-4 border-b border-slate-200 pb-8">
          <h1 className="text-4xl font-display font-extrabold text-black sm:text-5xl">
            Policies
          </h1>
          <p className="text-lg text-black max-w-2xl">
            Please read our policies carefully. These documents govern your relationship with SecretEye Telematics Pvt Ltd and the SE Home application.
          </p>
        </header>

        {/* Privacy Policy */}
        <div id="privacy" className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-indigo-600 rounded-full"></div>
            <div>
              <h2 className="text-2xl font-display font-bold text-black uppercase">PRIVACY POLICY</h2>
              <p className="text-sm text-black">SecretEye Telematics Pvt Ltd • Last Updated: 26 January 2026</p>
            </div>
          </div>
          <div className="prose prose-slate prose-lg text-black">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Information Collected</h3>
                <p>
                  Personal data may include name, phone number, email address, live GPS location, limited historical GPS location, and device identifiers.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Legal Basis for Processing</h3>
                <p>
                  Data is processed based on user consent and legitimate business interests related to safety, connectivity, and service delivery.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Location Data Processing</h3>
                <p className="mb-2">
                  Location data is collected only with explicit user permission and such permission may be revoked at any time through device or application settings.
                </p>
                <p>
                  In addition to live location, SE Home may store limited GPS location history for safety, operational, troubleshooting, and service improvement purposes. Location history is retained only for a limited duration and is not stored indefinitely.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Data Storage & Security Measures</h3>
                <p>
                  The Company employs reasonable administrative, technical, and physical safeguards to protect personal data. However, no system is completely secure and absolute protection cannot be guaranteed.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Data Sharing & Disclosure</h3>
                <p>
                  The Company does not sell personal data. Data may be disclosed to government or law enforcement authorities when legally required.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Data Retention & Deletion</h3>
                <p>
                  Data is retained only as necessary for service provision. Upon account deletion, personal data, including location history, is deleted within up to 30 days unless retention is legally mandated.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Children’s Privacy</h3>
                <p>
                  The App is rated 4+. Data of minors is processed solely under parental or legal guardian consent and control.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Limitation of Liability</h3>
                <p>
                  The Company shall not be liable for data breaches occurring beyond the scope of reasonable security controls.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Subscription & Refund Policy */}
        <div id="subscription-refund" className="space-y-6 pt-8 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-emerald-600 rounded-full"></div>
            <div>
              <h2 className="text-2xl font-display font-bold text-black uppercase">SUBSCRIPTION & REFUND POLICY</h2>
              <p className="text-sm text-black">SE Home – by SecretEye Telematics Pvt Ltd • Last Updated: 26 January 2026</p>
            </div>
          </div>
          <div className="prose prose-slate prose-lg text-black">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Subscription Plans</h3>
                <p>
                  SE Home offers free and paid subscription plans. Paid subscriptions provide access to premium features for a specified duration, as displayed within the application.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Billing & Payments</h3>
                <p>
                  Subscription fees are charged in advance through authorized app marketplaces or payment gateways. All prices are displayed within the app and may be subject to applicable taxes.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Auto-Renewal</h3>
                <p>
                  Subscriptions may automatically renew at the end of the billing period unless cancelled by the user before the renewal date. Users are responsible for managing auto-renewal through their respective app store.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Cancellation of Subscription</h3>
                <p>
                  Users may cancel their subscription at any time via the app marketplace from which the subscription was purchased. Cancellation will stop future billing, but access to subscribed features will continue until the end of the current paid period.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Refund Policy</h3>
                <p>
                  All subscription payments are final and non-refundable once a subscription is activated. No refunds or credits will be provided for partial usage, unused subscription time, early cancellation, or failure to use the service.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Suspension or Termination</h3>
                <p>
                  SE Home reserves the right to suspend or terminate access to subscription services without refund in case of misuse, violation of terms, or unlawful activity.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Policy Updates</h3>
                <p>
                  This policy may be updated from time to time. Continued use of SE Home after any updates constitutes acceptance of the revised policy.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-2">Contact Information</h3>
                <p>
                  For subscription-related questions, please contact: <a href="mailto:teams@secreteye.co.in" className="text-indigo-600 hover:underline">teams@secreteye.co.in</a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Shipping Policy */}
        <div id="shipping" className="space-y-6 pt-8 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-blue-600 rounded-full"></div>
            <div>
              <h2 className="text-2xl font-display font-bold text-black uppercase">SHIPPING POLICY</h2>
              <p className="text-sm text-black">SecretEye Telematics Pvt Ltd • Last Updated: 26 January 2026</p>
            </div>
          </div>
          <div className="prose prose-slate prose-lg text-black">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Current Offering</h3>
                <p>
                  SE Home does not sell or ship physical products at present.
                </p>
                <p className="mt-2">
                  Any future hardware offerings will be governed by updated policies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}