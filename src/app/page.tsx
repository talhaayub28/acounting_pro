"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Building2,
  CalendarDays,
  CircleDollarSign,
  Clock3,
  FileCheck2,
  Landmark,
  Menu,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";
import AppointmentModal from "@/components/appointment-modal";

const services = [
  {
    icon: FileCheck2,
    title: "Tax Returns",
    description: "Strategic preparation and review for individuals, investors, and private companies.",
  },
  {
    icon: Building2,
    title: "Business Accounting",
    description: "Clean books, monthly reporting, and CFO-style insight for growing firms.",
  },
  {
    icon: CircleDollarSign,
    title: "Bookkeeping",
    description: "Reliable day-to-day recording and reconciliation that keeps cash flow clear.",
  },
  {
    icon: Landmark,
    title: "BAS Lodgements",
    description: "Timely and accurate lodgements that reduce risk and protect your cash flow.",
  },
  {
    icon: Users,
    title: "Payroll Services",
    description: "Compliant payroll processing, superannuation support, and employee reporting.",
  },
  {
    icon: TrendingUp,
    title: "Business Advisory",
    description: "Forward-looking advice on structure, growth, tax planning, and resilience.",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Independent and proactive",
    description: "We build practical strategies around your goals rather than reacting to problems late.",
  },
  {
    icon: Clock3,
    title: "Fast turnaround",
    description: "Most tax and compliance work is delivered with clear timeframes and no surprises.",
  },
  {
    icon: BarChart3,
    title: "Clarity over complexity",
    description: "We turn numbers into decisions with straightforward reporting and smart recommendations.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted by founders",
    description: "Clients value our calm, commercial approach and deep understanding of local obligations.",
  },
];

const testimonials = [
  {
    quote:
      "The team made tax season feel calm and organised. Their planning advice saved us thousands.",
    name: "Alex Chen",
    role: "Founder, Brightstone Design",
  },
  {
    quote:
      "We switched from a generic accountant and immediately felt the difference in quality and responsiveness.",
    name: "Mina Patel",
    role: "Director, Harbour Commerce",
  },
  {
    quote:
      "Their payroll and BAS support has become the backbone of our operations. Highly recommended.",
    name: "Daniel Ross",
    role: "Owner, Northline Construction",
  },
];

