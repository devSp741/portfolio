import {
  DatabaseServiceError,
  isSupabaseConfigured,
  mapSupabaseHttpError,
  mapSupabaseNetworkError,
  supabaseFetch,
} from "./supabase-rest";

export { DatabaseServiceError, isSupabaseConfigured };

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  project_type: string;
  budget: string;
  message: string;
  created_at: string;
  is_read: boolean;
}

declare global {
  var __contact_messages_store: ContactMessage[] | undefined;
}

if (!globalThis.__contact_messages_store) {
  globalThis.__contact_messages_store = [];
}

export async function saveMessage(data: {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}): Promise<{ success: boolean; id: string }> {
  if (isSupabaseConfigured()) {
    let res: Response | null;
    try {
      res = await supabaseFetch("contact_messages", {
        method: "POST",
        extraHeaders: {
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          project_type: data.projectType,
          budget: data.budget,
          message: data.message,
          is_read: false,
        }),
      });
    } catch (err) {
      console.error("Error communicating with Supabase:", err);
      throw mapSupabaseNetworkError(err);
    }

    if (res) {
      if (!res.ok) {
        const errorText = await res.text();
        console.error(`Supabase insert error (${res.status}):`, errorText);
        throw mapSupabaseHttpError(res.status, errorText);
      }

      const rows = await res.json();
      return { success: true, id: rows[0]?.id || "supabase-id" };
    }
  }

  // Fallback to in-memory store ONLY when Supabase env vars are not configured
  const newMsg: ContactMessage = {
    id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: data.name,
    email: data.email,
    project_type: data.projectType,
    budget: data.budget,
    message: data.message,
    created_at: new Date().toISOString(),
    is_read: false,
  };

  globalThis.__contact_messages_store = [
    newMsg,
    ...(globalThis.__contact_messages_store || []),
  ];

  return { success: true, id: newMsg.id };
}

export async function getMessagesWithStatus(): Promise<{
  messages: ContactMessage[];
  dbReachable: boolean;
  dbError?: string;
}> {
  if (isSupabaseConfigured()) {
    try {
      const res = await supabaseFetch("contact_messages?select=*&order=created_at.desc");
      if (res?.ok) {
        return {
          messages: (await res.json()) as ContactMessage[],
          dbReachable: true,
        };
      }
      if (res) {
        const errText = await res.text();
        console.error(`Supabase fetch messages error (${res.status}):`, errText);
        const mapped = mapSupabaseHttpError(res.status, errText);
        return {
          messages: [],
          dbReachable: false,
          dbError: mapped.userMessage,
        };
      }
    } catch (err) {
      console.error("Failed to fetch messages from Supabase:", err);
      const mapped = mapSupabaseNetworkError(err);
      return {
        messages: [],
        dbReachable: false,
        dbError: mapped.userMessage,
      };
    }
  }

  return {
    messages: globalThis.__contact_messages_store || [],
    dbReachable: true,
  };
}

export async function getMessages(): Promise<ContactMessage[]> {
  const { messages } = await getMessagesWithStatus();
  return messages;
}

export async function markMessageRead(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    try {
      const res = await supabaseFetch(`contact_messages?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        extraHeaders: {
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ is_read: true }),
      });
      return Boolean(res?.ok);
    } catch (err) {
      console.error("Error updating message in Supabase:", err);
      return false;
    }
  }

  if (globalThis.__contact_messages_store) {
    globalThis.__contact_messages_store = globalThis.__contact_messages_store.map((m) =>
      m.id === id ? { ...m, is_read: true } : m
    );
  }
  return true;
}

export async function deleteMessage(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    try {
      const res = await supabaseFetch(`contact_messages?id=eq.${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      return Boolean(res?.ok);
    } catch (err) {
      console.error("Error deleting message in Supabase:", err);
      return false;
    }
  }

  if (globalThis.__contact_messages_store) {
    globalThis.__contact_messages_store = globalThis.__contact_messages_store.filter(
      (m) => m.id !== id
    );
  }
  return true;
}
