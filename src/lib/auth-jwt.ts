import { env } from "@/env";
import { UserRole } from "@/generated/prisma/enums";
import { jwtVerify, SignJWT, type JWTPayload } from "jose";

export interface AuthTokenPayload extends JWTPayload {
  userId: string;
  email: string;
  role: UserRole;
}

const encodedSecret = new TextEncoder().encode(env.JWT_SECRET);

/**
 * Cryptographically signs a JWT using HMAC-SHA256(HS256).
 * fullly Compatible with Next.js Edge middleware and Node.js runtimes.
 */

export async function signToken(
  payload: Omit<AuthTokenPayload, "iat" | "exp">,
  expiresIn: string = "7d",
): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(encodedSecret);
}

/**
 * Cryptographically verifies and parses an incoming JWT string
 * Returns null if the token is tempered, invalid, or expired
 */

export async function verifyToken(
  token: string,
): Promise<AuthTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, encodedSecret, {
      algorithms: ["HS256"],
    });
    return payload as AuthTokenPayload;
  } catch {
    return null;
  }
}
