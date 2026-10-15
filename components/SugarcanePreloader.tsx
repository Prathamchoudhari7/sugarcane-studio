"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/* ============================================================================
   SCENE GEOMETRY  v4
   ----------------------------------------------------------------------------
   Same shared-coordinate-system approach as before. Two real bugs fixed this
   pass (both diagnosed by re-reading the render logic, not guessed):

   1. FRAGMENT FLASH  the static center seam-patch (<g clipPath="sc-hand-
      center">) had no entrance animation of its own, while the two squeeze
      halves faded in from opacity 0 over 0.4s. On first paint the center
      patch was already fully opaque while the sides were still transparent,
      so the very first visible frame was just the small center sliver. Fix:
      all three pieces now live inside one outer <motion.g> that is the ONLY
      thing animating opacity  they appear and disappear together.

   2. FLOATING LIQUID STRIP  GLASS_CHAMBER.bottom was set to the exact
      fraction where fingers start occluding the glass. Below that line the
      hand-glass artwork still draws plenty of visible glass between/beside
      the fingers, but the liquid rect's clip stopped exactly there, so that
      visible glass showed empty background instead of juice  reading as a
      yellow strip floating above the grip rather than a glass filling from
      the bottom. Fix: the clip now reaches well past the finger-occlusion
      line (into territory the opaque hand pixels already cover in most
      places), so the liquid is safely hidden under the hand artwork instead
      of stopping short of it.
============================================================================ */
const SCENE_W = 1000;
const SCENE_H = 776;

// sugarcane-hands-crop.png is 1774x540 (ratio 3.285).
const HANDS_BOX = { x: 30, y: 20, w: 940, h: 286 };
const CRUSH = { x: 495, y: 303 };

// hand-glass-crop.png is 522x1420 (ratio 2.721), rendered at its true aspect
// ratio (GLASS_NATURAL_H) then cropped to GLASS_VISIBLE_H via a clipPath.
const GLASS_BOX_W = 337;
const GLASS_NATURAL_H = Math.round((GLASS_BOX_W * 1420) / 522); // 917
const GLASS_VISIBLE_H = 430;
const GLASS_BOX = {
  x: Math.round((SCENE_W - GLASS_BOX_W) / 2),
  y: HANDS_BOX.y + HANDS_BOX.h + 20,
  w: GLASS_BOX_W,
  naturalH: GLASS_NATURAL_H,
  visibleH: GLASS_VISIBLE_H,
};
const GLASS_RISE_OFFSET = 140;
const EXIT_OFFSET = 90;
const HAND_RETREAT_Y = -26;

const GLASS_RIM = {
  x: Math.round(GLASS_BOX.x + 0.4975 * GLASS_BOX.w),
  y: Math.round(GLASS_BOX.y + 0.0144 * GLASS_BOX.naturalH),
};
const GLASS_CHAMBER = {
  left: Math.round(GLASS_BOX.x + 0.1716 * GLASS_BOX.w),
  right: Math.round(GLASS_BOX.x + 0.826 * GLASS_BOX.w),
  top: GLASS_RIM.y,
  // Was 0.327 (exactly "fingers start here"); extended to 0.45, still 17
  // scene units inside GLASS_VISIBLE_H so it never hits the raster crop's
  // hard edge. See bug #2 above.
  bottom: Math.round(GLASS_BOX.y + 0.45 * GLASS_BOX.naturalH),
};
const FILL_LEVEL_70 = GLASS_CHAMBER.bottom - 0.7 * (GLASS_CHAMBER.bottom - GLASS_CHAMBER.top);
const STREAM_END_Y = GLASS_RIM.y + 0.6 * (FILL_LEVEL_70 - GLASS_RIM.y);

const HAND_SCALE = HANDS_BOX.w / 1774;
const localToSceneX = (px: number) => HANDS_BOX.x + px * HAND_SCALE;
const LEFT_CLIP_RIGHT = localToSceneX(918);
const RIGHT_CLIP_LEFT = localToSceneX(838);
const CENTER_PATCH = { left: localToSceneX(828), right: localToSceneX(928) };

const SQUEEZE_ROTATE_DEG = 3.2;
const SQUEEZE_INWARD = 11;
// The center seam-patch doesn't rotate like its neighbors (it sits right at
// the pivot, so rotating it would do almost nothing useful) -- instead it
// compresses and bulges slightly, on the same squeeze timeline, so it reads
// as the crushed joint reacting rather than a static sticker between two
// moving halves.
const CENTER_SQUEEZE_SCALE = 0.18; // max horizontal compression at peak squeeze
const CENTER_SQUEEZE_BULGE_Y = 0.06; // complementary vertical "squish" bulge at peak squeeze
const CENTER_BULGE_PEAK = 10; // scene units the crush tip drops at peak squeeze
const HAND_ENTER_FROM_ABOVE = 56; // scene units the hands slide down from on entrance

const LOGO_BADGE = { cx: 500, cy: 420, half: 45 };

const BG = "#F7F3E8";
const INK = "#123D2A";
const JUICE = "#CFD64B";

const MAX_TOTAL_MS = 7000;

// Seven named beats, ~3.8s total, ending with the logo landing exactly in
// the real navbar logo's position.
const T_RISE = 50;
const RISE_DURATION = 0.35; // glass rise finishes at 0.40s
const T_FLOW = 400; // two squeezes + fill-to-70%, merged into one window
const FLOW_DURATION = 1300; // ends at 1.70s
const T_LOGO_REVEAL = 1700; // flow stops, final drop, logo appears on glass
const LOGO_REVEAL_DURATION = 350; // ends at 2.05s
const T_EXIT = 2050; // glass + lower hand exit, hands retreat, logo -> screen center
const EXIT_DURATION = 600; // ends at 2.65s
const T_HOLD = 2650; // logo holds centered for 300ms
const T_FLIGHT = 2950; // logo flies from center to the real navbar position
const FLIGHT_DURATION = 850; // ends at 3.80s
const T_LANDED = 3800; // navbar logo revealed, travelling copy removed, dismiss

const OBSCURED_IDS = ["site-content", "site-navbar", "site-bottomnav"];
const NAVBAR_LOGO_ID = "navbar-logo-target";

function setObscuredInert(inert: boolean) {
  OBSCURED_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (inert) el.setAttribute("inert", "");
    else el.removeAttribute("inert");
  });
}

