"use client";

import React, { useMemo, useState } from "react";
import { Download, MessageCircle, Phone, Trash2 } from "lucide-react";
import { LEAD_SOURCES, LEAD_SOURCE_LABEL, LEAD_STATUSES, LEAD_STATUS_LABEL, type Lead, type LeadSource, type LeadStatus } from "../../lib/schemas";
import { downloadCsv, fmtDateTime, useCollection } from "./api";
import { Btn, Empty, Loading, Notice, Panel, Table, inputCls } from "./ui";

export const STATUS_TONE: Record<LeadStatus, string> = {
  new: "bg-amber-50 text-amber-800 border-amber-200",
  called: "bg-sky-50 text-sky-800 border-sky-200",
  interested: "bg-violet-50 text-violet-800 border-violet-200",
  admitted: "bg-[#ECF8EE] text-[#1E7330] border-[#BFE5C8]",
  not_interested: "bg-slate-100 text-slate-600 border-slate-200",
};

const SOURCE_TONE: Record<LeadSource, string> = {
  contact: "bg-slate-100 text-slate-700",
  "study-material": "bg-sky-50 text-sky-800",
  enrollment: "bg-[#ECF8EE] text-[#1E7330]",
};
const sourceOf = (l: Lead): LeadSource => l.source ?? "contact";

const digits = (m: string) => m.replace(/\D/g, "").replace(/^(91)(?=\d{10}$)/, "");

export function LeadsTab() {
  const leads = useCollection<Lead>("leads");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | LeadStatus>("all");
  const [source, setSource] = useState<"all" | LeadSource>("all");
  const [err, setErr] = useState<string | null>(null);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return leads.items.filter(
      (l) =>
        (status === "all" || l.status === status) &&
        (source === "all" || sourceOf(l) === source) &&
        (!s || `${l.firstName} ${l.lastName} ${l.mobile} ${l.email} ${l.courseInterest ?? ""} ${l.message}`.toLowerCase().includes(s)),
    );
  }, [leads.items, q, status, source]);

  async function patch(id: string, body: Partial<Pick<Lead, "status" | "notes">>) {
    setErr(null);
    try {
      await leads.update(id, body);
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  return (
    <Panel
      title={`Leads (${leads.items.length})`}
      actions={
        <Btn
          variant="ghost"
          disabled={!list.length}
          onClick={() =>
            downloadCsv(
              `hind-guru-leads-${new Date().toISOString().slice(0, 10)}.csv`,
              ["Date", "Source", "Name", "Mobile", "Email", "Course", "Message", "Status", "Notes", "Page"],
              list.map((l) => [
                fmtDateTime(l.createdAt),
                LEAD_SOURCE_LABEL[sourceOf(l)],
                `${l.firstName} ${l.lastName}`,
                l.mobile,
                l.email,
                l.courseInterest,
                l.message,
                LEAD_STATUS_LABEL[l.status],
                l.notes,
                l.page,
              ]),
            )
          }
        >
          <Download className="h-4 w-4" /> Export CSV
        </Btn>
      }
    >
      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <input className={inputCls} placeholder="Search name, mobile, course…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className={`${inputCls} sm:w-52`} value={source} onChange={(e) => setSource(e.target.value as typeof source)}>
          <option value="all">All sources</option>
          {LEAD_SOURCES.map((s) => (
            <option key={s} value={s}>
              {LEAD_SOURCE_LABEL[s]} ({leads.items.filter((l) => sourceOf(l) === s).length})
            </option>
          ))}
        </select>
        <select className={`${inputCls} sm:w-52`} value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
          <option value="all">All statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {LEAD_STATUS_LABEL[s]} ({leads.items.filter((l) => l.status === s).length})
            </option>
          ))}
        </select>
      </div>
      {(err || leads.error) && <div className="mb-3"><Notice tone="error">{err || leads.error}</Notice></div>}

      {leads.loading ? (
        <Loading />
      ) : !list.length ? (
        <Empty>{leads.items.length ? "No leads match this filter." : "Enquiries from the website will appear here."}</Empty>
      ) : (
        <Table head={["Received", "Student", "Course & message", "Status", "Notes", ""]} minWidth={980}>
          {list.map((l) => (
            <tr key={l.id} className="border-b border-slate-100 align-top last:border-0">
              <td className="whitespace-nowrap py-3 pr-3 text-slate-600">{fmtDateTime(l.createdAt)}</td>
              <td className="py-3 pr-3">
                <div className="font-medium text-[#01202B]">
                  {l.firstName} {l.lastName}
                </div>
                <span className={`mt-1 inline-block rounded px-1.5 py-0.5 text-[11px] font-semibold ${SOURCE_TONE[sourceOf(l)]}`}>
                  {LEAD_SOURCE_LABEL[sourceOf(l)]}
                </span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <a href={`tel:${digits(l.mobile)}`} className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-0.5 text-[12px] text-[#1E7330] hover:bg-slate-50">
                    <Phone className="h-3 w-3" /> {l.mobile}
                  </a>
                  <a
                    href={`https://wa.me/91${digits(l.mobile)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-0.5 text-[12px] text-[#1E7330] hover:bg-slate-50"
                  >
                    <MessageCircle className="h-3 w-3" /> WhatsApp
                  </a>
                </div>
                {l.email && <div className="mt-1 truncate text-[12px] text-slate-500">{l.email}</div>}
              </td>
              <td className="max-w-[280px] py-3 pr-3">
                {l.courseInterest && <div className="font-medium text-[#01202B]">{l.courseInterest}</div>}
                <div className="max-h-40 overflow-y-auto whitespace-pre-wrap text-slate-600">{l.message}</div>
              </td>
              <td className="py-3 pr-3">
                <select
                  aria-label="Lead status"
                  value={l.status}
                  onChange={(e) => patch(l.id, { status: e.target.value as LeadStatus })}
                  className={`rounded-md border px-2 py-1 text-[12.5px] font-medium ${STATUS_TONE[l.status]}`}
                >
                  {LEAD_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {LEAD_STATUS_LABEL[s]}
                    </option>
                  ))}
                </select>
              </td>
              <td className="w-[220px] py-3 pr-3">
                <textarea
                  aria-label="Notes"
                  defaultValue={l.notes ?? ""}
                  rows={2}
                  placeholder="Add a note…"
                  onBlur={(e) => e.target.value !== (l.notes ?? "") && patch(l.id, { notes: e.target.value })}
                  className={`${inputCls} text-[12.5px]`}
                />
              </td>
              <td className="py-3">
                <button
                  type="button"
                  aria-label="Delete lead"
                  onClick={() => confirm(`Delete the enquiry from ${l.firstName}?`) && leads.remove(l.id).catch((e) => setErr(e.message))}
                  className="rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </Panel>
  );
}
