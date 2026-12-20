"use client";

import React, { useState } from "react";
import { Mail, Copy, Check, Download, Send, AlertTriangle, CheckCircle2 } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import { Tilt3DCard } from "./Tilt3DCard";
import { ArchWireframe3D } from "./ArchWireframe3D";

const OPPORTUNITY_TYPES = [
  "Internship",
  "Architectural Collaboration",
  "Design Opportunity",
  "General Enquiry",
] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    opportunity: "Internship",
    message: "",
    website: "", // honeypot
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "unconfigured" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // fallback silently
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[VNK Portfolio] ${form.opportunity} — ${form.name || "Enquiry"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany / Studio: ${form.company || "—"}\nEmail: ${form.email}\nOpportunity: ${form.opportunity}\n\n${form.message}`
    );
    return `mailto:${SITE_META.email}?subject=${subject}&body=${body}`;
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = "Please enter a valid email address.";
    if (!form.message.trim() || form.message.trim().length < 10)
      errs.message = "Please include a short message (10+ characters).";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.delivered) {
        setStatus("sent");
        setFeedback("Your message has been delivered successfully. Navaneeth will respond soon.");
        setForm({ name: "", company: "", email: "", opportunity: "Internship", message: "", website: "" });
      } else if (res.status === 503) {
        setStatus("unconfigured");
        setFeedback(
          data.message ||
            "Direct server email delivery is not configured yet (missing RESEND_API_KEY). Use the Email Client fallback below to send your message directly."
        );
      } else {
        setStatus("error");
        setFeedback(data.error || "Unable to send message right now. Please try emailing directly.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error while sending. Please use the Email Client button below.");
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[var(--bg)]">
      <div className="arch-container">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs text-[#FF5900]">06</span>
          <span className="w-8 h-px bg-[#FF5900]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
            Internship &amp; Collaboration Enquiries
          </span>
        </div>

        <h2 className="font-condensed font-bold uppercase tracking-tight leading-[0.9] text-[clamp(2.8rem,7.8vw,6.8rem)] max-w-5xl">
          Let&apos;s Build Something <span className="text-[#FF5900]">Meaningful.</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left direct info */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed max-w-md">
              Open to architectural internships, design collaborations, computational design studies, and visualization opportunities. Reach out directly via email or the enquiry form.
            </p>

            <Tilt3DCard
              maxTilt={8}
              className="relative border border-[#FF5900]/40 bg-[#151515] text-[#FAF8F4] p-6 space-y-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] overflow-hidden"
            >
              <div className="flex items-start justify-between gap-4">
                <div style={{ transform: "translateZ(20px)" }}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF5900]">
                    ● Studio Contact Desk
                  </p>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="font-display text-base sm:text-lg font-medium hover:text-[#FF5900] transition-colors break-all mt-1.5 block"
                  >
                    {SITE_META.email}
                  </a>
                  <p className="font-mono text-[10px] text-white/50 mt-1">
                    {SITE_META.institution} · B.Arch
                  </p>
                </div>
                <div className="hidden sm:block opacity-75 shrink-0 scale-[0.55] origin-top-right -mr-6 -mt-4">
                  <ArchWireframe3D />
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-4 border-t border-white/15">
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="inline-flex items-center gap-2 bg-[#FF5900] hover:bg-[#E04E00] text-[#FAF8F4] font-mono text-[11px] uppercase tracking-[0.15em] px-4 py-2.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email Me
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900] font-mono text-[11px] uppercase tracking-[0.15em] px-4 py-2.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#FF5900]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copied" : "Copy Email"}
                </button>
                <a
                  href={SITE_META.portfolioPdfUrl}
                  download="VNK-Selected-Portfolio.pdf"
                  className="inline-flex items-center gap-2 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900] font-mono text-[11px] uppercase tracking-[0.15em] px-4 py-2.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Portfolio
                </a>
              </div>
            </Tilt3DCard>

            <p className="font-mono text-[10px] text-[var(--fg-muted)] leading-relaxed">
              Note: Phone number and date of birth are intentionally kept private pending explicit approval. No external social profiles have been added or invented.
            </p>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot spam protection */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-[10px] uppercase tracking-[0.18em] mb-1.5">
                    Name <span className="text-[#FF5900]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ar. Your Name"
                    className="w-full bg-[var(--bg)] border border-[var(--border-strong)] px-3.5 py-2.5 text-sm focus:border-[#FF5900] focus:outline-none"
                  />
                  {errors.name && <p className="text-xs text-[#FF5900] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-company" className="block font-mono text-[10px] uppercase tracking-[0.18em] mb-1.5">
                    Company / Architecture Firm
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Studio Name"
                    className="w-full bg-[var(--bg)] border border-[var(--border-strong)] px-3.5 py-2.5 text-sm focus:border-[#FF5900] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-email" className="block font-mono text-[10px] uppercase tracking-[0.18em] mb-1.5">
                    Email <span className="text-[#FF5900]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@studio.com"
                    className="w-full bg-[var(--bg)] border border-[var(--border-strong)] px-3.5 py-2.5 text-sm focus:border-[#FF5900] focus:outline-none"
                  />
                  {errors.email && <p className="text-xs text-[#FF5900] mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="contact-opportunity" className="block font-mono text-[10px] uppercase tracking-[0.18em] mb-1.5">
                    Opportunity Type
                  </label>
                  <select
                    id="contact-opportunity"
                    value={form.opportunity}
                    onChange={(e) => setForm({ ...form, opportunity: e.target.value })}
                    className="w-full bg-[var(--bg)] border border-[var(--border-strong)] px-3.5 py-2.5 text-sm focus:border-[#FF5900] focus:outline-none"
                  >
                    {OPPORTUNITY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-mono text-[10px] uppercase tracking-[0.18em] mb-1.5">
                  Message <span className="text-[#FF5900]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the internship role, timeline, or collaboration..."
                  className="w-full bg-[var(--bg)] border border-[var(--border-strong)] px-3.5 py-2.5 text-sm focus:border-[#FF5900] focus:outline-none resize-y"
                />
                {errors.message && <p className="text-xs text-[#FF5900] mt-1">{errors.message}</p>}
              </div>

              {status === "sent" && (
                <div role="status" className="flex items-start gap-2.5 border border-emerald-600/40 bg-emerald-500/10 p-3.5 text-xs text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}

              {(status === "unconfigured" || status === "error") && (
                <div role="alert" className="space-y-2.5 border border-[#FF5900]/45 bg-[#FF5900]/10 p-4 text-xs">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-[#FF5900] shrink-0 mt-0.5" />
                    <span>{feedback}</span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 bg-[#151515] text-[#FAF8F4] dark:bg-[#FAF8F4] dark:text-[#151515] font-mono text-[10px] uppercase tracking-[0.15em] px-3.5 py-2 hover:bg-[#FF5900] hover:text-[#FAF8F4] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Open in Mail App (Fallback)
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 bg-[#151515] text-[#FAF8F4] dark:bg-[#FF5900] dark:text-[#FAF8F4] hover:bg-[#FF5900] dark:hover:bg-[#E04E00] font-mono text-xs uppercase tracking-[0.16em] px-6 py-3.5 transition-colors disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  {status === "sending" ? "Sending..." : "Send Enquiry"}
                </button>
                <a
                  href={buildMailtoHref()}
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)] hover:text-[#FF5900] underline-offset-4 hover:underline"
                >
                  Or compose via email app →
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
