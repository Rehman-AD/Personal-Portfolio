// Contact form endpoint. Sends the message to your inbox with Resend (https://resend.com).
// Set RESEND_API_KEY and CONTACT_TO_EMAIL in Vercel → Project → Settings → Environment Variables.
// Optional: CONTACT_FROM_EMAIL (a sender on a domain you verified in Resend).

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ message: "Invalid form data." }, { status: 400 });
  }

  const get = (k: string) => String(form.get(k) ?? "").trim();
  const name = get("name").slice(0, 100);
  const email = get("email").slice(0, 200);
  const message = get("message").slice(0, 5000);
  const topic = get("topic").slice(0, 60) || "General";

  if (get("company")) return Response.json({ ok: true }); // honeypot filled: quietly ignore bots
  if (!name || !message || !isEmail(email)) {
    return Response.json({ message: "Please add your name, a valid email and a message." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    return Response.json({ message: "The contact form isn't set up yet. Please email me directly." }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Portfolio: ${topic} from ${name}`,
      html: `<p><b>${esc(name)}</b> (${esc(email)}) · ${esc(topic)}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
      text: `${name} (${email}) · ${topic}\n\n${message}`,
    }),
  });

  if (!res.ok) return Response.json({ message: "Couldn't send right now. Please email me directly." }, { status: 502 });
  return Response.json({ ok: true });
}
