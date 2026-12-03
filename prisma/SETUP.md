# Competition Platform — Database v1.0

## Stack
- Next.js 16
- TypeScript
- PostgreSQL
- Prisma ORM
- Auth.js

## 1) Install Prisma

```bash
npm install prisma @prisma/client
npx prisma init
```

بعد از نصب، فایل `prisma/schema.prisma` را با فایل `schema.prisma` این پوشه جایگزین کنید.

## 2) Environment

در `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE_NAME?schema=public"
```

## 3) Create database

اگر PostgreSQL روی ویندوز نصب است:

```sql
CREATE DATABASE competition_platform;
```

یا در pgAdmin همین Database را بسازید.

## 4) Create migration

```bash
npx prisma migrate dev --name init
```

## 5) Generate Prisma Client

```bash
npx prisma generate
```

## 6) Open database GUI

```bash
npx prisma studio
```

## Important
این Schema برای MVP طراحی شده و Supabase در آن هیچ نقشی ندارد.
Storage فایل‌ها عمداً خارج از PostgreSQL نگه داشته می‌شود؛ دیتابیس فقط metadata فایل را ذخیره می‌کند.
