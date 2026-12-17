import { Link } from 'react-router-dom';

const PILLARS = [
  {
    title: 'Verified Donor Registry',
    description:
      'Phone-verified profiles, blood group records, and clinical deferral tracking ensure only eligible donors are contacted.',
  },
  {
    title: 'Geospatial Emergency Dispatch',
    description:
      '2dsphere geospatial indexing locates compatible donors and blood banks near hospital coordinates with minimal latency.',
  },
  {
    title: 'Fulfillment Lifecycle Control',
    description:
      'Requests track required and fulfilled units in real time so emergency alerts stop as soon as clinical need is met.',
  },
];

function Home() {
  return (
    <div className="bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-[#B91C1C]">
              Phase 1 &middot; System Foundation
            </span>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Verified blood donation and emergency response coordination.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              BloodDonationApp connects verified donors, hospitals, and licensed blood banks
              through location-aware emergency requests and transparent unit fulfillment tracking.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/register"
                className="rounded-md bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#991B1B]"
              >
                Register Account
              </Link>
              <Link
                to="/dashboard"
                className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                View Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-slate-900">
            Core Platform Architecture
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Designed around clinical accountability, accurate eligibility checks, and location precision.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <div className="mb-3 h-1 w-8 rounded-full bg-[#B91C1C]" />
              <h3 className="text-base font-semibold text-slate-900">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Network Status &amp; Implementation Scope
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Phase 1 initializes the Express API, MongoDB geospatial schemas, and responsive
                application shell. Authentication, matching, and live inventory modules follow in
                subsequent phases.
              </p>
            </div>
            <Link
              to="/login"
              className="shrink-0 text-sm font-semibold text-[#B91C1C] hover:text-[#991B1B]"
            >
              Go to Sign In &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
