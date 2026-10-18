import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal | WriteXrayReports",
  description:
    "Terms of Use, Refund Policy, Privacy Policy, Educational Disclaimer, Copyright Notice and Cookie Policy for WriteXrayReports.",
};

export default function LegalPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
      {/* Page header */}
      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">My Account</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Legal</h1>
        <p className="mt-4 text-sm leading-7 text-white/70">
          Important information about your use of WriteXrayReports.
        </p>
      </header>

      {/* Intro */}
      <section className="mt-10 rounded-2xl border border-white/10 bg-surface/80 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-400">Terms of Use</p>
        <p className="mt-2 text-lg font-bold text-white">Last updated: 17 September 2026</p>
        <p className="mt-4 text-sm leading-7 text-white/70">Welcome to WriteXrayReports.</p>
        <p className="mt-2 text-sm leading-7 text-white/70">
          This page contains the Terms of Use, Refund Policy, Privacy Policy, Educational Disclaimer,
          Copyright Notice and Cookie Policy that apply when you access or use WriteXrayReports.
        </p>
        <p className="mt-2 text-sm leading-7 text-white/70">
          By creating an account, purchasing access or using the platform, you agree to the applicable
          terms below.
        </p>
      </section>

      <div className="mt-8 space-y-10">
        {/* ─────────────────────── 1. TERMS OF USE ─────────────────────── */}
        <LegalSection number="1" title="Terms of Use">
          <Subsection id="1.1" title="About WriteXrayReports">
            <p>
              WriteXrayReports is an educational platform designed to help students develop
              radiographic interpretation, clinical reasoning and reporting skills through case-based
              practice, artificial intelligence-assisted coaching, assessment and feedback.
            </p>
            <p className="mt-3">WriteXrayReports is provided by:</p>
            <address className="mt-2 not-italic font-semibold text-white/85">
              WRITEXRAYREPORTS
              <br />
              ABN 31 535 508 174
              <br />
              Australia
              <br />
              <a
                href="mailto:help@writexrayreports.com"
                className="text-brand-300 hover:text-brand-400 transition-colors"
              >
                help@writexrayreports.com
              </a>
            </address>
          </Subsection>

          <Subsection id="1.2" title="Educational Use">
            <p>
              WriteXrayReports is intended for{" "}
              <strong className="text-white">education, study and examination preparation</strong>.
            </p>
            <p className="mt-3">
              The platform is not intended to provide patient-specific medical advice, diagnosis or
              treatment and must not be used as a substitute for qualified professional judgement,
              university instruction, clinical supervision or applicable professional guidelines.
            </p>
            <p className="mt-3">
              Cases provided within the platform are intended for educational purposes.
            </p>
          </Subsection>

          <Subsection id="1.3" title="Account Eligibility">
            <p>
              You must provide accurate information when creating an account and keep your login
              credentials secure. You are responsible for activity occurring through your account.
            </p>
            <p className="mt-3">
              Accounts are for the registered user&apos;s personal educational use and must not be shared,
              sold or made available to another person except through an authorised WriteXrayReports
              feature such as an eligible Pay It Forward transfer.
            </p>
          </Subsection>

          <Subsection id="1.4" title="Free Access">
            <p>
              Eligible new users receive access to{" "}
              <strong className="text-white">two free reporting cases</strong>. No credit card is
              required.
            </p>
            <p className="mt-3">
              Free cases are intended to allow students to experience the WriteXrayReports reporting
              and feedback process before purchasing paid access.
            </p>
          </Subsection>

          <Subsection id="1.5" title="Paid Access">
            <p>Current paid products may include:</p>
            <ul className="mt-3 space-y-2 text-white/70">
              <BulletItem>
                <strong className="text-white/90">Semester Pass</strong> — AUD $99 / 120 days
                (Includes 3 Examiner Attempts)
              </BulletItem>
              <BulletItem>
                <strong className="text-white/90">Professional Annual</strong> — AUD $149 / year
                (Includes 5 Examiner Attempts)
              </BulletItem>
              <BulletItem>
                <strong className="text-white/90">Examiner Attempt Top-Ups</strong>
                <ul className="mt-1 ml-4 space-y-1">
                  <li>1 Attempt — AUD $29</li>
                  <li>3 Attempts — AUD $79</li>
                  <li>5 Attempts — AUD $119</li>
                </ul>
              </BulletItem>
              <BulletItem>
                <strong className="text-white/90">Exam Elite™</strong> — AUD $499 one-time
                (Includes 50 non-expiring Examiner Attempts)
              </BulletItem>
            </ul>
            <p className="mt-3">
              Current pricing and inclusions displayed at checkout apply at the time of purchase.
            </p>
          </Subsection>

          <Subsection id="1.6" title="Examiner Attempts">
            <p>
              An Examiner Attempt provides access to an examination-style reporting experience. An
              attempt is consumed when the student begins the applicable examination.
            </p>
            <p className="mt-3">
              The platform will display the student&apos;s remaining Examiner Attempt balance and notify
              the student before an attempt is used.
            </p>
            <p className="mt-3">
              Purchased, eligible referral and Exam Elite™ Examiner Attempts do not expire unless
              otherwise clearly disclosed before they are issued.
            </p>
            <p className="mt-3">
              Used attempts cannot be restored merely because a student is dissatisfied with their
              performance. This does not affect any rights or remedies available under applicable law.
            </p>
          </Subsection>

          <Subsection id="1.7" title="Exam Elite™">
            <p>
              Exam Elite™ is a one-time purchase containing 50 non-expiring Examiner Attempts.
              &quot;Non-expiring&quot; means unused eligible attempts remain available until they are used or
              transferred through an authorised Pay It Forward feature.
            </p>
            <p className="mt-3">
              It does not mean unlimited examinations or unlimited lifetime AI usage.
            </p>
          </Subsection>

          <Subsection id="1.8" title="Study Buddy Referrals">
            <p>Where the Study Buddy programme is available, an eligible referral may provide:</p>
            <ul className="mt-3 space-y-2">
              <BulletItem>Referring student: 3 bonus Examiner Attempts</BulletItem>
              <BulletItem>New student: 2 bonus Examiner Attempts</BulletItem>
            </ul>
            <p className="mt-3">
              Rewards are issued after the referred new student completes an eligible paid Semester
              Pass or Professional Annual purchase and any other stated eligibility requirements are
              satisfied.
            </p>
            <p className="mt-3">
              Self-referrals, duplicate accounts, fraudulent referrals or manipulation of the referral
              programme are not permitted. WriteXrayReports may withhold or reverse rewards reasonably
              determined to have resulted from misuse or error.
            </p>
          </Subsection>

          <Subsection id="1.9" title="Pay It Forward">
            <p>
              Eligible unused Exam Elite™ Examiner Attempts may be transferred to another eligible
              WriteXrayReports user through the authorised Pay It Forward feature. Only eligible
              unused attempts may be transferred.
            </p>
            <p className="mt-3">
              Personal reports, scores, account information, progress data and educational history are
              not transferred. A completed transfer may be irreversible, subject to applicable law and
              any transfer rules displayed at the time.
            </p>
          </Subsection>

          <Subsection id="1.10" title="Artificial Intelligence">
            <p>
              WriteXrayReports uses artificial intelligence to provide educational coaching,
              assessment and feedback. AI-generated content may occasionally contain errors,
              omissions or unexpected outputs.
            </p>
            <p className="mt-3">
              Students should critically evaluate feedback and use WriteXrayReports as an educational
              aid rather than treating AI-generated output as authoritative clinical advice.
            </p>
          </Subsection>

          <Subsection id="1.11" title="Acceptable Use">
            <p>You must not:</p>
            <ul className="mt-3 space-y-2">
              <BulletItem>Share or resell your account</BulletItem>
              <BulletItem>Attempt to bypass subscription or Examiner Attempt controls</BulletItem>
              <BulletItem>Scrape or systematically download platform content</BulletItem>
              <BulletItem>Copy or redistribute case libraries or educational resources</BulletItem>
              <BulletItem>Reverse engineer or interfere with the platform</BulletItem>
              <BulletItem>Upload malicious code</BulletItem>
              <BulletItem>Use the platform unlawfully</BulletItem>
              <BulletItem>
                Misrepresent WriteXrayReports educational output as professional patient-specific
                advice
              </BulletItem>
              <BulletItem>
                Use WriteXrayReports to cheat in an assessment where external assistance is
                prohibited
              </BulletItem>
            </ul>
            <p className="mt-3">
              We may suspend or restrict access where reasonably necessary to protect users, the
              platform, our intellectual property or the integrity of the service.
            </p>
          </Subsection>

          <Subsection id="1.12" title="Availability and Changes">
            <p>
              We aim to provide reliable access but cannot guarantee that the platform will always
              operate without interruption, error or maintenance downtime. We may improve, update or
              modify platform functionality, educational content and case libraries over time.
            </p>
            <p className="mt-3">
              Material changes affecting a paid user&apos;s existing rights will be handled in accordance
              with applicable law.
            </p>
          </Subsection>

          <Subsection id="1.13" title="Consumer Rights">
            <p>
              Nothing in these Terms excludes, restricts or modifies any consumer guarantee, right or
              remedy that cannot lawfully be excluded under the Australian Consumer Law or other
              applicable legislation.
            </p>
          </Subsection>

          <Subsection id="1.14" title="Changes to These Terms">
            <p>
              We may update these Terms from time to time. The current version and its effective date
              will be published on this page. Where a change materially affects existing users, we
              will take reasonable steps to provide appropriate notice.
            </p>
          </Subsection>
        </LegalSection>

        {/* ─────────────────────── 2. REFUND POLICY ─────────────────────── */}
        <LegalSection number="2" title="Refund Policy">
          <Subsection id="2.1" title="Australian Consumer Law">
            <p>
              Our services come with rights and consumer guarantees that cannot be excluded under
              Australian Consumer Law. Nothing in this Refund Policy limits those rights.
            </p>
          </Subsection>

          <Subsection id="2.2" title="Change of Mind">
            <p>
              Because WriteXrayReports provides immediate access to digital educational services, we
              generally do not provide refunds solely because a user:
            </p>
            <ul className="mt-3 space-y-2">
              <BulletItem>Changes their mind</BulletItem>
              <BulletItem>No longer requires the service</BulletItem>
              <BulletItem>Does not use their purchased access</BulletItem>
              <BulletItem>Does not complete their studies or examination preparation</BulletItem>
              <BulletItem>Is dissatisfied with their own examination result or score</BulletItem>
            </ul>
            <p className="mt-3">This does not affect rights available under Australian Consumer Law.</p>
          </Subsection>

          <Subsection id="2.3" title="Technical Problems">
            <p>
              If a technical fault attributable to WriteXrayReports prevents you from accessing a
              paid service or causes an Examiner Attempt to be incorrectly consumed, please contact:{" "}
              <a
                href="mailto:help@writexrayreports.com"
                className="text-brand-300 hover:text-brand-400 transition-colors"
              >
                help@writexrayreports.com
              </a>
            </p>
            <p className="mt-3">
              We will investigate the issue and, where appropriate, may restore the affected attempt,
              rectify access or provide another appropriate remedy.
            </p>
          </Subsection>

          <Subsection id="2.4" title="Examiner Attempts">
            <p>
              An Examiner Attempt that has been legitimately commenced is normally considered used.
              If an attempt is consumed because of a verified platform error before the examination
              can reasonably be completed, WriteXrayReports may restore the attempt.
            </p>
          </Subsection>

          <Subsection id="2.5" title="Requesting Assistance">
            <p>
              Please contact{" "}
              <a
                href="mailto:help@writexrayreports.com"
                className="text-brand-300 hover:text-brand-400 transition-colors"
              >
                help@writexrayreports.com
              </a>{" "}
              and include your account email, purchase details and a description of the issue.
            </p>
            <p className="mt-3">
              Nothing in this policy excludes any remedy to which you are legally entitled.
            </p>
          </Subsection>
        </LegalSection>

        {/* ─────────────────────── 3. PRIVACY POLICY ─────────────────────── */}
        <LegalSection number="3" title="Privacy Policy">
          <Subsection id="3.1" title="Our Approach">
            <p>
              WriteXrayReports respects your privacy and aims to collect and use personal information
              responsibly, transparently and only where reasonably required to operate and improve the
              platform.
            </p>
          </Subsection>

          <Subsection id="3.2" title="Information We May Collect">
            <p>
              Depending on how you use WriteXrayReports, we may collect:
            </p>
            <ul className="mt-3 space-y-2">
              {[
                "Name",
                "Email address",
                "Account details",
                "Course or student information you choose to provide",
                "Subscription and transaction information",
                "Referral information",
                "Reports you write within the platform",
                "Assessment results and scores",
                "Learning progress and performance data",
                "Examiner and Exam Elite™ history",
                "Voice recordings and/or transcripts where voice features are used",
                "Support communications",
                "Device, browser and technical information",
                "Website usage and analytics information",
                "Cookie and similar technology data",
              ].map((item) => (
                <BulletItem key={item}>{item}</BulletItem>
              ))}
            </ul>
            <p className="mt-3">
              We do not require students to provide real patient-identifying information.
            </p>
          </Subsection>

          <Subsection id="3.3" title="How We Use Information">
            <p>We may use information to:</p>
            <ul className="mt-3 space-y-2">
              {[
                "Create and manage accounts",
                "Provide WriteXrayReports services",
                "Process subscriptions and purchases",
                "Deliver AI coaching and assessment",
                "Generate personalised educational feedback",
                "Track student progress",
                "Generate Exam Readiness information",
                "Operate Study Buddy referrals and Pay It Forward",
                "Provide customer support",
                "Protect platform security",
                "Diagnose technical problems",
                "Improve educational content and functionality",
                "Communicate important service information",
                "Send marketing communications where permitted and subject to applicable opt-out rights",
              ].map((item) => (
                <BulletItem key={item}>{item}</BulletItem>
              ))}
            </ul>
          </Subsection>

          <Subsection id="3.4" title="AI Processing">
            <p>
              Information submitted through reporting, assessment or voice features may be processed
              by AI systems and service providers used to deliver WriteXrayReports functionality.
            </p>
            <p className="mt-3">
              Students must not enter personally identifiable patient information into
              WriteXrayReports. Where possible, educational cases should use de-identified or
              fictionalised patient information.
            </p>
          </Subsection>

          <Subsection id="3.5" title="Payments">
            <p>
              Payment information may be processed by third-party payment providers.
              WriteXrayReports does not intend to store complete payment card details where payment
              processing is securely handled by an external payment provider.
            </p>
          </Subsection>

          <Subsection id="3.6" title="Third-Party Service Providers">
            <p>We may use trusted service providers for functions including:</p>
            <ul className="mt-3 space-y-2">
              {[
                "Hosting",
                "Authentication",
                "Payments",
                "Artificial intelligence",
                "Email delivery",
                "Analytics",
                "Voice transcription",
                "Customer support",
              ].map((item) => (
                <BulletItem key={item}>{item}</BulletItem>
              ))}
            </ul>
            <p className="mt-3">
              These providers may process information on our behalf as necessary to provide their
              services. Some providers may store or process information outside Australia.
            </p>
          </Subsection>

          <Subsection id="3.7" title="Marketing and Analytics">
            <p>
              WriteXrayReports may use analytics and marketing technologies to understand website
              usage, measure communications and improve the platform. Where tracking technologies
              collect or disclose personal information, we aim to provide appropriate transparency and
              controls in accordance with applicable privacy requirements.
            </p>
          </Subsection>

          <Subsection id="3.8" title="Data Security">
            <p>
              We take reasonable steps to protect information against misuse, interference, loss and
              unauthorised access, modification or disclosure. No online service can guarantee
              absolute security.
            </p>
          </Subsection>

          <Subsection id="3.9" title="Access and Correction">
            <p>
              You may contact us to request access to or correction of personal information we hold
              about you, subject to applicable law:{" "}
              <a
                href="mailto:help@writexrayreports.com"
                className="text-brand-300 hover:text-brand-400 transition-colors"
              >
                help@writexrayreports.com
              </a>
            </p>
          </Subsection>

          <Subsection id="3.10" title="Account and Data Requests">
            <p>
              Users may contact us regarding account or privacy-related data requests. Some
              information may need to be retained where reasonably necessary for legal, security,
              accounting, dispute-resolution or legitimate operational purposes.
            </p>
          </Subsection>

          <Subsection id="3.11" title="Privacy Enquiries">
            <p>
              Questions or concerns about privacy can be sent to{" "}
              <a
                href="mailto:help@writexrayreports.com"
                className="text-brand-300 hover:text-brand-400 transition-colors"
              >
                help@writexrayreports.com
              </a>
              . We will review privacy enquiries and complaints and respond within a reasonable
              period.
            </p>
          </Subsection>
        </LegalSection>

        {/* ─────────────────────── 4. EDUCATIONAL DISCLAIMER ─────────────────────── */}
        <LegalSection number="4" title="Educational Disclaimer">
          <Subsection id="" title="Educational Use Only">
            <p>
              WriteXrayReports is an educational and examination-preparation platform. It is not a
              medical device, diagnostic service, clinical reporting service or substitute for
              professional healthcare judgement.
            </p>
          </Subsection>

          <Subsection id="" title="Not for Patient Care">
            <p>WriteXrayReports must not be used to:</p>
            <ul className="mt-3 space-y-2">
              {[
                "Diagnose a real patient",
                "Provide patient-specific medical advice",
                "Replace formal radiological interpretation",
                "Make treatment decisions",
                "Replace clinical supervision",
                "Replace university or professional training",
                "Determine whether urgent medical care is required",
              ].map((item) => (
                <BulletItem key={item}>{item}</BulletItem>
              ))}
            </ul>
            <p className="mt-3">
              If you are involved in real patient care, follow the policies, supervision requirements
              and professional standards applicable to your role and jurisdiction.
            </p>
          </Subsection>

          <Subsection id="" title="Educational Cases">
            <p>
              Cases, images, histories and examination scenarios provided through WriteXrayReports
              are supplied for educational purposes. Clinical information may be de-identified,
              adapted or constructed for teaching purposes.
            </p>
          </Subsection>

          <Subsection id="" title="AI Limitations">
            <p>
              AI coaching, assessment and feedback may occasionally be incomplete or incorrect.
              Scores and Exam Readiness information are educational indicators only. They do not
              guarantee:
            </p>
            <ul className="mt-3 space-y-2">
              {[
                "A particular university grade",
                "Passing an examination",
                "Successful placement performance",
                "Professional registration",
                "Employment",
                "Clinical competency",
              ].map((item) => (
                <BulletItem key={item}>{item}</BulletItem>
              ))}
            </ul>
            <p className="mt-3">
              Students remain responsible for their own learning, judgement and compliance with
              university and professional requirements.
            </p>
          </Subsection>

          <Subsection id="" title="Academic Integrity">
            <p>
              WriteXrayReports is designed to help students learn. Students are responsible for
              complying with their university or institution&apos;s academic integrity rules. Do not use
              WriteXrayReports during an examination, assignment or assessment where external
              assistance is prohibited.
            </p>
          </Subsection>
        </LegalSection>

        {/* ─────────────────────── 5. COPYRIGHT & IP ─────────────────────── */}
        <LegalSection number="5" title="Copyright &amp; Intellectual Property">
          <Subsection id="" title="Copyright Notice">
            <p className="font-semibold text-white/90">
              © 2026 WRITEXRAYREPORTS. All rights reserved.
            </p>
            <p className="mt-3">
              Unless otherwise stated, the WriteXrayReports website and platform, including its
              original:
            </p>
            <ul className="mt-3 space-y-2">
              {[
                "Written educational content",
                "Reporting frameworks and presentation",
                "Case materials",
                "Gold Standard reports",
                "Rubrics",
                "Knowledge Base content",
                "Reporting Toolkit resources",
                "Glossary content",
                "Graphics and interface content",
                "Branding",
                "Logos",
                "Examination materials",
                "AI teaching structures",
              ].map((item) => (
                <BulletItem key={item}>{item}</BulletItem>
              ))}
            </ul>
            <p className="mt-3">
              are owned by or licensed to WRITEXRAYREPORTS and are protected by applicable
              intellectual property laws.
            </p>
          </Subsection>

          <Subsection id="" title="Personal Educational Use">
            <p>
              Your subscription gives you a limited right to access WriteXrayReports content for
              your own personal educational use. It does not transfer ownership of the content to
              you. Unless expressly permitted, you may not:
            </p>
            <ul className="mt-3 space-y-2">
              {[
                "Reproduce substantial platform content",
                "Redistribute cases or educational resources",
                "Sell or sublicense materials",
                "Upload paid materials to file-sharing services",
                "Publish Gold Standard reports or examination questions",
                "Create competing educational products using WriteXrayReports content",
                "Systematically scrape, extract or reproduce the database",
              ].map((item) => (
                <BulletItem key={item}>{item}</BulletItem>
              ))}
            </ul>
          </Subsection>

          <Subsection id="" title="Student Work">
            <p>
              You retain ownership of original reports and responses that you create. By submitting
              content to the platform, you permit WriteXrayReports to process that content as
              reasonably necessary to provide assessment, feedback, progress tracking and related
              platform functionality.
            </p>
          </Subsection>

          <Subsection id="" title="Third-Party Material">
            <p>
              Some radiographic images or other materials may be used under licence, permission or
              another lawful basis. Copyright in third-party material remains with its respective
              owner.
            </p>
          </Subsection>

          <Subsection id="" title="Reporting Copyright Concerns">
            <p>
              If you believe material on WriteXrayReports infringes your intellectual property
              rights, contact{" "}
              <a
                href="mailto:help@writexrayreports.com"
                className="text-brand-300 hover:text-brand-400 transition-colors"
              >
                help@writexrayreports.com
              </a>{" "}
              and please identify the material and explain the basis of your concern.
            </p>
          </Subsection>
        </LegalSection>

        {/* ─────────────────────── 6. COOKIE POLICY ─────────────────────── */}
        <LegalSection number="6" title="Cookie Policy">
          <Subsection id="" title="What Are Cookies?">
            <p>
              Cookies are small files or pieces of information used by websites to remember
              information about a browser or user session. WriteXrayReports may also use similar
              technologies for security, analytics and platform functionality.
            </p>
          </Subsection>

          <Subsection id="" title="How We Use Cookies">
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-white/90">Essential Cookies</p>
                <p className="mt-1">Required for functions such as:</p>
                <ul className="mt-2 space-y-1">
                  {["Login", "Authentication", "Account security", "Session management", "Checkout", "Remembering essential platform settings"].map((item) => (
                    <BulletItem key={item}>{item}</BulletItem>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-white/90">Preference Cookies</p>
                <p className="mt-1">Used to remember choices that improve your experience.</p>
              </div>
              <div>
                <p className="font-semibold text-white/90">Analytics Cookies</p>
                <p className="mt-1">
                  Used to understand how visitors and students use the website so we can improve the
                  platform.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white/90">Marketing Cookies and Similar Technologies</p>
                <p className="mt-1">
                  Where implemented, these may help measure advertising performance or provide more
                  relevant communications.
                </p>
              </div>
            </div>
          </Subsection>

          <Subsection id="" title="Tracking Technologies">
            <p>
              WriteXrayReports may use technologies such as analytics tags or tracking pixels. Where
              these technologies collect personal information, their use will be disclosed and managed
              in accordance with applicable privacy requirements.
            </p>
          </Subsection>

          <Subsection id="" title="Your Choices">
            <p>
              Where available, you can manage non-essential cookie preferences through the website&apos;s
              cookie controls. You can also control or delete cookies through your browser settings.
              Disabling essential cookies may prevent some platform functionality from working
              correctly.
            </p>
          </Subsection>

          <Subsection id="" title="Changes to This Policy">
            <p>
              We may update our use of cookies and tracking technologies as the platform evolves. The
              current version of this Cookie Policy will be available on this page.
            </p>
          </Subsection>
        </LegalSection>

        {/* ─────────────────────── Contact ─────────────────────── */}
        <section className="rounded-2xl border border-brand-400/20 bg-brand-400/5 p-6 sm:p-8">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-400">Contact</h2>
          <address className="mt-4 not-italic text-sm text-white/70 space-y-1">
            <p className="font-semibold text-white/90">WRITEXRAYREPORTS</p>
            <p>ABN 31 535 508 174</p>
            <p>Australia</p>
            <a
              href="mailto:help@writexrayreports.com"
              className="text-brand-300 hover:text-brand-400 transition-colors"
            >
              help@writexrayreports.com
            </a>
          </address>
          <p className="mt-4 text-xs text-white/40">
            Effective: 17 September 2026 &nbsp;·&nbsp; Last Updated: 17 September 2026
          </p>
        </section>
      </div>
    </main>
  );
}

/* ─── Internal layout helpers ─── */

function LegalSection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-400/10 text-xs font-extrabold text-brand-400 border border-brand-400/20">
          {number}
        </span>
        <h2 className="text-lg font-extrabold tracking-tight text-white">{title}</h2>
      </div>
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}

function Subsection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-surface/60 p-5 sm:p-6">
      <h3 className="flex items-center gap-2 text-sm font-bold text-white">
        {id && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-md bg-white/[0.06] px-1.5 text-[10px] font-extrabold text-brand-300">
            {id}
          </span>
        )}
        {title}
      </h3>
      <div className="mt-3 text-sm leading-7 text-white/65">{children}</div>
    </div>
  );
}

function BulletItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
      <span>{children}</span>
    </li>
  );
}
