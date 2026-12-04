import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-4">
      <div className="w-full max-w-md rounded-3xl border-4 border-ink bg-white p-8 shadow-xl">
        <h1 className="mb-2 text-center text-3xl font-black text-ink">
          Cartoon World
        </h1>

        <p className="mb-8 text-center text-gray-500">
          Welcome Back! Please Login
        </p>

        <form action="#" className="space-y-5">
          <div>
            <label className="mb-2 block font-bold">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border-2 border-ink px-4 py-3 outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block font-bold">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
              className="w-full rounded-xl border-2 border-ink px-4 py-3 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full border-2 border-ink bg-sun py-3 font-black hover:bg-coral hover:text-white"
          >
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-sm">
          <Link href="/" className="font-bold text-blue-600">
            ← Back to Home
          </Link>
        </p>
      </div>
    </main>
  );
}