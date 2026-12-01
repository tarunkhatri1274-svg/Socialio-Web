import React from "react";
import { useNavigate } from "react-router-dom";
import { TimeAgo } from "../../utils/timeAgo.js";

// ─────────────────────────────────────────────────────────────────────────
// Combined profile grid: image, video and text posts together.
//   - image / carousel / video → small square tile (3 per row)
//   - text                     → large card spanning the whole row, with its
//                                images/videos in a strip under the text
//                                (same idea as the Activity page preview)
// Used by Profile.jsx and UserProfileView.jsx.
// ─────────────────────────────────────────────────────────────────────────

const isTextPost  = (p) => p?.postType === "text";
const isVideoPost = (p) => p?.postType === "video";
const isImagePost = (p) => p?.postType === "image" || p?.postType === "carousel";
const hasMedia    = (p) => !!p?.media?.some((m) => m?.url);

// Same rules as the separate tabs: text posts always show, others need media.
const isShowable = (p) =>
  isTextPost(p) || ((isImagePost(p) || isVideoPost(p)) && hasMedia(p));

function MediaThumb({ m, isVideo }) {
  if (isVideo) {
    // "#t=0.1" makes the browser show the first frame
    return <video src={`${m.url}#t=0.1`} preload="metadata" muted playsInline style={s.fill} />;
  }
  return <img src={m.url} alt="" loading="lazy" style={s.fill} />;
}

function SquareTile({ post, id, onClick }) {
  const items = post.media.filter((m) => m?.url);
  const first = items[0];
  const isVideo = isVideoPost(post) || first.type === "video";

  return (
    <div id={id} style={s.square} onClick={onClick}>
      <MediaThumb m={first} isVideo={isVideo} />
      {isVideo && <span style={s.play}>▶</span>}
      {items.length > 1 && <span style={s.count}>1/{items.length}</span>}
      {post.isCollab && <span style={s.collab}>🤝</span>}
    </div>
  );
}

function TextCard({ post, id, onClick }) {
  const text = post.text?.trim();
  const items = (post.media || []).filter((m) => m?.url);
  const shown = items.slice(0, 2);
  const extra = items.length - shown.length;

  return (
    <div id={id} style={s.card} onClick={onClick}>
      {post.isCollab && <span style={s.cardCollab}>🤝 Collab</span>}
      {text && <p style={s.text}>{text}</p>}

      {shown.length > 0 && (
        <div style={s.strip}>
          {shown.map((m, i) => (
            <div key={i} style={s.stripBox}>
              <MediaThumb m={m} isVideo={m.type === "video"} />
              {m.type === "video" && <span style={s.play}>▶</span>}
              {i === shown.length - 1 && extra > 0 && <span style={s.more}>+{extra}</span>}
            </div>
          ))}
        </div>
      )}

      <TimeAgo date={post.createdAt} style={s.time} />
    </div>
  );
}

export default function AllPostsGrid({
  posts,
  ownerUserId,
  returnTabKey,    // sessionStorage key that remembers the tab
  returnPostKey,   // sessionStorage key that remembers the tapped post
  idPrefix,        // DOM id prefix used to scroll back to that post
}) {
  const navigate = useNavigate();
  const list = (posts || []).filter(isShowable);

  if (!list.length) return <div style={s.empty}>No posts yet</div>;

  const open = (post) => {
    sessionStorage.setItem(returnTabKey, "all");
    sessionStorage.setItem(returnPostKey, post._id);

    if (isTextPost(post)) {
      navigate(`/text-post/${post._id}`, { state: { post, allPosts: list.filter(isTextPost) } });
    } else if (isVideoPost(post)) {
      navigate(`/profile-reel/${post._id}`, {
        state: { video: post, allVideos: list.filter(isVideoPost), ownerUserId },
      });
    } else {
      navigate(`/post/${post._id}`, { state: { post, allPosts: list.filter(isImagePost) } });
    }
  };

  return (
    <div style={s.grid}>
      {list.map((post) => {
        const Item = isTextPost(post) ? TextCard : SquareTile;
        return (
          <Item key={post._id} post={post} id={`${idPrefix}-${post._id}`} onClick={() => open(post)} />
        );
      })}
    </div>
  );
}

const badge = {
  position: "absolute",
  background: "rgba(0,0,0,0.55)",
  color: "#fff",
  borderRadius: 20,
  padding: "2px 6px",
  fontSize: 10,
  fontWeight: 700,
};

const s = {
  // "dense" lets later small tiles fill the gaps in a row before a text card
  grid: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gridAutoFlow: "row dense", gap: 6 },
  empty: { textAlign: "center", padding: 30, color: "gray" },

  square: { position: "relative", aspectRatio: "1/1", borderRadius: 12, overflow: "hidden", background: "#efefef", cursor: "pointer" },
  fill: { width: "100%", height: "100%", objectFit: "cover", display: "block", pointerEvents: "none" },
  play: { ...badge, bottom: 5, right: 5 },
  count: { ...badge, top: 5, right: 5 },
  collab: { ...badge, top: 5, left: 5 },

  card: { gridColumn: "1 / -1", minHeight: 150, display: "flex", flexDirection: "column", gap: 10, padding: 14, border: "1.5px solid #e2e2e2", borderRadius: 18, background: "#fff", cursor: "pointer", boxSizing: "border-box" },
  cardCollab: { alignSelf: "flex-start", fontSize: 11, fontWeight: 700, color: "#555", background: "#f0f0f0", borderRadius: 20, padding: "2px 8px" },
  text: { margin: 0, fontSize: 14, lineHeight: 1.55, color: "#111", whiteSpace: "pre-wrap", wordBreak: "break-word", display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden" },
  strip: { display: "flex", gap: 6 },
  stripBox: { position: "relative", flex: 1, minWidth: 0, height: 140, borderRadius: 12, overflow: "hidden", background: "#f0f0f0" },
  more: { ...badge, top: 5, right: 5 },
  time: { marginTop: "auto", fontSize: 11, color: "#999" },
};