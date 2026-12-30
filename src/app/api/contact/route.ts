import { NextResponse } from "next/server";
import { sendContactEmail, sendContactConfirmation } from "@/lib/email";
import { validateContactForm } from "@/lib/contact";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = validateContactForm(body);

    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { name, email, phone, trade, message } = validation.data;

    const [notificationSent] = await Promise.all([
      sendContactEmail({ name, email, phone, trade, message }),
      sendContactConfirmation(email),
    ]);

    // Submission is accepted even when outgoing email delivery is unavailable;
    // emailDelivered=false lets the browser offer an email-app fallback.
    return NextResponse.json({ success: true, emailDelivered: notificationSent });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}