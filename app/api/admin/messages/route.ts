import { NextResponse } from "next/server";
import { authenticateAdminRequest } from "../../../../lib/admin-auth";
import {
  getMessagesWithStatus,
  markMessageRead,
  deleteMessage,
  isSupabaseConfigured,
} from "../../../../lib/messages";

export async function GET(request: Request) {
  if (!authenticateAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { messages, dbReachable, dbError } = await getMessagesWithStatus();
    return NextResponse.json({
      success: true,
      isSupabaseConnected: isSupabaseConfigured(),
      dbReachable,
      dbError: dbError || null,
      total: messages.length,
      unread: messages.filter((m) => !m.is_read).length,
      messages,
    });
  } catch (error) {
    console.error("API /api/admin/messages GET error:", error);
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!authenticateAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id } = body;
    if (!id) {
      return NextResponse.json({ error: "Missing message id" }, { status: 400 });
    }

    const success = await markMessageRead(id);
    return NextResponse.json({ success });
  } catch (error) {
    console.error("API /api/admin/messages PATCH error:", error);
    return NextResponse.json({ error: "Failed to update message" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!authenticateAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing message id" }, { status: 400 });
    }

    const success = await deleteMessage(id);
    return NextResponse.json({ success });
  } catch (error) {
    console.error("API /api/admin/messages DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete message" }, { status: 500 });
  }
}
