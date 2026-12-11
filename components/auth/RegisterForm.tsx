"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PasswordInput from "./PasswordInput";

interface RegisterErrors {
  name?: boolean;
  email?: boolean;
  password?: boolean;
  confirm?: boolean;
  terms?: boolean;
}

export default function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerMessage("");

    const nameOk = name.trim().length >= 2;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const passOk = password.length >= 8 && /\d/.test(password);
    const confirmOk = confirm === password && confirm.length > 0;
    const termsOk = terms;

    setErrors({
      name: !nameOk,
      email: !emailOk,
      password: !passOk,
      confirm: !confirmOk,
      terms: !termsOk,
    });

    if (!nameOk || !emailOk || !passOk || !confirmOk || !termsOk) {
      setStatus("error");
      setServerMessage("Please review the highlighted requirements below.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setServerMessage(data.error || "Unable to create account.");
        return;
      }

      setStatus("success");
      setServerMessage("Account created! Redirecting to login...");
      setTimeout(() => {
        router.push("/login");
      }, 900);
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
    <div className="p-8 sm:p-10 flex flex-col justify-center gap-5">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface-card">
          Create Your Account
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Join us and stay connected with your favorite restaurant.
        </p>
      </div>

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
            {serverMessage ||
              "Please review the highlighted requirements below."}
          </span>
        </div>
      )}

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
            {serverMessage || "Account created! Welcome to SAVORÉ."}
          </span>
        </div>
      )}

      <form
        className="flex flex-col gap-3.5"
        noValidate
        onSubmit={handleSubmit}
      >
        {/* Full Name */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="reg-name"
            className="font-label text-label-lg text-on-surface-card"
          >
            Full name
          </label>
          <input
            id="reg-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nimas Kafoor"
            className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary/20 font-body text-body-md outline-none"
          />
          {errors.name && (
            <p className="font-body text-body-sm text-on-danger-container bg-danger-container px-2.5 py-1 rounded">
              Please enter your full name.
            </p>
          )}
        </div>

        {/* Email Address */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="reg-email"
            className="font-label text-label-lg text-on-surface-card"
          >
            Email address
          </label>
          <input
            id="reg-email"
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
        <div className="flex flex-col gap-1">
          <label
            htmlFor="reg-password"
            className="font-label text-label-lg text-on-surface-card"
          >
            Password
          </label>
          <PasswordInput
            id="reg-password"
            value={password}
            onChange={setPassword}
            minLength={8}
            placeholder="Create a password"
          />
          <p className="font-body text-body-sm text-on-surface-muted">
            Must be at least 8 characters and include a number.
          </p>
          {errors.password && (
            <p className="font-body text-body-sm text-on-danger-container bg-danger-container px-2.5 py-1 rounded">
              Password must be at least 8 characters with at least one number.
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="reg-confirm"
            className="font-label text-label-lg text-on-surface-card"
          >
            Confirm password
          </label>
          <PasswordInput
            id="reg-confirm"
            value={confirm}
            onChange={setConfirm}
            placeholder="Repeat your password"
          />
          {errors.confirm && (
            <p className="font-body text-body-sm text-on-danger-container bg-danger-container px-2.5 py-1 rounded">
              Passwords do not match.
            </p>
          )}
        </div>

        {/* Terms and Conditions */}
        <div className="flex flex-col gap-1 pt-1">
          <label className="inline-flex items-center gap-2.5 cursor-pointer">
            <input
              id="reg-terms"
              type="checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
              className="rounded border-outline text-primary focus:ring-primary"
            />
            <span className="font-body text-body-sm text-on-surface-muted">
              I agree to the{" "}
              <Link
                href="#terms"
                className="text-primary font-label hover:underline"
              >
                Terms and Conditions
              </Link>{" "}
              and privacy policy.
            </span>
          </label>
          {errors.terms && (
            <p className="font-body text-body-sm text-on-danger-container bg-danger-container px-2.5 py-1 rounded">
              Please accept the terms and conditions to continue.
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <span className="font-label text-label-lg">
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </span>
        </button>
      </form>

      <p className="font-body text-body-sm text-on-surface-muted text-center pt-2 border-t border-outline-variant">
        Already have an account?
        <Link
          href="/login"
          className="font-label text-label-lg text-primary hover:underline ml-1"
        >
          Login here
        </Link>
      </p>
    </div>
  );
}
