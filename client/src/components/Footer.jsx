import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              BloodDonationApp
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Verified, location-aware blood donation and emergency response network.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <Link to="/" className="hover:text-[#B91C1C]">
              Home
            </Link>
            <Link to="/dashboard" className="hover:text-[#B91C1C]">
              Dashboard
            </Link>
            <Link to="/login" className="hover:text-[#B91C1C]">
              Login
            </Link>
            <Link to="/register" className="hover:text-[#B91C1C]">
              Register
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} BloodDonationApp. Phase 1 Foundation.</p>
          <p>Clinical coordination shell &mdash; no medical advice provided.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
