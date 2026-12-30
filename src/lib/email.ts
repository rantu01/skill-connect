import { EMAIL } from "@/lib/contact";

const FROM = `Skills Connect <${EMAIL}>`;

type ResendEmailPayload = {
  from: string;
  to: string;
  subject: string;
  html: string;
  reply_to?: string;
  attachments?: { filename: string; content: string }[];
};

/**
 * Sends through Resend without throwing on missing credentials or provider
 * errors. Returns false so callers can offer an email-app fallback instead of
 * failing the visitor's submission. Never logs API keys or personal data.
 */
async function sendResendEmail(payload: ResendEmailPayload, label: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn(`[email] ${label} skipped: RESEND_API_KEY is not configured`);
    return false;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error(`[email] ${label} delivery failed`, { status: res.status });
      return false;
    }
    return true;
  } catch (err) {
    console.error(`[email] ${label} delivery error`, {
      message: err instanceof Error ? err.message : String(err),
    });
    return false;
  }
}

export async function sendContactEmail(data: { name: string; email: string; phone: string; trade: string; message: string }): Promise<boolean> {
  if (process.env.NODE_ENV === "development") {
    console.log("[DEV EMAIL] New RPL enquiry notification (development mode)");
    return true;
  }
  return sendResendEmail(
    {
      from: FROM,
      to: EMAIL,
      subject: data.trade ? `New RPL enquiry — ${data.trade}` : "New RPL enquiry",
      reply_to: data.email,
      html: `<p><strong>Name:</strong> ${data.name}</p><p><strong>Email:</strong> ${data.email}</p><p><strong>Phone:</strong> ${data.phone}</p><p><strong>Trade:</strong> ${data.trade || "—"}</p><p><strong>Message:</strong> ${data.message}</p>`,
    },
    "contact notification"
  );
}

export async function sendContactConfirmation(toEmail: string): Promise<boolean> {
  if (process.env.NODE_ENV === "development") {
    console.log("[DEV EMAIL] Contact confirmation (development mode)");
    return true;
  }
  return sendResendEmail(
    {
      from: FROM,
      to: toEmail,
      subject: "Thanks for your enquiry",
      html: "<p>Thanks for contacting Skills Connect. We&apos;ll review your enquiry and get back to you soon.</p>",
    },
    "contact confirmation"
  );
}

export type SkillsCheckEmailAttachment = {
  filename: string;
  contentBase64: string;
};

export async function sendSkillsCheckEmail(data: {
  industry: string;
  qualification: string;
  years: string;
  location: string;
  state: string;
  hasFormal: string;
  formalDetails: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  questions: string;
  cv?: SkillsCheckEmailAttachment | null;
}): Promise<boolean> {
  if (process.env.NODE_ENV === "development") {
    console.log(
      "[DEV EMAIL] New skills check notification (development mode)",
      data.cv ? `| CV: ${data.cv.filename}` : "| No CV"
    );
    return true;
  }
  return sendResendEmail(
    {
      from: FROM,
      to: EMAIL,
      subject: `New 60-second skills check — ${data.qualification}`,
      reply_to: data.email,
      html: `<p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p><p><strong>Email:</strong> ${data.email}</p><p><strong>Phone:</strong> ${data.phone}</p><p><strong>Industry:</strong> ${data.industry}</p><p><strong>Qualification:</strong> ${data.qualification}</p><p><strong>Experience:</strong> ${data.years} (${data.location})</p><p><strong>State:</strong> ${data.state}</p><p><strong>Formal qualifications:</strong> ${data.hasFormal}${data.formalDetails ? ` — ${data.formalDetails}` : ""}</p><p><strong>Questions:</strong> ${data.questions || "—"}</p>${data.cv ? `<p><strong>CV attached:</strong> ${data.cv.filename}</p>` : ""}`,
      ...(data.cv ? { attachments: [{ filename: data.cv.filename, content: data.cv.contentBase64 }] } : {}),
    },
    "skills check notification"
  );
}

export async function sendSkillsCheckConfirmation(
  toEmail: string,
  firstName: string,
  qualification: string
): Promise<boolean> {
  if (process.env.NODE_ENV === "development") {
    console.log("[DEV EMAIL] Skills check confirmation (development mode)");
    return true;
  }
  return sendResendEmail(
    {
      from: FROM,
      to: toEmail,
      subject: "Thanks for completing your free skills check",
      html: `<p>Hi ${firstName},</p><p>Thanks for completing your free 60-second skills check for <strong>${qualification}</strong>.</p><p>A Skills Connect consultant will be in touch shortly.</p>`,
    },
    "skills check confirmation"
  );
}
