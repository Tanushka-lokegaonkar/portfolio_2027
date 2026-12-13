import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 150;
const MAX_MESSAGE_LENGTH = 2000;
const GENERIC_ERROR_MESSAGE = "Unable to send your message. Please try again.";

interface ContactPayload {
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

interface ResendApiErrorShape {
  name?: unknown;
  message?: unknown;
  statusCode?: unknown;
}

interface ResendApiResponseShape {
  id?: unknown;
  name?: unknown;
  message?: unknown;
  statusCode?: unknown;
  error?: ResendApiErrorShape | null;
}

function stripHeaderControlChars(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

function sanitizeMessageBody(value: string): string {
  return value.replace(/\0/g, "").replace(/\r\n/g, "\n").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(email: string, subject: string, message: string): string {
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #0b0d24; color: #f4f0ff; border: 1px solid #3c3468; border-radius: 12px;">
      <h2 style="margin: 0 0 16px; font-size: 20px; color: #ceb7ff;">New Portfolio Contact Message</h2>
      <p style="margin: 0 0 8px; font-size: 14px; color: #d8d2f2;"><strong>From:</strong> ${safeEmail}</p>
      <p style="margin: 0 0 16px; font-size: 14px; color: #d8d2f2;"><strong>Subject:</strong> ${safeSubject}</p>
      <div style="padding: 16px; background-color: #13183c; border: 1px solid #2e376d; border-radius: 8px; font-size: 14px; line-height: 1.6; color: #ffffff;">
        ${safeMessage}
      </div>
    </div>
  `.trim();
}

function extractSafeResendDiagnostics(
  httpStatus: number,
  parsed: ResendApiResponseShape | null,
) {
  const errObj = parsed?.error ?? parsed;
  const name =
    typeof errObj?.name === "string" ? errObj.name : "ResendApiError";
  const message =
    typeof errObj?.message === "string"
      ? errObj.message
      : `Resend responded with HTTP ${httpStatus}`;
  const statusCode =
    typeof errObj?.statusCode === "number" ? errObj.statusCode : httpStatus;

  return {
    name,
    message,
    statusCode,
    httpStatus,
  };
}

function mapResendFailureStatus(httpStatus: number): number {
  if (httpStatus === 429) return 429;
  if (httpStatus >= 500) return 502;
  if (httpStatus === 400 || httpStatus === 422) return 422;
  return 502;
}

/**
 * Handles contact form submissions via Resend without exposing server secrets
 * or allowing callers to override the recipient address.
 */
export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  // Honeypot check: silently accept bot submissions without sending mail
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const rawEmail = typeof body.email === "string" ? stripHeaderControlChars(body.email) : "";
  const rawSubject = typeof body.subject === "string" ? stripHeaderControlChars(body.subject) : "";
  const rawMessage = typeof body.message === "string" ? sanitizeMessageBody(body.message) : "";

  const fieldErrors: Partial<Record<"email" | "subject" | "message", string>> = {};

  if (!rawEmail) {
    fieldErrors.email = "Email is required.";
  } else if (rawEmail.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(rawEmail)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!rawSubject) {
    fieldErrors.subject = "Subject is required.";
  } else if (rawSubject.length > MAX_SUBJECT_LENGTH) {
    fieldErrors.subject = `Subject must be ${MAX_SUBJECT_LENGTH} characters or fewer.`;
  }

  if (!rawMessage) {
    fieldErrors.message = "Message is required.";
  } else if (rawMessage.length > MAX_MESSAGE_LENGTH) {
    fieldErrors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        error: "Please correct the highlighted fields.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactEmail = process.env.CONTACT_EMAIL?.trim();
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  const missingEnvVars: string[] = [];
  if (!resendApiKey) missingEnvVars.push("RESEND_API_KEY");
  if (!contactEmail) missingEnvVars.push("CONTACT_EMAIL");
  if (!contactFromEmail) missingEnvVars.push("CONTACT_FROM_EMAIL");

  if (missingEnvVars.length > 0) {
    console.error("[contact/route] Email service misconfigured.", {
      name: "ConfigurationError",
      message: "Missing required Resend environment variables.",
      statusCode: 503,
      missingEnvVars,
    });

    return NextResponse.json(
      { error: GENERIC_ERROR_MESSAGE },
      { status: 503 },
    );
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: contactFromEmail,
        to: [contactEmail],
        reply_to: rawEmail,
        subject: `[Portfolio Contact] ${rawSubject}`,
        html: buildEmailHtml(rawEmail, rawSubject, rawMessage),
        text: `From: ${rawEmail}\nSubject: ${rawSubject}\n\n${rawMessage}`,
      }),
    });

    const parsedBody = (await resendResponse
      .json()
      .catch(() => null)) as ResendApiResponseShape | null;

    if (!resendResponse.ok || parsedBody?.error) {
      const diagnostics = extractSafeResendDiagnostics(
        resendResponse.status,
        parsedBody,
      );

      console.error("[contact/route] Resend email delivery failed.", diagnostics);

      return NextResponse.json(
        { error: GENERIC_ERROR_MESSAGE },
        { status: mapResendFailureStatus(resendResponse.status) },
      );
    }

    if (typeof parsedBody?.id !== "string" || parsedBody.id.trim().length === 0) {
      console.error("[contact/route] Resend response missing accepted email ID.", {
        name: "UnexpectedResendResponse",
        message: "Resend returned 2xx without an accepted email id.",
        statusCode: resendResponse.status,
      });

      return NextResponse.json(
        { error: GENERIC_ERROR_MESSAGE },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { ok: true, message: "Message sent successfully! I'll get back to you soon." },
      { status: 200 },
    );
  } catch (error: unknown) {
    const err = error instanceof Error ? error : null;

    console.error("[contact/route] Failed to communicate with Resend.", {
      name: err?.name ?? "UnknownError",
      message: err?.message ?? "Unexpected error calling Resend API.",
      statusCode: 502,
    });

    return NextResponse.json(
      { error: GENERIC_ERROR_MESSAGE },
      { status: 502 },
    );
  }
}
