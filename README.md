# Competition.OS

نسخه اولیه حرفه‌ای پلتفرم مسابقات معماری و شهرسازی.

## اجرا
1. این پوشه را باز کنید.
2. `START.bat` را اجرا کنید.
3. پس از نصب وابستگی‌ها، سایت روی آدرس محلی Next.js اجرا می‌شود.

## توجه
در سیستم فعلی شما npm با خطای `ECONNRESET` به registry.npmjs.org وصل نمی‌شود؛ بنابراین ممکن است مرحله `npm install` تا رفع اتصال شبکه انجام نشود.

## مسیرهای آماده
- /
- /competitions
- /competitions/[slug]
- /organizers
- /jury
- /results
- /dashboard
- /organizer

این نسخه frontend اولیه است و داده‌های مسابقات فعلاً نمایشی هستند. مرحله بعدی اتصال PostgreSQL/Prisma، احراز هویت، ثبت‌نام، ارسال پروژه، داوری و پرداخت است.
