import { Header } from './components/Header';

const highlights = [
  { value: '₹5,76,057 Cr+', label: 'Gross Merchandise Value' },
  { value: '1.6 Lakh+', label: 'Sellers and Service Providers' },
  { value: '74,000+', label: 'Government Buyer Organisations' },
  { value: '11,000+', label: 'Product Categories' }
];

const quickLinks = [
  'Seller Registration',
  'Buyer Registration',
  'Bid Participation',
  'Training Calendar',
  'Incident Management',
  'Helpdesk'
];

const services = [
  'Marketplace Procurement',
  'Bid / RA',
  'L1 Purchase',
  'BOQ Based Bidding',
  'Advanced Search',
  'Demand Aggregation'
];

export default function Home() {
  return (
    <main className="bg-white text-[#1f2b3d]">
      <Header />

      <section className="relative overflow-hidden bg-gradient-to-r from-[#124082] via-[#1f5aa6] to-[#2f7ccf]">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
        <div className="container-x relative grid gap-8 py-10 md:py-14 xl:grid-cols-[1.2fr_0.8fr] xl:items-center">
          <div className="space-y-4 text-white">
            <p className="inline-flex rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide">National Public Procurement Portal</p>
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">Government e-Marketplace</h1>
            <p className="max-w-2xl text-sm text-blue-50 md:text-base">End-to-end online marketplace for procurement of goods and services by Government buyers with transparency, efficiency and speed.</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button className="rounded bg-[#f58220] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#d96f17]">Explore Products</button>
              <button className="rounded border border-white px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#153a7b]">View Bids</button>
            </div>
          </div>

          <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
            <div className="grid gap-3 rounded-lg bg-white p-4 shadow-card">
              <div className="h-40 rounded bg-gradient-to-r from-[#e9eef7] to-[#f7f9fd]" />
              <div className="grid grid-cols-3 gap-3">
                <div className="h-16 rounded bg-[#edf2fb]" />
                <div className="h-16 rounded bg-[#edf2fb]" />
                <div className="h-16 rounded bg-[#edf2fb]" />
              </div>
              <div className="h-5 w-2/3 rounded bg-[#edf2fb]" />
              <div className="h-5 w-1/2 rounded bg-[#edf2fb]" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f7fc] py-8 md:py-10">
        <div className="container-x grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {highlights.map((item) => (
            <article key={item.label} className="rounded-lg border border-[#dce6f7] bg-white px-4 py-5 shadow-sm">
              <p className="text-2xl font-extrabold text-[#134185]">{item.value}</p>
              <p className="mt-1 text-xs font-semibold text-slate-600">{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="container-x grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-xl border border-slate-200 bg-white p-5 md:p-7">
            <h2 className="text-2xl font-bold text-[#153a7b] md:text-3xl">Services on GeM</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <article key={service} className="rounded-md border border-[#dce6f7] bg-[#f9fbff] p-4 text-sm font-semibold text-[#153a7b] transition hover:border-[#153a7b] hover:bg-white">
                  {service}
                </article>
              ))}
            </div>
          </div>

          <aside className="rounded-xl border border-slate-200 bg-white p-5 md:p-7">
            <h3 className="text-xl font-bold text-[#153a7b]">Quick Links</h3>
            <ul className="mt-4 grid gap-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="flex items-center justify-between rounded-md border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#153a7b] hover:text-[#153a7b]">
                    {link}
                    <span aria-hidden>›</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="bg-[#153a7b] py-10 text-white md:py-14">
        <div className="container-x grid gap-4 md:grid-cols-3">
          {['Start Selling on GeM', 'Buy on GeM', 'Participate in Bids'].map((title) => (
            <article key={title} className="rounded-lg border border-white/20 bg-white/10 p-5">
              <h4 className="text-lg font-bold">{title}</h4>
              <p className="mt-2 text-sm text-blue-100">Simple onboarding and guided processes for secure digital public procurement.</p>
              <button className="mt-4 rounded bg-white px-4 py-2 text-xs font-bold text-[#153a7b] transition hover:bg-[#e8efff]">Learn More</button>
            </article>
          ))}
        </div>
      </section>

      <footer className="bg-[#0d1d38] py-10 text-slate-300">
        <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xl font-bold text-white">GeM</p>
            <p className="mt-3 text-sm">Government e-Marketplace, Ministry of Commerce and Industry, Government of India.</p>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-wide text-white">About</p>
            <ul className="space-y-2 text-sm">
              <li>About Portal</li>
              <li>Terms and Conditions</li>
              <li>Privacy Policy</li>
              <li>Site Map</li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-wide text-white">Resources</p>
            <ul className="space-y-2 text-sm">
              <li>Training Videos</li>
              <li>Seller Advisory</li>
              <li>Buyer Advisory</li>
              <li>Policies</li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-wide text-white">Support</p>
            <ul className="space-y-2 text-sm">
              <li>helpdesk-gem@gov.in</li>
              <li>1800-419-3436</li>
              <li>Mon-Sat | 8 AM - 8 PM</li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}
