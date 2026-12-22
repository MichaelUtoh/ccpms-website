import { randomUUID } from "node:crypto";

export const runtime = "nodejs";

type Submission = {
  requestId?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  planId?: string;
  planName?: string;
  userRange?: string;
  monthlyPriceNgn?: number;
  businessNumber?: string;
  businessNumberStatus?: string;
  nin?: string;
  paymentStatus?: string;
  kycStatus?: string;
  kycAcknowledged?: boolean;
  captureType?: string;
  captureStatus?: string;
};

const json = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const endpoint = process.env.GOOGLE_SHEETS_WEB_APP_URL;
  const sharedSecret = process.env.GOOGLE_SHEETS_SHARED_SECRET;
  if (!endpoint || !sharedSecret) {
    return json({ success: false, error: "Preview submission is not configured yet." }, 503);
  }

  let url: URL;
  try {
    url = new URL(endpoint);
  } catch {
    return json({ success: false, error: "Submission service is misconfigured." }, 500);
  }
  if (url.protocol !== "https:" || url.hostname !== "script.google.com" || !url.pathname.includes("/macros/s/") || !url.pathname.endsWith("/exec")) {
    return json({ success: false, error: "Submission service is misconfigured." }, 500);
  }

  let data: Submission;
  try {
    data = (await request.json()) as Submission;
  } catch {
    return json({ success: false, error: "Invalid submission data." }, 400);
  }

  const email = typeof data.email === "string" ? data.email.trim() : "";
  const businessName = typeof data.businessName === "string" ? data.businessName.trim() : "";
  const phone = typeof data.phone === "string" ? data.phone.trim() : "";
  const validPlan = data.planId === "basic" || data.planId === "executive";
  if (!businessName || businessName.length > 200 || !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || phone.length > 40 || !validPlan) {
    return json({ success: false, error: "Enter a valid business name, email, phone number, and plan." }, 400);
  }
  if (typeof data.nin !== "string" || !/^\d{11}$/.test(data.nin) || data.kycAcknowledged !== true || !["camera", "sample"].includes(data.captureType ?? "")) {
    return json({ success: false, error: "Complete the preview identity step before submitting." }, 400);
  }

  const payload = {
    requestId: typeof data.requestId === "string" && data.requestId.length <= 100 ? data.requestId : randomUUID(),
    businessName,
    email,
    phone,
    planId: data.planId,
    planName: data.planId === "basic" ? "Basic" : "Executive",
    userRange: data.planId === "basic" ? "1 user" : "6–10 users",
    monthlyPriceNgn: data.planId === "basic" ? 6000 : 30000,
    businessNumber: "PENDING_NUMBER_ASSIGNMENT",
    businessNumberStatus: "pending",
    nin: data.nin,
    paymentStatus: "simulated",
    kycStatus: "preview_unverified",
    kycAcknowledged: true,
    captureType: data.captureType,
    captureStatus: "captured_no_image_stored",
    sharedSecret,
  };

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    const result = (await upstream.json()) as { success?: boolean; submissionId?: string; error?: string };
    if (!upstream.ok || result.success !== true) {
      return json({ success: false, error: result.error || "The submission service could not save this entry." }, 502);
    }
    return json({ success: true, submissionId: result.submissionId });
  } catch {
    return json({ success: false, error: "The submission service could not be reached. Please try again." }, 502);
  }
}
