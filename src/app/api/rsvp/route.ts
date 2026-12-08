import { NextResponse } from "next/server";
import {
  formatIstTimestamp,
  normalizeIndianPhone,
  validateGuestName,
  type RsvpResponseValue,
} from "@/lib/rsvp-validation";
import { recordDevRsvp } from "@/lib/rsvp-dev-store";

interface RsvpRequestBody {
  guestName?: unknown;
  phoneNumber?: unknown;
  response?: unknown;
  message?: unknown;
}

const DUPLICATE_MESSAGE =
  "This phone number has already been used to submit an RSVP.";

export async function POST(request: Request) {
  let body: RsvpRequestBody;
  try {
    body = (await request.json()) as RsvpRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const rawResponse =
    typeof body.response === "string" ? body.response.trim().toUpperCase() : "";
  if (rawResponse !== "YES" && rawResponse !== "NO") {
    return NextResponse.json(
      { ok: false, error: "Please select whether you will be attending." },
      { status: 400 }
    );
  }
  const responseValue: RsvpResponseValue = rawResponse;

  const rawName = typeof body.guestName === "string" ? body.guestName : "";
  const nameResult = validateGuestName(rawName);
  if (!nameResult.valid) {
    return NextResponse.json(
      { ok: false, error: nameResult.error },
      { status: 400 }
    );
  }

  const rawPhone = typeof body.phoneNumber === "string" ? body.phoneNumber : "";
  const phoneResult = normalizeIndianPhone(rawPhone);
  if (!phoneResult.valid) {
    return NextResponse.json(
      { ok: false, error: phoneResult.error },
      { status: 400 }
    );
  }

  const message =
    typeof body.message === "string" ? body.message.trim().slice(0, 280) : "";

  const { submissionDate, submissionTime } = formatIstTimestamp();
  const payload = {
    guestName: nameResult.value,
    phoneNumber: phoneResult.normalized,
    response: responseValue,
    message,
    submissionDate,
    submissionTime,
  };

  const appsScriptUrl =
    process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim() ||
    process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  const webhookSecret = process.env.RSVP_WEBHOOK_SECRET?.trim() ?? "";

  if (!appsScriptUrl) {
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        {
          ok: false,
          error:
            "RSVP service is not connected to Google Sheets yet. Please contact the hosts.",
        },
        { status: 503 }
      );
    }

    // Development-only mutex-protected local store so the full RSVP & duplicate
    // prevention flow can be tested before Google Apps Script is authorized.
    const devResult = await recordDevRsvp(payload);
    if (devResult.status === "DUPLICATE") {
      return NextResponse.json(
        { ok: false, code: "DUPLICATE", error: DUPLICATE_MESSAGE },
        { status: 409 }
      );
    }

    return NextResponse.json({
      ok: true,
      response: responseValue,
      mode: "development-local",
    });
  }

  try {
    const upstream = await fetch(appsScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payload,
        secret: webhookSecret,
      }),
      cache: "no-store",
    });

    const data = (await upstream.json().catch(() => null)) as {
      status?: string;
      message?: string;
    } | null;

    if (!upstream.ok || !data) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to record your RSVP right now. Please try again in a moment.",
        },
        { status: 502 }
      );
    }

    if (data.status === "DUPLICATE") {
      return NextResponse.json(
        { ok: false, code: "DUPLICATE", error: DUPLICATE_MESSAGE },
        { status: 409 }
      );
    }

    if (data.status !== "SUCCESS") {
      return NextResponse.json(
        {
          ok: false,
          error:
            data.message ||
            "Unable to record your RSVP right now. Please try again.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      response: responseValue,
      mode: "google-sheets",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Network error while submitting your RSVP. Please try again shortly.",
      },
      { status: 502 }
    );
  }
}
