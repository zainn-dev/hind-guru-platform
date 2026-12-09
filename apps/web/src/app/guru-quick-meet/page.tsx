"use client";

import React, { useState } from "react";
import { Calendar, Clock, Video } from "lucide-react";
import { getSavedSession, webApi } from "../../lib/webClient";
import { useSiteContent } from "../../components/SiteContentProvider";

const TIME_SLOTS = ["10:30", "12:00", "15:00", "16:30", "18:00"];

export default function GuruQuickMeetPage() {
  const { faculty: FACULTY } = useSiteContent();
  const demoFaculty = FACULTY[1] ?? FACULTY[0];
  const [facultyId, setFacultyId] = useState(demoFaculty?.id ?? "");
  const [slotDate, setSlotDate] = useState("2026-12-12");
  const [slotTime, setSlotTime] = useState("16:30");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [bookings, setBookings] = useState([
    {
      id: "qm-demo-1",
      facultyId: demoFaculty?.id ?? "",
      facultyName: demoFaculty?.name ?? "Faculty",
      slotDate: "2026-12-06",
      slotTime: "16:00",
      topic: "Rotational inertia & rolling without slipping",
      status: "CONFIRMED",
      meetingRoomCode: "HGA-MEET-8841",
    },
  ]);

  async function handleBook(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const conflict = bookings.some(
      (b) => b.facultyId === facultyId && b.slotDate === slotDate && b.slotTime === slotTime && b.status !== "CANCELLED"
    );
    if (conflict) {
      setMessage("Double-booking prevented: That faculty slot is already reserved.");
      return;
    }

    const faculty = FACULTY.find((f) => f.id === facultyId)!;
    if (getSavedSession()) {
      try {
        const res = await webApi.quickMeet.book({
          facultyId,
          slotDate,
          slotTime,
          durationMinutes: 20,
          topic,
        });
        setBookings((prev) => [res.data, ...prev]);
        setTopic("");
        setMessage(`Confirmed! Meeting Room ${res.data.meetingRoomCode} reserved with ${faculty.name}.`);
        return;
      } catch (err) {
        setMessage(err instanceof Error ? err.message : "Booking error");
        return;
      }
    }

    const code = `HGA-MEET-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookings((prev) => [
      {
        id: `qm-${Date.now()}`,
        facultyId,
        facultyName: faculty.name,
        slotDate,
        slotTime,
        topic,
        status: "CONFIRMED",
        meetingRoomCode: code,
      },
      ...prev,
    ]);
    setTopic("");
    setMessage(`Slot Confirmed! Meeting Room ${code} with ${faculty.name}.`);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 glass-card rounded-3xl p-7 space-y-5">
        <span className="rounded-full bg-[#FFD447] px-3 py-1 text-xs font-extrabold text-[#1E7330]">
          1-ON-1 FACULTY DOUBT SESSION
        </span>
        <h1 className="text-3xl font-extrabold text-[#01202B]">Book Guru Quick Meet</h1>

        <form onSubmit={handleBook} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1E7330] mb-1">Select Faculty Mentor</label>
            <select
              value={facultyId}
              onChange={(e) => setFacultyId(e.target.value)}
              className="w-full rounded-xl border border-[#2E9E44]/20 bg-white px-4 py-2.5 text-sm font-semibold"
            >
              {FACULTY.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} ({f.subject})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1E7330] mb-1">Date</label>
              <input
                type="date"
                value={slotDate}
                onChange={(e) => setSlotDate(e.target.value)}
                className="w-full rounded-xl border border-[#2E9E44]/20 bg-white px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E7330] mb-1">20-Min Time Slot</label>
              <div className="flex flex-wrap gap-1.5">
                {TIME_SLOTS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSlotTime(t)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold ${
                      slotTime === t ? "bg-[#2E9E44] text-white" : "bg-white border border-[#2E9E44]/20"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1E7330] mb-1">Topic / Doubt Summary</label>
            <textarea
              required
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Need help with Electrochemistry Nernst equation numericals..."
              className="w-full rounded-xl border border-[#2E9E44]/20 bg-white px-4 py-2.5 text-sm"
            />
          </div>

          {message && (
            <div className="rounded-xl bg-[#ECF8EE] border border-[#2E9E44]/20 p-3 text-xs font-bold text-[#1E7330]">
              {message}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#2E9E44] py-3 text-sm font-extrabold text-white hover:bg-[#1E7330]"
          >
            Confirm 1-on-1 Slot
          </button>
        </form>
      </div>

      <div className="lg:col-span-6 space-y-4">
        <h2 className="text-xl font-extrabold text-[#01202B]">Your Scheduled Meetings</h2>
        {bookings.map((b) => (
          <div key={b.id} className="glass-card rounded-3xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-[#1E7330]">{b.facultyName}</span>
              <span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-[11px] font-bold">
                {b.status}
              </span>
            </div>
            <p className="text-sm text-slate-700">{b.topic}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> {b.slotDate}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {b.slotTime}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-xl bg-[#2E9E44] text-[#FFD447] px-3 py-1.5 font-bold">
                <Video className="h-3.5 w-3.5" /> {b.meetingRoomCode}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
