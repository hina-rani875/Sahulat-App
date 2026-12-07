import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import Stepper from "../components/Stepper.jsx";
import ServiceBadge from "../components/ServiceBadge.jsx";
import { SERVICES, AREAS } from "../utils/services.js";

const POINTS = [
  { icon: "shieldCheck", title: "Verified providers", text: "Every provider uploads documents and is checked by an admin before taking jobs." },
  { icon: "wallet", title: "Pay from your wallet", text: "Top up once and pay for any booking in one tap. No cash handling." },
  { icon: "pin", title: "Matched by area", text: "Requests go to verified providers in your service and your neighbourhood." },
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      <header className="border-b-2 border-ink bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <span className="flex items-center gap-2 font-display text-2xl font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-lg border-2 border-ink bg-brand text-gold shadow-glow">S</span>
            Sahulat
          </span>
          <div className="flex gap-2">
            <Link to="/login" className="btn-ghost">Log in</Link>
            <Link to="/register" className="btn">Sign up</Link>
          </div>
        </div>
      </header>

      <section className="border-b-2 border-ink bg-gold-soft">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-5xl font-extrabold leading-[1.05] md:text-6xl">
              Home help, doctors, bills and tutors across Karachi.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-slate-700">
              Book in a minute, pay from your wallet and watch each step of the job as it happens.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn px-6 py-3 text-base">Book a service <Icon name="arrow" className="h-4 w-4" /></Link>
              <Link to="/register" className="btn-ghost px-6 py-3 text-base">Become a provider</Link>
            </div>
          </div>

          <div className="rounded-xl border-2 border-ink bg-white p-6 shadow-[6px_6px_0_#0D1B2A]">
            <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-ink/20 pb-4">
              <div>
                <p className="font-display text-lg font-bold">SH-2026-0001</p>
                <p className="text-sm text-slate-600">AC servicing in DHA</p>
              </div>
              <ServiceBadge category="Home Services" />
            </div>
            <div className="mt-8"><Stepper status="In Progress" /></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-4xl font-extrabold">Pick a service</h2>
        <p className="mt-2 text-slate-600">Available in {AREAS.slice(0, -1).join(", ")} and {AREAS[AREAS.length - 1]}.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <Link key={s.key} to="/register" className={`group flex min-h-[200px] flex-col justify-between rounded-xl border-2 border-ink p-5 text-white shadow-glow transition duration-150 hover:-translate-y-0.5 ${s.grad}`}>
              <Icon name={s.icon} className="h-10 w-10" />
              <div>
                <p className="font-display text-2xl font-bold">{s.label}</p>
                <p className="mt-1 text-sm text-white/90">{s.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 pb-20 md:grid-cols-3">
        {POINTS.map((f) => (
          <div key={f.title} className="card flex flex-col gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-soft text-brand-deep"><Icon name={f.icon} /></span>
            <p className="font-display text-xl font-bold">{f.title}</p>
            <p className="text-sm text-slate-600">{f.text}</p>
          </div>
        ))}
      </section>

      <section className="bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-white">Your first booking takes two minutes.</h2>
            <p className="mt-2 text-white/70">Create a free account and book.</p>
          </div>
          <Link to="/register" className="btn-gold px-7 py-3 text-base">Create free account</Link>
        </div>
      </section>
      <footer className="py-6 text-center text-sm text-slate-500">Sahulat. Everyday services, made simple.</footer>
    </div>
  );
}
