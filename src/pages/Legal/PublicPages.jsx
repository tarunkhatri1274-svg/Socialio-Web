import { useEffect } from "react";
import { Link } from "react-router-dom";
import { PublicShell, SiteFooter } from "./PublicLayout.jsx";

const EMAIL = "tarunkhatri1274@gmail.com";
const UPDATED = "9 December 2026";

// Gives every public page its own browser-tab title and search description.
function usePageMeta(title, description) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${title} | Socialio`;
    const tag = document.querySelector('meta[name="description"]');
    const prevDesc = tag?.getAttribute("content");
    if (description && tag) tag.setAttribute("content", description);
    return () => {
      document.title = prevTitle;
      if (tag && prevDesc != null) tag.setAttribute("content", prevDesc);
    };
  }, [title, description]);
}

function Page({ title, description, children }) {
  usePageMeta(title, description);
  return (
    <PublicShell title={title} lead={description}>
      {children}
    </PublicShell>
  );
}

export function FooterLinks() {
  return <SiteFooter />;
}

export function About() {
  return (
    <Page
      title="About Socialio"
      description="Socialio is a social network for sharing photos, videos and stories and staying close to the people you care about."
    >
      <p>
        Socialio is a social network for adults who want a simple place to share what they are
        doing and keep in touch with friends. It runs on the web and in a mobile app, and it was
        created in India by Tarun, who builds and looks after it.
      </p>

      <h2>What you can do</h2>
      <ul>
        <li>Share text, photo and video posts, with captions, tags and several pictures in one post</li>
        <li>Post stories that disappear after 24 hours, and go live</li>
        <li>Watch short videos and discover new people on the Explore page</li>
        <li>Send messages to one person or a group, and make audio or video calls</li>
        <li>Share a post with a friend through collaborations</li>
        <li>Keep control with private accounts, blocking, muting and per-post settings</li>
      </ul>

      <h2>How we think about it</h2>
      <p>
        <strong>You decide who sees what.</strong> You can keep your account private, hide like
        and comment counts, turn off comments or downloads, and block or mute anyone. These
        controls are meant to be easy to find and use.
      </p>
      <p>
        <strong>Adults only.</strong> Socialio is for people aged 18 and over. This keeps the
        community simpler to look after.
      </p>
      <p>
        <strong>Real people read reports.</strong> Socialio is small, and reports are reviewed by
        hand. Our <Link to="/guidelines">community guidelines</Link> explain what is not allowed,
        and the <Link to="/safety">Safety Centre</Link> explains how to protect yourself and report
        a problem.
      </p>

      <h2>Where to start</h2>
      <p>
        New here? Read <Link to="/getting-started">Getting started</Link>, browse public posts on
        the <Link to="/discover">Discover page</Link>, or see <Link to="/guide">how each feature
        works</Link>. You can reach us any time through the <Link to="/contact">contact page</Link>.
      </p>
    </Page>
  );
}

export function PrivacyPolicy() {
  return (
    <Page
      title="Privacy Policy"
      description="How Socialio collects, uses and protects your information on the website and in the app."
    >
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
    <Page
      title="Terms of Use"
      description="The rules for using Socialio, in plain language."
    >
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
    <Page
      title="Contact Us"
      description="Questions, feedback, content reports or data requests: send us a message."
    >
      <p>Questions, feedback, content reports or data requests:</p>
      <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
    </Page>
  );
}


export function Guide() {
  return (
    <Page
      title="How Socialio Works"
      description="A tour of posts, stories, live video, messages, calls and collaborations on Socialio."
    >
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
    <Page
      title="Safety Centre"
      description="The tools Socialio gives you to protect your account and your experience, and how to report a problem."
    >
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
    <Page
      title="Community Guidelines"
      description="What is and is not allowed on Socialio, and what happens when the rules are broken."
    >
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
    <Page
      title="Frequently Asked Questions"
      description="Quick answers about accounts, privacy, passwords, blocking and deleting your account."
    >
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


export function GettingStarted() {
  return (
    <Page
      title="Getting Started with Socialio"
      description="A step-by-step guide to creating your Socialio account, setting up your profile, finding people and sharing your first post."
    >
      <p>
        New to Socialio? This guide walks you through your first ten minutes: creating an
        account, setting up a profile people will recognise, finding people to follow and
        sharing your first post. You must be 18 or older to use Socialio.
      </p>

      <h2>1. Create your account</h2>
      <p>
        Choose <strong>New User</strong> on the welcome screen. You can sign up with your email
        address or with your Google account. If you use email, we send a one-time code to your
        inbox to confirm that the address is really yours. Enter the code, choose a username and
        a password, and you are in. If the code does not arrive within a minute or two, check
        your spam folder before asking for a new one. Codes expire quickly, so always use the
        newest one.
      </p>

      <h2>2. Set up your profile</h2>
      <p>
        Open your profile and choose <strong>Edit profile</strong>. Add a clear profile photo and
        a short bio that tells people who you are or what you like to share. A recognisable photo
        and a bio of one or two lines make it much more likely that someone follows you back.
        Your username is how people find you in search, so pick something easy to spell and
        remember.
      </p>

      <h2>3. Decide who can see you</h2>
      <p>
        By default your posts can be seen by other Socialio users. If you would rather approve
        each follower, open <strong>Settings</strong> and turn on a private account. Then people
        must send a follow request and you choose who is accepted. You can change this at any
        time. It is a good idea to make this choice before you post anything.
      </p>

      <h2>4. Find people to follow</h2>
      <p>
        Use search to look for friends by username, or open Explore to see posts and short videos
        from people you may not know yet. When you follow someone, their posts and stories start
        appearing in your Home feed. If an account is private, you will send a request and wait
        for them to accept. Do not worry about following a lot of people at once. You can unfollow
        or mute anyone whenever you like.
      </p>

      <h2>5. Share your first post</h2>
      <p>
        From your profile, choose to add a photo post, a short video or a text post. For a photo
        post you can attach several pictures, write a caption and add tags. Tags help people who
        search for a topic to find you, so use a few that really describe the post. Before you
        publish, open the advanced settings to decide whether to hide the like count, hide the
        comment count, turn comments off or stop people from downloading your media.
      </p>

      <h2>6. Try stories and messages</h2>
      <p>
        Stories are for things you do not need to keep forever. They disappear after 24 hours.
        Messages let you chat privately with one person or with a group, and you can share a post
        or story straight into a conversation from the share button.
      </p>

      <h2>7. Tune your notifications</h2>
      <p>
        Open <strong>Settings</strong> and then notification settings to choose which alerts you
        want. If you feel overwhelmed, start with only messages and follow requests and add more
        later.
      </p>

      <h2>Need help?</h2>
      <p>
        Read our <Link to="/faq">frequently asked questions</Link>, see
        how <Link to="/guide">each feature works</Link>, or email{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </Page>
  );
}

export function CreatorTips() {
  return (
    <Page
      title="Tips for Sharing Posts and Stories People Enjoy"
      description="Practical tips for photos, videos, text posts, stories and collaborations on Socialio: captions, tags, timing and respecting other people's work."
    >
      <p>
        You do not need a big audience or expensive equipment to share things people enjoy. Most
        posts that connect with others are simple, honest and easy to understand at a glance.
        These tips are written for anyone sharing on Socialio, whether you post once a month or
        every day.
      </p>

      <h2>Pick the format that fits the moment</h2>
      <p>
        A single photo works well for one strong moment. A post with several photos tells a
        small story, such as a trip, a recipe or a project in progress. A short video is best
        when movement or sound is the point. A text post is the right choice for a thought, a
        question or an announcement. Choosing the format first makes everything after it easier.
      </p>

      <h2>Write captions that add something</h2>
      <p>
        A caption should tell people something the picture cannot: where it was taken, why it
        matters to you, or a question that invites a reply. Short is fine. Avoid repeating the
        same text on every post, and avoid asking people to like or follow just for the sake of
        it. Posts that ask a real question usually get more genuine replies.
      </p>

      <h2>Use tags carefully</h2>
      <p>
        Tags help people searching for a topic find your post. Three to five tags that truly
        describe the content are better than a long list of loosely related words. Tags that do
        not match your post may bring the wrong audience and can come across as spam.
      </p>

      <h2>Use stories for everyday moments</h2>
      <p>
        Stories vanish after 24 hours, which makes them ideal for behind-the-scenes clips,
        quick updates or something you are doing right now. Keep your main feed for things you
        are proud of and use stories for the rest. You can also see who viewed and liked a
        story, which tells you what your followers enjoy.
      </p>

      <h2>Go live when you have something to say</h2>
      <p>
        Live videos feel personal because viewers can react and comment in real time. Tell your
        followers in advance when you plan to go live, start with a short introduction for
        people who join late, and read comments out loud so everyone feels included.
      </p>

      <h2>Collaborate</h2>
      <p>
        A collaboration lets two or more people share one post. Invite a friend you made
        something with, and the post can appear on both profiles once they accept. It is a
        friendly way to introduce your followers to each other. Only invite people who know what
        to expect, and remove a collaborator if they ask you to.
      </p>

      <h2>Be consistent, not constant</h2>
      <p>
        Posting at a pace you can keep up is better than posting a lot for a week and then
        disappearing. Many people find that a few good posts a week works better than daily
        posts they do not enjoy making.
      </p>

      <h2>Reply to your audience</h2>
      <p>
        Answer comments, thank people who share kind words and ignore or block those who are
        abusive. A community grows when people feel noticed.
      </p>

      <h2>Respect other people</h2>
      <p>
        Only post photos, music and videos you made or have permission to use. Ask before
        sharing a picture of someone else, especially if they are easy to identify. Read our{" "}
        <Link to="/guidelines">community guidelines</Link> to see what is not allowed.
      </p>

      <h2>Control what you share</h2>
      <p>
        For each post you can hide the like count, hide the comment count, turn comments off or
        disable downloads. If a post is not for everyone, you can limit it to people who follow
        you. Use these tools freely. They exist so that sharing stays comfortable.
      </p>
    </Page>
  );
}

export function OnlineSafety() {
  return (
    <Page
      title="Staying Safe on Social Media"
      description="Practical advice on passwords, scams, privacy settings and dealing with harassment, including the safety tools available on Socialio."
    >
      <p>
        Social media is a good way to stay in touch, but a few habits make a big difference to
        your safety. This guide covers the most common risks and what you can do about them. It
        applies to any social network, and we point out the matching tools on Socialio where
        they exist.
      </p>

      <h2>Protect your account</h2>
      <p>
        Use a password that you do not use anywhere else, ideally a long phrase of several
        unrelated words. A password manager makes this easy. Never share your password or the
        one-time codes we email you. No genuine support person will ever ask for them. If you
        think someone else has your password, change it straight away from{" "}
        <strong>Settings</strong>.
      </p>

      <h2>Think before you share personal details</h2>
      <p>
        Avoid posting your home address, phone number, school or workplace, travel plans while
        you are away, or photos that show your house number or car plate. Remember that anything
        you post can be saved or shared by others. Ask yourself whether you would be comfortable
        if a stranger read it.
      </p>

      <h2>Use the privacy settings</h2>
      <p>
        On Socialio you can make your account private so that only people you approve can see
        your posts and stories. You can also hide like and comment counts, turn off comments or
        downloads on individual posts, and hide stories from people who do not follow you.
        Review these settings now and then, especially after you have added many new followers.
      </p>

      <h2>Spot scams early</h2>
      <p>
        Be careful with messages that promise free gifts, fast money or prizes, that create
        pressure to act immediately, or that ask you to click an unfamiliar link or pay a
        small fee first. Be just as careful with a new friend who quickly asks for money or
        personal photos. If something feels too good to be true, it almost always is. Do not
        click, do not reply, and report it.
      </p>

      <h2>Check who you are talking to</h2>
      <p>
        People can pretend to be someone else. Look at how long an account has existed, what it
        has posted and whether the story it tells is consistent. If you only know someone
        online, avoid meeting them alone. If you do meet, choose a public place and tell a
        friend.
      </p>

      <h2>If someone harasses you</h2>
      <p>
        You do not have to put up with unkind or threatening behaviour. Block the person so
        they cannot see your profile or contact you, and mute accounts that are not abusive but
        that you would rather not see. Take screenshots before you block if you may need
        evidence. Report the account or post by emailing{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, and tell a trusted friend or family member how
        you feel. If you are threatened or in danger, contact your local police or emergency
        services.
      </p>

      <h2>Look after your wellbeing</h2>
      <p>
        If scrolling leaves you feeling worse, it is fine to take a break, mute some accounts or
        turn off notifications for a while. Posts are not a measure of anyone's real life, and
        likes are not a measure of your worth.
      </p>

      <h2>Where to learn more</h2>
      <p>
        Read the <Link to="/safety">Socialio Safety Centre</Link> and the{" "}
        <Link to="/guidelines">community guidelines</Link> to see how we handle reports and what
        happens when rules are broken.
      </p>
    </Page>
  );
}