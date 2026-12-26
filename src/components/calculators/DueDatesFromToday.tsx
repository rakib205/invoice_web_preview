"use client";

import { useSyncExternalStore } from "react";
import { TERMS, dueDate, parseIso, toIso } from "@/lib/calculators";

const noopSubscribe = () => () => {};
/** The server can't know the reader's date, so it renders this labelled example. */
const EXAMPLE_DATE = "2027-01-04";

const long = (d: Date) => d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
const withWeekday = (d: Date) =>
  d.toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "long", day: "numeric" });

/** "Net 30 from today" and friends: every fixed term, counted from the reader's date. */
export default function DueDatesFromToday() {
  const todayIso = useSyncExternalStore(noopSubscribe, () => toIso(new Date()), () => null);
  const from = todayIso ?? EXAMPLE_DATE;
  const rows = TERMS.filter((t) => t.days !== null && t.days > 0);

  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
      <table className="!mt-0 w-full text-left text-sm">
        <caption className="px-4 pt-4 text-left text-sm text-zinc-500">
          {todayIso ? "For an invoice dated today, " : "Example: for an invoice dated "}
          {long(parseIso(from))}
        </caption>
        <thead className="text-xs uppercase tracking-wider text-zinc-500">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Terms</th>
            <th scope="col" className="px-4 py-3 font-semibold">Payment is due</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {rows.map((t) => {
            const due = dueDate(from, t.id, 0);
            return (
              <tr key={t.id}>
                <th scope="row" className="px-4 py-3 font-medium text-ink">{t.label}{todayIso ? " from today" : ""}</th>
                <td className="px-4 py-3 text-zinc-600">{due ? withWeekday(due) : "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
