import { Link, useNavigate } from "react-router-dom";

// True when someone is signed in on this browser (same key the app uses).
export function isLoggedIn() {
  try { return !!localStorage.getItem("token"); } catch { return false; }
}

// One shared design for every public page: header, hero, article card, footer.
// Brand colours: orange #eab676, ink #1a1a1a, warm paper #fffaf2.

export const SITE_CSS = `
.so-root{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#2b2b2b;background:#fffaf2;min-height:100vh;display:flex;flex-direction:column;text-align:left}
.so-root *{box-sizing:border-box}
.so-root a{color:#9a6212}

/* ---------- header ---------- */
.so-header{position:sticky;top:0;z-index:20;background:rgba(255,250,242,.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid #f1e2cc}
.so-header-in{max-width:1100px;margin:0 auto;padding:12px 20px;display:flex;align-items:center;gap:16px}
.so-brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:#111!important;font-weight:800;font-size:20px;letter-spacing:-.3px}
.so-nav{display:flex;gap:2px;margin-left:12px}
.so-nav a{padding:8px 12px;border-radius:8px;text-decoration:none;color:#444;font-size:15px;font-weight:500}
.so-nav a:hover{background:#f7e8d0;color:#111}
.so-actions{display:flex;gap:8px;margin-left:auto}
.so-nav-m{display:none}
@media(max-width:860px){.so-nav{display:none}.so-nav-m{display:flex;gap:6px;overflow-x:auto;padding:0 20px 10px;max-width:1100px;margin:0 auto;scrollbar-width:none}.so-nav-m::-webkit-scrollbar{display:none}.so-nav-m a{flex:none;padding:7px 14px;border-radius:999px;background:#f7e8d0;color:#333;text-decoration:none;font-size:14px;font-weight:600}}
@media(max-width:420px){.so-actions .so-btn{padding:9px 12px;font-size:14px}}

/* ---------- buttons ---------- */
.so-btn{display:inline-block;padding:11px 20px;border-radius:10px;font-weight:700;font-size:15px;text-decoration:none;border:2px solid transparent;cursor:pointer;line-height:1.2;font-family:inherit;transition:transform .12s ease,background .12s ease}
.so-btn:hover{transform:translateY(-1px)}
.so-btn-primary{background:#eab676;color:#1a1a1a!important}
.so-btn-primary:hover{background:#e2a553}
.so-btn-dark{background:#1a1a1a;color:#fff!important}
.so-btn-ghost{background:transparent;border-color:#1a1a1a;color:#1a1a1a!important}
.so-btn-lg{padding:14px 26px;font-size:16px}

/* ---------- inner-page hero + article ---------- */
.so-hero{background:linear-gradient(135deg,#fdebd0 0%,#f8d4a0 100%);border-bottom:1px solid #f1e2cc}
.so-hero-in{max-width:1100px;margin:0 auto;padding:40px 20px 36px}
.so-crumb{font-size:14px;color:#7a5a2a}
.so-crumb a{text-decoration:none}
.so-hero h1{margin:8px 0 10px;font-size:clamp(28px,5vw,42px);line-height:1.15;letter-spacing:-.5px;color:#1a1a1a}
.so-lead{max-width:680px;margin:0;font-size:18px;line-height:1.6;color:#4a3a22}
.so-main{flex:1;width:100%;max-width:1100px;margin:0 auto;padding:32px 20px 56px}
.so-prose{max-width:780px;margin:0 auto;background:#fff;border:1px solid #f1e2cc;border-radius:18px;padding:36px 40px;box-shadow:0 8px 30px rgba(120,80,20,.06);font-size:17px;line-height:1.75}
@media(max-width:600px){.so-prose{padding:24px 20px;font-size:16px}}
.so-prose h2{margin:34px 0 8px;font-size:22px;line-height:1.3;color:#1a1a1a;padding-left:12px;border-left:4px solid #eab676}
.so-prose h2:first-child{margin-top:0}
.so-prose p{margin:0 0 14px}
.so-prose ul{padding-left:22px;margin:0 0 14px}
.so-prose li{margin:6px 0}
.so-prose li::marker{color:#c9822a}

/* ---------- footer ---------- */
.so-footer{background:#161616;color:#cfcfcf;margin-top:auto}
.so-footer-in{max-width:1100px;margin:0 auto;padding:40px 20px 24px;display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:28px}
@media(max-width:760px){.so-footer-in{grid-template-columns:1fr 1fr}.so-footer-brand{grid-column:1/-1}}
.so-footer h4{margin:0 0 10px;color:#fff;font-size:13px;letter-spacing:.8px;text-transform:uppercase}
.so-footer a{display:block;color:#cfcfcf!important;text-decoration:none;padding:4px 0;font-size:14px}
.so-footer a:hover{color:#eab676!important}
.so-footer-brand p{margin:12px 0 0;font-size:14px;line-height:1.6;color:#a8a8a8;max-width:300px}
.so-footer a.so-brand{display:flex;align-items:center;color:#fff!important;padding:0;font-size:20px}
.so-copy{border-top:1px solid #2a2a2a;max-width:1100px;margin:0 auto;padding:16px 20px 28px;font-size:13px;color:#8a8a8a}

/* ---------- landing page ---------- */
.so-land-hero{background:radial-gradient(900px 380px at 85% -10%,#fbd9a2 0%,transparent 65%),linear-gradient(180deg,#fff3e0,#fffaf2)}
.so-land-hero-in{max-width:1100px;margin:0 auto;padding:60px 20px 56px;display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center}
@media(max-width:860px){.so-land-hero-in{grid-template-columns:1fr;padding-top:36px;gap:32px}}
.so-land-hero h1{font-size:clamp(34px,6vw,56px);line-height:1.08;letter-spacing:-1.2px;margin:0 0 16px;color:#1a1a1a}
.so-land-hero h1 span{color:#c9822a}
.so-land-hero .lead{font-size:19px;line-height:1.6;color:#4a3a22;max-width:520px;margin:0 0 26px}
.so-cta-row{display:flex;gap:12px;flex-wrap:wrap}
.so-note{margin-top:14px;font-size:14px;color:#7a5a2a}
.so-phone{width:270px;max-width:100%;margin:0 auto;background:#fff;border:8px solid #1a1a1a;border-radius:36px;padding:16px;box-shadow:0 24px 60px rgba(120,80,20,.25);transform:rotate(3deg)}
@media(max-width:860px){.so-phone{transform:none}}
.so-phone-top{display:flex;align-items:center;gap:8px;margin-bottom:12px;font-weight:800;color:#1a1a1a}
.so-stories{display:flex;gap:8px;margin-bottom:12px}
.so-story{width:44px;height:44px;border-radius:50%;background:conic-gradient(#eab676,#f4cf93,#c9822a,#eab676);padding:3px}
.so-story i{display:block;width:100%;height:100%;border-radius:50%;background:#fff3e0;border:2px solid #fff}
.so-tile{border-radius:16px;height:140px;background:linear-gradient(135deg,#fbd9a2,#eab676);margin-bottom:10px;display:flex;align-items:flex-end;padding:12px;font-weight:700;color:#1a1a1a;font-size:14px}
.so-tile.alt{height:64px;background:linear-gradient(135deg,#2b2b2b,#555);color:#fff;align-items:center}
.so-section{max-width:1100px;margin:0 auto;padding:56px 20px}
.so-section h2{font-size:clamp(26px,4vw,34px);letter-spacing:-.5px;margin:0 0 8px;color:#1a1a1a;text-align:center;line-height:1.2}
.so-section .sub{text-align:center;color:#6a5a44;max-width:620px;margin:0 auto 32px;font-size:17px;line-height:1.6}
.so-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:900px){.so-grid3{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.so-grid3{grid-template-columns:1fr}}
.so-feat{background:#fff;border:1px solid #f1e2cc;border-radius:18px;padding:22px;box-shadow:0 6px 22px rgba(120,80,20,.05)}
.so-feat .ic{width:46px;height:46px;border-radius:14px;background:#fdebd0;display:grid;place-items:center;font-size:22px;margin-bottom:12px}
.so-feat h3{margin:0 0 6px;font-size:18px;color:#1a1a1a}
.so-feat p{margin:0;color:#555;line-height:1.6;font-size:15px}
.so-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:800px){.so-steps{grid-template-columns:1fr}}
.so-step{background:#fff;border:1px solid #f1e2cc;border-radius:18px;padding:22px}
.so-step b{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#1a1a1a;color:#fff;margin-bottom:10px}
.so-step h3{margin:0 0 6px;font-size:18px;color:#1a1a1a}
.so-step p{margin:0;color:#555;line-height:1.6;font-size:15px}
.so-band{background:#1a1a1a;color:#fff;border-radius:24px;padding:44px 24px;text-align:center;max-width:1060px;margin:8px auto 56px}
.so-band h2{color:#fff;margin:0 0 8px}
.so-band p{color:#cfcfcf;max-width:520px;margin:0 auto 22px;line-height:1.6;font-size:17px}
.so-band .so-cta-row{justify-content:center}
.so-band .so-btn-ghost{border-color:#fff;color:#fff!important}
.so-link-row{text-align:center;margin-top:22px}
.so-link-row a{font-weight:600}

/* ---------- discover grid ---------- */
.so-posts{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px;margin-top:8px}
.so-post{background:#fff;border:1px solid #f1e2cc;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 6px 22px rgba(120,80,20,.05);transition:transform .15s ease,box-shadow .15s ease}
.so-post:hover{transform:translateY(-3px);box-shadow:0 14px 34px rgba(120,80,20,.12)}
.so-post-head{display:flex;align-items:center;gap:10px;padding:12px 14px}
.so-avatar{width:38px;height:38px;border-radius:50%;object-fit:cover;flex-shrink:0;background:#eab676;display:grid;place-items:center;font-weight:800;color:#1a1a1a}
.so-post-media{width:100%;max-height:420px;object-fit:cover;background:#f4eadb;display:block}
.so-post-text{margin:10px 14px 0;font-size:15px;line-height:1.55;white-space:pre-wrap;word-break:break-word;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}
.so-post-text.big{font-size:18px;padding:6px 0}
.so-post-tags{margin:6px 14px 0;font-size:13px;color:#9a6212}
.so-post-foot{display:flex;justify-content:space-between;align-items:center;padding:12px 14px 14px;margin-top:auto;font-size:13px;color:#666}
.so-post-foot a{color:#999!important;font-size:12px}
.so-empty{text-align:center;padding:48px 20px;background:#fff;border:1px dashed #e8d3b0;border-radius:18px;color:#6a5a44}
.so-empty h3{margin:0 0 6px;color:#1a1a1a}
`;

