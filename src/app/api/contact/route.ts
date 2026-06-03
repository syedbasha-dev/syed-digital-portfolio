import { NextResponse } from "next/server";
import { isValidContactPayload, sendContactEmail } from "@/lib/mail";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    if (!isValidContactPayload(body)) {
      return NextResponse.json(
        { error: "Please provide a valid name, email, and message." },
        { status: 400 },
      );
    }

    await sendContactEmail({
      name: body.name.trim(),
      email: body.email.trim(),
      message: body.message.trim(),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);

    const message =
      error instanceof Error && error.message.includes("not configured")
        ? "Email service is not configured yet."
        : "Unable to send your message right now. Please try again or email directly.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
