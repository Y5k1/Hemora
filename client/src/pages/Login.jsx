import { Link } from 'react-router-dom';

function Login() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className="mx-auto flex max-w-md flex-col px-4 py-14 sm:px-6 sm:py-20">
      <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
        <div className="border-b border-slate-100 pb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Sign in
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Access your donor, requester, or blood bank coordinator workspace.
          </p>
        </div>

        <div className="mt-5 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
          Phase 1 placeholder interface. Authentication endpoints will be connected in Phase 2.
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-sm font-medium text-slate-700"
            >
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              placeholder="name@hospital.org"
              disabled
              className="mt-1.5 block w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-500 placeholder:text-slate-400"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter password"
              disabled
              className="mt-1.5 block w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-500 placeholder:text-slate-400"
            />
          </div>

          <button
            type="submit"
            disabled
            className="w-full cursor-not-allowed rounded-md bg-[#B91C1C]/60 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Sign In (Available in Phase 2)
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Need an account?{' '}
          <Link to="/register" className="font-semibold text-[#B91C1C] hover:text-[#991B1B]">
            Register here
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
