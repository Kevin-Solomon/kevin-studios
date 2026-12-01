import { FeatureIcons, Search } from "./icons";

const GAUGES = [
  { label: "Performance", value: 95 },
  { label: "SEO", value: 100 },
  { label: "Accessibility", value: 98 },
];

const FEATURES = [
  { icon: FeatureIcons.design, title: "Custom design", text: "Built around your business and your buyers, not a stock theme." },
  { icon: FeatureIcons.mobile, title: "Mobile first", text: "Designed for the phone, then scaled up to the desktop." },
  { icon: FeatureIcons.media, title: "Brochures and media", text: "Photos, floor plans and PDFs stored and served properly." },
  { icon: FeatureIcons.blog, title: "Blog and careers", text: "Publish articles and job openings from the admin panel." },
  { icon: FeatureIcons.shield, title: "Hosting and security", text: "Domain, SSL, backups and deploys handled for you." },
  { icon: FeatureIcons.docs, title: "Written handover", text: "Docs that explain how everything works, so you are never locked in." },
];

function Gauge({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <svg viewBox="0 0 36 36" aria-hidden>
        <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e5e5e5" strokeWidth="3" />
        <circle
          cx="18" cy="18" r="15.5" fill="none" stroke="#22c55e" strokeWidth="3"
          strokeDasharray={`${value} 100`} pathLength={100} transform="rotate(-90 18 18)"
          strokeLinecap={value < 100 ? "round" : undefined}
        />
        <text x="18" y="22" textAnchor="middle" fontSize="10" fontWeight="600" fill="#15803d">{value}</text>
      </svg>
      {label}
    </div>
  );
}

export function Services() {
  return (
    <section id="services">
      <div className="sec-head rv">
        <h2>I take care of things <span className="mark">from start to finish</span></h2>
      </div>

      <div className="bento">
        <div className="tile rv">
          <div className="vis">
            <div className="mini-list">
              <div className="it">
                <div className="th" style={{ backgroundImage: "url(/work/fr-listings.webp)", backgroundPosition: "20% 40%", backgroundSize: "300%" }} />
                <div><b>3BHK flat <span className="pill">Rent</span></b><span>Anagalapura · 1,796 sqft</span></div>
                <div className="pr">₹40k/mo</div>
              </div>
              <div className="it">
                <div className="th" style={{ backgroundImage: "url(/work/aq-projects.webp)", backgroundPosition: "15% 75%", backgroundSize: "350%" }} />
                <div><b>RO plant</b><span>Commercial &amp; campus</span></div>
                <div className="pr" style={{ color: "var(--muted)", fontWeight: 500 }}>5 photos</div>
              </div>
              <div className="it">
                <div className="th" style={{ backgroundImage: "url(/work/fr-home.webp)", backgroundPosition: "80% 30%", backgroundSize: "250%" }} />
                <div><b>Villa <span className="pill" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>Sale</span></b><span>Whitefield · 4BHK</span></div>
                <div className="pr">₹2.1 Cr</div>
              </div>
            </div>
          </div>
          <h3>Websites, listings and catalogues</h3>
          <p>Multi-page sites with property listings, project galleries or product catalogues your team can grow.</p>
        </div>

        <div className="tile rv">
          <div className="vis">
            <div className="table-ui">
              <div className="th"><span>Enquiry</span><span>Listing</span><span>Status</span></div>
              <div className="tr"><span>Priya R.</span><span>3BHK, HSR</span><span className="st new">New</span></div>
              <div className="tr"><span>Arjun M.</span><span>Plot, Hosur Rd</span><span className="st call">Call back</span></div>
              <div className="tr"><span>Sana K.</span><span>2BHK, Indiranagar</span><span className="st done">Visited</span></div>
            </div>
          </div>
          <h3>Admin panels and lead capture</h3>
          <p>Your staff add listings, publish blogs and see every enquiry in one place. No developer needed day to day.</p>
        </div>

        <div className="tile rv">
          <div className="vis">
            <div className="serp">
              <div className="q"><Search />3bhk for rent in bangalore</div>
              <div className="res">
                <small>yourname.in › listings</small>
                <b>3BHK flats for rent in Bengaluru</b>
                <span>Verified listings with photos, rent and carpet area, updated weekly.</span>
              </div>
            </div>
          </div>
          <h3>Found on Google, and on AI search</h3>
          <p>Clean structure, fast pages, sitemaps and structured data so people searching for you actually land on you.</p>
        </div>

        <div className="tile rv">
          <div className="vis">
            <div className="wa">
              <div className="top">Sales team</div>
              <div className="body">
                <div className="msg">
                  Hi, I&apos;m interested in the 3BHK in HSR Layout listed at ₹1.4 Cr. Is a site visit possible this Saturday?
                  <small>10:42 ✓✓</small>
                </div>
              </div>
            </div>
          </div>
          <h3>Enquiries straight to WhatsApp</h3>
          <p>One tap from any listing or project opens a prefilled message to your sales number. No form fatigue.</p>
        </div>

        <div className="tile wide rv">
          <div className="txt">
            <h3>Fast, everywhere</h3>
            <p style={{ fontSize: 12, color: "var(--faint)", margin: "2px 0 0" }}>Lighthouse targets on every launch</p>
            <p>Most of your visitors are on a phone, on mobile data. I build and test for that first, so pages load in a blink and look right on any screen.</p>
          </div>
          <div className="gauge">
            {GAUGES.map((g) => <Gauge key={g.label} {...g} />)}
          </div>
        </div>
      </div>

      <div className="features">
        {FEATURES.map((f) => (
          <div key={f.title} className="feat rv">
            {f.icon}
            <h4>{f.title}</h4>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
