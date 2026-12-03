
"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";

type Locale = "fa" | "en" | "tr" | "ar";

const translations = {
  fa: {
    title: "ورود",
    subtitle: "به ARCH.WORLD خوش آمدید",
    email: "ایمیل",
    password: "رمز عبور",
    login: "ورود به حساب",
    loggingIn: "در حال ورود...",
    registerText: "حساب کاربری ندارید؟",
    register: "ثبت‌نام",
    required: "لطفاً ایمیل و رمز عبور را وارد کنید.",
    error: "ایمیل یا رمز عبور نادرست است.",
  },
  en: {
    title: "Sign in",
    subtitle: "Welcome to ARCH.WORLD",
    email: "Email",
    password: "Password",
    login: "Sign in",
    loggingIn: "Signing in...",
    registerText: "Don't have an account?",
    register: "Create account",
    required: "Please enter your email and password.",
    error: "Invalid email or password.",
  },
  tr: {
    title: "Giriş yap",
    subtitle: "ARCH.WORLD'e hoş geldiniz",
    email: "E-posta",
    password: "Şifre",
    login: "Giriş yap",
    loggingIn: "Giriş yapılıyor...",
    registerText: "Hesabınız yok mu?",
    register: "Hesap oluştur",
    required: "Lütfen e-posta ve şifrenizi girin.",
    error: "E-posta veya şifre hatalı.",
  },
  ar: {
    title: "تسجيل الدخول",
    subtitle: "مرحبًا بك في ARCH.WORLD",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    login: "تسجيل الدخول",
    loggingIn: "جارٍ تسجيل الدخول...",
    registerText: "ليس لديك حساب؟",
    register: "إنشاء حساب",
    required: "يرجى إدخال البريد الإلكتروني وكلمة المرور.",
    error: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  },
};

export default function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const [locale, setLocale] = useState<Locale>("fa");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    params.then(({ locale: rawLocale }) => {
      if (
        rawLocale === "fa" ||
        rawLocale === "en" ||
        rawLocale === "tr" ||
        rawLocale === "ar"
      ) {
        setLocale(rawLocale);
      }
    });
  }, [params]);

  const t = translations[locale];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (!email.trim() || !password) {
      setError(t.required);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || t.error);
      }

      window.location.href = `/${locale}/profile`;
    } catch (err) {
      setError(err instanceof Error ? err.message : t.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <div
        className="container"
        style={{
          maxWidth: "560px",
          margin: "0 auto",
          paddingTop: "70px",
          paddingBottom: "80px",
        }}
      >
        <div
          style={{
            background: "white",
            border: "1px solid rgba(0,0,0,0.08)",
            borderRadius: "24px",
            padding: "36px",
            boxShadow: "0 18px 50px rgba(0,0,0,0.06)",
          }}
        >
          <div style={{ marginBottom: "30px" }}>
            <h1
              style={{
                margin: 0,
                fontSize: "34px",
                lineHeight: 1.2,
              }}
            >
              {t.title}
            </h1>

            <p
              style={{
                marginTop: "10px",
                marginBottom: 0,
                opacity: 0.65,
                fontSize: "16px",
              }}
            >
              {t.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <label style={{ display: "block" }}>
              <span
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: 600,
                }}
              >
                {t.email}
              </span>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "13px 14px",
                  border: "1px solid rgba(0,0,0,0.14)",
                  borderRadius: "10px",
                  outline: "none",
                  background: "#fff",
                  fontSize: "15px",
                }}
              />
            </label>

            <label
              style={{
                display: "block",
                marginTop: "18px",
              }}
            >
              <span
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: 600,
                }}
              >
                {t.password}
              </span>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "13px 14px",
                  border: "1px solid rgba(0,0,0,0.14)",
                  borderRadius: "10px",
                  outline: "none",
                  background: "#fff",
                  fontSize: "15px",
                }}
              />
            </label>

            {error && (
              <div
                style={{
                  marginTop: "20px",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  background: "#fff1f1",
                  color: "#b42318",
                  fontSize: "14px",
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                marginTop: "24px",
                padding: "14px 18px",
                border: 0,
                borderRadius: "12px",
                background: "#111",
                color: "white",
                fontSize: "16px",
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.65 : 1,
              }}
            >
              {loading ? t.loggingIn : t.login}
            </button>
          </form>

          <div
            style={{
              marginTop: "24px",
              textAlign: "center",
              fontSize: "14px",
              opacity: 0.7,
            }}
          >
            {t.registerText}{" "}
            <Link
              href={`/${locale}/register`}
              style={{
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              {t.register}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
