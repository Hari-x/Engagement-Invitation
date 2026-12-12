import { NextResponse } from "next/server";

interface RsvpRequestBody {
  name?: unknown;
  guestName?: unknown;
  phone?: unknown;
  phoneNumber?: unknown;
  response?: unknown;
  guests?: unknown;
  message?: unknown;
}

type CanonicalResponse = "Joyfully Accepts" | "Regretfully Declines";

function normalizeResponse(raw: unknown): CanonicalResponse | null {
  if (typeof raw !== "string") return null;
  const val = raw.trim();
  if (val === "Joyfully Accepts" || val.toUpperCase() === "YES") {
    return "Joyfully Accepts";
  }
  if (val === "Regretfully Declines" || val.toUpperCase() === "NO") {
    return "Regretfully Declines";
  }
  return null;
}

export async function POST(request: Request) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    console.error("[RSVP] Missing GOOGLE_SHEETS_WEBHOOK_URL environment variable.");
    return NextResponse.json(
      { error: "RSVP service is not configured." },
      { status: 500 }
    );
  }

  let body: RsvpRequestBody;
  try {
    body = (await request.json()) as RsvpRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const rawName =
    typeof body.name === "string"
      ? body.name
      : typeof body.guestName === "string"
        ? body.guestName
        : "";
  const name = rawName.trim();
  if (!name) {
    return NextResponse.json(
      { error: "Please enter your name." },
      { status: 400 }
    );
  }

  const rawPhone =
    typeof body.phone === "string"
      ? body.phone
      : typeof body.phoneNumber === "string"
        ? body.phoneNumber
        : "";
  const phone = rawPhone.trim();
  if (phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json(
      { error: "Please enter a valid phone number." },
      { status: 400 }
    );
  }

  const response = normalizeResponse(body.response);
  if (!response) {
    return NextResponse.json(
      { error: "Please select whether you will be attending." },
      { status: 400 }
    );
  }

  const message =
    typeof body.message === "string" ? body.message.trim().slice(0, 280) : "";
  const guests =
    response === "Regretfully Declines" ? 0 : Number(body.guests || 1);

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      redirect: "follow",
      cache: "no-store",
      body: JSON.stringify({
        name,
        phone,
        response,
        guests,
        message,
      }),
    });

    const text = await upstream.text();
    let result: { status?: string; message?: string } | null = null;
    try {
      result = JSON.parse(text) as { status?: string; message?: string };
    } catch {
      console.error("[RSVP] Failed to parse Apps Script response:", upstream.status, text);
      return NextResponse.json(
        { error: "Unable to record your RSVP right now. Please try again." },
        { status: 500 }
      );
    }

    if (!upstream.ok || !result || result.status === "error") {
      console.error(
        "[RSVP] Apps Script error:",
        upstream.status,
        result?.message || text
      );
      return NextResponse.json(
        { error: "Unable to record your RSVP right now. Please try again." },
        { status: 500 }
      );
    }

    const normalizedStatus =
      result.status === "updated" || result.status === "UPDATED"
        ? "updated"
        : result.status === "created" || result.status === "SUCCESS"
          ? "created"
          : null;

    if (!normalizedStatus) {
      console.error("[RSVP] Unexpected Apps Script status:", text);
      return NextResponse.json(
        { error: "Unable to record your RSVP right now. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      status: normalizedStatus,
    });
  } catch (err) {
    console.error("[RSVP] Fetch to Apps Script failed:", err);
    return NextResponse.json(
      { error: "Unable to record your RSVP right now. Please try again." },
      { status: 500 }
    );
  }
}
