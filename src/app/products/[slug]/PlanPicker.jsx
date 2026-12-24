"use client";
import { useState } from "react";
import { formatPeriod } from "@/src/lib/format";
import PlanCard from "./PlanCard";

export default function PlanPicker({ product }) {
  const periods = [...new Set(product.plans.map((plan) => plan.months))];
  const models = [...new Set(product.plans.map((plan) => plan.model))];
  const [selected, setSelected] = useState(periods[0]);

  return (
    <>
      {periods.length > 1 && (
        <div
          role="group"
          aria-label="دوره اشتراک"
          className="relative mx-auto flex w-full max-w-md rounded-xl border border-gray-700/25 bg-gradient-to-br from-[#1a1a2e]/70 to-red-700/12 p-1"
        >
          <span
            aria-hidden
            style={{
              width: `calc((100% - 0.5rem) / ${periods.length})`,
              transform: `translateX(-${periods.indexOf(selected) * 100}%)`,
            }}
            className="absolute inset-y-1 right-1 rounded-md bg-gradient-to-r from-blue-900/40 via-purple-700/30 to-pink-700/10 transition-transform duration-500 ease-in-out"
          />
          {periods.map((months) => (
            <button
              key={months}
              type="button"
              aria-pressed={months === selected}
              onClick={() => setSelected(months)}
              className="relative h-14 flex-1 cursor-pointer rounded-md text-sm font-medium text-white/80 transition-colors duration-300 hover:text-white"
            >
              {formatPeriod(months)}
            </button>
          ))}
        </div>
      )}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {/* Keyed by model, so a card stays in place and its price counts up or down to the new period. */}
        {product.plans
          .filter((plan) => plan.months === selected)
          .map((plan) => (
            <PlanCard
              key={plan.model}
              plan={plan}
              product={product}
              index={models.indexOf(plan.model)}
            />
          ))}
      </div>
    </>
  );
}