const faqs = [
  {
    question: "What types of clients do you support?",
    answer:
      "We work with sole traders, SMEs, start-ups, property investors, and growing family businesses across Melbourne.",
  },
  {
    question: "Do you offer both tax and advisory services?",
    answer:
      "Yes. We combine compliance, bookkeeping, payroll, and strategic planning so your business has one trusted adviser.",
  },
  {
    question: "How quickly can we get started?",
    answer:
      "Most new clients are onboarded within a few business days. We can usually arrange an initial consultation promptly.",
  },
  {
    question: "Can you help with BAS and payroll deadlines?",
    answer:
      "Absolutely. We monitor key lodgement dates, manage reminders, and keep your obligations on track throughout the year.",
  },
];

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_35%),linear-gradient(135deg,_#071120_0%,_#0f2340_50%,_#0b1729_100%)] text-slate-900">
      <AppointmentModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
        <div>
          <p className="text-2xl font-semibold tracking-tight text-white">Melbourne Tax & Accounting</p>
          <p className="text-sm text-slate-300">Trusted advisory for modern Australian businesses</p>
        </div>
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-200 md:flex">
          <Link href="#services" className="transition hover:text-cyan-300">Services</Link>
          <Link href="#about" className="transition hover:text-cyan-300">About</Link>
          <Link href="#testimonials" className="transition hover:text-cyan-300">Testimonials</Link>
          <Link href="#contact" className="transition hover:text-cyan-300">Contact</Link>
        </nav>
        <Button onClick={() => setModalOpen(true)} className="hidden bg-white text-slate-950 hover:bg-cyan-100 md:inline-flex">Book Appointment</Button>
        <button className="rounded-full border border-white/20 p-2 text-white md:hidden">
          <Menu size={18} />
        </button>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-5 pb-20 sm:px-8 lg:px-10">
        <section className="grid items-center gap-8 overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/70 px-6 py-10 shadow-[0_30px_120px_rgba(3,10,24,0.45)] backdrop-blur-2xl lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-16">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-sm font-medium text-cyan-200">
              <Sparkles size={16} />
              Premium chartered-accounting support for ambitious businesses
            </div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Clarity, compliance, and growth from a trusted Melbourne accounting team.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              From tax returns and BAS to strategic advisory, we help founders, investors, and local businesses make confident financial decisions.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => setModalOpen(true)} className="bg-cyan-400 px-6 text-slate-950 hover:bg-cyan-300">
                Book Appointment <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button className="border border-white/15 bg-white/10 text-white hover:bg-white/20">
                <PlayCircle className="mr-2 h-4 w-4" />
                See how we work
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">
              <div className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-cyan-300" /> 250+ happy clients</div>
              <div className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-cyan-300" /> 98% on-time lodgements</div>
              <div className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-cyan-300" /> 5-star client experience</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
            <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-cyan-400/20 via-transparent to-blue-500/20 blur-3xl" />
            <Card className="relative border-white/10 bg-slate-900/80 p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Trusted expertise</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Your CFO-level support, without the overhead.</h2>
                </div>
                <div className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 p-3 text-cyan-200">
                  <CalendarDays size={22} />
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                  <p className="text-3xl font-semibold text-white">$14.8M</p>
                  <p className="mt-2 text-sm text-slate-300">Tax savings identified for clients last year</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                  <p className="text-3xl font-semibold text-white">24/7</p>
                  <p className="mt-2 text-sm text-slate-300">Client support and deadline management</p>
                </div>
              </div>
              <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-slate-200">
                “We combine tax, advisory, and business support so you get a clear view of what matters most.”
              </div>
            </Card>
          </motion.div>
        </section>

        <section className="grid gap-4 rounded-[28px] border border-white/10 bg-white/80 p-6 shadow-lg sm:grid-cols-3 lg:p-8">
          <div>
            <p className="text-3xl font-semibold text-slate-950">4.9/5</p>
            <p className="mt-2 text-sm text-slate-600">Average client satisfaction across reviews</p>
          </div>
          <div>
            <p className="text-3xl font-semibold text-slate-950">15+</p>
            <p className="mt-2 text-sm text-slate-600">Years advising Melbourne businesses</p>
          </div>
          <div>
            <p className="text-3xl font-semibold text-slate-950">100%</p>
            <p className="mt-2 text-sm text-slate-600">Dedicated to proactive tax planning</p>
          </div>
        </section>

        <section id="services" className="rounded-[32px] bg-white/85 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.06)] lg:p-10">
          <SectionHeading eyebrow="Services" title="Accounting support that scales with your ambitions" description="We deliver practical, strategic support across the full financial lifecycle of your business." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }}>
                  <Card className="h-full border-slate-200/70 bg-slate-50/70 p-0">
                    <CardContent>
                      <div className="inline-flex rounded-2xl bg-cyan-50 p-3 text-cyan-700"><Icon size={20} /></div>
                      <h3 className="mt-4 text-xl font-semibold text-slate-950">{service.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="border-slate-200/70 bg-slate-950 p-8 text-white">
            <SectionHeading eyebrow="Why Choose Us" title="A calm, commercial partner for your financial decisions" description="We blend technical accuracy with a consultative approach to help your enterprise move with confidence." align="left" />
            <div className="mt-7 space-y-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="flex gap-3 rounded-2xl border border-white/10 bg-white/10 p-4">
                    <div className="mt-1 rounded-xl bg-cyan-400/15 p-2 text-cyan-300"><Icon size={18} /></div>
                    <div>
                      <h3 className="font-semibold">{feature.title}</h3>
                      <p className="mt-1 text-sm text-slate-300">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="border-slate-200/70 bg-gradient-to-br from-cyan-50 to-white p-8">
            <SectionHeading eyebrow="About the Firm" title="Built on credibility, responsiveness, and strategic advice" description="Melbourne Tax & Accounting supports businesses at every stage of growth with thoughtful planning and dependable execution." align="left" />
            <p className="mt-6 text-base leading-8 text-slate-600">
              Our firm brings together deep technical knowledge and a modern client experience. Whether you need annual tax returns, monthly reporting, or advisory support, we make the process straightforward and highly personalised.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
                <p className="text-2xl font-semibold text-slate-950">10k+</p>
                <p className="mt-2 text-sm text-slate-600">Transactions reviewed with precision</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
                <p className="text-2xl font-semibold text-slate-950">95%</p>
                <p className="mt-2 text-sm text-slate-600">Client retention year on year</p>
              </div>
            </div>
          </Card>
        </section>

        <section id="about" className="rounded-[32px] bg-slate-950/95 p-6 text-white lg:p-10">
          <SectionHeading eyebrow="Our Team" title="Experienced specialists who understand the pressure of growth" description="You work with a dedicated team that combines technical expertise with real-world business insight." align="center" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["Nadia Patel", "Principal Accountant", "Specialist in tax planning and SME strategy."],
              ["Liam O’Connor", "Senior Advisor", "Known for practical guidance around cash flow and compliance."],
              ["Sophie Tran", "Bookkeeping Lead", "Focused on streamlined reporting and operational clarity."],
            ].map(([name, role, bio]) => (
              <Card key={name} className="border-white/10 bg-white/10 p-0">
                <CardContent>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-400/15 text-lg font-semibold text-cyan-300">{name.split(" ")[0][0]}</div>
                  <h3 className="mt-5 text-xl font-semibold">{name}</h3>
                  <p className="mt-2 text-sm font-medium text-cyan-300">{role}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="testimonials" className="rounded-[32px] bg-white/85 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.05)] lg:p-10">
          <SectionHeading eyebrow="Testimonials" title="Clients trust us with the numbers that matter most" description="Our clients value the clarity, calm, and strategic advice we bring to every engagement." />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="border-slate-200/70 bg-slate-50/80 p-0">
                <CardContent>
                  <div className="flex items-center gap-1 text-cyan-500">★★★★★</div>
                  <p className="mt-4 text-base leading-8 text-slate-700">“{testimonial.quote}”</p>
                  <div className="mt-6">
                    <p className="font-semibold text-slate-950">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] bg-[linear-gradient(135deg,_#f8fbff_0%,_#eef7ff_100%)] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.06)] lg:p-10">
          <SectionHeading eyebrow="Frequently Asked Questions" title="Everything you need to know before your first consultation" description="We make the process clear from day one, so you can focus on your business instead of compliance stress." />
          <div className="mt-8 rounded-[24px] border border-slate-200 bg-white/80 p-4">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="grid gap-6 rounded-[32px] border border-white/10 bg-slate-950/90 p-6 text-white lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Book an appointment</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Let’s create a smarter financial strategy for your business.</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Schedule a discovery call and we’ll outline the right support for your tax, payroll, and advisory needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => setModalOpen(true)} className="bg-cyan-400 text-slate-950 hover:bg-cyan-300">Schedule a consultation</Button>
              <Button className="border border-white/15 bg-white/10 text-white hover:bg-white/20">Call (03) 9000 1234</Button>
            </div>
          </div>
          <Card className="border-white/10 bg-white/10 p-6">
            <div className="flex items-center gap-3 text-cyan-300"><CalendarDays size={18} /> <span className="font-semibold">Acuity Scheduling placeholder</span></div>
            <div className="mt-6 rounded-2xl border border-dashed border-cyan-400/30 bg-slate-900/60 p-6 text-center text-sm text-slate-300">
              The scheduling widget can be connected here for live booking.
            </div>
          </Card>
        </section>

        <section id="contact" className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="border-slate-200/70 bg-white/90 p-8">
            <SectionHeading eyebrow="Contact" title="Reach out for a confidential conversation" description="We’ll respond quickly with guidance on the best next step for your accounting needs." align="left" />
            <form className="mt-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0" placeholder="Your name" />
                <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0" placeholder="Email address" />
              </div>
              <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0" placeholder="Business name" />
              <textarea className="min-h-32 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0" placeholder="Tell us about your accounting goals" />
              <Button className="bg-slate-950 text-white hover:bg-slate-800">Send enquiry</Button>
            </form>
          </Card>
          <div className="space-y-6">
            <Card className="border-slate-200/70 bg-slate-950 p-8 text-white">
              <h3 className="text-xl font-semibold">Visit our office</h3>
              <p className="mt-4 text-sm leading-8 text-slate-300">Level 12, 200 Collins Street<br />Melbourne Victoria 3000</p>
              <div className="mt-6 space-y-2 text-sm text-slate-300">
                <p>Phone: (03) 9000 1234</p>
                <p>Email: hello@melbournetaxaccounting.com.au</p>
              </div>
            </Card>
            <Card className="border-slate-200/70 bg-gradient-to-br from-cyan-50 to-white p-6">
              <div className="h-56 rounded-[24px] border border-dashed border-slate-300 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_30%),linear-gradient(135deg,_#f8faff_0%,_#eef5ff_100%)]" />
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/95 px-5 py-10 text-slate-300 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
          <div>
            <p className="text-xl font-semibold text-white">Melbourne Tax & Accounting</p>
            <p className="mt-3 text-sm leading-7 text-slate-400">Modern accounting support for founders, investors, and ambitious family businesses.</p>
          </div>
          <div>
            <h3 className="font-semibold text-white">Services</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>Tax Returns</li>
              <li>Bookkeeping</li>
              <li>Payroll</li>
              <li>Advisory</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Company</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>About</li>
              <li>Testimonials</li>
              <li>FAQ</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Connect</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>LinkedIn</li>
              <li>Instagram</li>
              <li>Privacy</li>
              <li>Terms</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
