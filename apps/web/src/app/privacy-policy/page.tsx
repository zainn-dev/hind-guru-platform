import React from "react";
import type { Metadata } from "next";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { LegalPage } from "../../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Hind Guru Academy collects, uses and protects student and parent information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      crumb="Privacy Policy"
      title="Privacy Policy"
      description="We respect the privacy of every student and parent. This policy explains what we collect and how we protect it."
      updated="2026"
      sections={[
        {
          heading: "Information we collect",
          body: (
            <p>
              When you submit an enquiry, register or enroll, we collect details such as name, email address, mobile number,
              class, course of interest and academic records needed for admission and scholarship evaluation.
            </p>
          ),
        },
        {
          heading: "How we use your information",
          body: (
            <p>
              Your information is used to respond to enquiries, process admissions and HGST scholarships, share batch schedules,
              test results and academic updates, and to improve our classes and learning tools.
            </p>
          ),
        },
        {
          heading: "Privacy in Guru Connect & Quick Meet",
          body: (
            <p>
              Personal phone numbers and email addresses are never exposed publicly. Student–faculty communication in Guru Connect
              and Guru Quick Meet happens inside the platform.
            </p>
          ),
        },
        {
          heading: "Data security",
          body: (
            <p>
              Passwords are stored in hashed form, sessions are token-based, and access to student records is limited to
              authorised academy staff.
            </p>
          ),
        },
        {
          heading: "Sharing of information",
          body: <p>We do not sell or rent personal information. Data is shared only where required by law or to deliver our services.</p>,
        },
        {
          heading: "Contact us",
          body: (
            <p>
              For any privacy question or request to update your information, write to{" "}
              <a href={`mailto:${HIND_GURU_SITE_DATA.contact.email}`} className="font-semibold text-[#1E7330] hover:underline">
                {HIND_GURU_SITE_DATA.contact.email}
              </a>{" "}
              or call +91-9206961786.
            </p>
          ),
        },
      ]}
    />
  );
}
