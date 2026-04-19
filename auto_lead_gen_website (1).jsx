export default function AutoLeadGenWebsite() {
  const services = [
    {
      title: "Mobile Mechanic",
      desc: "On-site diagnostics, no-start help, battery replacement, and common repairs at your home or work.",
      items: ["No-start diagnosis", "Battery replacement", "Check engine light", "Basic repairs"],
    },
    {
      title: "Pre-Purchase Inspections",
      desc: "Get a used car checked before you buy so you can avoid expensive surprises.",
      items: ["Visual inspection", "Test drive review", "Problem spotting", "Buy / pass recommendation"],
    },
    {
      title: "Brake Service",
      desc: "Connect with local brake service for squeaking, grinding, soft pedal concerns, and worn parts.",
      items: ["Brake inspection", "Pads and rotors", "Brake noise issues", "Safety check"],
    },
    {
      title: "Battery & Alternator",
      desc: "Fast help for dead batteries, charging issues, and starting system problems.",
      items: ["Battery testing", "Alternator check", "Starter concerns", "Jump-start help"],
    },
    {
      title: "Oil Change & Maintenance",
      desc: "Routine maintenance leads for busy local drivers who want fast, convenient service.",
      items: ["Oil changes", "Filters", "Fluid checks", "Scheduled maintenance"],
    },
    {
      title: "Towing & Roadside Help",
      desc: "Quick connection to nearby roadside and towing help when a vehicle is stuck or unsafe to drive.",
      items: ["Towing", "Lockout help", "Flat tire help", "Emergency roadside"],
    },
  ];

  const areas = [
    "Dublin",
    "Columbus",
    "Westerville",
    "Hilliard",
    "Powell",
    "Worthington",
    "Gahanna"
  ];

  const steps = [
    {
      title: "Tell us what’s going on",
      desc: "Call or fill out the form and let us know the vehicle issue, location, and timing.",
    },
    {
      title: "We match you locally",
      desc: "We connect you with a local auto service provider based on your needs and area.",
    },
    {
      title: "Get help fast",
      desc: "The local provider contacts you to confirm pricing, timing, and next steps.",
    },
  ];

  const testimonials = [
    {
      name: "Amanda R.",
      text: "I needed someone to check a used SUV before buying it. The process was easy and saved me from making a bad decision.",
    },
    {
      name: "Chris T.",
      text: "My car died at work and I got connected with someone local way faster than I expected.",
    },
    {
      name: "Jordan P.",
      text: "Simple website, quick call back, and the mechanic they connected me with got me back on the road the same day.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur sticky top-0 z-30">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <div>
            <div className="text-xl font-bold tracking-tight">Ohio Auto Help</div>
            <div className="text-sm text-slate-600">Local auto services matched fast</div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <a href="#services" className="text-sm font-medium hover:underline">Services</a>
            <a href="#areas" className="text-sm font-medium hover:underline">Areas</a>
            <a href="#contact" className="rounded-2xl px-4 py-2 bg-slate-900 text-white text-sm font-semibold shadow-sm hover:opacity-90">Get Connected</a>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 shadow-sm">
              Local leads for multiple auto services
            </div>
            <h1 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              Need car help in your area?
              <span className="block text-slate-600">We connect you with local auto service pros.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base md:text-lg text-slate-600 leading-7">
              From mobile mechanics and brake service to pre-purchase inspections and roadside help, we help local drivers get connected quickly.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-2xl px-5 py-3 bg-slate-900 text-white font-semibold shadow-sm hover:opacity-90">
                Request Help
              </a>
              <a href="tel:614-555-0199" className="rounded-2xl px-5 py-3 bg-white border border-slate-300 font-semibold shadow-sm hover:bg-slate-100">
                Call (614) 555-0199
              </a>
            </div>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-slate-600">
              <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-200">Fast local connection</div>
              <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-200">Multiple service types</div>
              <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-200">Simple lead capture</div>
              <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-200">Built for local SEO</div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white border border-slate-200 shadow-xl p-6 md:p-8" id="contact">
            <h2 className="text-2xl font-bold tracking-tight">Get matched with local help</h2>
            <p className="mt-2 text-slate-600">Fill this out and we’ll connect you with a nearby provider.</p>
            <form className="mt-6 grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-slate-300" placeholder="First name" />
                <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-slate-300" placeholder="Phone number" />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-slate-300" placeholder="City" />
                <select className="rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-slate-300">
                  <option>Select a service</option>
                  <option>Mobile Mechanic</option>
                  <option>Pre-Purchase Inspection</option>
                  <option>Brake Service</option>
                  <option>Battery / Alternator</option>
                  <option>Oil Change / Maintenance</option>
                  <option>Towing / Roadside</option>
                </select>
              </div>
              <textarea className="min-h-[120px] rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-slate-300" placeholder="Briefly describe the issue"></textarea>
              <button type="button" className="rounded-2xl px-5 py-3 bg-slate-900 text-white font-semibold shadow-sm hover:opacity-90">
                Submit Request
              </button>
              <p className="text-xs text-slate-500">
                Replace this form later with Formspree, Tally, Jotform, or your own CRM form.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-8 md:py-14">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Auto services people are already searching for</h2>
          <p className="mt-3 text-slate-600 leading-7">
            This layout is designed so you can rank locally, capture calls, and route leads by service type.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="rounded-[2rem] bg-white border border-slate-200 shadow-sm p-6">
              <h3 className="text-xl font-bold tracking-tight">{service.title}</h3>
              <p className="mt-3 text-slate-600 leading-7">{service.desc}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-slate-900" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="mt-5 inline-block font-semibold hover:underline">
                Request this service →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 md:py-14">
        <div className="rounded-[2rem] bg-slate-900 text-white p-8 md:p-10 shadow-xl">
          <div className="grid gap-8 lg:grid-cols-3">
            {steps.map((step, idx) => (
              <div key={step.title} className="rounded-[1.5rem] bg-white/5 border border-white/10 p-6">
                <div className="text-sm font-semibold text-slate-300">Step {idx + 1}</div>
                <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 text-slate-300 leading-7">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="areas" className="mx-auto max-w-7xl px-4 py-8 md:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Service areas</h2>
            <p className="mt-3 text-slate-600 leading-7">
              Create separate local landing pages later for each city to improve search visibility and lead quality.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {areas.map((area) => (
                <div key={area} className="rounded-full bg-white border border-slate-200 px-4 py-2 text-sm font-medium shadow-sm">
                  {area}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] bg-white border border-slate-200 shadow-sm p-6">
            <h3 className="text-2xl font-bold tracking-tight">Local SEO page ideas</h3>
            <div className="mt-4 space-y-3 text-slate-700">
              <div className="rounded-2xl bg-slate-50 p-4">Mobile Mechanic in Dublin, Ohio</div>
              <div className="rounded-2xl bg-slate-50 p-4">Used Car Inspection in Columbus, Ohio</div>
              <div className="rounded-2xl bg-slate-50 p-4">Brake Repair in Westerville, Ohio</div>
              <div className="rounded-2xl bg-slate-50 p-4">Battery Replacement in Hilliard, Ohio</div>
              <div className="rounded-2xl bg-slate-50 p-4">Roadside Help in Worthington, Ohio</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 md:py-14">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What customers care about</h2>
          <p className="mt-3 text-slate-600 leading-7">
            Keep the message simple: speed, convenience, local connection, and clear next steps.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-[2rem] bg-white border border-slate-200 shadow-sm p-6">
              <p className="text-slate-700 leading-7">“{item.text}”</p>
              <div className="mt-4 text-sm font-semibold text-slate-500">{item.name}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 md:py-14">
        <div className="rounded-[2rem] bg-white border border-slate-200 shadow-sm p-8 md:p-10 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">For shop partners</h2>
            <p className="mt-3 text-slate-600 leading-7">
              Need more local jobs? We connect nearby drivers looking for help with qualified local providers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href="tel:614-555-0199" className="rounded-2xl px-5 py-3 bg-slate-900 text-white font-semibold shadow-sm hover:opacity-90">
              Call to Partner
            </a>
            <a href="#contact" className="rounded-2xl px-5 py-3 bg-white border border-slate-300 font-semibold shadow-sm hover:bg-slate-100">
              Send a Lead Request
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="font-bold tracking-tight">Ohio Auto Help</div>
            <div className="text-sm text-slate-600">Replace with your brand, phone, city pages, and real intake form.</div>
          </div>
          <div className="text-sm text-slate-500">© 2026 Ohio Auto Help. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
