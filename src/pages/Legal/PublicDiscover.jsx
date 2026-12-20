import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { PublicShell, isLoggedIn } from "./PublicLayout.jsx";

const API = import.meta.env.VITE_API_URL;
const EMAIL = "tarunkhatri1274@gmail.com";

const timeAgo = (iso) => {
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} d ago`;
  return new Date(iso).toLocaleDateString();
};

function PostCard({ p }) {
  const firstMedia = p.media?.[0];
  const body = p.caption || p.text;
  const textOnly = !firstMedia;

  return (
    <article className="so-post">
      <header className="so-post-head">
        {p.author.profilePic ? (
          <img className="so-avatar" src={p.author.profilePic} alt="" loading="lazy"
            onError={(e) => { e.currentTarget.style.display = "none"; }} />
        ) : (
          <div className="so-avatar">{p.author.username?.[0]?.toUpperCase()}</div>
        )}
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1a1a" }}>{p.author.username}</div>
          <div style={{ fontSize: 12, color: "#888" }}>{timeAgo(p.createdAt)}</div>
        </div>
      </header>

      {firstMedia?.type === "image" && (
        <img className="so-post-media" src={firstMedia.url}
          alt={p.caption || `Photo shared by ${p.author.username}`} loading="lazy"
          onError={(e) => { e.currentTarget.style.display = "none"; }} />
      )}
      {firstMedia?.type === "video" && (
        <video className="so-post-media" src={firstMedia.url} controls preload="metadata" playsInline />
      )}

      {body && <p className={`so-post-text${textOnly ? " big" : ""}`}>{body}</p>}

      {p.tags?.length > 0 && (
        <p className="so-post-tags">
          {p.tags.map((t) => `#${String(t).replace(/^#/, "")}`).join(" ")}
        </p>
      )}

      <footer className="so-post-foot">
        <span>
          {p.likesCount !== null && p.likesCount > 0
            ? `♥ ${p.likesCount}`
            : ""}
        </span>
        <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Report post " + p._id)}`}>Report</a>
      </footer>
    </article>
  );
}

export default function PublicDiscover() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Discover | Socialio";
    const desc = document.querySelector('meta[name="description"]');
    const prevDesc = desc?.getAttribute("content");
    desc?.setAttribute("content", "Browse public photos, videos and posts shared by the Socialio community. No account needed.");
    return () => {
      document.title = prevTitle;
      if (desc && prevDesc != null) desc.setAttribute("content", prevDesc);
    };
  }, []);

  const load = useCallback(async (pageToLoad) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API}/auth/public-posts?page=${pageToLoad}&limit=24`);
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Could not load posts");
      setPosts((prev) => (pageToLoad === 1 ? data.posts : [...prev, ...data.posts]));
      setHasMore(!!data.hasMore);
    } catch {
      setError("We could not load posts right now. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(1); }, [load]);

  return (
    <PublicShell
      title="Discover on Socialio"
      lead="Recent photos, videos and posts from public Socialio accounts. You do not need an account to look around."
      plain
    >
      <p style={{ margin: "0 0 18px", color: "#5a4a34", lineHeight: 1.6, maxWidth: 720 }}>
        Posts from private accounts, and posts their authors chose to share only with followers,
        never appear here. To follow people, like, comment or message, create a free account.
      </p>
      {!isLoggedIn() && (
        <div className="so-cta-row" style={{ marginBottom: 24 }}>
          <Link to="/registeruser" className="so-btn so-btn-primary">Create an account</Link>
          <Link to="/login" className="so-btn so-btn-ghost">Log in</Link>
        </div>
      )}

      {error && (
        <p style={{ color: "#b00020" }}>
          {error}{" "}
          <button onClick={() => load(page)} style={{ background: "none", border: "none", color: "#9a6212", cursor: "pointer", textDecoration: "underline", fontSize: "inherit" }}>
            Try again
          </button>
        </p>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="so-empty">
          <h3>No public posts yet</h3>
          <p style={{ margin: 0 }}>Be one of the first. Create an account and share something.</p>
        </div>
      )}

      <div className="so-posts">
        {posts.map((p) => <PostCard key={p._id} p={p} />)}
      </div>

      {loading && <p style={{ textAlign: "center", color: "#888", marginTop: 24 }}>Loading…</p>}

      {!loading && hasMore && (
        <div style={{ textAlign: "center", marginTop: 28 }}>
          <button
            className="so-btn so-btn-dark"
            onClick={() => { const next = page + 1; setPage(next); load(next); }}
          >
            Load more
          </button>
        </div>
      )}

      <p style={{ marginTop: 32, fontSize: 13, color: "#8a7a64", textAlign: "center" }}>
        See something that breaks our <Link to="/guidelines">community guidelines</Link>? Use the
        Report link on the post, or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </PublicShell>
  );
}