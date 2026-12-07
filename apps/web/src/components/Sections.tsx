/** The 20% rule explained: Daroga covers 20% of assets daily, SI approves 20% of those reports, giving 100% coverage 5 times a month. */
export function CoverageRule() {
  const nums = [
    { v: "20%", t: "of assets, every day", d: "Each Daroga covers 20% of their assigned assets daily." },
    { v: "20%", t: "of reports, every day", d: "The SI checks and approves 20% of those reports daily." },
    { v: "100%", t: "coverage", d: "Every assigned asset is covered, not sampled once and forgotten." },
    { v: "5x", t: "a month", d: "Full coverage comes round five times in a month." },
  ];
  return (
    <section className="board on-dark py-[var(--section-gap)]">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="text-board-type lg:col-span-7">Full coverage, built into the daily routine.</h2>
          <p className="max-w-[44ch] text-board-muted lg:col-span-4 lg:col-start-9 lg:self-end">
            Checking every asset every day is not practical, so the work is spread across the month. Here, assets means litter bins, beats and toilets.
          </p>
        </div>
        <dl className="mt-20 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {nums.map((n, k) => (
            <div key={n.t} className={`flex flex-col-reverse gap-3 border-t border-board-muted/40 pt-6 lg:pr-8 ${k > 0 ? "lg:border-l lg:pl-8" : ""}`}>
              <dd className="max-w-[28ch] text-board-muted">{n.d}</dd>
              <dt className="text-lg font-medium text-board-type">{n.t}</dt>
              <dd className="fig text-display-s text-accent">{n.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** ULB vs Commissioner dashboards: two views, one set of figures, set as a comparison table. */
export function DashboardsSplit() {
  const rows: [string, string, string][] = [
    ["Who it is for", "The teams who run the work day to day", "The city leadership who need the whole picture"],
    ["Scope", "Ward-level scorecards", "City-wide view across wards"],
    ["Audits", "Audit reports waiting for approval", "Reviews the audit results"],
    ["Manpower", "Attendance and manpower, planned against actual", "Penalty deductions driven by planned vs actual manpower"],
  ];
  return (
    <section className="py-[var(--section-gap)]">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="lg:col-span-6">Separate dashboards whose figures match.</h2>
          <p className="max-w-[44ch] text-lead text-ink/75 lg:col-span-5 lg:col-start-8 lg:self-end">Both read from the same data, so a number in one appears identically in the other.</p>
        </div>
        <div className="mt-16 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ink">
                <th scope="col" className="w-1/5 py-4 pr-6 text-sm font-medium text-muted"><span className="sr-only">Aspect</span></th>
                <th scope="col" className="py-4 pr-6 text-title font-semibold tracking-[-0.015em]">ULB dashboard</th>
                <th scope="col" className="py-4 text-title font-semibold tracking-[-0.015em]">Commissioner View</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([k, a, b]) => (
                <tr key={k} className="border-b border-rule">
                  <th scope="row" className="py-5 pr-6 align-top text-sm font-medium text-muted">{k}</th>
                  <td className="py-5 pr-6 align-top">{a}</td>
                  <td className="py-5 align-top">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-muted">Figures shown on this site are illustrative. Real dashboards use your own data.</p>
      </div>
    </section>
  );
}
