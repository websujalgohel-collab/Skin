import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { site, whatsappLink } from "@/data/site";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui-luxe/Reveal";
import { LuxeAnchor, LuxeButton } from "@/components/ui-luxe/LuxeButton";

const field =
  "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground/70 focus:border-primary/60 focus:ring-2 focus:ring-primary/20";

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: services[0].title,
    message: "",
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  const summary = `Hi ${site.name}, I'm ${form.name || "a new patient"}.
Service: ${form.service}
Phone: ${form.phone}
Email: ${form.email}
${form.message}`;

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <Reveal direction="right">
          <div className="rounded-[1.75rem] p-8 glass-card gradient-border sm:p-10">
            <h2 className="text-2xl font-semibold sm:text-3xl">Book a free consultation</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Share a few details and our care coordinator will call you back, usually within the
              hour.
            </p>

            {sent ? (
              <div className="mt-8 rounded-2xl border border-primary/25 bg-primary/8 p-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
                <h3 className="mt-4 text-xl font-semibold">Thank you, {form.name || "friend"}!</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your enquiry has been recorded. To reach us instantly, continue on WhatsApp — or
                  we'll call you shortly.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <LuxeAnchor
                    href={whatsappLink(summary)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
                  </LuxeAnchor>
                  <LuxeButton variant="ghost" onClick={() => setSent(false)}>
                    Send another
                  </LuxeButton>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="mb-2 block text-xs font-semibold tracking-wide uppercase">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-xs font-semibold tracking-wide uppercase">
                    Phone
                  </label>
                  <input
                    id="phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 00000 00000"
                    className={field}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="mb-2 block text-xs font-semibold tracking-wide uppercase">
                    Email
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@email.com"
                    className={field}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="service" className="mb-2 block text-xs font-semibold tracking-wide uppercase">
                    Service
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={field}
                  >
                    {services.map((s) => (
                      <option key={s.slug}>{s.title}</option>
                    ))}
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block text-xs font-semibold tracking-wide uppercase">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us briefly about your concern"
                    className={field}
                  />
                </div>
                <LuxeButton type="submit" className="sm:col-span-2">
                  Send Enquiry
                </LuxeButton>
              </form>
            )}
          </div>
        </Reveal>

        <div className="space-y-5">
          <Reveal direction="left">
            <div className="grid gap-5 rounded-[1.75rem] p-8 glass-card">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold">Clinic Address</p>
                  <p className="mt-1 text-sm text-muted-foreground">{site.address}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <a href={site.phoneHref} className="mt-1 block text-sm text-muted-foreground hover:text-primary">
                    {site.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold">Email</p>
                  <a href={`mailto:${site.email}`} className="mt-1 block text-sm text-muted-foreground hover:text-primary">
                    {site.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold">Working Hours</p>
                  <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                    {site.hours.map((h) => (
                      <li key={h.day}>
                        {h.day} · {h.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <div className="overflow-hidden rounded-[1.75rem] gradient-border">
              <iframe
                title="Clinic location map"
                src={site.mapEmbed}
                loading="lazy"
                className="h-72 w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
