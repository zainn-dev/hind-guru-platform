import React from "react";
import type { Metadata } from "next";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { LegalPage } from "../../components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing admissions, enrollment and use of The Hind Guru Academy platform.",
};

export default function TermsPage() {
  return (
    <LegalPage
      crumb="Terms & Conditions"
      title="Terms & Conditions"
      description="Please read these terms carefully before enrolling in a program or using our online platform."
      updated="2026"
      sections={[
        {
          heading: "Enrollment & access",
          body: (
            <p>
              Access to paid batches, study materials and full-length test series requires verified enrollment. Login credentials
              are personal and must not be shared.
            </p>
          ),
        },
        {
          heading: "Fees & scholarships",
          body: (
            <p>
              Fees, batch schedules and HGST scholarship amounts are confirmed by our official admission counsellors at the time of
              admission. Scholarships are merit-based and subject to the academy&apos;s scholarship rules.
            </p>
          ),
        },
        {
          heading: "Conduct & discipline",
          body: (
            <p>
              Students are expected to maintain discipline, attendance and respectful behaviour on campus and on the online
              platform, including Guru Connect and live classes.
            </p>
          ),
        },
        {
          heading: "Intellectual property",
          body: (
            <p>
              Lectures, notes, test papers and other study materials are the property of The Hind Guru Academy and are for personal
              learning only. Recording, copying or redistributing them is not permitted.
            </p>
          ),
        },
        {
          heading: "Changes to these terms",
          body: <p>The academy may update these terms from time to time. Continued use of the platform means you accept the updated terms.</p>,
        },
        {
          heading: "Contact",
          body: (
            <p>
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${HIND_GURU_SITE_DATA.contact.email}`} className="font-semibold text-[#1E7330] hover:underline">
                {HIND_GURU_SITE_DATA.contact.email}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
