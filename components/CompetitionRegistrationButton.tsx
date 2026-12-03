"use client";

import { useEffect, useState } from "react";
import { AWCore } from "@/lib/arch-world";
import Link from "next/link";

type Props = {
  competitionId: string;
  locale: string;
  label: string;
  loginLabel?: string;
};

type AuthResponse = {
  user?: {
    id: string;
    email?: string;
    role?: string;
  } | null;
};

export default function CompetitionRegistrationButton({
  competitionId,
  locale,
  label,
  loginLabel = "Sign in",
}: Props) {
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function checkSession() {
      try {
        const response = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        if (!mounted) return;

        if (response.ok) {
          const data: AuthResponse = await response.json();
          setAuthenticated(Boolean(data.user));
        } else {
          setAuthenticated(false);
        }
      } catch {
        if (mounted) {
          setAuthenticated(false);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    checkSession();

    return () => {
      mounted = false;
    };
  }, []);

  async function handleRegister() {
    setRegistering(true);
    setMessage("");
    setSuccess(false);

    try {
      const response = await fetch(
        `/api/competitions/${encodeURIComponent(competitionId)}/register`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        }
      );

      const data = await response.json().catch(() => null);

      if (response.status === 401) {
        window.location.href = `/${locale}/login`;
        return;
      }

      if (!response.ok) {
        setMessage(
          data?.message ||
            data?.error ||
            "Registration could not be completed."
        );
        return;
      }

      setSuccess(true);
      setMessage(
        data?.message ||
          (data?.registration?.paymentStatus === "SUCCESS"
            ? "Registration completed successfully."
            : "Registration created successfully.")
      );
    } catch {
      setMessage("A network error occurred. Please try again.");
    } finally {
      setRegistering(false);
    }
  }

  if (loading) {
    return (
      <button
        type="button"
        className="btn btn-primary btn-large"
        disabled
      >
        ...
      </button>
    );
  }

  if (!authenticated) {
    return (
      <Link
        href={`/${locale}/login`}
        className="btn btn-primary btn-large"
      >
        {label}
      </Link>
    );
  }

  return (
    <div>
      <button
        type="button"
        className="btn btn-primary btn-large"
        onClick={handleRegister}
        disabled={registering || success}
      >
        {registering ? "..." : success ? "Registered ✓" : label}
      </button>

      {message && (
        <div
          style={{
            marginTop: 10,
            fontSize: AWCore.typography.small.size,
            lineHeight: 1.6,
            color: success
              ? "var(--text-soft)"
              : "var(--text-soft)",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}


