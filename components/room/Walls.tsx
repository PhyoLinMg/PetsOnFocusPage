import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import catSit from "@/assets/pets/cat_sit.webp";
import catSleep from "@/assets/pets/cat_sleep.webp";
import catCelebrating from "@/assets/pets/cat_celebrating.webp";
import {
  ArmchairInk,
  CatNapInk,
  CatTreeInk,
  CoinJarArt,
  CottageFrameArt,
  CurtainArt,
  DeskLampArt,
  FishPrintArt,
  FlowerBoxArt,
  GiftInk,
  PennantInk,
  PlanRopeArt,
  PlantArt,
  RightCurtainArt,
  RugArt,
  ShelfInk,
  ToolboxInk,
} from "./items";

// The pet's room, redrawn from the app's screenshots (redesign hand-off, 2026-10-15). Every object is
// placed by its box in the 1080 x 2400 phone screenshot; on a wider wall its centre spreads out from the
// middle (globals.css, .room-o). The side walls were shot 150 px lower than the front, so their boxes are
// shifted up to meet the front wall's floor line.

const box = (x: number, y: number, w: number, h: number) =>
  ({ "--x": x, "--y": y, "--w": w, "--h": h }) as CSSProperties;

// Side-wall items are drawn with an ink outline over a fill printed slightly off register, as in the app.
// Inside, class "solid" marks shapes filled with ink, "line" and "hatch" marks strokes only.
function Inked({ x, y, w, h, rotate, children }: { x: number; y: number; w: number; h: number; rotate?: string; children: ReactNode }) {
  return (
    <div className="room-o room-inked" style={box(x, y, w, h)}>
      <svg viewBox={`0 0 ${w} ${h}`}>
        <g className="room-fill-pass" transform={`translate(6 5)${rotate ? ` ${rotate}` : ""}`}>
          {children}
        </g>
        <g className="room-ink-pass" transform={rotate}>
          {children}
        </g>
      </svg>
    </div>
  );
}

/** A floor label under an object, centred on phone x `cx`. */
function Label({ cx, y, children }: { cx: number; y: number; children: ReactNode }) {
  return (
    <div className="room-label" style={{ "--cx": cx, "--y": y } as CSSProperties}>
      {children}
    </div>
  );
}

const PENNANTS = [1, 3, 7, 14, 30, 60, 100];

function LeftWall() {
  return (
    <>
      <svg className="room-o" style={box(0, 60, 1080, 120)} viewBox="0 0 1080 120" preserveAspectRatio="none">
        <path className="room-rope" d="M20 15 Q540 125 1060 15" fill="none" stroke="#c9a978" vectorEffect="non-scaling-stroke" />
      </svg>
      {PENNANTS.map((n, i) => {
        const cx = 95 + i * 148;
        const top = 70 + 52 * (1 - ((cx - 540) / 540) ** 2);
        return (
          <Inked key={n} x={cx - 44} y={top} w={88} h={96} rotate={`rotate(${i % 2 ? 4 : -5} 44 40)`}>
            <PennantInk n={n} first={i === 0} />
          </Inked>
        );
      })}

      <div className="room-o room-board" style={box(63, 443, 595, 430)}>
        <div className="room-board-row">
          <span className="room-board-today">Today</span>
          <span className="room-board-week">this week</span>
        </div>
        <div className="room-board-big">1</div>
        <div className="room-board-mins">25 min</div>
        <div className="room-board-sess">sessions</div>
        <div className="room-bars">
          {["F", "S", "S", "M", "T", "W"].map((d, i) => (
            <i key={i}>{d}</i>
          ))}
          <i className="on">T</i>
        </div>
      </div>

      <div className="room-o room-cal" style={box(713, 507, 311, 370)}>
        <span className="room-cal-pin" />
        <div className="room-cal-head">streak</div>
        <div className="room-cal-n">1</div>
        <div className="room-cal-lbl">days in a row</div>
        <div className="room-cal-dots">
          {Array.from({ length: 7 }, (_, i) => (
            <b key={i} />
          ))}
        </div>
      </div>

      <Inked x={293} y={1040} w={385} h={195}>
        <ShelfInk />
      </Inked>

      <Inked x={150} y={1358} w={335} h={262}>
        <ArmchairInk />
      </Inked>

      <Inked x={698} y={1462} w={228} h={152}>
        <GiftInk />
      </Inked>
      <Label cx={812} y={1648}>
        Collect
      </Label>
    </>
  );
}

