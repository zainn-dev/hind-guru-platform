"use client";

import React, { useMemo, useState } from "react";
import { Download, Trash2 } from "lucide-react";
import { HGST_STATUSES, type HgstRegistration, type HgstStatus } from "../../lib/schemas";
import { downloadCsv, fmtDateTime, useCollection } from "./api";
import { Btn, Empty, Loading, Notice, Panel, Table, inputCls } from "./ui";

const LABEL: Record<HgstStatus, string> = {
  registered: "Registered",
  appeared: "Appeared",
  absent: "Absent",
  result_declared: "Result declared",
};

export function HgstTab() {
  const regs = useCollection<HgstRegistration>("hgst");
  const [q, setQ] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return regs.items.filter((r) => !s || `${r.regNo} ${r.name} ${r.parentName} ${r.mobile} ${r.stream} ${r.classLevel}`.toLowerCase().includes(s));
  }, [regs.items, q]);

  async function patch(id: string, body: Partial<HgstRegistration>) {
    setErr(null);
    try {
      await regs.update(id, body);
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  return (
    <Panel
      title={`HGST registrations (${regs.items.length})`}
      actions={
        <Btn
          variant="ghost"
          disabled={!list.length}
          onClick={() =>
            downloadCsv(
              `hgst-registrations-${new Date().toISOString().slice(0, 10)}.csv`,
              ["Reg. no", "Registered", "Student", "Parent", "Mobile", "Email", "Class", "Course", "Campus", "School", "Status", "Score", "Scholarship", "Notes"],
              list.map((r) => [r.regNo, fmtDateTime(r.createdAt), r.name, r.parentName, r.mobile, r.email, r.classLevel, r.stream, r.campus, r.school, LABEL[r.status], r.score, r.scholarship, r.notes]),
            )
          }
        >
          <Download className="h-4 w-4" /> Export CSV
        </Btn>
      }
    >
      <p className="mb-3 text-[13px] text-slate-600">
        When you set the status to <b>Result declared</b>, the student sees the score and scholarship on their admit-card page.
      </p>
      <input className={`${inputCls} mb-4`} placeholder="Search reg. no, name, mobile…" value={q} onChange={(e) => setQ(e.target.value)} />
      {(err || regs.error) && <div className="mb-3"><Notice tone="error">{err || regs.error}</Notice></div>}

      {regs.loading ? (
        <Loading />
      ) : !list.length ? (
        <Empty>{regs.items.length ? "No registrations match." : "Online HGST registrations will appear here."}</Empty>
      ) : (
        <Table head={["Reg. no", "Student", "Class & course", "Status", "Score", "Scholarship", ""]} minWidth={960}>
          {list.map((r) => (
            <tr key={r.id} className="border-b border-slate-100 align-top last:border-0">
              <td className="whitespace-nowrap py-3 pr-3">
                <div className="font-medium text-[#01202B]">{r.regNo}</div>
                <div className="text-[12px] text-slate-500">{fmtDateTime(r.createdAt)}</div>
              </td>
              <td className="py-3 pr-3">
                <div className="font-medium text-[#01202B]">{r.name}</div>
                <div className="text-[12px] text-slate-500">
                  Parent: {r.parentName} · <a className="text-[#1E7330]" href={`tel:${r.mobile}`}>{r.mobile}</a>
                </div>
              </td>
              <td className="py-3 pr-3 text-slate-600">
                {r.classLevel} · {r.stream}
                <div className="text-[12px] text-slate-500">{r.campus}{r.school ? ` · ${r.school}` : ""}</div>
              </td>
              <td className="py-3 pr-3">
                <select aria-label="Status" value={r.status} onChange={(e) => patch(r.id, { status: e.target.value as HgstStatus })} className={`${inputCls} !w-auto !py-1 text-[12.5px]`}>
                  {HGST_STATUSES.map((s) => (
                    <option key={s} value={s}>{LABEL[s]}</option>
                  ))}
                </select>
              </td>
              <td className="w-28 py-3 pr-3">
                <input aria-label="Score" defaultValue={r.score ?? ""} placeholder="e.g. 168/200" onBlur={(e) => e.target.value !== (r.score ?? "") && patch(r.id, { score: e.target.value })} className={`${inputCls} !py-1 text-[12.5px]`} />
              </td>
              <td className="w-28 py-3 pr-3">
                <input aria-label="Scholarship" defaultValue={r.scholarship ?? ""} placeholder="e.g. 75%" onBlur={(e) => e.target.value !== (r.scholarship ?? "") && patch(r.id, { scholarship: e.target.value })} className={`${inputCls} !py-1 text-[12.5px]`} />
              </td>
              <td className="py-3">
                <button
                  type="button"
                  aria-label="Delete registration"
                  onClick={() => confirm(`Delete registration ${r.regNo}?`) && regs.remove(r.id).catch((e) => setErr(e.message))}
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
