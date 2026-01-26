import React from 'react';

export default function Policy() {
    return (
        <div className="max-w-4xl mx-auto space-y-16 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">

            <header className="space-y-4 border-b border-slate-200 pb-8">
                <h1 className="text-4xl font-display font-extrabold text-slate-900 sm:text-5xl">
                    Policies & Terms
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl">
                    Please read our policies carefully. These documents govern your relationship with SecretEye Telematics Pvt Ltd and the SE Home application.
                </p>
            </header>

            {/* Privacy Policy Section */}
            <section id="privacy" className="scroll-mt-24 space-y-6">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-1 bg-indigo-600 rounded-full"></div>
                    <div>
                        <h2 className="text-2xl font-display font-bold text-slate-900 uppercase">PRIVACY POLICY</h2>
                        <p className="text-sm text-slate-500">SecretEye Telematics Pvt Ltd • Last Updated: 26 January 2026</p>
                    </div>
                </div>
                <div className="prose prose-slate prose-lg text-slate-600">
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Information Collected</h3>
                            <p>
                                Personal data may include name, phone number, email address, live GPS location, limited historical GPS location, and device identifiers.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Legal Basis for Processing</h3>
                            <p>
                                Data is processed based on user consent and legitimate business interests related to safety, connectivity, and service delivery.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Location Data Processing</h3>
                            <p className="mb-2">
                                Location data is collected only with explicit user permission and such permission may be revoked at any time through device or application settings.
                            </p>
                            <p>
                                In addition to live location, SE Home may store limited GPS location history for safety, operational, troubleshooting, and service improvement purposes. Location history is retained only for a limited duration and is not stored indefinitely.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Data Storage & Security Measures</h3>
                            <p>
                                The Company employs reasonable administrative, technical, and physical safeguards to protect personal data. However, no system is completely secure and absolute protection cannot be guaranteed.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Data Sharing & Disclosure</h3>
                            <p>
                                The Company does not sell personal data. Data may be disclosed to government or law enforcement authorities when legally required.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Data Retention & Deletion</h3>
                            <p>
                                Data is retained only as necessary for service provision. Upon account deletion, personal data, including location history, is deleted within up to 30 days unless retention is legally mandated.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Children’s Privacy</h3>
                            <p>
                                The App is rated 4+. Data of minors is processed solely under parental or legal guardian consent and control.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Limitation of Liability</h3>
                            <p>
                                The Company shall not be liable for data breaches occurring beyond the scope of reasonable security controls.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Subscription & Refund Policy Section */}
            <section id="subscription-refund" className="scroll-mt-24 space-y-6 pt-8 border-t border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-1 bg-emerald-600 rounded-full"></div>
                    <div>
                        <h2 className="text-2xl font-display font-bold text-slate-900 uppercase">SUBSCRIPTION & REFUND POLICY</h2>
                        <p className="text-sm text-slate-500">SE Home – by SecretEye Telematics Pvt Ltd • Last Updated: 26 January 2026</p>
                    </div>
                </div>
                <div className="prose prose-slate prose-lg text-slate-600">
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Subscription Plans</h3>
                            <p>
                                SE Home offers free and paid subscription plans. Paid subscriptions provide access to premium features for a specified duration, as displayed within the application.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Billing & Payments</h3>
                            <p>
                                Subscription fees are charged in advance through authorized app marketplaces or payment gateways. All prices are displayed within the app and may be subject to applicable taxes.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Auto-Renewal</h3>
                            <p>
                                Subscriptions may automatically renew at the end of the billing period unless cancelled by the user before the renewal date. Users are responsible for managing auto-renewal through their respective app store.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Cancellation of Subscription</h3>
                            <p>
                                Users may cancel their subscription at any time via the app marketplace from which the subscription was purchased. Cancellation will stop future billing, but access to subscribed features will continue until the end of the current paid period.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Refund Policy</h3>
                            <p>
                                All subscription payments are final and non-refundable once a subscription is activated. No refunds or credits will be provided for partial usage, unused subscription time, early cancellation, or failure to use the service.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Suspension or Termination</h3>
                            <p>
                                SE Home reserves the right to suspend or terminate access to subscription services without refund in case of misuse, violation of terms, or unlawful activity.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Policy Updates</h3>
                            <p>
                                This policy may be updated from time to time. Continued use of SE Home after any updates constitutes acceptance of the revised policy.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Contact Information</h3>
                            <p>
                                For subscription-related questions, please contact: <a href="mailto:teams@secreteye.co.in" className="text-indigo-600 hover:underline">teams@secreteye.co.in</a>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Shipping Policy Section */}
            <section id="shipping" className="scroll-mt-24 space-y-6 pt-8 border-t border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-1 bg-blue-600 rounded-full"></div>
                    <div>
                        <h2 className="text-2xl font-display font-bold text-slate-900 uppercase">SHIPPING POLICY</h2>
                        <p className="text-sm text-slate-500">SecretEye Telematics Pvt Ltd • Last Updated: 26 January 2026</p>
                    </div>
                </div>
                <div className="prose prose-slate prose-lg text-slate-600">
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Current Offering</h3>
                            <p>
                                SE Home does not sell or ship physical products at present.
                            </p>
                            <p className="mt-2">
                                Any future hardware offerings will be governed by updated policies.
                            </p>
                        </div>
                    </div>
                </div>
            </section>



        </div>
    );
}
