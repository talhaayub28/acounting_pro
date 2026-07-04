"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";

export interface AppointmentModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AppointmentModal({ open, onClose }: AppointmentModalProps) {
  const [consultant, setConsultant] = useState("Nadia Patel");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (!open) return null;

  const consultants = ["Nadia Patel", "Liam O'Connor", "Sophie Tran"];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const details = `Booked with ${consultant} on ${date} at ${time} for ${name} <${email}>`;
    // simple confirmation for dummy flow
    window.alert(details);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 shadow-lg">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold">Schedule a consultation</h3>
          <button className="text-slate-500" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-slate-700">Consultant</label>
            <select className="mt-1 w-full rounded-2xl border px-3 py-2" value={consultant} onChange={(e) => setConsultant(e.target.value)}>
              {consultants.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700">Date</label>
              <input required className="mt-1 w-full rounded-2xl border px-3 py-2" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Time</label>
              <input required className="mt-1 w-full rounded-2xl border px-3 py-2" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Your name</label>
            <input required className="mt-1 w-full rounded-2xl border px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input required className="mt-1 w-full rounded-2xl border px-3 py-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" className="border bg-white/50 text-slate-700" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-cyan-400 text-slate-950">Confirm booking</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
