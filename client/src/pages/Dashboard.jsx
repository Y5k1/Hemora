const DASHBOARD_MODULES = [
  {
    title: 'Active Emergency Requests',
    status: 'Awaiting Phase 2 API integration',
    description:
      'Location-filtered emergency blood requests, component requirements, and fulfillment progress will render here.',
  },
  {
    title: 'Donor Eligibility & Availability',
    status: 'Awaiting Phase 2 profile module',
    description:
      'Donor blood group profile, alert consent preferences, last donation date, and deferral status will appear here.',
  },
  {
    title: 'Verified Blood Bank Inventory',
    status: 'Awaiting live inventory feed',
    description:
      'Connected regional blood bank stock levels and last-updated timestamps will display once blood bank endpoints are enabled.',
  },
];

function Dashboard() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
            Operations Workspace
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Placeholder workspace shell for emergency requests, donor readiness, and blood bank coordination.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
          Phase 1 Shell &middot; No live data connected
        </span>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {DASHBOARD_MODULES.map((module) => (
          <div
            key={module.title}
            className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-slate-900">
                  {module.title}
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {module.description}
              </p>
            </div>

            <div className="mt-6 rounded-md border border-dashed border-slate-300 bg-slate-50 px-3 py-3 text-xs font-medium text-slate-500">
              {module.status}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="text-base font-semibold text-slate-900">
          Map &amp; Proximity Dispatch Panel
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Leaflet + OpenStreetMap geospatial visualization for nearby donors and blood banks will be mounted in this panel in a later phase.
        </p>
        <div className="mt-4 flex h-48 items-center justify-center rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 text-center text-sm text-slate-500">
          Geospatial map container reserved for Leaflet integration
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
