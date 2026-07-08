import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/notifications — recent notifications
export async function GET() {
  try {
    const items = await db.notificationLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
    });
    return NextResponse.json({ ok: true, items });
  } catch {
    return NextResponse.json({ ok: true, items: [] });
  }
}

// POST /api/notifications — create a notification (admin)
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { titleAr, titleEn, bodyAr, bodyEn, type } = body || {};
    if (!titleAr || !titleEn) {
      return NextResponse.json(
        { ok: false, error: "titleAr & titleEn required" },
        { status: 400 }
      );
    }
    const item = await db.notificationLog.create({
      data: {
        titleAr,
        titleEn,
        bodyAr: bodyAr ?? null,
        bodyEn: bodyEn ?? null,
        type: type ?? "info",
      },
    });
    return NextResponse.json({ ok: true, item });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: (e as Error).message },
      { status: 500 }
    );
  }
}
