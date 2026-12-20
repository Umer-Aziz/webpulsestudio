import type { Metadata } from "next";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import LegalDocument, { LegalSection } from "@/app/components/LegalDocument";

export const metadata: Metadata = {
  title: "Terms of Service | Webpulse Studio",
  description:
    "Terms of Service for Webpulse Studio — the terms governing our web design and development services.",
  robots: { index: true, follow: true },
};

const lastUpdated = "1 April 2025";

const sections = [
  "1. Definitions",
  "2. Engagement & Quotations",
  "3. Payment Terms",
  "4. Delivery & Timelines",
  "5. Client Responsibilities",
  "6. Intellectual Property",
  "7. Hosting & Domain",
  "8. Care Plan Terms",
  "9. Confidentiality",
  "10. Limitation of Liability",
  "11. Termination",
  "12. Governing Law",
  "13. Changes to These Terms",
  "14. Contact"
];

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <LegalDocument kind="terms" lastUpdated={lastUpdated} sections={sections}>
            <p id="document-introduction" data-legal-extra="Introduction" className="text-[#475569] text-sm mb-6 pb-6 border-b border-[#dbe5f1]">
              Please read these Terms of Service (&ldquo;Terms&rdquo;) carefully before engaging Webpulse
              Studio for any services. By commissioning a project or using our website you agree to
              be bound by these Terms.
            </p>

            <LegalSection title="1. Definitions">
              <p>In these Terms:</p>
              <ul>
                <li>&ldquo;<strong>Agency</strong>&rdquo; means Webpulse Studio, a web design agency based in Leeds, Yorkshire, England.</li>
                <li>&ldquo;<strong>Client</strong>&rdquo; means the individual or business commissioning services from the Agency.</li>
                <li>&ldquo;<strong>Project</strong>&rdquo; means the agreed web design, development or related work described in a written quotation or proposal.</li>
                <li>&ldquo;<strong>Deliverables</strong>&rdquo; means the website, designs, code and associated materials produced for the Client.</li>
                <li>&ldquo;<strong>Care Plan</strong>&rdquo; means the ongoing monthly website maintenance subscription service.</li>
              </ul>
            </LegalSection>

            <LegalSection title="2. Engagement & Quotations">
              <p>
                All quotations are valid for 30 days from the date of issue. A project commences
                upon the Client&apos;s written acceptance of a quotation and payment of the deposit.
                Any scope changes after acceptance will be subject to a separate change order and
                may affect price and timeline.
              </p>
            </LegalSection>

            <LegalSection title="3. Payment Terms">
              <ul>
                <li>A <strong>50% deposit</strong> is required before any design or development work commences.</li>
                <li>The remaining <strong>50% balance</strong> is due upon completion, prior to the live website launch.</li>
                <li>Invoices are payable within <strong>7 days</strong> of the invoice date.</li>
                <li>Late payments may incur interest at 8% above the Bank of England base rate per annum, in accordance with the Late Payment of Commercial Debts Act 1998.</li>
                <li>Care Plan subscriptions are billed monthly in advance and are non-refundable for the current month.</li>
              </ul>
            </LegalSection>

            <LegalSection title="4. Delivery & Timelines">
              <p>
                We aim to deliver projects within the timescale agreed at quotation stage (typically
                2–4 weeks). Timelines are dependent on the Client providing required content,
                feedback and approvals promptly. Delays caused by the Client will not constitute a
                breach by the Agency and may result in revised timelines.
              </p>
              <p>
                The Agency will provide up to <strong>3 rounds of revisions</strong> within the agreed scope.
                Additional revision rounds will be charged at the Agency&apos;s hourly rate.
              </p>
            </LegalSection>

            <LegalSection title="5. Client Responsibilities">
              <p>The Client agrees to:</p>
              <ul>
                <li>Supply all required content (text, images, logos, branding) in a timely manner.</li>
                <li>Ensure all supplied content is owned by, or licensed to, the Client and does not infringe third-party rights.</li>
                <li>Provide clear and consolidated feedback at each review stage.</li>
                <li>Nominate a single point of contact for project decisions.</li>
                <li>Ensure all information provided is accurate and up to date.</li>
              </ul>
            </LegalSection>

            <LegalSection title="6. Intellectual Property">
              <p>
                Upon receipt of final payment, the Agency assigns to the Client full ownership of
                the custom design and code produced specifically for the Project.
              </p>
              <p>
                The Agency retains ownership of any pre-existing tools, frameworks, boilerplate code,
                or third-party components used in the build (which are licensed to the Client for
                use with the Project).
              </p>
              <p>
                The Agency reserves the right to display the completed Project in its portfolio
                and marketing materials unless the Client requests otherwise in writing.
              </p>
            </LegalSection>

            <LegalSection title="7. Hosting & Domain">
              <p>
                Unless otherwise agreed, the Agency does not provide web hosting or domain
                registration. The Client is responsible for purchasing and maintaining their own
                hosting account and domain name. The Agency can recommend suitable providers and
                assist with setup as part of the Project scope.
              </p>
            </LegalSection>

            <LegalSection title="8. Care Plan Terms">
              <p>
                The Website Care Plan (&ldquo;Care Plan&rdquo;) is a rolling monthly subscription. Either party
                may cancel with 30 days&apos; written notice. The Care Plan includes the services
                described at the time of subscription (security monitoring, content updates,
                backups, performance reporting and priority support) and is subject to fair use.
              </p>
              <p>
                Significant development work or new features are outside the scope of the Care
                Plan and will be quoted separately.
              </p>
            </LegalSection>

            <LegalSection title="9. Confidentiality">
              <p>
                Each party agrees to keep confidential any proprietary or sensitive information
                disclosed by the other party during the Project and not to disclose it to any
                third party without prior written consent, except as required by law.
              </p>
            </LegalSection>

            <LegalSection title="10. Limitation of Liability">
              <p>
                To the maximum extent permitted by law, the Agency&apos;s total liability to the Client
                in connection with any Project shall not exceed the total fees paid for that Project.
              </p>
              <p>
                The Agency shall not be liable for any indirect, consequential, special or
                incidental loss, including loss of revenue, profits or business opportunity,
                whether arising in contract, tort or otherwise.
              </p>
              <p>
                The Agency does not guarantee specific search engine rankings, traffic levels or
                commercial outcomes, as these depend on factors outside our control.
              </p>
            </LegalSection>

            <LegalSection title="11. Termination">
              <p>
                Either party may terminate the Project with 14 days&apos; written notice. In the event of
                termination:
              </p>
              <ul>
                <li>The Client will pay for all work completed to date, calculated pro-rata.</li>
                <li>The deposit is non-refundable if termination occurs after work has commenced.</li>
                <li>The Agency will provide all completed Deliverables to date upon receipt of outstanding payment.</li>
              </ul>
            </LegalSection>

            <LegalSection title="12. Governing Law">
              <p>
                These Terms are governed by and construed in accordance with the laws of England
                and Wales. Any disputes arising under or in connection with these Terms shall be
                subject to the exclusive jurisdiction of the courts of England and Wales.
              </p>
            </LegalSection>

            <LegalSection title="13. Changes to These Terms">
              <p>
                We reserve the right to update these Terms at any time. Updated Terms will be
                posted on this page with a revised &ldquo;last updated&rdquo; date. Continued use of our
                services after changes are published constitutes acceptance of the new Terms.
              </p>
            </LegalSection>

            <LegalSection title="14. Contact">
              <p>
                For any queries regarding these Terms, please contact:
              </p>
              <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-xl p-5 mt-4">
                <p className="text-[#0f172a] font-semibold text-sm mb-1">Webpulse Studio</p>
                <p className="text-[#64748b] text-sm">Leeds, Yorkshire, United Kingdom</p>
                <a
                  href="mailto:hello@webpulsestudio.co.uk"
                  className="text-[#3b82f6] text-sm hover:underline mt-1 block"
                >
                  hello@webpulsestudio.co.uk
                </a>
              </div>
            </LegalSection>
      </LegalDocument>
      <Footer />
    </>
  );
}
