"use client";

import { Check, Lock } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/TextLink";
import type { BusinessChangeRequest } from "@/data/types";
import { cn } from "@/lib/cn";
import { formatDayTime } from "@/lib/format";
import { requestFieldCount } from "@/services/business";

const STEPS = ["Submitted", "Documents checked", "Final review", "Updated"] as const;

/** Amber "Business details change under review" card with the 4-step tracker. */
export function PendingChangeRequest({ request, onView, onCancel }: { request: BusinessChangeRequest; onView: () => void; onCancel: () => void }) {
  const fields = requestFieldCount(request);
  return (
    <section aria-label="Pending change request" className="flex w-full shrink-0 flex-col items-start gap-4 rounded-3xl bg-warning-container p-5">
      <div className="flex w-full items-center justify-between gap-4 overflow-clip">
        <div className="flex items-center gap-2">
          <Icon icon={Lock} size={18} className="text-primary" />
          <div className="flex flex-col items-start gap-1 whitespace-nowrap">
            <h2 className="type-14sb text-text-primary">Business details change under review</h2>
            <p className="type-12r text-text-secondary">
              {`${fields} ${fields === 1 ? "field" : "fields"} · Submitted ${formatDayTime(request.submittedAt)} by ${request.submittedBy} · Usually 2–3 working days`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex h-6 items-center justify-center rounded-xl bg-on-warning-container px-2.5 type-12sb whitespace-nowrap text-warning-container">{`Step ${request.step} of 4`}</span>
          <TextLink onClick={onView}>View request</TextLink>
          <TextLink onClick={onCancel}>Cancel request</TextLink>
        </div>
      </div>

      <ol className="flex w-full items-start overflow-clip" aria-label="Review progress">
        {STEPS.map((label, i) => {
          const n = i + 1;
          const done = n < request.step || request.step === 4;
          const current = n === request.step && request.step !== 4;
          const last = i === STEPS.length - 1;
          return (
            <li key={label} aria-current={current ? "step" : undefined} className={cn("flex flex-col items-start gap-1.5 overflow-clip", last ? "shrink-0" : "min-w-px flex-1")}>
              <div className="flex w-full items-center overflow-clip">
                <span
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center overflow-clip rounded-[10px] type-12sb",
                    done && "bg-success text-on-primary",
                    current && "bg-primary text-on-primary",
                    !done && !current && "border border-border text-text-tertiary",
                  )}
                >
                  {done ? <Icon icon={Check} size={12} strokeWidth={2} /> : n}
                </span>
                {!last && <span className={cn("h-0.5 min-w-px flex-1", done ? "bg-success" : "bg-border")} />}
              </div>
              <p className={cn("whitespace-nowrap", current ? "type-12sb" : "type-12m", done || current ? "text-on-warning-container" : "text-text-secondary")}>{label}</p>
            </li>
          );
        })}
      </ol>

      <p className="type-12r w-full text-on-warning-container">Your current details stay live until the request is approved. If it is rejected, nothing changes.</p>
    </section>
  );
}

