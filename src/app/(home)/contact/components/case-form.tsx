"use client";

import { CONTACT_SECTION } from "@/constants";

import { useState } from "react";

export default function CaseForm() {
  const [caseDescription, setCaseDescription] = useState("");

  return (
    <div className="lg:w-1/2">
      <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-xl sm:rounded-[2rem] sm:p-8 md:p-10">
        <form className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                {CONTACT_SECTION.formLabels.fullName}
              </label>
              <input
                type="text"
                className="w-full rounded-lg border-none bg-slate-800 p-3 text-sm text-white transition-shadow outline-none focus:ring-2 focus:ring-amber-600 sm:rounded-xl sm:p-4 sm:text-base"
                placeholder={CONTACT_SECTION.formPlaceholders.fullName}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                {CONTACT_SECTION.formLabels.email}
              </label>
              <input
                type="email"
                className="w-full rounded-lg border-none bg-slate-800 p-3 text-sm text-white transition-shadow outline-none focus:ring-2 focus:ring-amber-600 sm:rounded-xl sm:p-4 sm:text-base"
                placeholder={CONTACT_SECTION.formPlaceholders.email}
              />
            </div>
          </div>

          <div className="relative space-y-2">
            <div className="flex items-end justify-between">
              <label className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                {CONTACT_SECTION.formLabels.caseSummary}
              </label>
            </div>
            <textarea
              rows={4}
              value={caseDescription}
              onChange={(e) => setCaseDescription(e.target.value)}
              className="w-full resize-none rounded-lg border-none bg-slate-800 p-3 text-sm text-white transition-shadow outline-none focus:ring-2 focus:ring-amber-600 sm:rounded-xl sm:p-4 sm:text-base"
              placeholder={CONTACT_SECTION.formPlaceholders.caseSummary}
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full transform rounded-lg bg-amber-600 py-3 text-sm font-bold text-white shadow-lg shadow-amber-900/40 transition-all hover:bg-amber-500 active:scale-[0.98] sm:rounded-xl sm:py-4 sm:text-base md:py-5"
          >
            {CONTACT_SECTION.submitButton}
          </button>
        </form>
      </div>
    </div>
  );
}
