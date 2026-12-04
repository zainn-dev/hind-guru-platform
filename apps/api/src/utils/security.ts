import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import type { UserRole } from "@hind-guru/types";
import { env } from "../config/env";

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
  type: "access" | "refresh";
  jti?: string;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function signAccessToken(userId: string, email: string, role: UserRole): string {
  return jwt.sign({ sub: userId, email, role, type: "access" } satisfies JwtPayload, env.jwtAccessSecret, {
    expiresIn: env.accessTtlSeconds,
  });
}

export function signRefreshToken(userId: string, email: string, role: UserRole, jti: string): string {
  return jwt.sign(
    { sub: userId, email, role, type: "refresh", jti } satisfies JwtPayload,
    env.jwtRefreshSecret,
    { expiresIn: env.refreshTtlSeconds }
  );
}

export function verifyAccessToken(token: string): JwtPayload {
  const decoded = jwt.verify(token, env.jwtAccessSecret) as JwtPayload;
  if (decoded.type !== "access") {
    throw new Error("Invalid token type");
  }
  return decoded;
}

export function verifyRefreshToken(token: string): JwtPayload {
  const decoded = jwt.verify(token, env.jwtRefreshSecret) as JwtPayload;
  if (decoded.type !== "refresh") {
    throw new Error("Invalid token type");
  }
  return decoded;
}
