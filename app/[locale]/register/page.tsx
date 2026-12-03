
"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";

type Locale = "fa" | "en" | "tr" | "ar";

const translations = {
  fa: {
    title: "ایجاد حساب",
    subtitle: "به ARCH.WORLD بپیوندید",
    firstName: "نام",
    lastName: "نام خانوادگی",
    email: "ایمیل",
    password: "رمز عبور",
    confirmPassword: "تکرار رمز عبور",
    create: "ایجاد حساب",
    creating: "در حال ایجاد حساب...",
    loginText: "قبلاً حساب دارید؟",
    login: "ورود",
    passwordHint: "حداقل ۸ کاراکتر",
    passwordMismatch: "رمزهای عبور یکسان نیستند.",
    required: "لطفاً همه فیلدها را تکمیل کنید.",
    success: "حساب شما با موفقیت ایجاد شد.",
    error: "ثبت‌نام انجام نشد.",
  },
  en: {
    title: "Create account",
    subtitle: "Join ARCH.WORLD",
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm password",
    create: "Create account",
    creating: "Creating account...",
    loginText: "Already have an account?",
    login: "Sign in",
    passwordHint: "At least 8 characters",
    passwordMismatch: "Passwords do not match.",
    required: "Please complete all fields.",
    success: "Your account was created successfully.",
    error: "Registration failed.",
  },
  tr: {
    title: "Hesap oluştur",
    subtitle: "ARCH.WORLD'e katılın",
    firstName: "Ad",
    lastName: "Soyad",
    email: "E-posta",
    password: "Şifre",
    confirmPassword: "Şifre tekrarı",
    create: "Hesap oluştur",
    creating: "Hesap oluşturuluyor...",
    loginText: "Zaten hesabınız var mı?",
    login: "Giriş yap",
    passwordHint: "En az 8 karakter",
    passwordMismatch: "Şifreler eşleşmiyor.",
    required: "Lütfen tüm alanları doldurun.",
    success: "Hesabınız başarıyla oluşturuldu.",
    error: "Kayıt başarısız oldu.",
  },
  ar: {
    title: "إنشاء حساب",
    subtitle: "انضم إلى ARCH.WORLD",
    firstName: "الاسم الأول",
    lastName: "اسم العائلة",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    confirmPassword: "تأكيد كلمة المرور",
    create: "إنشاء الحساب",
    creating: "جارٍ إنشاء الحساب...",
    loginText: "لديك حساب بالفعل؟",
    login: "تسجيل الدخول",
    passwordHint: "8 أحرف على الأقل",
    passwordMismatch: "كلمتا المرور غير متطابقتين.",
    required: "يرجى إكمال جميع الحقول.",
    success: "تم إنشاء حسابك بنجاح.",
    error: "فشل التسجيل.",
  },
};

export default function RegisterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const [locale, setLocale] = useState<Locale>("fa");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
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
    setMessage("");

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError(t.required);
      return;
    }

    if (password.length < 8) {
      setError(t.passwordHint);
      return;
    }

    if (password !== confirmPassword) {
      setError(t.passwordMismatch);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          firstName,
          lastName,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || t.error);
      }

      setMessage(t.success);

      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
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
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              <label>
                <span
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: 600,
                  }}
                >
                  {t.firstName}
                </span>

                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  autoComplete="given-name"
                  style={inputStyle}
                />
              </label>

              <label>
                <span
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: 600,
                  }}
                >
                  {t.lastName}
                </span>

                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  autoComplete="family-name"
                  style={inputStyle}
                />
              </label>
            </div>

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
                {t.email}
              </span>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                style={inputStyle}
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
                autoComplete="new-password"
                style={inputStyle}
              />

              <small
                style={{
                  display: "block",
                  marginTop: "7px",
                  opacity: 0.55,
                }}
              >
                {t.passwordHint}
              </small>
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
                {t.confirmPassword}
              </span>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                style={inputStyle}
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

            {message && (
              <div
                style={{
                  marginTop: "20px",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  background: "#eefbf3",
                  color: "#18794e",
                  fontSize: "14px",
                }}
              >
                {message}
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
              {loading ? t.creating : t.create}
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
            {t.loginText}{" "}
            <Link
              href={`/${locale}/login`}
              style={{
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              {t.login}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px 14px",
  border: "1px solid rgba(0,0,0,0.14)",
  borderRadius: "10px",
  outline: "none",
  background: "#fff",
  fontSize: "15px",
};
