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
      "Database is temporarily paused or waking up. Please retry in a moment or email directly.",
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

