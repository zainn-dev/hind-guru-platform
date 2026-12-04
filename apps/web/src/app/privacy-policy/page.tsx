import React from "react";

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="glass-card rounded-3xl p-8 space-y-4 text-sm text-slate-700 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-[#101828]">Privacy Policy</h1>
        <p>
          The Hind Guru Academy respects student and parent privacy. Personal phone numbers and email addresses are never exposed publicly in Guru Connect or Quick Meet modules.
        </p>
        <p>
          Authentication uses hashed passwords and token-based sessions. In demo mode, sample records are isolated locally; production deployments require configuring encrypted PostgreSQL storage and HTTPS.
        </p>
      </div>
    </div>
  );
}
