import { NextResponse } from "next/server";
import { authenticateAdminRequest } from "../../../../lib/admin-auth";
import {
  getFirebaseProjectId,
  isFirebaseServerConfigured,
  sendFcmNotificationToAdmins,
} from "../../../../lib/firebase-admin";
import { DatabaseServiceError } from "../../../../lib/supabase-rest";
import { deletePushToken, getPushTokens, savePushToken } from "../../../../lib/push-tokens";

function getClientEnvStatus() {
  const required = [
    "NEXT_PUBLIC_FIREBASE_API_KEY",
    "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
    "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
    "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
    "NEXT_PUBLIC_FIREBASE_APP_ID",
    "NEXT_PUBLIC_FIREBASE_VAPID_KEY",
  ];
  const missing = required.filter((k) => !process.env[k]?.trim());
  return {
    clientConfigured: missing.length === 0,
    missingClientKeys: missing,
  };
}

export async function GET(request: Request) {
  if (!authenticateAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [{ tokens, tableMissing, dbReachable, dbError }, clientStatus] = await Promise.all([
      getPushTokens(),
      Promise.resolve(getClientEnvStatus()),
    ]);

    return NextResponse.json({
      success: true,
      serverConfigured: isFirebaseServerConfigured(),
      firebaseProjectId: getFirebaseProjectId(),
      tableMissing,
      dbReachable,
      dbError: dbError || null,
      tokens,
      ...clientStatus,
    });
  } catch (error) {
    console.error("API /api/admin/fcm-token GET error:", error);
    return NextResponse.json({ error: "Failed to load push settings" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!authenticateAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { token?: string; deviceLabel?: string };
    if (!body.token || typeof body.token !== "string" || body.token.trim().length < 20) {
      return NextResponse.json({ error: "Invalid FCM registration token." }, { status: 400 });
    }

    const userAgent = request.headers.get("user-agent") || "";
    const saved = await savePushToken({
      token: body.token,
      deviceLabel: body.deviceLabel,
      userAgent,
    });

    return NextResponse.json({ success: true, token: saved });
  } catch (error) {
    console.error("API /api/admin/fcm-token POST error:", error);
    if (error instanceof DatabaseServiceError) {
      return NextResponse.json({ error: error.userMessage }, { status: error.status });
    }
    return NextResponse.json({ error: "Failed to save FCM token." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!authenticateAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const summary = await sendFcmNotificationToAdmins({
      title: "Test Alert — Portfolio Admin",
      body: "Firebase FCM push notifications are working properly on this device!",
      link: "/admin",
      data: { type: "test" },
    });

    return NextResponse.json({ success: summary.sent > 0, summary });
  } catch (error) {
    console.error("API /api/admin/fcm-token PATCH error:", error);
    return NextResponse.json({ error: "Failed to dispatch test notification." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!authenticateAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const token = searchParams.get("token");

    if (!id && !token) {
      return NextResponse.json({ error: "Missing token or id parameter" }, { status: 400 });
    }

    const success = await deletePushToken({
      id: id || undefined,
      token: token || undefined,
    });
    return NextResponse.json({ success });
  } catch (error) {
    console.error("API /api/admin/fcm-token DELETE error:", error);
    return NextResponse.json({ error: "Failed to remove token" }, { status: 500 });
  }
}

