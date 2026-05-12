"use client";

import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  async function signInWithGoogle() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#f6f2ea] px-5">
      <section className="w-full max-w-md rounded-[2rem] border border-stone-200 bg-white p-8 shadow-xl shadow-stone-900/5">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">AI Morning Brief</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">Save your sources and delivery preferences.</h1>
        <p className="mt-3 text-sm leading-6 text-stone-600">
          Google sign-in is wired through Supabase. OAuth credentials still need to be added before production login works.
        </p>
        <button onClick={signInWithGoogle} className="mt-6 w-full rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800">
          Continue with Google
        </button>
        <a href="/" className="mt-4 block text-center text-sm font-medium text-stone-500 hover:text-stone-900">Back to brief</a>
      </section>
    </main>
  );
}
