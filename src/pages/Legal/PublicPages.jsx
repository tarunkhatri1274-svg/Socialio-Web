import { Link } from "react-router-dom";

const EMAIL = "tarunkhatri1274@gmail.com";
const UPDATED = "9 December 2026";

function Page({ title, children }) {
  return (
    <div style={{ minHeight: "100vh", background: "#fff", color: "#333", lineHeight: 1.6, textAlign: "left" }}>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "24px 20px 48px" }}>
        <Link to="/" style={{ color: "#b7791f", textDecoration: "none", fontWeight: 700 }}>← Socialio</Link>
        <h1>{title}</h1>
        {children}
        <FooterLinks />
      </div>
    </div>
  );
}

export function FooterLinks() {
  const style = { color: "#555", margin: "0 8px", fontSize: 13 };
  return (
    <nav style={{ marginTop: 28, textAlign: "center" }}>
      <Link to="/about" style={style}>About</Link>
      <Link to="/privacy-policy" style={style}>Privacy Policy</Link>
      <Link to="/terms" style={style}>Terms</Link>
      <Link to="/contact" style={style}>Contact</Link>
    </nav>
  );
}

export function About() {
  return (
    <Page title="About Socialio">
      <p>Socialio is a social network for sharing moments and staying in touch. It was created by Tarun in India.</p>
      <h2>What you can do</h2>
      <ul>
        <li>Share text, photo and video posts</li>
        <li>Post stories and go live</li>
        <li>Watch short videos and discover new people</li>
        <li>Send messages and make audio or video calls</li>
        <li>Control your experience with private accounts and blocking</li>
      </ul>
    </Page>
  );
}

export function PrivacyPolicy() {
  return (
    <Page title="Privacy Policy">
      <p>Last updated: {UPDATED}</p>
      <p>This policy explains how Socialio (website and app) handles your information.</p>

      <h2>Information we collect</h2>
      <ul>
        <li>Account details: email, username, password, profile photo and bio. If you use Google sign-in, we receive basic profile details from Google.</li>
        <li>Content: posts, stories, comments, messages and uploaded media.</li>
        <li>Activity: likes, follows, views, searches, saved posts and blocked accounts.</li>
        <li>Technical data: device and browser details, IP address and, in the app, a notification token.</li>
      </ul>

      <h2>How we use it</h2>
      <p>To run your account, show content, deliver messages, calls and notifications, send verification codes, keep the service safe and show advertising.</p>

      <h2>Service providers</h2>
      <p>We use third parties to operate Socialio, including Vercel and Render (hosting), MongoDB (database), Cloudinary (media), Resend (email) and Google (sign-in, notifications and advertising).</p>

      <h2>Cookies and advertising</h2>
      <p>We use browser storage to keep you signed in. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this and other websites. Google's advertising cookies enable it and its partners to serve ads to you based on those visits. You can turn off personalised ads in <a href="https://adssettings.google.com">Google Ads Settings</a>, or visit <a href="https://www.aboutads.info">aboutads.info</a>. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses data from partner sites</a>. Our mobile app uses Google AdMob, which may use your device's advertising ID.</p>

      <h2>Sharing</h2>
      <p>Your profile and content are visible to others according to your privacy settings. We do not sell your account details. We may disclose information when the law requires it.</p>

      <h2>Retention and deletion</h2>
      <p>Stories are removed after about 24 hours and activity notifications after about 7 days. You can delete your account from Settings, or email us to request access, correction or deletion of your data.</p>

      <h2>Children</h2>
      <p>Socialio is not for children under 13. Users under 18 need permission from a parent or guardian.</p>

      <h2>Contact</h2>
      <p>Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We will post any changes to this policy on this page.</p>
    </Page>
  );
}

export function Terms() {
  return (
    <Page title="Terms of Use">
      <p>Last updated: {UPDATED}</p>
      <p>By using Socialio you agree to these terms.</p>
      <h2>Your account</h2>
      <p>You must be at least 13, and have a parent or guardian's permission if you are under 18. Keep your password safe. You are responsible for activity on your account.</p>
      <h2>Your content</h2>
      <p>You own what you post. You give Socialio permission to store and display it so the service can work. Only post content you have the right to share.</p>
      <h2>Not allowed</h2>
      <ul>
        <li>Illegal, hateful, violent or sexually explicit content</li>
        <li>Harassment, bullying or impersonation</li>
        <li>Content that exploits or endangers children</li>
        <li>Spam, scams, malware or copyright infringement</li>
        <li>Clicking ads artificially or asking others to click them</li>
      </ul>
      <h2>Moderation</h2>
      <p>You can block accounts. To report content, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We may remove content or suspend accounts that break these terms.</p>
      <h2>Service</h2>
      <p>Socialio is provided as is. We may change or stop features, and we do not guarantee uninterrupted access. These terms are governed by the laws of India.</p>
    </Page>
  );
}

export function Contact() {
  return (
    <Page title="Contact Us">
      <p>Questions, feedback, content reports or data requests:</p>
      <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
    </Page>
  );
}