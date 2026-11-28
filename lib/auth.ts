import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
const COOKIE = "hasan_admin_session";
function sign(value: string) { return createHmac("sha256", process.env.ADMIN_SESSION_SECRET || "change-this-secret").update(value).digest("hex"); }
export function createSession() { const expires = String(Date.now() + 1000 * 60 * 60 * 24 * 7); return expires + "." + sign(expires); }
export function validSession(token?: string) {
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const expected = sign(expires);
  try { return timingSafeEqual(Buffer.from(signature), Buffer.from(expected)); } catch { return false; }
}
export function isAdminRequest() { return validSession(cookies().get(COOKIE)?.value); }
export const sessionCookieName = COOKIE;