export function LogoMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="#eab676" stroke="#111" strokeWidth="3" />
      <text x="32" y="33" textAnchor="middle" dominantBaseline="central" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="34" fill="#111">S</text>
    </svg>
  );
}

export function SiteHeader() {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();
  return (
    <header className="so-header">
      <div className="so-header-in">
        <Link to="/" className="so-brand"><LogoMark /> Socialio</Link>
        <nav className="so-nav" aria-label="Main">
          <Link to="/discover">Discover</Link>
          <Link to="/guide">How it works</Link>
          <Link to="/safety">Safety</Link>
          <Link to="/about">About</Link>
        </nav>
        <div className="so-actions">
          {loggedIn ? (
            <>
              <button type="button" className="so-btn so-btn-ghost" onClick={() => navigate(-1)}>← Back</button>
              <Link to="/home" className="so-btn so-btn-primary">Open app</Link>
            </>
          ) : (
            <>
              <Link to="/login" className="so-btn so-btn-ghost">Log in</Link>
              <Link to="/registeruser" className="so-btn so-btn-primary">Sign up</Link>
            </>
          )}
        </div>
      </div>
      <nav className="so-nav-m" aria-label="Main mobile">
        <Link to="/discover">Discover</Link>
        <Link to="/guide">How it works</Link>
        <Link to="/safety">Safety</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="so-footer">
      <div className="so-footer-in">
        <div className="so-footer-brand">
          <Link to="/" className="so-brand"><LogoMark size={30} /> Socialio</Link>
          <p>Share photos, videos and stories, and stay close to the people you care about. For adults aged 18 and over.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/discover">Discover</Link>
          <Link to="/guide">How it works</Link>
          <Link to="/getting-started">Getting started</Link>
          <Link to="/creator-tips">Creator tips</Link>
        </div>
        <div>
          <h4>Safety</h4>
          <Link to="/safety">Safety Centre</Link>
          <Link to="/online-safety">Online safety</Link>
          <Link to="/guidelines">Guidelines</Link>
          <Link to="/faq">FAQ</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <div className="so-copy">© {new Date().getFullYear()} Socialio. All rights reserved.</div>
    </footer>
  );
}

// Wrapper for every inner page. `plain` skips the white article card
// (used by Discover, which draws its own grid).
export function PublicShell({ title, lead, plain, children }) {
  return (
    <div className="so-root">
      <style>{SITE_CSS}</style>
      <SiteHeader />
      <section className="so-hero">
        <div className="so-hero-in">
          <div className="so-crumb"><Link to="/">Home</Link> / {title}</div>
          <h1>{title}</h1>
          {lead && <p className="so-lead">{lead}</p>}
        </div>
      </section>
      <main className="so-main">
        {plain ? children : <article className="so-prose">{children}</article>}
      </main>
      <SiteFooter />
    </div>
  );
}