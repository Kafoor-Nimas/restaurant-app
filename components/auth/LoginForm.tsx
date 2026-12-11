"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import PasswordInput from "./PasswordInput";


export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ email?: boolean; password?: boolean }>(
    {},
  );
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerMessage("");

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const passwordValid = password.length >= 6;

    setErrors({
      email: !emailValid,
      password: !passwordValid,
    });

    if (!emailValid || !passwordValid) {
      setStatus("error");
      setServerMessage("Please check the highlighted fields below.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
          rememberMe,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setServerMessage(data.error || "Invalid email or password.");
        return;
      }

      setStatus("success");
      setServerMessage(
        "Signed in successfully! Redirecting to your SAVORÉ account.",
      );

      const redirectTo = searchParams.get("redirect");
      if (data.user?.role === "admin") {
        router.push(redirectTo || "/admin");
      } else {
        router.push("/");
      }
      router.refresh();
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-8 sm:p-10 flex flex-col justify-center gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface-card">
          Welcome Back!
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Login to your account to continue.
        </p>
      </div>

      {/* Form Error Banner */}
      {status === "error" && (
        <div
          className="rounded bg-danger-container text-on-danger-container px-4 py-3 flex items-center gap-2.5"
          role="alert"
        >
          <span
            className="material-symbols-outlined text-title-lg shrink-0"
            aria-hidden="true"
          >
            error
          </span>
          <span className="font-body text-body-sm">
            {serverMessage || "Please check the highlighted fields below."}
          </span>
        </div>
      )}

      {/* Form Success Banner */}
      {status === "success" && (
        <div
          className="rounded bg-success-container text-on-success-container px-4 py-3 flex items-center gap-2.5"
          role="status"
        >
          <span
            className="material-symbols-outlined text-title-lg shrink-0"
            aria-hidden="true"
          >
            check_circle
          </span>
          <span className="font-body text-body-sm">
            {serverMessage ||
              "Signed in successfully! Redirecting to your SAVORÉ account."}
          </span>
        </div>
      )}

      <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit}>
        {/* Email Address */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-email"
            className="font-label text-label-lg text-on-surface-card"
          >
            Email address
          </label>
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md outline-none"
          />
          {errors.email && (
            <p className="font-body text-body-sm text-on-danger-container bg-danger-container px-2.5 py-1 rounded">
              Please enter a valid email address.
            </p>
          )}
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-password"
            className="font-label text-label-lg text-on-surface-card"
          >
            Password
          </label>
          <PasswordInput
            id="login-password"
            value={password}
            onChange={setPassword}
            minLength={6}
            placeholder="Enter your password"
          />
          {errors.password && (
            <p className="font-body text-body-sm text-on-danger-container bg-danger-container px-2.5 py-1 rounded">
              Password must be at least 6 characters.
            </p>
          )}
        </div>

        {/* Remember me & Forgot password */}
        <div className="flex items-center justify-between gap-4 pt-1">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-outline text-primary focus:ring-primary"
            />
            <span className="font-body text-body-sm text-on-surface-muted">
              Remember me
            </span>
          </label>
          <Link
            href="#forgot-password"
            className="font-label text-label-lg text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <span className="font-label text-label-lg">
            {isSubmitting ? "Signing In..." : "Login"}
          </span>
        </button>
      </form>

      <p className="font-body text-body-sm text-on-surface-muted text-center pt-2 border-t border-outline-variant">
        Don&apos;t have an account?
        <Link
          href="/register"
          className="font-label text-label-lg text-primary hover:underline ml-1"
        >
          Register here
        </Link>
      </p>
    </div>
  );
}
