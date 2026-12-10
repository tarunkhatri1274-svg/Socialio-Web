import { useEffect, useRef, useState } from "react";

const env = import.meta.env;
const CLIENT = "ca-pub-4788091331448914";

// Ads stay hidden on the live site until the IDs are set in Vercel.
// On your computer (npm run dev) a grey placeholder is shown instead.
const adsReady = (type) =>
  env.DEV ||
  (type === "infeed"
    ? Boolean(env.VITE_AD_INFEED_SLOT && env.VITE_AD_INFEED_KEY)
    : Boolean(env.VITE_AD_DISPLAY_SLOT));
let scriptAdded = false;
export function loadAdSenseScript() {
  if (scriptAdded || typeof document === "undefined") return;
  scriptAdded = true;
  const s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}`;
  document.head.appendChild(s);
}
export default function AdSlot({ type = "infeed", onUnfilled }) {
  const ref = useRef(null);
  const infeed = type === "infeed";

  useEffect(() => {
       const el = ref.current;
    if (!el) return;
    loadAdSenseScript();
    const observer = new MutationObserver(() => {
      if (el.dataset.adStatus === "unfilled") onUnfilled?.();
    });
    observer.observe(el, { attributes: true, attributeFilter: ["data-ad-status"] });
    if (!el.dataset.pushed) {
      el.dataset.pushed = "1";
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err) {
        console.log(err);
      }
    }
    return () => observer.disconnect();
  }, []);

  if (!adsReady(type)) return null;

  if (env.DEV) {
    return (
      <div style={{ width: "100%", height: 250, background: "#eee", color: "#777", display: "flex", alignItems: "center", justifyContent: "center" }}>
        Ad placeholder ({type})
      </div>
    );
  }

  return (
    <div style={{ width: "100%" }}>
      <style>{`ins.adsbygoogle[data-ad-status="unfilled"] { display: none !important; }`}</style>
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={CLIENT}
        data-ad-slot={infeed ? env.VITE_AD_INFEED_SLOT : env.VITE_AD_DISPLAY_SLOT}
        data-ad-format={infeed ? "fluid" : "auto"}
        data-ad-layout-key={infeed ? env.VITE_AD_INFEED_KEY : undefined}
        data-full-width-responsive="false"
      />
    </div>
  );
}

// A full-screen slide for the video pages. It removes itself if no ad arrives.
export function ReelAd({ bottomGap = 16 }) {
  const [empty, setEmpty] = useState(false);
  if (empty || !adsReady("display")) return null;

  return (
    <div style={{ height: "100vh", scrollSnapAlign: "start", flexShrink: 0, boxSizing: "border-box", maxWidth: 480, margin: "0 auto", padding: `16px 16px ${bottomGap}px`, display: "flex", alignItems: "center" }}>
      <AdSlot type="display" onUnfilled={() => setEmpty(true)} />
    </div>
  );
}