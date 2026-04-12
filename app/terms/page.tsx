import type { Metadata } from "next";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | Webpulse Studio",
  description:
    "Terms of Service for Webpulse Studio — the terms governing our web design and development services.",
  robots: { index: true, follow: true },
};

const lastUpdated = "1 April 2025";

export default function TermsPage() {
  return (
    <>
      <Navbar />

      {/* Page hero */}
      <section className="bg-[#0a0a0a] pt-32 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(6,182,212,0.1), transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-[#06b6d4] text-sm font-semibold tracking-widest uppercase mb-4">
            Legal
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-white/50 text-base">Last updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-[#475569]" style={{ lineHeight: "1.75" }}>

            <p className="text-[#475569] text-sm mb-8 pb-8 border-b border-[#e2e8f0]">
              Please read these Terms of Service (&ldquo;Terms&rdquo;) carefully before engaging Webpulse
              Studio for any services. By commissioning a project or using our website you agree to
              be bound by these Terms.
            </p>

            <TermsSection title="1. Definitions">
              <p>In these Terms:</p>
              <ul>
                <li>&ldquo;<strong>Agency</strong>&rdquo; means Webpulse Studio, a web design agency based in Leeds, Yorkshire, England.</li>
                <li>&ldquo;<strong>Client</strong>&rdquo; means the individual or business commissioning services from the Agency.</li>
                <li>&ldquo;<strong>Project</strong>&rdquo; means the agreed web design, development or related work described in a written quotation or proposal.</li>
                <li>&ldquo;<strong>Deliverables</strong>&rdquo; means the website, designs, code and associated materials produced for the Client.</li>
                <li>&ldquo;<strong>Care Plan</strong>&rdquo; means the ongoing monthly website maintenance subscription service.</li>
              </ul>
            </TermsSection>

            <TermsSection title="2. Engagement & Quotations">
              <p>
                All quotations are valid for 30 days from the date of issue. A project commences
                upon the Client&apos;s written acceptance of a quotation and payment of the deposit.
                Any scope changes after acceptance will be subject to a separate change order and
                may affect price and timeline.
              </p>
            </TermsSection>

            <TermsSection title="3. Payment Terms">
              <ul>
                <li>A <strong>50% deposit</strong> is required before any design or development work commences.</li>
                <li>The remaining <strong>50% balance</strong> is due upon completion, prior to the live website launch.</li>
                <li>Invoices are payable within <strong>7 days</strong> of the invoice date.</li>
                <li>Late payments may incur interest at 8% above the Bank of England base rate per annum, in accordance with the Late Payment of Commercial Debts Act 1998.</li>
                <li>Care Plan subscriptions are billed monthly in advance and are non-refundable for the current month.</li>
              </ul>
            </TermsSection>

            <TermsSection title="4. Delivery & Timelines">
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
            </TermsSection>

            <TermsSection title="5. Client Responsibilities">
              <p>The Client agrees to:</p>
              <ul>
                <li>Supply all required content (text, images, logos, branding) in a timely manner.</li>
                <li>Ensure all supplied content is owned by, or licensed to, the Client and does not infringe third-party rights.</li>
                <li>Provide clear and consolidated feedback at each review stage.</li>
                <li>Nominate a single point of contact for project decisions.</li>
                <li>Ensure all information provided is accurate and up to date.</li>
              </ul>
            </TermsSection>

            <TermsSection title="6. Intellectual Property">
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
            </TermsSection>

            <TermsSection title="7. Hosting & Domain">
              <p>
                Unless otherwise agreed, the Agency does not provide web hosting or domain
                registration. The Client is responsible for purchasing and maintaining their own
                hosting account and domain name. The Agency can recommend suitable providers and
                assist with setup as part of the Project scope.
              </p>
            </TermsSection>

            <TermsSection title="8. Care Plan Terms">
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
            </TermsSection>

            <TermsSection title="9. Confidentiality">
              <p>
                Each party agrees to keep confidential any proprietary or sensitive information
                disclosed by the other party during the Project and not to disclose it to any
                third party without prior written consent, except as required by law.
              </p>
            </TermsSection>

            <TermsSection title="10. Limitation of Liability">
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
            </TermsSection>

            <TermsSection title="11. Termination">
              <p>
                Either party may terminate the Project with 14 days&apos; written notice. In the event of
                termination:
              </p>
              <ul>
                <li>The Client will pay for all work completed to date, calculated pro-rata.</li>
                <li>The deposit is non-refundable if termination occurs after work has commenced.</li>
                <li>The Agency will provide all completed Deliverables to date upon receipt of outstanding payment.</li>
              </ul>
            </TermsSection>

            <TermsSection title="12. Governing Law">
              <p>
                These Terms are governed by and construed in accordance with the laws of England
                and Wales. Any disputes arising under or in connection with these Terms shall be
                subject to the exclusive jurisdiction of the courts of England and Wales.
              </p>
            </TermsSection>

            <TermsSection title="13. Changes to These Terms">
              <p>
                We reserve the right to update these Terms at any time. Updated Terms will be
                posted on this page with a revised &ldquo;last updated&rdquo; date. Continued use of our
                services after changes are published constitutes acceptance of the new Terms.
              </p>
            </TermsSection>

            <TermsSection title="14. Contact">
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
            </TermsSection>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

/* ─── Reusable section component ─────────────���──────────────── */
function TermsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-10">
      <h2
        className="text-xl font-bold mb-4 pb-2 border-b"
        style={{ color: "#0f172a", borderColor: "#e2e8f0" }}
      >
        {title}
      </h2>
      <div className="text-[#475569] text-sm leading-7 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mt-2 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2 [&_strong]:text-[#0f172a] [&_strong]:font-semibold [&_p]:mb-4 last:[&_p]:mb-0">
        {children}
      </div>
    </div>
  );
}
