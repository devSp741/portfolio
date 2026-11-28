/**
 * Shared server-side admin authentication verification using ADMIN_SECRET.
 */
export function authenticateAdminRequest(request: Request): boolean {
  const adminSecret = process.env.ADMIN_SECRET || "satyam2026";
  const authHeader = request.headers.get("authorization");
  const xAdminKey = request.headers.get("x-admin-key");

  if (xAdminKey && xAdminKey === adminSecret) {
    return true;
  }

  if (authHeader) {
    const token = authHeader.replace(/^Bearer\s+/i, "").trim();
    if (token === adminSecret) {
      return true;
    }
  }

  return false;
}

