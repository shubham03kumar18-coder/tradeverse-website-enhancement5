"use client"

import { useState } from "react"
import { X, MessageCircle, Send } from "lucide-react"
import { TG_LINK, makeWA } from "@/lib/constants"

export default function ExitIntentPopup() {
  const [visible, setVisible] = useState(false)
  const [phone, setPhone] = useState("")
  const [phoneError, setPhoneError] = useState("")
  function close() {
    setVisible(false)
  }

  function handleCallback() {
    const digits = phone.replace(/\D/g, "")
    if (digits.length < 10) {
      setPhoneError("Please enter a valid 10-digit number.")
      return
    }
    setPhoneError("")
    window.open(
      makeWA(`I want a FREE callback for course guidance. My number is ${phone.trim()}. Please call me.`),
      "_blank",
      "noopener,noreferrer"
    )
    close()
  }

  if (!visible) {
    return (
      <div className="bg-background px-4 py-3 text-center">
        <button
          type="button"
          onClick={() => setVisible(true)}
          className="text-sm font-semibold text-gold underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Request a free callback
        </button>
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-popup-title"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
        onClick={close}
        aria-hidden="true"
      />

      {/* Card */}
      <div
        className="relative w-full max-w-md rounded-2xl border border-gold/30 shadow-2xl shadow-black/80 p-8 flex flex-col items-center text-center gap-5"
        style={{ background: "oklch(0.11 0 0)" }}
      >
        {/* Close */}
        <button
          type="button"
          onClick={close}
          aria-label="Close popup"
          className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center border border-border text-muted-foreground hover:text-foreground hover:border-gold/50 transition-all duration-150"
        >
          <X className="w-4 h-4" />
        </button>

        <div>
          <h2 id="exit-popup-title" className="text-xl sm:text-2xl font-extrabold text-foreground mb-2 text-balance">
            Request a free callback
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
            We&apos;ll prepare a callback request in WhatsApp for you to review and send.
          </p>
        </div>

        {/* Phone input */}
        <div className="w-full flex flex-col gap-1.5">
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="w-full px-4 py-3 rounded-xl text-sm text-foreground placeholder:text-muted-foreground/50 border outline-none transition-all duration-150 focus:border-gold/70 focus:ring-2 focus:ring-gold/20"
            style={{
              background: "#1a1a1a",
              borderColor: phoneError ? "#ef4444" : "oklch(0.25 0 0)",
            }}
            aria-label="Your phone number"
            aria-invalid={!!phoneError}
          />
          {phoneError && (
            <span className="text-xs text-red-400 font-medium text-left">{phoneError}</span>
          )}
        </div>

        {/* CTA button */}
        <button
          type="button"
          onClick={handleCallback}
          className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-black text-sm uppercase tracking-wide transition-all duration-200 hover:opacity-90 hover:scale-[1.02] shadow-lg"
          style={{ background: "#25D366", color: "#fff", boxShadow: "0 4px 20px rgba(37,211,102,0.30)" }}
        >
          <MessageCircle className="w-4 h-4" />
          Continue to WhatsApp
        </button>

        {/* Telegram link */}
        <p className="text-xs text-muted-foreground">
          Join our learning community on{" "}
          <a
            href={TG_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold transition-colors hover:text-gold"
            style={{ color: "#229ED9" }}
          >
            <Send className="w-3 h-3" />
            Telegram
          </a>
        </p>
      </div>
    </div>
  )
}
