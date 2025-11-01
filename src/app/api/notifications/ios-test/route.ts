import { NextResponse } from "next/server";

export async function GET() {
  try {
    // تست مخصوص iOS Background Notifications
    const iosTestNotification = {
      title: "🍎 iOS Background Test",
      message: `Background notification test - ${new Date().toLocaleTimeString("fa-IR")}`,
      url: "/class",
      icon: "/icon512_rounded.png",
      badge: "/icon512_maskable.png",
      tag: `ios-bg-test-${Date.now()}`,
    };

    // ارسال نوتیفیکیشن
    const baseUrl =
      process.env.NEXTAUTH_URL || process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000";

    const response = await fetch(`${baseUrl}/api/notifications/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(iosTestNotification),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const result = await response.json();

    return NextResponse.json({
      success: true,
      message: "iOS Background test notification sent",
      timestamp: new Date().toISOString(),
      notification: iosTestNotification,
      result,
    });
  } catch (error) {
    console.error("[API] iOS Background test error:", error);
    return NextResponse.json(
      {
        error: "Failed to send iOS background test notification",
        details: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
