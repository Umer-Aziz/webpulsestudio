import type { Metadata } from "next";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import LegalDocument, { LegalSection } from "@/app/components/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy | Webpulse Studio",
  description: "Privacy Policy for Webpulse Studio — how we collect, use and protect your data.",
  robots: { index: true, follow: true },
};

const lastUpdated = "11 December 2026";

const sections = [
  "1. Who We Are",
  "2. Information We Collect",
  "3. How We Use Your Information",
  "4. Legal Basis for Processing (UK GDPR)",
  "5. Cookies",
  "6. Third-Party Services",
  "7. Data Retention",
  "8. Your Rights (UK GDPR)",
  "9. Data Security",
  "10. Changes to This Policy",
  "11. Contact Us"
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <LegalDocument kind="privacy" lastUpdated={lastUpdated} sections={sections}>
            <p id="document-introduction" data-legal-extra="Introduction" className="text-[#475569] text-base mb-6 pb-6 border-b border-[#dbe5f1]">
              Webpulse Studio (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting your personal
              information. This Privacy Policy explains how we collect, use, disclose and safeguard
              your data when you visit webpulsestudio.co.uk or engage our services.
            </p>

            <LegalSection title="1. Who We Are">
              <p>
                Webpulse Studio is a trading name of Aurapulse Ltd, registered in England &amp; Wales (company number 16647513). Our registered office is 71-75 Shelton Street, Covent Garden, London, WC2H 9JQ. For all data
                enquiries, contact us at{" "}
                <a href="mailto:hello@webpulsestudio.co.uk" className="text-[#3b82f6] hover:underline">
                  hello@webpulsestudio.co.uk
                </a>.
              </p>
            </LegalSection>

            <LegalSection title="2. Information We Collect">
              <p>We may collect the following categories of personal data:</p>
              <ul>
                <li>
                  <strong>Contact information:</strong> name, email address, phone number and
                  business details you provide via our enquiry form or direct communication.
                </li>
                <li>
                  <strong>Project information:</strong> details about your business, requirements
                  and any content you supply for website build projects.
                </li>
                <li>
                  <strong>Technical data:</strong> IP address, browser type, device type, pages
                  visited and time spent on our website (collected via Google Analytics where
                  consented).
                </li>
                <li>
                  <strong>Financial data:</strong> billing name and address processed via our
                  payment provider. We do not store card numbers.
                </li>
              </ul>
            </LegalSection>

            <LegalSection title="3. How We Use Your Information">
              <p>We use your personal data to:</p>
              <ul>
                <li>Respond to enquiries and provide project quotations.</li>
                <li>Deliver web design, development and maintenance services you have engaged.</li>
                <li>Send transactional emails (invoices, project updates, launch notifications).</li>
                <li>Send occasional marketing emails about our services — only with your consent,
                  and you may unsubscribe at any time.</li>
                <li>Comply with legal and regulatory obligations.</li>
                <li>Improve our website and services through aggregated analytics.</li>
              </ul>
            </LegalSection>

            <p id="newsletter-processing" data-legal-extra="Newsletter updates">When you request newsletter updates, we send your email address to Brevo to request confirmation. Marketing subscriptions require your consent and confirmation via email. You can withdraw consent using the unsubscribe link or by contacting us. We use short-lived rate-limit counters to prevent abuse.</p>
            <LegalSection title="4. Legal Basis for Processing (UK GDPR)">
              <p>We process your data under one of the following lawful bases:</p>
              <ul>
                <li><strong>Contract:</strong> processing necessary to deliver services you have requested.</li>
                <li><strong>Legitimate interests:</strong> responding to enquiries and improving our services.</li>
                <li><strong>Consent:</strong> for marketing communications and non-essential cookies.</li>
                <li><strong>Legal obligation:</strong> for tax and accounting records.</li>
              </ul>
            </LegalSection>

            <LegalSection title="5. Cookies">
              <p>
                Our website uses cookies to improve your experience. Essential cookies are required
                for the site to function. Analytics cookies (Google Analytics) are only set with
                your consent. You may withdraw consent at any time via your browser settings.
              </p>
              <p>
                We do not use third-party advertising cookies or sell your data to advertisers.
              </p>
            </LegalSection>

            <LegalSection title="6. Third-Party Services">
              <p>We use the following trusted third-party processors to operate our business:</p>
              <ul>
                
                <li><strong>Google Analytics</strong> — aggregated website analytics (with consent).</li>
                <li><strong>Brevo</strong> — project enquiry email delivery, newsletter email delivery, double opt-in confirmation, subscriber records and unsubscribe preferences.</li>
                <li><strong>Upstash</strong> — hashed email and network identifiers used for short-lived form abuse prevention.</li>
                <li><strong>Vercel</strong> — website hosting infrastructure.</li>
                <li><strong>Accounting software</strong> — invoicing and financial records.</li>
              </ul>
              <p>
                Each processor is contractually required to protect your data in accordance with
                UK GDPR. We do not sell or rent your personal data to any third party.
              </p>
            </LegalSection>

            <LegalSection title="7. Data Retention">
              <p>
                We retain personal data only as long as necessary for the purpose it was collected:
              </p>
              <ul>
                <li>Enquiry data not resulting in a project: 12 months.</li>
                <li>Client project data and communications: 6 years (legal requirement for contract records).</li>
                <li>Financial records: 7 years (HMRC requirement).</li>
                <li>Newsletter data: while subscribed; limited consent and suppression records may be retained as necessary to demonstrate consent and respect opt-outs.</li>
                <li>Form rate-limit counters: one hour.</li>
              </ul>
            </LegalSection>

            <LegalSection title="8. Your Rights (UK GDPR)">
              <p>You have the right to:</p>
              <ul>
                <li><strong>Access</strong> — request a copy of the personal data we hold about you.</li>
                <li><strong>Rectification</strong> — ask us to correct inaccurate data.</li>
                <li><strong>Erasure</strong> — ask us to delete your data (subject to legal obligations).</li>
                <li><strong>Restriction</strong> — request we limit how we process your data.</li>
                <li><strong>Portability</strong> — receive your data in a structured, machine-readable format.</li>
                <li><strong>Object</strong> — object to processing based on legitimate interests.</li>
                <li><strong>Withdraw consent</strong> — at any time, without affecting prior lawful processing.</li>
              </ul>
              <p>
                To exercise any right, email{" "}
                <a href="mailto:hello@webpulsestudio.co.uk" className="text-[#3b82f6] hover:underline">
                  hello@webpulsestudio.co.uk
                </a>. We will respond within 30 days. You also have the right to lodge a complaint
                with the{" "}
                <strong>Information Commissioner&apos;s Office (ICO)</strong> at ico.org.uk.
              </p>
            </LegalSection>

            <LegalSection title="9. Data Security">
              <p>
                We implement appropriate technical and organisational measures to protect your
                data against unauthorised access, alteration, disclosure or destruction. All data
                transmitted via our website is encrypted using TLS. Access to client data is
                restricted to authorised personnel only.
              </p>
            </LegalSection>

            <LegalSection title="10. Changes to This Policy">
              <p>
                We may update this Privacy Policy from time to time. When we do, we will revise
                the &ldquo;last updated&rdquo; date at the top of this page. We encourage you to review this
                policy periodically. Continued use of our services after changes constitutes
                acceptance of the updated policy.
              </p>
            </LegalSection>

            <LegalSection title="11. Contact Us">
              <p>
                For any questions about this Privacy Policy or how we handle your data, please
                contact our data controller at:
              </p>
              <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-xl p-5 mt-4 not-prose">
                <p className="text-[#0f172a] font-semibold mb-1">Webpulse Studio</p>
                <p className="text-[#64748b] text-sm">Leeds, Yorkshire, United Kingdom</p>
                <a href="mailto:hello@webpulsestudio.co.uk"
                  className="text-[#3b82f6] text-sm hover:underline mt-1 block">
                  hello@webpulsestudio.co.uk
                </a>
              </div>
            </LegalSection>
      </LegalDocument>
      <Footer />
    </>
  );
}
