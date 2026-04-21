"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cars } from "@/lib/cars";

const steps = ["Choose Car", "Select Dates", "Your Details"];

export function BookingFlow({ preselectedCar }: { preselectedCar?: string }) {
  const initialCar = useMemo(() => cars.find((car) => car.id === preselectedCar)?.id ?? cars[0].id, [preselectedCar]);
  const [step, setStep] = useState(0);
  const [carId, setCarId] = useState(initialCar);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const selectedCar = cars.find((entry) => entry.id === carId) ?? cars[0];
  const progress = ((step + 1) / steps.length) * 100;

  const canContinue =
    (step === 0 && carId) ||
    (step === 1 && startDate.length > 0 && endDate.length > 0) ||
    (step === 2 && name.length > 1 && email.includes("@"));

  return (
    <div className="glass mx-auto max-w-3xl rounded-2xl p-6">
      <div className="mb-6">
        <div className="mb-2 flex justify-between text-xs text-slate-300">
          <span>{steps[step]}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 rounded-full bg-slate-800">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500" animate={{ width: `${progress}%` }} />
        </div>
      </div>

      {step === 0 && (
        <div className="space-y-3">
          {cars.map((car) => (
            <button
              key={car.id}
              onClick={() => setCarId(car.id)}
              className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                carId === car.id ? "border-cyan-300 bg-cyan-400/10" : "border-white/15 bg-slate-900/50"
              }`}
            >
              <p className="font-medium text-white">{car.name}</p>
              <p className="text-sm text-slate-300">${car.pricePerDay}/day</p>
            </button>
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="grid gap-3 md:grid-cols-2">
          <input
            type="date"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            className="rounded-xl border border-white/15 bg-slate-900/60 px-4 py-3 text-sm text-white"
          />
          <input
            type="date"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
            className="rounded-xl border border-white/15 bg-slate-900/60 px-4 py-3 text-sm text-white"
          />
        </div>
      )}

      {step === 2 && (
        <div className="space-y-3">
          <input value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-xl border border-white/15 bg-slate-900/60 px-4 py-3 text-sm text-white" placeholder="Full name" />
          <input value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-white/15 bg-slate-900/60 px-4 py-3 text-sm text-white" placeholder="Email address" type="email" />
          <div className="rounded-xl border border-white/15 bg-slate-900/60 p-4 text-sm text-slate-300">
            Booking preview: <span className="text-white">{selectedCar.name}</span> from {startDate || "start date"} to{" "}
            {endDate || "end date"}.
          </div>
        </div>
      )}

      <div className="mt-6 flex justify-between">
        <button onClick={() => setStep((current) => Math.max(0, current - 1))} className="rounded-full border border-white/20 px-5 py-2 text-sm text-white">
          Back
        </button>
        {step < steps.length - 1 ? (
          <button
            disabled={!canContinue}
            onClick={() => setStep((current) => Math.min(steps.length - 1, current + 1))}
            className="rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2 text-sm font-medium text-slate-950 disabled:opacity-40"
          >
            Continue
          </button>
        ) : (
          <button
            disabled={!canContinue}
            className="rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2 text-sm font-medium text-slate-950 disabled:opacity-40"
          >
            Confirm Rental
          </button>
        )}
      </div>
    </div>
  );
}