function Paw() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <g fill="currentColor">
        <path d="M22 38 C14 38 10 34 11 29 C12 24 17 21 22 21 C27 21 32 24 33 29 C34 34 30 38 22 38 Z" />
        <ellipse cx="9" cy="18" rx="4.6" ry="5.8" transform="rotate(-18 9 18)" />
        <ellipse cx="17" cy="10" rx="4.8" ry="6.2" transform="rotate(-6 17 10)" />
        <ellipse cx="27.5" cy="10" rx="4.8" ry="6" transform="rotate(8 27.5 10)" />
        <ellipse cx="35.5" cy="18.5" rx="4.4" ry="5.8" transform="rotate(20 35.5 18.5)" />
      </g>
    </svg>
  );
}

function Pin() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 5 L29 5 M18 6 L17 18 C11 21 10 25 10 27 L34 27 C34 25 32 21 27 18 L26 6" />
        <path d="M22 28 L21 40" />
      </g>
    </svg>
  );
}

/**
 * The front wall. With `still`, the pet only sits, as that one picture (the device frames use this).
 * Every room sits inside an aria-hidden layer, so the alt text below is for search engines and image search only;
 * screen readers never read it (and so never read the cat three times).
 */
export function FrontWall({ still, stillAlt = "" }: { still?: StaticImageData; stillAlt?: string }) {
  return (
    <>
      <div className="room-sounds" data-part="sounds">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M5 15 L13 14 L22 6 C23 15 23 26 22 34 L13 26 L5 25 Z" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" />
          <path d="M28 14 C31 17 31 23 28 26 M32 10 C37 15 37 25 32 30" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
        Sounds
      </div>
      <div className="room-timer" data-part="timer">
        25:00
      </div>
      <div className="room-task">
        <div className="room-task-paper">
          <Paw />
          Ready for your first focus?
          <div className="room-task-alt" data-part="task-alt">
            <Pin />
            Finish the essay draft
          </div>
        </div>
      </div>
      <div className="room-toggle" data-part="toggle">
        <span>Single focus</span>
        <span>Pomodoro</span>
      </div>

      <div className="room-o" style={box(96, 918, 316, 345)}>
        <div className="room-sky">
          <span className="room-sky-eve" data-part="eve" />
          <span className="room-sky-sun" />
          <span className="room-sky-cloud" />
          <span className="room-sky-hill" />
          <span className="room-sky-hill2" />
          <span className="room-sky-glare" />
        </div>
        <svg viewBox="0 0 316 345" className="room-fill">
          <CottageFrameArt />
          <CurtainArt />
          <RightCurtainArt />
          <FlowerBoxArt />
        </svg>
      </div>

      <svg className="room-o" style={box(730, 983, 152, 203)} viewBox="0 0 152 203">
        <FishPrintArt />
      </svg>

      <svg className="room-o" style={box(908, 1214, 92, 394)} viewBox="0 0 92 394">
        <DeskLampArt />
      </svg>

      <svg className="room-o" style={box(196, 1296, 150, 310)} viewBox="0 0 150 310">
        <PlantArt />
      </svg>

      <div className="room-glow" data-part="glow" />

      <svg className="room-o" style={box(147, 1640, 786, 196)} viewBox="0 0 786 196">
        <RugArt />
      </svg>

      <div className="room-pet">
        {still ? (
          <Image className="room-pet--still" src={still} alt={stillAlt} sizes="320px" />
        ) : (
          <>
            <Image data-pose="sit" src={catSit} alt="Cute hand-drawn cat sitting on a rug in a cosy room while you focus" sizes="640px" loading="eager" fetchPriority="high" />
            <Image data-pose="sleep" className="room-pet--sleep" src={catSleep} alt="Cute hand-drawn cat napping during a focus session" sizes="640px" loading="eager" />
            <Image data-pose="celebrating" className="room-pet--celebrating" src={catCelebrating} alt="Cute hand-drawn cat celebrating a finished focus session" sizes="640px" loading="eager" />
          </>
        )}
      </div>

      <div className="room-start" data-part="start">
        Start
      </div>

      <div className="room-sheet" data-part="sheet">
        <div className="room-sheet-title">Bramble brought you a gift!</div>
        <svg className="room-sheet-find" viewBox="0 0 210 150" aria-hidden="true">
          <ellipse cx="105" cy="84" rx="50" ry="32" fill="#9aa3a8" />
          <ellipse cx="96" cy="74" rx="26" ry="12" fill="#b9c0c4" />
          <g stroke="#bdbab0" strokeWidth="6" strokeLinecap="round">
            <path d="M54 30 L66 44" />
            <path d="M156 30 L144 44" />
            <path d="M40 118 L56 110" />
            <path d="M170 118 L154 110" />
            <path d="M105 10 L105 26" />
          </g>
        </svg>
        <span className="room-chip">Common</span>
        <div className="room-sheet-name">Smooth Pebble</div>
        <p className="room-sheet-desc">Not much, but it&rsquo;s honest work.</p>
        <div className="room-sheet-quote">&ldquo;A gift. Be grateful.&rdquo; &mdash; Bramble</div>
        <div className="room-sheet-tile">
          <small>Focused</small>
          <b>25 min</b>
        </div>
        <div className="room-sheet-go">Let&rsquo;s go</div>
        <div className="room-sheet-share">Share with friends</div>
      </div>
    </>
  );
}

