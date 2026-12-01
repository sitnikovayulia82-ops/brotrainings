import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Privacy Policy — Bro Trainings",
  description: "How Bro Trainings collects, uses and protects your personal information.",
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="January 1, 2025">
      <section>
        <p>
          BRO Inc., operating under the brand Bro Trainings (&quot;Bro Trainings&quot;, &quot;we&quot;, &quot;us&quot;), respects your privacy. This
          policy explains what information we collect when you use brotrainings.com and related pages (the
          &quot;Site&quot;), and how we use it.
        </p>
      </section>

      <section>
        <h2>1. Information we collect</h2>
        <ul>
          <li>
            <strong>Sign-up form:</strong> your name, email address, preferred sport, location and experience level.
          </li>
          <li>
            <strong>Coach application form:</strong> your full name, phone number, email address, sport specialty,
            years of experience and location.
          </li>
          <li>
            <strong>Usage data:</strong> anonymous, aggregated information about how the Site is used (for example,
            pages visited), collected through Vercel Analytics.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. How we use your information</h2>
        <ul>
          <li>to respond to your request and connect you with coaches or students;</li>
          <li>to review coach applications;</li>
          <li>to send you emails about Bro Trainings, which you can unsubscribe from at any time;</li>
          <li>to understand and improve the Site.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </section>

      <section>
        <h2>3. Service providers</h2>
        <p>
          We use trusted third parties to run the Site: Vercel (hosting and analytics) and Formspree (form
          submissions). They process data only on our behalf and under their own privacy and security terms.
        </p>
      </section>

      <section>
        <h2>4. Data retention</h2>
        <p>
          We keep your information only as long as needed for the purposes above, or as required by law. You can ask
          us to delete it at any time.
        </p>
      </section>

      <section>
        <h2>5. Your rights</h2>
        <p>
          Depending on where you live, you may have the right to access, correct, delete or restrict the use of your
          personal information, and to withdraw consent. To make a request, contact us at the email below.
        </p>
      </section>

      <section>
        <h2>6. Children</h2>
        <p>
          The Site is not intended for children under 16. Training sessions for minors must be arranged by a parent
          or guardian.
        </p>
      </section>

      <section>
        <h2>7. Changes</h2>
        <p>
          We may update this policy from time to time. The &quot;Last updated&quot; date above shows when it last
          changed.
        </p>
      </section>

      <section>
        <h2>8. Contact</h2>
        <p>
          Questions about this policy? Email us at{" "}
          <a href="mailto:welcome@brotrainings.com">welcome@brotrainings.com</a>.
        </p>
      </section>
    </LegalPage>
  )
}
