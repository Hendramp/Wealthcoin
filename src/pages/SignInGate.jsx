import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../lib/auth";

export default function SignInGate() {
  const { signUp, logIn, sendPasswordReset, updatePassword, passwordRecovery } = useAuth();
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (passwordRecovery) {
      setMode("reset");
      setError("");
      setSuccess("");
    }
  }, [passwordRecovery]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      if (mode === "signup") {
        await signUp({ username, email, password });
      } else if (mode === "forgot") {
        await sendPasswordReset(email);
        setSuccess("If an account exists for that email, a password reset link is on its way.");
      } else if (mode === "reset") {
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match.");
        }
        await updatePassword(password);
      } else {
        await logIn({ usernameOrEmail: email, password });
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const title = {
    login: "Welcome back",
    signup: "Join the Circle",
    forgot: "Reset your password",
    reset: "Choose a new password",
  }[mode];

  const description = {
    login: "Sign in to join the community discussion.",
    signup: "Create an account to post, reply, and list in the marketplace.",
    forgot: "Enter the email address linked to your account and we’ll send you a reset link.",
    reset: "Enter and confirm your new password to finish resetting your account.",
  }[mode];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-[#D4AF37] transition hover:text-[#e6c55a]"
      >
        ← Back to WealthCoin
      </Link>

      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <p className="mt-2 text-white/60">{description}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {mode === "signup" && (
          <div>
            <label className="mb-1 block text-xs uppercase tracking-wide text-white/50">Username</label>
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Your username"
              required
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-white/30 focus:border-[#D4AF37]/50 focus:outline-none"
            />
          </div>
        )}

        {mode !== "reset" && (
          <div>
            <label className="mb-1 block text-xs uppercase tracking-wide text-white/50">
              {mode === "login" ? "Username or email" : "Email"}
            </label>
            <input
              type={mode === "login" ? "text" : "email"}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={mode === "login" ? "you@example.com or username" : "you@example.com"}
              required
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-white/30 focus:border-[#D4AF37]/50 focus:outline-none"
            />
          </div>
        )}

        {mode !== "forgot" && (
          <div>
            <label className="mb-1 block text-xs uppercase tracking-wide text-white/50">
              {mode === "reset" ? "New password" : "Password"}
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 pr-12 text-white placeholder:text-white/30 focus:border-[#D4AF37]/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 transition hover:text-[#D4AF37]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a13.45 13.45 0 0 1 5.07-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a13.67 13.67 0 0 1-1.7 2.32" />
                    <path d="M1 1l22 22" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-4-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        )}

        {mode === "reset" && (
          <div>
            <label className="mb-1 block text-xs uppercase tracking-wide text-white/50">Confirm new password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="••••••••"
              required
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-white/30 focus:border-[#D4AF37]/50 focus:outline-none"
            />
          </div>
        )}

        {error && <p className="text-sm text-red-400">{error}</p>}
        {success && <p role="status" className="text-sm text-emerald-400">{success}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="btn-gold w-full min-h-[48px] rounded-xl px-5 py-3 font-bold disabled:opacity-50"
        >
          {submitting
            ? "One sec…"
            : mode === "login"
              ? "Sign in"
              : mode === "signup"
                ? "Create account"
                : mode === "forgot"
                  ? "Send reset link"
                  : "Update password"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-white/50">
        {mode === "login" ? (
          <>
            No account yet?{" "}
            <button
              type="button"
              onClick={() => { setMode("signup"); setError(""); setSuccess(""); }}
              className="font-bold text-[#D4AF37] transition hover:text-[#e6c55a]"
            >
              Create one
            </button>
            <span className="mx-2 text-white/25">|</span>
            <button
              type="button"
              onClick={() => { setMode("forgot"); setError(""); setSuccess(""); }}
              className="font-bold text-[#D4AF37] transition hover:text-[#e6c55a]"
            >
              Forgot password?
            </button>
          </>
        ) : mode === "signup" ? (
          <>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => { setMode("login"); setError(""); setSuccess(""); }}
              className="font-bold text-[#D4AF37] transition hover:text-[#e6c55a]"
            >
              Sign in
            </button>
          </>
        ) : mode === "forgot" ? (
          <button
            type="button"
            onClick={() => { setMode("login"); setError(""); setSuccess(""); }}
            className="font-bold text-[#D4AF37] transition hover:text-[#e6c55a]"
          >
            Back to sign in
          </button>
        ) : (
          "Use the reset link from your email to update your password."
        )}
      </p>
    </div>
  );
}
