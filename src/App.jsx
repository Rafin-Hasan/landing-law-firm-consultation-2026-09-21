export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-6">
        <span className="font-bold text-xl">Harrow & Bell Law</span>
        <a href="#cta" className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition">
          Get Advice
        </a>
      </nav>

      <header className="max-w-4xl mx-auto text-center px-6 py-24">
        <p className="uppercase tracking-wide text-pink-600 font-semibold mb-4">Legal Consultation</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">Straightforward legal advice, no jargon</h1>
        <p className="text-lg text-slate-600 mb-10">Experienced attorneys helping individuals and small businesses navigate contracts, disputes, and compliance.</p>
        <a href="#cta" className="inline-block bg-pink-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-pink-700 transition">
          Book a Free Consultation
        </a>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-3 gap-8">
        <div className="p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">20+ Years Experience</h3>
          <p className="text-slate-600">Deep expertise across contract and business law.</p>
        </div>

        <div className="p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Flat-Fee Options</h3>
          <p className="text-slate-600">Transparent pricing with no surprise bills.</p>
        </div>

        <div className="p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Fast Response</h3>
          <p className="text-slate-600">We reply to every inquiry within one business day.</p>
        </div>
      </section>

      <section id="cta" className="bg-pink-600 text-white text-center px-6 py-20">
        <h2 className="text-3xl font-bold mb-4">Talk to an attorney today</h2>
        <p className="mb-8 text-pink-100">First consultation is free and confidential.</p>
        <a href="#" className="inline-block bg-white text-pink-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-slate-100 transition">
          Book a Free Consultation
        </a>
      </section>

      <footer className="text-center py-8 text-slate-400 text-sm">
        © 2026 Harrow & Bell Law. All rights reserved.
      </footer>
    </div>
  )
}
