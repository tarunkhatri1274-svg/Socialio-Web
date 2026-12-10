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
    <nav style={{ marginTop: 28, textAlign: "center", lineHeight: 2 }}>
      <Link to="/about" style={style}>About</Link>
      <Link to="/guide" style={style}>How it works</Link>
      <Link to="/safety" style={style}>Safety</Link>
      <Link to="/guidelines" style={style}>Guidelines</Link>
      <Link to="/faq" style={style}>FAQ</Link>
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
     <p>Socialio is only for people aged 18 and above. We do not knowingly collect information from anyone under 18. If you think an underage person has an account, email us and we will review it.</p>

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
      <p>You must be at least 18 years old to use Socialio. Keep your password safe. You are responsible for activity on your account.</p>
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


export function Guide() {
  return (
    <Page title="How Socialio Works">
      <p>Socialio is a social media platform for people aged 18 and above. You can share photos, videos and text posts, post stories, go live, chat with friends and discover new people. This guide explains how each part works.</p>

      <h2>Creating posts</h2>
      <p>Open your Profile page and tap the add post, add short or add text button. This opens the Add Image Post, Add Video Post or Add Text Post screen. You can attach several photos to one post, write a caption, add tags and invite collaborators. Under the advanced settings you can hide the like count, hide the comment count, turn off comments and turn off downloads for that post.</p>
      <p>Other people can like a post with a reaction, comment, reply to comments, share it with friends in chat and save it to their saved posts. Your followers see your posts in their Home feed, and public posts also appear on the Explore page.</p>

      <h2>Stories and Live</h2>
      <p>On the Home page, tap the add story button. From there you can create a story with a photo or video, add text and mention other users, or start a live story. Stories disappear automatically after 24 hours. You can hide a story from people who do not follow you, and you can see who viewed it and who liked it.</p>
      <p>While you are live, viewers can send emoji reactions and text comments that appear on screen in real time. You can end the live at any time.</p>

      <h2>Messages and calls</h2>
      <p>Open the Messages page to chat with people one to one or in groups. In a one-to-one chat window you can start an audio call or a video call. You can also share posts and stories with friends directly from the share button.</p>

      <h2>Collaborations</h2>
      <p>A collaboration lets two or more people share one post. When you create a post you can invite other users as collaborators, and you can also invite more people later by opening the post. The invited person gets a notification and must accept before the post shows on their profile. A collaborator can leave the post at any time, and the owner can remove a collaborator.</p>

      <h2>Following and discovering</h2>
      <p>Follow people to see their posts and stories in your Home feed. The Explore page shows public posts and short videos from people you may not know yet. You can search for people by username, and your recent searches are saved so you can find them again.</p>

      <h2>Memories</h2>
      <p>Memories let you keep your favourite moments on your profile in groups, so they stay there after your stories expire.</p>
    </Page>
  );
}

export function Safety() {
  return (
    <Page title="Safety Centre">
      <p>We want Socialio to be a place where people feel comfortable. Here is what we do to protect your account and what you can do to protect yourself.</p>

      <h2>Protecting your account</h2>
      <p>Your password is stored in hashed form and is never saved as plain text. Data travels between your device and our servers over an encrypted HTTPS connection. We verify your email with a one-time code when you sign up and when you reset your password. Never share your password or one-time codes with anyone, including people who say they are from Socialio.</p>

      <h2>Age requirement</h2>
      <p>Socialio is only for people aged 18 and above. If you believe an underage person is using the app, please email us and we will review the account.</p>

      <h2>Private accounts</h2>
      <p>If you switch your account to private, only people whose follow requests you accept can see your posts and stories. Posts from private accounts do not appear on the public Explore page or in the public video feed.</p>

      <h2>Blocking</h2>
      <p>When you block someone, they can no longer see your profile or your posts, and you cannot see theirs. Any follow relationship between you is removed, and they cannot follow you again unless you unblock them. You can see and manage your blocked accounts in Settings.</p>

      <h2>Muting</h2>
      <p>If you mute someone, you stop seeing their posts or stories in your feed without them being told. They can still see your content and follow you.</p>

      <h2>Controlling your posts</h2>
      <p>For every post you can hide the like count, hide the comment count, turn off comments, turn off downloads, or hide the post from people who do not follow you.</p>

      <h2>Reporting a problem</h2>
      <p>Socialio is run by one person, so reports are reviewed by hand. To report a post, account, message or safety concern, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with a link or the username involved and a short description. We read every report and aim to reply within a few days. If someone is in immediate danger, contact your local emergency services first.</p>
    </Page>
  );
}

export function Guidelines() {
  return (
    <Page title="Community Guidelines">
      <p>Socialio only works if people treat each other well. By using the app you agree to follow these guidelines. They apply to your posts, stories, live videos, comments, messages and profile.</p>

      <h2>Be respectful</h2>
      <p>Disagree politely. Do not harass, bully, threaten or target other people, and do not pretend to be someone else.</p>

      <h2>What is not allowed</h2>
      <ul>
        <li>Adult or sexually explicit content, and nudity</li>
        <li>Hate speech, or content that attacks people for their religion, caste, culture, gender, nationality or any other identity</li>
        <li>Content that insults or violates the culture or beliefs of a community</li>
        <li>Fake news and deliberately misleading information</li>
        <li>Violence, threats, or content that encourages self-harm</li>
        <li>Any content involving children in a harmful way</li>
        <li>Spam, scams, fake giveaways and malicious links</li>
        <li>Posting other people's work without permission</li>
        <li>Asking people to click on ads or artificially increasing engagement</li>
      </ul>

      <h2>Share only what is yours</h2>
      <p>Post photos, videos and text you made yourself or have permission to use. Do not share someone's private information or photos without their consent.</p>

      <h2>What happens if rules are broken</h2>
      <p>We may remove the content that breaks the rules. For serious or repeated violations, the account will be permanently deleted from Socialio. You can report a violation by emailing <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
    </Page>
  );
}

export function Faq() {
  return (
    <Page title="Frequently Asked Questions">
      <h2>Who can use Socialio?</h2>
      <p>Anyone who is 18 years old or above can create an account. You can sign up with your email and a one-time code, or with your Google account.</p>

      <h2>Is Socialio free?</h2>
      <p>Yes. You can use all the features without paying. The app and website show advertising.</p>

      <h2>How do I make my account private?</h2>
      <p>Go to Settings and open the Privacy option. When your account is private, people must send a follow request and you decide who can follow you.</p>

      <h2>How do I change my password?</h2>
      <p>Go to Settings and open Change Password. Enter your current password and then your new password. If you forgot your password, choose Forgot Password on the login page and we will email you a one-time code to reset it.</p>

      <h2>How do I delete my account?</h2>
      <p>Go to Settings and open Delete Account. Enter your username and your password to confirm. Deleting your account removes your posts, stories, messages and other data from Socialio, and this cannot be undone.</p>

      <h2>How do I block someone?</h2>
      <p>Open the person's profile or one of their posts, open the menu and choose Block. You can unblock them later from Settings, under Blocked accounts.</p>

      <h2>How long do stories last?</h2>
      <p>Stories disappear automatically after 24 hours.</p>

      <h2>Why can't I see someone's posts?</h2>
      <p>They may have a private account, hidden the post from people who do not follow them, or blocked you. If their account is private, you can send a follow request.</p>

      <h2>How do I report a problem?</h2>
      <p>Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with the details and any links or usernames. Reports are reviewed by hand, and we aim to reply within a few days.</p>
    </Page>
  );
}