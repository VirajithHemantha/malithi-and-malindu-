"use client";

import { Heart, Send } from "lucide-react";
import { useState } from "react";
import { C, F } from "../data";
import { SAVE_ERROR, saveToSheet } from "../lib/sheet";
import { Reveal, SectionTitle } from "./ui";

const label = "text-[0.68rem] uppercase tracking-[0.18em]";
const field = "w-full px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A6151]";
const fieldStyle = { fontFamily: F.body, background: C.bg, border: "1px solid rgba(199, 162, 75, 0.45)", borderRadius: 10, color: C.ink };

/** Wishes go privately to the couple's Google Sheet; they are never shown on the site. */
export default function Wishes({ guest = "" }: { guest?: string }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return setError("Please add your name and a message.");
    setError("");
    setStatus("sending");
    try {
      await saveToSheet({ type: "wish", name: name.trim(), message: message.trim(), invitedAs: guest });
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setError(SAVE_ERROR);
      setStatus("idle");
    }
  };

  return (
    <section id="wishes" className="mx-auto max-w-6xl px-6 py-16 sm:px-7 sm:py-24">
      <SectionTitle eyebrow="A note for the couple" first="SEND YOUR" accent="WISHES" />
      <Reveal className="mx-auto max-w-xl">
        <form
          onSubmit={submit}
          className="px-6 py-9 sm:px-12 sm:py-12"
          style={{ background: C.card, border: "1px solid rgba(199, 162, 75, 0.35)", borderRadius: 22, boxShadow: "0 30px 60px -40px rgba(70,40,30,0.4)" }}
        >
          {status === "sent" ? (
            <div role="status" className="flex flex-col items-center gap-3 py-6 text-center">
              <Heart className="h-9 w-9 fill-current" style={{ color: C.gold }} aria-hidden />
              <p style={{ fontFamily: F.script, color: C.green, fontSize: "2.2rem", lineHeight: 1 }}>Thank you</p>
              <p style={{ color: C.muted }}>Your wishes have been sent to the couple.</p>
            </div>
          ) : (
            <>
              <div className="mb-5 flex flex-col gap-1.5">
                <label htmlFor="wish-name" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                  Your name
                </label>
                <input id="wish-name" type="text" required maxLength={100} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className={field} style={fieldStyle} />
              </div>
              <div className="mb-5 flex flex-col gap-1.5">
                <label htmlFor="wish-message" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                  Your wishes
                </label>
                <textarea
                  id="wish-message"
                  required
                  rows={5}
                  maxLength={1000}
                  placeholder="Write a message for the couple"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`${field} resize-y`}
                  style={fieldStyle}
                />
              </div>
              {error && (
                <p className="mb-4 text-center text-sm" style={{ color: "#a0453a" }} role="alert">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-[0.8rem] font-semibold uppercase tracking-[0.22em] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60"
                style={{ fontFamily: F.sans, background: "linear-gradient(135deg,#587261,#3E5341)", color: C.cream, boxShadow: "0 14px 30px -12px rgba(47,65,55,0.55)" }}
              >
                <Send className="h-3.5 w-3.5" aria-hidden />
                {status === "sending" ? "Sending..." : "Send wishes"}
              </button>
            </>
          )}
        </form>
      </Reveal>
    </section>
  );
}
