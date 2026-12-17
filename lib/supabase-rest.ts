const SUPABASE_TIMEOUT_MS = 8500;

export class DatabaseServiceError extends Error {
  status: number;
  userMessage: string;

  constructor(userMessage: string, status = 503) {
    super(userMessage);
    this.name = "DatabaseServiceError";
    this.status = status;
    this.userMessage = userMessage;
  }
}

export function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return { url: url?.replace(/\/$/, ""), key };
}

export function isSupabaseConfigured(): boolean {
  const { url, key } = getSupabaseConfig();
  return Boolean(url && key);
}

/**
 * Shared REST fetch helper for Supabase tables with timeout protection and key-format awareness.
 */
export async function supabaseFetch(
  path: string,
  options: RequestInit & { extraHeaders?: Record<string, string> } = {}
): Promise<Response | null> {
  const { url, key } = getSupabaseConfig();
  if (!url || !key) {
    return null;
  }

  const { extraHeaders, ...fetchOptions } = options;
  const headers: Record<string, string> = {
    apikey: key,
    ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
    ...extraHeaders,
  };

  return fetch(`${url}/rest/v1/${path}`, {
    ...fetchOptions,
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(SUPABASE_TIMEOUT_MS),
  });
}

export function mapSupabaseHttpError(status: number, errorText: string): DatabaseServiceError {
  if (status === 540 || /paused|inactive/i.test(errorText)) {
    return new DatabaseServiceError(
      "Database project is paused or waking up in Supabase. Please retry in a few moments.",
      503
    );
  }
  if (status === 401 || status === 403) {
    return new DatabaseServiceError(
      "Database rejected the request due to an authentication or permission issue.",
      502
    );
  }
  return new DatabaseServiceError(
    `Database could not complete the request (error ${status}). Please try again or email directly.`,
    502
  );
}

export function mapSupabaseNetworkError(err: unknown): DatabaseServiceError {
  if (err instanceof DatabaseServiceError) {
    return err;
  }
  if (err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")) {
    return new DatabaseServiceError(
      "Database took too long to respond (connection timed out). Please try again shortly.",
      504
    );
  }

  const rawCause =
    err instanceof Error && "cause" in err && err.cause instanceof Error
      ? err.cause.message
      : err instanceof Error
      ? err.message
      : "";

  if (/ENOTFOUND|getaddrinfo|could not resolve/i.test(rawCause)) {
    return new DatabaseServiceError(
      "Database host is unreachable (Supabase project may be paused or DNS is still resuming).",
      503
    );
  }

  return new DatabaseServiceError(
    "Unable to reach the database server right now. Please try again shortly or email directly.",
    503
  );
}

export interface SupabasePingResult {
  configured: boolean;
  reachable: boolean;
  status: "connected" | "unreachable" | "demo";
  latencyMs: number;
  error?: string;
}

/**
 * Executes a lightweight read query against Supabase Postgres to keep the project active
 * and verify live database connectivity.
 */
export async function pingSupabaseDatabase(): Promise<SupabasePingResult> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      reachable: false,
      status: "demo",
      latencyMs: 0,
    };
  }

  const startedAt = Date.now();
  try {
    const res = await supabaseFetch("contact_messages?select=id&limit=1", {
      method: "GET",
    });
    const latencyMs = Date.now() - startedAt;

    if (!res) {
      return { configured: false, reachable: false, status: "demo", latencyMs };
    }

    if (!res.ok) {
      const errorText = await res.text();
      const mapped = mapSupabaseHttpError(res.status, errorText);
      return {
        configured: true,
        reachable: false,
        status: "unreachable",
        latencyMs,
        error: mapped.userMessage,
      };
    }

    return {
      configured: true,
      reachable: true,
      status: "connected",
      latencyMs,
    };
  } catch (err) {
    const latencyMs = Date.now() - startedAt;
    const mapped = mapSupabaseNetworkError(err);
    return {
      configured: true,
      reachable: false,
      status: "unreachable",
      latencyMs,
      error: mapped.userMessage,
    };
  }
}
