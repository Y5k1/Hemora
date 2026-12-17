import { Link } from 'react-router-dom';

function Register() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className="mx-auto flex max-w-lg flex-col px-4 py-14 sm:px-6 sm:py-20">
      <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
        <div className="border-b border-slate-100 pb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Create an account
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Register as a verified donor, hospital requester, or blood bank staff member.
          </p>
        </div>

        <div className="mt-5 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
          Phase 1 placeholder interface. Account creation and phone verification arrive in Phase 2.
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="register-name"
                className="block text-sm font-medium text-slate-700"
              >
                Full name
              </label>
              <input
                id="register-name"
                type="text"
                placeholder="Dr. Asha Verma"
                disabled
                className="mt-1.5 block w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-500 placeholder:text-slate-400"
              />
            </div>

            <div>
              <label
                htmlFor="register-role"
                className="block text-sm font-medium text-slate-700"
              >
                Account role
              </label>
              <select
                id="register-role"
                disabled
                defaultValue="donor"
                className="mt-1.5 block w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-500"
              >
                <option value="donor">Blood Donor</option>
                <option value="requester">Emergency Requester</option>
                <option value="hospital_staff">Hospital Staff</option>
                <option value="blood_bank_staff">Blood Bank Staff</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="block text-sm font-medium text-slate-700"
            >
              Email address
            </label>
            <input
              id="register-email"
              type="email"
              placeholder="name@example.org"
              disabled
              className="mt-1.5 block w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-500 placeholder:text-slate-400"
            />
          </div>

          <div>
            <label
              htmlFor="register-phone"
              className="block text-sm font-medium text-slate-700"
            >
              Phone number
            </label>
            <input
              id="register-phone"
              type="tel"
              placeholder="+1 555 010 0000"
              disabled
              className="mt-1.5 block w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-500 placeholder:text-slate-400"
            />
          </div>

          <button
            type="submit"
            disabled
            className="w-full cursor-not-allowed rounded-md bg-[#B91C1C]/60 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Register (Available in Phase 2)
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-[#B91C1C] hover:text-[#991B1B]">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Register;
