"use client";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { EMAIL, socials } from "@/data/socials";

type Status = "idle" | "sending" | "success" | "error";

const inputStyles =
  "w-full rounded-lg border border-indigo-400/60 bg-indigo-300/30 px-4 py-2.5 text-sm outline-none transition-all duration-200 placeholder:text-slate-600 focus:scale-[1.02] focus:border-fuchsia-500 focus:bg-indigo-300/50 focus:shadow-lg focus:shadow-fuchsia-500/20 focus:ring-2 focus:ring-fuchsia-500/30 dark:border-slate-700 dark:bg-slate-900 dark:placeholder:text-slate-500 dark:focus:bg-slate-900";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formRef.current || status === "sending") return;
    const data = new FormData(formRef.current);
    if (data.get("website")) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setErrorMsg("Email service is not configured yet.");
      return;
    }

    setStatus("sending");
    setErrorMsg("");
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: String(data.get("from_name") ?? ""),
          from_email: String(data.get("from_email") ?? ""),
          message: String(data.get("message") ?? ""),
        },
        { publicKey }
      );
      setStatus("success");
      formRef.current.reset();
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or email me directly.");
    }
  }

  return (
    <section id="contact" className="bg-indigo-400/10 py-20 dark:bg-slate-900/40">
      <Container>
        <SectionHeading title="Get In Touch" subtitle="Have a project or opportunity in mind?" />
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="mb-6 text-slate-800 dark:text-slate-300">
              I&apos;m open to internships, collaborations and freelance work. Send me a message and I will
              reply as soon as I can.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href={`mailto:${EMAIL}`}>
                <Mail size={16} /> {EMAIL}
              </Button>
              {socials.filter((s) => s.label !== "Email").map((s) => (
                <Button key={s.label} href={s.href} variant="outline">
                  {s.label}
                </Button>
              ))}
            </div>
          </div>

          <Card className="lg:col-span-3">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="from_name" className="mb-1 block text-sm font-medium">Name</label>
                  <input id="from_name" name="from_name" type="text" required maxLength={80} placeholder="Your name" className={inputStyles} />
                </div>
                <div>
                  <label htmlFor="from_email" className="mb-1 block text-sm font-medium">Email</label>
                  <input id="from_email" name="from_email" type="email" required maxLength={120} placeholder="you@example.com" className={inputStyles} />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium">Message</label>
                <textarea id="message" name="message" required rows={6} maxLength={2000} placeholder="Write your message here..." className={`${inputStyles} resize-y`} />
              </div>

              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.92 }}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-5 py-2.5 text-sm font-medium text-white shadow-md transition-shadow hover:shadow-xl hover:shadow-fuchsia-500/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? (
                  <><Loader2 size={16} className="animate-spin" /> Sending...</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </motion.button>

              <div aria-live="polite">
                {status === "success" && (
                  <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-sm font-medium text-green-700 dark:text-green-500">
                    <CheckCircle2 size={16} /> Message sent. Thank you, I will get back to you soon.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-sm font-medium text-red-700 dark:text-red-500">
                    <AlertCircle size={16} /> {errorMsg}
                  </motion.p>
                )}
              </div>
            </form>
          </Card>
        </div>
      </Container>
    </section>
  );
}