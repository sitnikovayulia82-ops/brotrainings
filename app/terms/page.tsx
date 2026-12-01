import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Terms of Service — Bro Trainings",
  description: "The terms that apply when you use Bro Trainings.",
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="January 1, 2025">
      <section>
        <p>
          These Terms of Service (&quot;Terms&quot;) apply to your use of the Bro Trainings website and services
          (the &quot;Service&quot;), operated by BRO Inc. under the brand Bro Trainings (&quot;Bro Trainings&quot;, &quot;we&quot;,
          &quot;us&quot;). By using the Service, you agree to these Terms.
        </p>
      </section>

      <section>
        <h2>1. The Service</h2>
        <p>
          Bro Trainings is a platform that helps people find and book sports training sessions with independent
          coaches. Coaches are not employees or agents of Bro Trainings, and each coach is solely responsible for the
          sessions they provide.
        </p>
      </section>

      <section>
        <h2>2. Your information</h2>
        <p>
          You agree to provide accurate information when you submit a form on the Site. We handle your information as
          described in our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </section>

      <section>
        <h2>3. Coaches</h2>
        <p>
          If you apply as a coach, you confirm that the information about your experience and qualifications is true,
          and that you hold any licences, certifications and insurance required for the sessions you offer. We may
          accept or decline any application at our discretion.
        </p>
      </section>

      <section>
        <h2>4. Safety and risk</h2>
        <p>
          Sports and physical activities carry a risk of injury. You take part in any training session at your own
          risk and should consult a doctor if you have any health concerns. Follow your coach&apos;s safety
          instructions and use appropriate equipment.
        </p>
      </section>

      <section>
        <h2>5. Bookings and payments</h2>
        <p>
          Prices, scheduling and cancellation terms for a session are agreed with the coach or shown at the time of
          booking.
        </p>
      </section>

      <section>
        <h2>6. Acceptable use</h2>
        <p>
          You agree not to misuse the Service, including by submitting false information, harassing coaches or other
          users, or attempting to interfere with the Site.
        </p>
      </section>

      <section>
        <h2>7. Limitation of liability</h2>
        <p>
          The Service is provided &quot;as is&quot;. To the fullest extent permitted by law, Bro Trainings is not
          liable for any indirect or consequential damages, or for any injury, loss or dispute arising from sessions
          provided by coaches.
        </p>
      </section>

      <section>
        <h2>8. Changes</h2>
        <p>
          We may update these Terms from time to time. Continuing to use the Service after changes are posted means
          you accept the updated Terms.
        </p>
      </section>

      <section>
        <h2>9. Contact</h2>
        <p>
          Questions about these Terms? Email us at{" "}
          <a href="mailto:welcome@brotrainings.com">welcome@brotrainings.com</a>.
        </p>
      </section>
    </LegalPage>
  )
}