// visibility (not display:none) so the real navbar logo keeps its layout
// box and stays measurable via getBoundingClientRect() while hidden.
function setNavbarLogoVisible(visible: boolean) {
  const el = document.getElementById(NAVBAR_LOGO_ID);
  if (!el) return;
  el.style.visibility = visible ? "" : "hidden";
}

function preloadImage(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => {
      if (typeof img.decode === "function") {
        img
          .decode()
          .then(() => resolve(true))
          .catch(() => resolve(true));
      } else {
        resolve(true);
      }
    };
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

function waitForDocumentReady(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  if (document.readyState === "complete") return Promise.resolve();
  return new Promise((resolve) => {
    window.addEventListener("load", () => resolve(), { once: true });
  });
}

export const PRELOADER_DONE_EVENT = "sc:preloaderdone";
export const PRELOADER_DONE_ATTR = "data-preloader-done";

type Phase =
  | "entering"
  | "rising"
  | "flowing"
  | "logoReveal"
  | "exiting"
  | "holding"
  | "flying"
  | "landed";

const RETREAT_PHASES: Phase[] = ["exiting", "holding", "flying", "landed"];
const REVEAL_PHASES: Phase[] = ["logoReveal", "exiting", "holding", "flying", "landed"];

const STAGE_MAX = 1280;
const STAGE_WIDTH_RATIO = 0.745; // 0.70 / (HANDS_BOX.w / SCENE_W)
const STAGE_HEIGHT_RATIO = SCENE_W / SCENE_H;
const CAPTION_RESERVE_PX = 56;

type Point3 = { x: number; y: number; scale: number };

export default function SugarcanePreloader() {
  const [loading, setLoading] = useState(true);
  const [stageWidth, setStageWidth] = useState(320);
  const [logoFinalSize, setLogoFinalSize] = useState(180);
  const [phase, setPhase] = useState<Phase>("entering");
  const [assetsReady, setAssetsReady] = useState(false);
  const [assetsFailed, setAssetsFailed] = useState(false);
  const [announcement, setAnnouncement] = useState("Loading Sugarcane Films and Studios");
  const [handoff, setHandoff] = useState<Point3 | null>(null);
  const [navbarTarget, setNavbarTarget] = useState<Point3 | null>(null);
  const [reducedHandoffVisible, setReducedHandoffVisible] = useState(false);
  const reduceMotion = useReducedMotion();
  const badgeRef = useRef<SVGImageElement>(null);
  const logoFinalSizeRef = useRef(180);

  useEffect(() => {
    let cancelled = false;
    let prevOverflow: string | null = null;
    const prevScrollY = window.scrollY;
    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
      return id;
    };

    const finish = () => {
      if (cancelled) return;
      setAnnouncement("Ready");
      setLoading(false);
      if (prevOverflow !== null) document.body.style.overflow = prevOverflow;
      setObscuredInert(false);
      window.scrollTo(window.scrollX, prevScrollY);
      document.documentElement.setAttribute(PRELOADER_DONE_ATTR, "1");
      window.dispatchEvent(new Event(PRELOADER_DONE_EVENT));
    };

    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setObscuredInert(true);
    setNavbarLogoVisible(false);

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const hardCap = schedule(() => {
      setNavbarLogoVisible(true);
      finish();
    }, MAX_TOTAL_MS);

    let canDismiss = false;
    let isReady = false;
    const maybeFinish = () => {
      if (canDismiss && isReady) {
        window.clearTimeout(hardCap);
        finish();
      }
    };
    waitForDocumentReady().then(() => {
      isReady = true;
      maybeFinish();
    });

    // Measures the on-screen rect of the glass-front logo badge right as it
    // detaches, so the travelling overlay can start from that exact pixel
    // position/size instead of hand-derived CSS math.
    const captureHandoff = (): Point3 | null => {
      const el = badgeRef.current;
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const baseCx = window.innerWidth / 2;
      const baseCy = window.innerHeight / 2;
      return {
        x: rect.left + rect.width / 2 - baseCx,
        y: rect.top + rect.height / 2 - baseCy,
        scale: rect.width / logoFinalSizeRef.current,
      };
    };

    // Re-measured fresh immediately before flight, never cached  the real
    // navbar logo's current rendered box (not the padded Link wrapper).
    const captureNavbarTarget = (): Point3 | null => {
      const el = document.getElementById(NAVBAR_LOGO_ID);
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const baseCx = window.innerWidth / 2;
      const baseCy = window.innerHeight / 2;
      return {
        x: rect.left + rect.width / 2 - baseCx,
        y: rect.top + rect.height / 2 - baseCy,
        scale: rect.width / logoFinalSizeRef.current,
      };
    };

    (async () => {
      const [handsOk, glassOk, logoOk] = await Promise.all([
        preloadImage("/images/preloader/sugarcane-hands-crop.png"),
        preloadImage("/images/preloader/hand-glass-crop.png"),
        preloadImage("/images/logo.png"),
      ]);
      if (cancelled) return;

      if (!handsOk || !glassOk || !logoOk) {
        setAssetsFailed(true);
        setNavbarLogoVisible(true);
        canDismiss = true;
        schedule(maybeFinish, 500);
        return;
      }

      setAssetsReady(true);

      if (prefersReducedMotion) {
        // Brief opacity handoff, no travelling movement: fade a centered
        // logo in, hold briefly, then swap it for the real navbar logo in
        // one coordinated frame.
        setReducedHandoffVisible(true);
        schedule(() => {
          setNavbarLogoVisible(true);
          setReducedHandoffVisible(false);
          canDismiss = true;
          maybeFinish();
        }, 550);
        return;
      }

      schedule(() => setPhase("rising"), T_RISE);
      schedule(() => setPhase("flowing"), T_FLOW);
      schedule(() => setPhase("logoReveal"), T_LOGO_REVEAL);
      schedule(() => {
        setHandoff(captureHandoff());
        setPhase("exiting");
      }, T_EXIT);
      schedule(() => setPhase("holding"), T_HOLD);
      schedule(() => {
        // If the navbar logo can't be measured, navbarTarget stays null and
        // the overlay below simply holds centered while the backdrop still
        // fades  a clean fallback, and dismissal below is unconditional.
        setNavbarTarget(captureNavbarTarget());
        setPhase("flying");
      }, T_FLIGHT);
      schedule(() => {
        setNavbarLogoVisible(true);
        setPhase("landed");
        canDismiss = true;
        maybeFinish();
      }, T_LANDED);
    })();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      if (prevOverflow !== null) document.body.style.overflow = prevOverflow;
      setObscuredInert(false);
      setNavbarLogoVisible(true);
    };
    // Intentional one-time setup.
  }, []);

  useEffect(() => {
    const measure = () => {
      const widthBudget = window.innerWidth * STAGE_WIDTH_RATIO;
      const heightBudget = (window.innerHeight - CAPTION_RESERVE_PX) * STAGE_HEIGHT_RATIO;
      setStageWidth(Math.max(200, Math.min(widthBudget, heightBudget, STAGE_MAX)));
      const nextLogoSize = Math.min(Math.max(window.innerWidth * 0.34, 140), 260);
      setLogoFinalSize(nextLogoSize);
      logoFinalSizeRef.current = nextLogoSize;
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const risen = phase !== "entering";
  const flowing = flowPhase(phase);
  const settled = REVEAL_PHASES.includes(phase);
  const squeezing = phase === "flowing";
  const logoRevealing = REVEAL_PHASES.includes(phase);
  const retreating = RETREAT_PHASES.includes(phase);

  function flowPhase(p: Phase) {
    return p === "flowing" || REVEAL_PHASES.includes(p);
  }

  const squeezeTimes = [0, 0.18, 0.3, 0.39, 0.64, 0.76, 1];
  const rotateProfile = [0, 1, 0.3, 0, 1, 0.3, 0].map((v) => v * SQUEEZE_ROTATE_DEG);
  const inwardProfile = [0, 1, 0.35, 0, 1.1, 0.35, 0].map((v) => v * SQUEEZE_INWARD);
  // Center patch: driven by the same per-beat shape as inwardProfile (so it
  // compresses/releases on the exact same two pulses as the hands either
  // side of it), just remapped to a much smaller scale/bulge range instead
  // of rotation+translation.
  const centerScaleXProfile = [0, 1, 0.35, 0, 1.1, 0.35, 0].map((v) => 1 - (v / 1.1) * CENTER_SQUEEZE_SCALE);
  const centerScaleYProfile = [0, 1, 0.35, 0, 1.1, 0.35, 0].map((v) => 1 + (v / 1.1) * CENTER_SQUEEZE_BULGE_Y);
  const centerBulgeProfile = [0, 1, 0.35, 0, 1.1, 0.35, 0].map((v) => (v / 1.1) * CENTER_BULGE_PEAK);
  // The juice outlet sits at the crushed tip, which dips by CENTER_BULGE_PEAK
  // at peak squeeze; the stream/droplets are a one-shot draw across the
  // whole flowing phase (not re-drawn per squeeze pulse -- SVG path `d`
  // strings aren't a first-class animatable value here, same limitation
  // already noted for STREAM_END_Y), so they start from that peak-dipped
  // position rather than the neutral crush point, keeping the stream
  // visually attached to the tip's squeezed resting position instead of
  // floating above it.
  const outletX = CRUSH.x;
  const outletY = CRUSH.y + CENTER_BULGE_PEAK;

  const flowTimes = [0, 0.29, 0.73, 0.92, 1];
  const fillSurfaceY = [0, 0.25, 0.85, 0.97, 1].map(
    (f) => GLASS_CHAMBER.bottom - f * (GLASS_CHAMBER.bottom - FILL_LEVEL_70)
  );

  const logoBadgeTop = LOGO_BADGE.cy - LOGO_BADGE.half;
  const logoBadgeBottom = LOGO_BADGE.cy + LOGO_BADGE.half;
  const logoBadgeSize = LOGO_BADGE.half * 2;

  const backdropFading = phase === "flying" || phase === "landed";
  const overlayVisible = handoff && (phase === "exiting" || phase === "holding" || phase === "flying");
  const overlayTarget: Point3 =
    phase === "flying"
      ? navbarTarget ?? { x: 0, y: 0, scale: 1 }
      : { x: 0, y: 0, scale: 1 };

  const flyingLogo =
    typeof document !== "undefined" && overlayVisible
      ? createPortal(
          <motion.div
            className="pointer-events-none fixed left-1/2 top-1/2 z-9002"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <motion.img
              src="/images/logo.png"
              alt=""
              aria-hidden
              style={{ width: logoFinalSize, height: logoFinalSize }}
              initial={{
                x: (handoff as Point3).x - logoFinalSize / 2,
                y: (handoff as Point3).y - logoFinalSize / 2,
                scale: (handoff as Point3).scale,
              }}
              animate={{
                x: overlayTarget.x - logoFinalSize / 2,
                y: overlayTarget.y - logoFinalSize / 2,
                scale: overlayTarget.scale,
              }}
              transition={{
                duration: (phase === "flying" ? FLIGHT_DURATION : EXIT_DURATION) / 1000,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </motion.div>,
          document.body
        )
      : null;

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="sugarcane-preloader"
            initial={{ opacity: 1 }}
            animate={{ opacity: backdropFading ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: backdropFading ? FLIGHT_DURATION / 1000 : 0, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-9000 flex flex-col items-center justify-center gap-3 overflow-hidden px-6"
            style={{ backgroundColor: BG }}
            role="status"
            aria-live="polite"
          >
            <span className="sr-only">{announcement}</span>

            {assetsReady && !assetsFailed && !reduceMotion && (
              <div
                className="relative overflow-hidden"
                style={{ width: stageWidth, aspectRatio: `${SCENE_W} / ${SCENE_H}` }}
                aria-hidden
              >
                <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} className="absolute inset-0 h-full w-full" aria-hidden>
                  <defs>
                    <clipPath id="sc-hand-left">
                      <rect x={0} y={HANDS_BOX.y} width={LEFT_CLIP_RIGHT} height={HANDS_BOX.h} />
                    </clipPath>
                    <clipPath id="sc-hand-right">
                      <rect
                        x={RIGHT_CLIP_LEFT}
                        y={HANDS_BOX.y}
                        width={SCENE_W - RIGHT_CLIP_LEFT}
                        height={HANDS_BOX.h}
                      />
                    </clipPath>
                    <clipPath id="sc-hand-center">
                      <rect
                        x={CENTER_PATCH.left}
                        y={HANDS_BOX.y}
                        width={CENTER_PATCH.right - CENTER_PATCH.left}
                        height={HANDS_BOX.h}
                      />
                    </clipPath>
                    <clipPath id="sc-glass-chamber">
                      <rect
                        x={GLASS_CHAMBER.left}
                        y={GLASS_CHAMBER.top}
                        width={GLASS_CHAMBER.right - GLASS_CHAMBER.left}
                        height={GLASS_CHAMBER.bottom - GLASS_CHAMBER.top}
                        rx={6}
                      />
                    </clipPath>
                    <clipPath id="sc-glass-visible">
                      <rect
                        x={GLASS_BOX.x - 24}
                        y={GLASS_BOX.y}
                        width={GLASS_BOX.w + 48}
                        height={GLASS_BOX.visibleH}
                      />
                    </clipPath>
                    <clipPath id="sc-logo-reveal">
                      <motion.rect
                        x={LOGO_BADGE.cx - LOGO_BADGE.half}
                        width={logoBadgeSize}
                        initial={{ y: logoBadgeBottom, height: 0 }}
                        animate={
                          logoRevealing
                            ? { y: logoBadgeTop, height: logoBadgeSize }
                            : { y: logoBadgeBottom, height: 0 }
                        }
                        transition={{ duration: LOGO_REVEAL_DURATION / 1000, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </clipPath>
                  </defs>

                  {/* LAYER 1  hands + cane. All three pieces (left half,
                      right half, static center seam-patch) share ONE
                      entrance fade so they appear/disappear together  the
                      center patch used to have no animation of its own and
                      was visible alone for a frame before the sides faded
                      in (bug #1, see top of file). */}
                  <motion.g
                    initial={{ opacity: 0, y: -HAND_ENTER_FROM_ABOVE }}
                    animate={{ opacity: retreating ? 0 : 1, y: retreating ? HAND_RETREAT_Y : 0 }}
                    transition={{ duration: retreating ? 0.3 : 0.5, ease: retreating ? "easeIn" : [0.16, 1, 0.3, 1] }}
                  >
                    <motion.g
                      clipPath="url(#sc-hand-left)"
                      animate={{
                        rotate: squeezing ? rotateProfile.map((v) => -v) : 0,
                        x: squeezing ? inwardProfile : 0,
                      }}
                      transition={
                        squeezing
                          ? { duration: FLOW_DURATION / 1000, times: squeezeTimes, ease: "easeInOut" }
                          : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                      }
                      style={{ transformOrigin: `${CRUSH.x}px ${CRUSH.y}px` }}
                    >
                      <image
                        href="/images/preloader/sugarcane-hands-crop.png"
                        xlinkHref="/images/preloader/sugarcane-hands-crop.png"
                        x={HANDS_BOX.x}
                        y={HANDS_BOX.y}
                        width={HANDS_BOX.w}
                        height={HANDS_BOX.h}
                        preserveAspectRatio="xMidYMid meet"
                      />
                    </motion.g>

                    <motion.g
                      clipPath="url(#sc-hand-right)"
                      animate={{
                        rotate: squeezing ? rotateProfile : 0,
                        x: squeezing ? inwardProfile.map((v) => -v) : 0,
                      }}
                      transition={
                        squeezing
                          ? { duration: FLOW_DURATION / 1000, times: squeezeTimes, ease: "easeInOut" }
                          : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                      }
                      style={{ transformOrigin: `${CRUSH.x}px ${CRUSH.y}px` }}
                    >
                      <image
                        href="/images/preloader/sugarcane-hands-crop.png"
                        xlinkHref="/images/preloader/sugarcane-hands-crop.png"
                        x={HANDS_BOX.x}
                        y={HANDS_BOX.y}
                        width={HANDS_BOX.w}
                        height={HANDS_BOX.h}
                        preserveAspectRatio="xMidYMid meet"
                      />
                    </motion.g>

                    <motion.g
                      clipPath="url(#sc-hand-center)"
                      animate={{
                        scaleX: squeezing ? centerScaleXProfile : 1,
                        scaleY: squeezing ? centerScaleYProfile : 1,
                        y: squeezing ? centerBulgeProfile : 0,
                      }}
                      transition={
                        squeezing
                          ? { duration: FLOW_DURATION / 1000, times: squeezeTimes, ease: "easeInOut" }
                          : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                      }
                      style={{ transformOrigin: `${CRUSH.x}px ${CRUSH.y}px` }}
                    >
                      <image
                        href="/images/preloader/sugarcane-hands-crop.png"
                        xlinkHref="/images/preloader/sugarcane-hands-crop.png"
                        x={HANDS_BOX.x}
                        y={HANDS_BOX.y}
                        width={HANDS_BOX.w}
                        height={HANDS_BOX.h}
                        preserveAspectRatio="xMidYMid meet"
                      />
                    </motion.g>
                  </motion.g>

                  {/* LAYER 2  stream + droplets + liquid + final drop */}
                  <motion.g
                    animate={{ opacity: retreating ? 0 : 1 }}
                    transition={{ duration: 0.25, ease: "easeIn" }}
                  >
                    {phase === "flowing" && (
                      <>
                        <motion.path
                          d={`M ${outletX} ${outletY} Q ${outletX + 5} ${(outletY + STREAM_END_Y) / 2} ${GLASS_RIM.x} ${STREAM_END_Y}`}
                          stroke={JUICE}
                          strokeLinecap="round"
                          fill="none"
                          initial={{ pathLength: 0, opacity: 0, strokeWidth: 3 }}
                          animate={{
                            pathLength: 1,
                            opacity: [0, 1, 1, 1, 0],
                            strokeWidth: [3, 6, 9, 5, 0],
                          }}
                          transition={{
                            pathLength: { duration: 0.3, ease: "easeIn" },
                            opacity: { duration: FLOW_DURATION / 1000, times: flowTimes },
                            strokeWidth: { duration: FLOW_DURATION / 1000, times: flowTimes },
                          }}
                        />
                        {[0, 1, 2, 3, 4].map((i) => (
                          <motion.circle
                            key={i}
                            r={3 + (i % 2)}
                            fill={JUICE}
                            cx={outletX}
                            cy={outletY}
                            initial={{ opacity: 0 }}
                            animate={{
                              cx: [outletX, outletX + (i % 2 === 0 ? 4 : -3), GLASS_RIM.x],
                              cy: [outletY, outletY + 14, STREAM_END_Y],
                              opacity: [0, 1, 1, 0],
                            }}
                            transition={{
                              duration: 0.4,
                              delay: 0.08 + i * (FLOW_DURATION / 1000 / 6),
                              ease: [0.7, 0, 0.84, 0],
                            }}
                          />
                        ))}
                      </>
                    )}

                    {phase === "logoReveal" && (
                      <motion.circle
                        r={3}
                        fill={JUICE}
                        initial={{ cx: CRUSH.x, cy: CRUSH.y, opacity: 0 }}
                        animate={{ cx: GLASS_RIM.x, cy: STREAM_END_Y, opacity: [0, 1, 0] }}
                        transition={{ duration: 0.25, ease: [0.7, 0, 0.84, 0] }}
                      />
                    )}

                    <g clipPath="url(#sc-glass-chamber)">
                      <motion.rect
                        x={GLASS_CHAMBER.left}
                        width={GLASS_CHAMBER.right - GLASS_CHAMBER.left}
                        fill={JUICE}
                        initial={{ y: GLASS_CHAMBER.bottom, height: 0 }}
                        animate={
                          flowing
                            ? { y: fillSurfaceY, height: fillSurfaceY.map((y) => GLASS_CHAMBER.bottom - y) }
                            : { y: GLASS_CHAMBER.bottom, height: 0 }
                        }
                        transition={{ duration: FLOW_DURATION / 1000, times: flowTimes, ease: [0.22, 1, 0.36, 1] }}
                      />
                      <motion.ellipse
                        cx={(GLASS_CHAMBER.left + GLASS_CHAMBER.right) / 2}
                        rx={(GLASS_CHAMBER.right - GLASS_CHAMBER.left) / 2}
                        ry={7}
                        fill={JUICE}
                        initial={{ cy: GLASS_CHAMBER.bottom, opacity: 0 }}
                        animate={
                          flowing
                            ? { cy: fillSurfaceY, opacity: fillSurfaceY.map((y) => (y === GLASS_CHAMBER.bottom ? 0 : 1)) }
                            : { cy: GLASS_CHAMBER.bottom, opacity: 0 }
                        }
                        transition={{ duration: FLOW_DURATION / 1000, times: flowTimes, ease: [0.22, 1, 0.36, 1] }}
                      />
                      {settled &&
                        [0, 1, 2].map((i) => (
                          <motion.circle
                            key={i}
                            r={1.6}
                            fill="#ffffff"
                            cx={GLASS_CHAMBER.left + 18 + i * 14}
                            initial={{ cy: GLASS_CHAMBER.bottom - 10, opacity: 0 }}
                            animate={{ cy: FILL_LEVEL_70 + 6, opacity: [0, 0.8, 0] }}
                            transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
                          />
                        ))}
                      {phase === "logoReveal" && (
                        <motion.ellipse
                          cx={(GLASS_CHAMBER.left + GLASS_CHAMBER.right) / 2}
                          cy={FILL_LEVEL_70}
                          rx={(GLASS_CHAMBER.right - GLASS_CHAMBER.left) / 2}
                          ry={3}
                          fill={JUICE}
                          opacity={0.6}
                          initial={{ scaleY: 1, opacity: 0.6 }}
                          animate={{ scaleY: [1, 2, 1], opacity: [0.6, 0.3, 0] }}
                          transition={{ duration: 0.45, delay: 0.1 }}
                        />
                      )}
                    </g>
                  </motion.g>

                  {/* LAYER 3  hand + glass, cropped to GLASS_VISIBLE_H */}
                  <g clipPath="url(#sc-glass-visible)">
                    <motion.image
                      href="/images/preloader/hand-glass-crop.png"
                      xlinkHref="/images/preloader/hand-glass-crop.png"
                      x={GLASS_BOX.x}
                      width={GLASS_BOX.w}
                      height={GLASS_BOX.naturalH}
                      preserveAspectRatio="xMidYMid meet"
                      initial={{ opacity: 0, y: GLASS_BOX.y + GLASS_RISE_OFFSET }}
                      animate={
                        retreating
                          ? { opacity: 0, y: GLASS_BOX.y + EXIT_OFFSET }
                          : risen
                            ? { opacity: 1, y: GLASS_BOX.y }
                            : { opacity: 0, y: GLASS_BOX.y + GLASS_RISE_OFFSET }
                      }
                      transition={{ duration: retreating ? 0.3 : RISE_DURATION, ease: [0.16, 1, 0.3, 1] }}
                    />

                    <g clipPath="url(#sc-logo-reveal)">
                      <motion.image
                        ref={badgeRef}
                        href="/images/logo.png"
                        xlinkHref="/images/logo.png"
                        x={LOGO_BADGE.cx - LOGO_BADGE.half}
                        y={logoBadgeTop}
                        width={logoBadgeSize}
                        height={logoBadgeSize}
                        preserveAspectRatio="xMidYMid meet"
                        initial={{ opacity: 1 }}
                        animate={{ opacity: retreating ? 0 : 1 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                      />
                    </g>
                  </g>
                </svg>
              </div>
            )}

            {reduceMotion && reducedHandoffVisible && (
              <motion.img
                src="/images/logo.png"
                alt=""
                aria-hidden
                className="relative z-9001"
                style={{ width: logoFinalSize, height: logoFinalSize }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
            )}

            <motion.span
              className="text-[11px] font-semibold uppercase tracking-[0.3em]"
              style={{ color: INK }}
              initial={{ opacity: 0.75 }}
              animate={{ opacity: retreating || reducedHandoffVisible ? 0 : 0.75 }}
              transition={{ duration: 0.3 }}
            >
              Freshness, loading…
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
      {flyingLogo}
      <DevReplayButton />
    </>
  );
}

function DevReplayButton() {
  if (process.env.NODE_ENV !== "development") return null;

  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="fixed bottom-4 left-4 z-9001 rounded-full border border-black/15 bg-white/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-black/60 backdrop-blur-sm"
    >
      Replay preloader
    </button>
  );
}