function RightWall() {
  return (
    <>
      <Inked x={176} y={676} w={282} h={298} rotate="rotate(-1.5 141 149)">
        <CatNapInk />
      </Inked>

      <svg className="room-o" style={box(632, 704, 264, 40)} viewBox="0 0 264 40">
        <PlanRopeArt />
      </svg>
      <div className="room-o room-plan" style={box(680, 735, 168, 200)}>
        <b>Free</b>
        <span>plan</span>
      </div>

      {/* The coin jar shows coins but never a balance (owner, 2026-10-15). */}
      <svg className="room-o" style={box(152, 1380, 192, 250)} viewBox="0 0 192 250">
        <CoinJarArt />
      </svg>
      <Label cx={248} y={1648}>
        Coins
      </Label>

      <Inked x={405} y={1284} w={268} h={362}>
        <CatTreeInk />
      </Inked>

      <Inked x={762} y={1484} w={218} h={160}>
        <ToolboxInk />
      </Inked>
      <Label cx={870} y={1672}>
        Settings
      </Label>
    </>
  );
}

const CONTENT = [LeftWall, () => <FrontWall />, RightWall];
const NAMES = ["left", "front", "right"] as const;

/**
 * One wall of the room: paint, then its things. It is drawn as two half-panels, each a full copy clipped
 * to its half, so RoomTour can hide a half that has turned out of view. A surface reaching the camera
 * plane is misprojected by the browser; a visible half never gets that far.
 */
export function Wall({ index }: { index: 0 | 1 | 2 }) {
  const Content = CONTENT[index];
  const half = (side: "a" | "b") => (
    <div className={`room-half room-half--${side}`}>
      <div className="room-half-inner">
        <div className="room-paint-wall" />
        <div className="room-baseboard" />
        <div className="room-paint-floor" />
        <div className="room-layer">
          <Content />
        </div>
        {index === 1 && <div className="room-dim" data-part="dim" />}
        <div className="room-shade" data-part="shade" />
      </div>
    </div>
  );
  return (
    <section className={`room-wall room-wall--${NAMES[index]}`}>
      {half("a")}
      {half("b")}
    </section>
  );
}
