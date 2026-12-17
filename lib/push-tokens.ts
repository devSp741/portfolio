import {
  DatabaseServiceError,
  isSupabaseConfigured,
  mapSupabaseHttpError,
  mapSupabaseNetworkError,
  supabaseFetch,
} from "./supabase-rest";

export interface AdminPushToken {
  id: string;
  token: string;
  device_label: string;
  user_agent?: string | null;
  created_at: string;
  updated_at: string;
}

declare global {
  var __admin_fcm_tokens_store: AdminPushToken[] | undefined;
}

if (!globalThis.__admin_fcm_tokens_store) {
  globalThis.__admin_fcm_tokens_store = [];
}

function isMissingTableResponse(status: number, bodyText: string): boolean {
  return (
    status === 404 ||
    bodyText.includes("PGRST205") ||
    bodyText.includes("42P01") ||
    /admin_fcm_tokens.*does not exist|could not find the table/i.test(bodyText)
  );
}

export async function getPushTokens(): Promise<{
  tokens: AdminPushToken[];
  tableMissing: boolean;
  dbReachable: boolean;
  dbError?: string;
}> {
  if (isSupabaseConfigured()) {
    try {
      const res = await supabaseFetch("admin_fcm_tokens?select=*&order=updated_at.desc");
      if (res) {
        if (res.ok) {
          return {
            tokens: (await res.json()) as AdminPushToken[],
            tableMissing: false,
            dbReachable: true,
          };
        }
        const errText = await res.text();
        if (isMissingTableResponse(res.status, errText)) {
          return {
            tokens: [],
            tableMissing: true,
            dbReachable: true,
          };
        }
        console.error("Supabase getPushTokens error:", errText);
        const mapped = mapSupabaseHttpError(res.status, errText);
        return {
          tokens: [],
          tableMissing: false,
          dbReachable: false,
          dbError: mapped.userMessage,
        };
      }
    } catch (err) {
      console.error("Failed to load push tokens from Supabase:", err);
      const mapped = mapSupabaseNetworkError(err);
      return {
        tokens: [],
        tableMissing: false,
        dbReachable: false,
        dbError: mapped.userMessage,
      };
    }
    return { tokens: [], tableMissing: false, dbReachable: false };
  }

  return {
    tokens: globalThis.__admin_fcm_tokens_store || [],
    tableMissing: false,
    dbReachable: true,
  };
}

export async function savePushToken(input: {
  token: string;
  deviceLabel?: string;
  userAgent?: string;
}): Promise<AdminPushToken> {
  const cleanToken = input.token.trim();
  const deviceLabel = (input.deviceLabel || "Web Browser").trim().slice(0, 80);
  const userAgent = (input.userAgent || "").slice(0, 300);
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    let res: Response | null;
    try {
      res = await supabaseFetch("admin_fcm_tokens?on_conflict=token", {
        method: "POST",
        extraHeaders: {
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=representation",
        },
        body: JSON.stringify({
          token: cleanToken,
          device_label: deviceLabel,
          user_agent: userAgent,
          updated_at: now,
        }),
      });
    } catch (err) {
      console.error("Supabase savePushToken network error:", err);
      throw mapSupabaseNetworkError(err);
    }

    if (res) {
      if (!res.ok) {
        const errText = await res.text();
        if (isMissingTableResponse(res.status, errText)) {
          throw new DatabaseServiceError(
            "Supabase table 'admin_fcm_tokens' is not created yet. Run the SQL migration shown below in Supabase SQL Editor or push to GitHub.",
            428
          );
        }
        console.error(`Supabase savePushToken HTTP error (${res.status}):`, errText);
        throw mapSupabaseHttpError(res.status, errText);
      }

      const rows = (await res.json()) as AdminPushToken[];
      if (rows[0]) return rows[0];
    }
  }

  const existing = (globalThis.__admin_fcm_tokens_store || []).find((t) => t.token === cleanToken);
  const entry: AdminPushToken = existing
    ? { ...existing, device_label: deviceLabel, user_agent: userAgent, updated_at: now }
    : {
        id: `tok_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        token: cleanToken,
        device_label: deviceLabel,
        user_agent: userAgent,
        created_at: now,
        updated_at: now,
      };

  globalThis.__admin_fcm_tokens_store = [
    entry,
    ...(globalThis.__admin_fcm_tokens_store || []).filter((t) => t.token !== cleanToken),
  ];
  return entry;
}

export async function deletePushToken(tokenOrId: { id?: string; token?: string }): Promise<boolean> {
  if (isSupabaseConfigured()) {
    try {
      const query = tokenOrId.id
        ? `admin_fcm_tokens?id=eq.${encodeURIComponent(tokenOrId.id)}`
        : tokenOrId.token
        ? `admin_fcm_tokens?token=eq.${encodeURIComponent(tokenOrId.token)}`
        : "";
      if (!query) return false;
      const res = await supabaseFetch(query, { method: "DELETE" });
      return Boolean(res?.ok);
    } catch (err) {
      console.error("Failed to delete push token from Supabase:", err);
      return false;
    }
  }

  if (globalThis.__admin_fcm_tokens_store) {
    globalThis.__admin_fcm_tokens_store = globalThis.__admin_fcm_tokens_store.filter((t) =>
      tokenOrId.id ? t.id !== tokenOrId.id : t.token !== tokenOrId.token
    );
  }
  return true;
}
