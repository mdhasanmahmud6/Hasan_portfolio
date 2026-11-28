import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
const COOKIE = "hasan_admin_session";
function sign(value: string) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured.");
  return createHmac("sha256", secret).update(value).digest("hex");
}
export function createSession() {
  const expires = String(Date.now() + 1000 * 60 * 60 * 24 * 7);
  return expires + "." + sign(expires);
}
export function validSession(token?: string) {
  if (!token || !process.env.ADMIN_SESSION_SECRET) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || !/^\d+$/.test(expires) || Number(expires) < Date.now()) return false;
  const expected = sign(expires);
  try {
    const a = Buffer.from(signature, "hex");
    const b = Buffer.from(expected, "hex");
    return a.length === b.length && timingSafeEqual(a, b);
  } catch { return false; }
}
export function isAdminRequest() {
  try { return validSession(cookies().get(COOKIE)?.value); } catch { return false; }
}
export const sessionCookieName = COOKIE;
