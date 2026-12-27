"use client";

import { Copy, Link2, MessageSquareText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { C, F, invitation as inv } from "../data";
import { buildInvite, PREFIXES, type PrefixLabel } from "../lib/guest";

const greeting = (name: string) => `Dear ${name} ❤️`;

const fullMessage = (name: string, link: string) => `${greeting(name)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${inv.groom} & ${inv.bride}`;

const label = "mb-1.5 block text-sm font-medium";
const field = "w-full rounded-lg px-4 py-3 text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A6151]";
const fieldStyle = { background: C.bg, border: "1px solid rgba(199, 162, 75, 0.55)", color: C.ink };
const button =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6151] disabled:cursor-not-allowed disabled:opacity-40";

export default function LinkGenerator() {
  const [prefix, setPrefix] = useState<PrefixLabel>("Mr.");
  const [name, setName] = useState("");
  const [invite, setInvite] = useState<ReturnType<typeof buildInvite> | null>(null);
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const generate = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) setInvite(buildInvite(window.location.origin, prefix, name));
  };

  const copy = async (text: string, done: string) => {
    let msg = done;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      msg = "Couldn't copy. Please select the text and copy it.";
    }
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 2400);
  };

  return (
    <main className="min-h-screen px-5 py-10 sm:py-16" style={{ background: C.bg, color: C.ink, fontFamily: F.sans }}>
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl" style={{ fontFamily: F.marcellus, color: C.green }}>
          Invitation links
        </h1>
        <p className="mt-1 text-sm" style={{ color: "#5F6760" }}>
          {inv.bride} &amp; {inv.groom}, {inv.dateLong}
        </p>

        <form onSubmit={generate} className="mt-8 rounded-2xl p-5 sm:p-7" style={{ background: C.card, border: "1px solid rgba(199, 162, 75, 0.35)" }}>
          <div className="grid gap-5 sm:grid-cols-[10rem_1fr]">
            <div>
              <label htmlFor="prefix" className={label}>
                Select prefix
              </label>
              <select
                id="prefix"
                value={prefix}
                onChange={(e) => {
                  setPrefix(e.target.value as PrefixLabel);
                  setInvite(null); // the old link no longer matches the form
                }}
                className={field}
                style={fieldStyle}
              >
                {PREFIXES.map((p) => (
                  <option key={p.label}>{p.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="guest" className={label}>
                Guest name
              </label>
              <input
                id="guest"
                type="text"
                required
                maxLength={60}
                autoComplete="off"
                placeholder="e.g. Sanjaya"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setInvite(null);
                }}
                className={field}
                style={fieldStyle}
              />
            </div>
          </div>
          <button type="submit" disabled={!name.trim()} className={`${button} mt-6 w-full`} style={{ background: C.green, color: C.cream }}>
            <Link2 className="h-4 w-4" aria-hidden /> Generate Link
          </button>
        </form>

        <section className="mt-6 rounded-2xl p-5 sm:p-7" style={{ background: C.card, border: "1px solid rgba(199, 162, 75, 0.35)" }}>
          {invite ? (
            <>
              <h2 className={label}>Generated link</h2>
              <a href={invite.link} target="_blank" rel="noopener noreferrer" className="block break-all rounded-lg px-4 py-3 text-sm underline underline-offset-4" style={{ ...fieldStyle, color: C.greenDark }}>
                {invite.link}
              </a>
              <h2 className={`${label} mt-5`}>Message preview</h2>
              <p className="whitespace-pre-wrap rounded-lg px-4 py-3 text-sm leading-relaxed [overflow-wrap:anywhere]" style={fieldStyle}>
                {fullMessage(invite.displayName, invite.link)}
              </p>
            </>
          ) : (
            <p className="text-sm" style={{ color: "#5F6760" }}>
              Enter a guest name and generate a link to see the message here.
            </p>
          )}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={!invite}
              onClick={() => invite && copy(invite.link, "Link copied!")}
              className={button}
              style={{ border: `1px solid ${C.green}`, color: C.green }}
            >
              <Copy className="h-4 w-4" aria-hidden /> Copy Link Only
            </button>
            <button
              type="button"
              disabled={!invite}
              onClick={() => invite && copy(fullMessage(invite.displayName, invite.link), "Message copied!")}
              className={button}
              style={{ background: C.green, border: `1px solid ${C.green}`, color: C.cream }}
            >
              <MessageSquareText className="h-4 w-4" aria-hidden /> Copy Full Message
            </button>
          </div>
        </section>
      </div>

      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center px-5">
        {toast && (
          <span className="rounded-full px-5 py-2.5 text-sm" style={{ background: C.greenDark, color: C.cream }}>
            {toast}
          </span>
        )}
      </div>
    </main>
  );
}
