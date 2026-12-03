import { NextResponse } from "next/server";
import {
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "crypto";
import { promisify } from "util";
import { prisma } from "@/lib/prisma";

const scrypt = promisify(scryptCallback);

async function verifyPassword(
  password: string,
  storedHash: string
) {
  const [salt, storedKey] = storedHash.split(":");

  if (!salt || !storedKey) {
    return false;
  }

  const derivedKey = (await scrypt(
    password,
    salt,
    64
  )) as Buffer;

  const storedKeyBuffer = Buffer.from(
    storedKey,
    "hex"
  );

  if (derivedKey.length !== storedKeyBuffer.length) {
    return false;
  }

  return timingSafeEqual(
    derivedKey,
    storedKeyBuffer
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const email = String(body.email ?? "")
      .trim()
      .toLowerCase();

    const password = String(body.password ?? "");

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (
      !user ||
      !user.passwordHash ||
      !(await verifyPassword(password, user.passwordHash))
    ) {
      return NextResponse.json(
        {
          error: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    if (user.status !== "ACTIVE") {
      return NextResponse.json(
        {
          error: "This account is not active.",
        },
        { status: 403 }
      );
    }

    const sessionToken = randomBytes(32).toString("hex");

    const expires = new Date(
      Date.now() + 1000 * 60 * 60 * 24 * 30
    );

    await prisma.session.create({
      data: {
        sessionToken,
        userId: user.id,
        expires,
      },
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
      },
    });

    response.cookies.set(
      "arch_world_session",
      sessionToken,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        expires,
      }
    );

    return response;
  } catch (error) {
    console.error("LOGIN_ERROR", error);

    return NextResponse.json(
      {
        error: "Login failed.",
      },
      { status: 500 }
    );
  }
}