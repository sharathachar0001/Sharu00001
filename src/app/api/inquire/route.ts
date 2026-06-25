import { NextResponse } from "next/server";

type Inquiry = {
  name?: string;
  whatsapp?: string;
  email?: string;
  weddingDate?: string;
  venueCity?: string;
  events?: string[];
  coverage?: string;
  budgetRange?: string;
  message?: string;
};

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(request: Request) {
  let data: Inquiry;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Server-side validation.
  if (!data.name?.trim()) return NextResponse.json({ error: "Name is required." }, { status: 400 });
  if (!data.whatsapp?.trim()) return NextResponse.json({ error: "WhatsApp number is required." }, { status: 400 });
  if (!data.email || !isEmail(data.email)) return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  if (!data.coverage?.trim()) return NextResponse.json({ error: "Please select coverage." }, { status: 400 });

  const webhook = process.env.N8N_WEBHOOK_URL;
  if (!webhook) {
    // Don't block the UI — log and still confirm to the user.
    console.error("N8N_WEBHOOK_URL is not set; inquiry received but not forwarded.");
    return NextResponse.json({ ok: true, forwarded: false });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString(), source: "vajravows.com" }),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true, forwarded: true });
  } catch (err) {
    console.error("Failed to forward inquiry to n8n:", err);
    return NextResponse.json({ error: "We couldn't send your inquiry right now. Please try WhatsApp or email." }, { status: 502 });
  }
}
