import { Link } from "react-router-dom";
import { SITE_CSS, SiteHeader, SiteFooter, LogoMark } from "./pages/Legal/PublicLayout.jsx";

const FEATURES = [
  { ic: "📸", t: "Photos, videos and text", d: "Share a single picture, a carousel of photos, a short video or just a thought. Add a caption and tags so people can find it." },
  { ic: "⏳", t: "Stories and Live", d: "Post moments that disappear after 24 hours, or go live and let your followers react in real time." },
  { ic: "💬", t: "Messages and calls", d: "Chat one to one or in groups, share posts straight into a conversation, and make audio or video calls." },
  { ic: "🤝", t: "Collaborations", d: "Invite a friend to share a post with you, so it appears on both of your profiles once they accept." },
  { ic: "🔒", t: "Privacy controls", d: "Make your account private, hide like and comment counts, turn off comments or downloads, and block or mute anyone." },
  { ic: "🧭", t: "Discover new people", to: "/discover", d: "Explore public posts and short videos, and search for friends by username." },
];

const STEPS = [
  { t: "Create your account", d: "Sign up with your email and a one-time code, or with Google. You must be 18 or older." },
  { t: "Set up your profile", d: "Add a photo and a short bio, and choose whether your account is public or private." },
  { t: "Share and connect", d: "Follow people, post your first photo or video, and start a conversation." },
];

export default function AuthPage() {
  return (
    <div className="so-root">
      <style>{SITE_CSS}</style>
      <SiteHeader />

      <main>
        <section className="so-land-hero">
          <div className="so-land-hero-in">
            <div>
              <h1>Share your moments. <span>Stay close</span> to the people you care about.</h1>
              <p className="lead">
                Socialio is a social network for photos, videos, stories and conversations,
                with privacy controls that put you in charge of who sees what.
              </p>
              <div className="so-cta-row">
                <Link to="/registeruser" className="so-btn so-btn-primary so-btn-lg">Create free account</Link>
                <Link to="/login" className="so-btn so-btn-dark so-btn-lg">Log in</Link>
              </div>
              <p className="so-note">Free to use · For adults aged 18 and over</p>
            </div>

            <div className="so-phone" aria-hidden="true">
              <div className="so-phone-top"><LogoMark size={26} /> Socialio</div>
              <div className="so-stories">
                <div className="so-story"><i /></div>
                <div className="so-story"><i /></div>
                <div className="so-story"><i /></div>
                <div className="so-story"><i /></div>
              </div>
              <div className="so-tile">Photos and videos</div>
              <div className="so-tile alt">Stories · Live · Chat</div>
            </div>
          </div>
        </section>

        <section className="so-section">
          <h2>Everything you need to connect</h2>
          <p className="sub">One place to share what you are up to and keep in touch, with tools to keep your experience comfortable.</p>
          <div className="so-grid3">
            {FEATURES.map((f) => (
              <div className="so-feat" key={f.t}>
                <div className="ic" aria-hidden="true">{f.ic}</div>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
                {f.to && <p style={{ marginTop: 10 }}><Link to={f.to} style={{ color: "#b0701a", fontWeight: 700 }}>Browse public posts →</Link></p>}
              </div>
            ))}
          </div>
          <p className="so-link-row"><Link to="/guide">See how every feature works →</Link></p>
        </section>

        <section className="so-section" style={{ paddingTop: 8 }}>
          <h2>Get started in three steps</h2>
          <p className="sub">It takes a couple of minutes.</p>
          <div className="so-steps">
            {STEPS.map((s, i) => (
              <div className="so-step" key={s.t}>
                <b>{i + 1}</b>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
          <p className="so-link-row"><Link to="/getting-started">Read the full getting-started guide →</Link></p>
        </section>

        <section className="so-section" style={{ paddingTop: 8 }}>
          <h2>Built with safety in mind</h2>
          <p className="sub">
            Private accounts, blocking, muting and reporting are part of Socialio from day one,
            and our community guidelines explain what is not allowed.
          </p>
          <div className="so-cta-row" style={{ justifyContent: "center" }}>
            <Link to="/safety" className="so-btn so-btn-ghost">Safety Centre</Link>
            <Link to="/guidelines" className="so-btn so-btn-ghost">Community guidelines</Link>
            <Link to="/discover" className="so-btn so-btn-ghost">Browse public posts</Link>
          </div>
        </section>

        <section className="so-band">
          <h2>Ready to join?</h2>
          <p>Create your free account and share your first post today.</p>
          <div className="so-cta-row">
            <Link to="/registeruser" className="so-btn so-btn-primary so-btn-lg">Create free account</Link>
            <Link to="/login" className="so-btn so-btn-ghost so-btn-lg">Log in</Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}