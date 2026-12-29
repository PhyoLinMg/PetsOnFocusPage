"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import catSit from "@/assets/pets/cat_sit.webp";
import tabbySit from "@/assets/pets/orange-tabby_sit.webp";
import retrieverSit from "@/assets/pets/golden-retriever_sit.webp";
import catThumb from "@/assets/pets/thumbs/cat.webp";
import tabbyThumb from "@/assets/pets/thumbs/orange-tabby.webp";
import retrieverThumb from "@/assets/pets/thumbs/golden-retriever.webp";
import {
  ArmchairFlatArt,
  CardDeskLampArt,
  CardFishArt,
  CatNapFlatArt,
  CatTreeInk,
  ChalkboardArt,
  CoinJarArt,
  CottageBoxArt,
  CottageGlassArt,
  CurtainArt,
  GiftInk,
  MushroomLampArt,
  PaperLanternArt,
  PawPrintArt,
  PennantInk,
  PlanPennantArt,
  PlanRopeArt,
  PlantArt,
  RightCurtainArt,
  RoundWindowArt,
  RugArt,
  ShelfInk,
  StreakCalendarArt,
  ToolboxFlatArt,
} from "./items";

// The pet's room, flat, with the shop's choices beside it: tap one and the room changes. It has the app's three
// walls, one on show at a time; a turn is a short slide, never 3D. Everything is drawn in the 1080 x 2400
// screenshot's units, as in Walls.tsx, one SVG per wall and nothing tied to scrolling. A side wall is in the page
// only while it is on show. The radio buttons are the real controls; tapping a thing in the room is a shortcut.

// Each wallpaper's wall, floor and baseboard (its top lip and face), the view through the window under it, the
// colour of an outline on that wall, and the half-turned side walls at the front view's edges (their face, their
// baseboard and the corner line), all sampled from the app's scene screenshots (03 and 26 to 29). `dark` walls
// are too close to the ink of the side walls' line drawings, so the few bare strokes there turn cream.
const INK = "#2c3f29";
const CREAM = "#f2efe0";
const WALLS = [
  { id: "beach", name: "Beach", wall: "#c0c39f", floor: "#3e6c3f", lip: "#a1a485", base: "#7b7d65", sky: "#bfd9e6", hill: "#9fbbb3", near: "#769185", line: INK, side: "#989a7d", sideBase: "#5f604d", edge: "#767861", dark: false },
  { id: "night", name: "Night Sky", wall: "#141312", floor: "#221e15", lip: "#21201f", base: "#353433", sky: "#1d2433", hill: "#394946", near: "#2f4139", line: CREAM, side: "#262524", sideBase: "#444342", edge: "#373635", dark: true },
  { id: "aurora", name: "Aurora", wall: "#2a1b3d", floor: "#190f29", lip: "#37294a", base: "#493c5b", sky: "#5fa6b8", hill: "#669d98", near: "#4d7c73", line: CREAM, side: "#3b2e4e", sideBase: "#574b68", edge: "#4b3f5d", dark: true },
  { id: "sunset", name: "Sunset", wall: "#d97b4f", floor: "#5c3a3a", lip: "#b76741", base: "#8b4d30", sky: "#9cc7da", hill: "#8ab1ac", near: "#678980", line: INK, side: "#ac603d", sideBase: "#6c3a23", edge: "#864a2e", dark: false },
  { id: "rainy", name: "Rainy Day", wall: "#525f66", floor: "#37424a", lip: "#5d6a70", base: "#6d787e", sky: "#a2b4bc", hill: "#8ea59a", near: "#6a8274", line: CREAM, side: "#616d73", sideBase: "#788388", edge: "#6f7a80", dark: true },
];

const WINDOWS = [
  { id: "cottage", name: "Cottage" },
  { id: "round", name: "Round" },
];

const FRAMES = [
  { id: "fish", name: "Fish print", Art: CardFishArt },
  { id: "paw", name: "Paw print", Art: PawPrintArt },
];

const LAMPS = [
  { id: "desk", name: "Desk lamp", Art: CardDeskLampArt },
  { id: "mushroom", name: "Mushroom lamp", Art: MushroomLampArt },
  { id: "lantern", name: "Paper lantern", Art: PaperLanternArt },
];

const PETS = [
  { id: "cat", name: "Short-hair cat", still: catSit, thumb: catThumb },
  { id: "tabby", name: "Orange tabby", still: tabbySit, thumb: tabbyThumb },
  { id: "retriever", name: "Golden retriever", still: retrieverSit, thumb: retrieverThumb },
];

// The side walls' furniture, which the visitor can put up or take away, as in the app's picker.
const NOTHING = { id: "nothing", name: "Nothing" };
const SHELF = [NOTHING, { id: "shelf", name: "Book shelf", Art: ShelfInk, viewBox: "0 0 385 195" }];
const CHAIR = [NOTHING, { id: "chair", name: "Armchair", Art: ArmchairFlatArt, viewBox: "-4 -4 345 298" }];
const PRINT = [NOTHING, { id: "print", name: "Cat-nap print", Art: CatNapFlatArt, viewBox: "-20 -16 324 336" }];
const TREE = [NOTHING, { id: "tree", name: "Cat tree", Art: CatTreeInk, viewBox: "-4 -4 282 372" }];

type Kind = "wall" | "window" | "frame" | "lamp" | "pet" | "shelf" | "chair" | "print" | "tree";
type Room = Record<Kind, string>;

// The walls, left to right. The front one (1) is shown first.
const VIEWS = ["Left", "Front", "Right"] as const;
const FRONT = 1;

type Group = { key: Kind; tab: string; legend: string; options: { id: string; name: string }[] };
const PAPER: Group = { key: "wall", tab: "Walls", legend: "Wallpaper", options: WALLS };
const GROUPS: Group[][] = [
  [
    { key: "shelf", tab: "Shelf", legend: "Book shelf", options: SHELF },
    { key: "chair", tab: "Chair", legend: "Armchair", options: CHAIR },
  ],
  [
    { key: "window", tab: "Window", legend: "Window", options: WINDOWS },
    { key: "frame", tab: "Frame", legend: "Frame", options: FRAMES },
    { key: "lamp", tab: "Lamp", legend: "Lamp", options: LAMPS },
    { key: "pet", tab: "Pet", legend: "Pet", options: PETS },
  ],
  [
    { key: "print", tab: "Print", legend: "Cat-nap print", options: PRINT },
    { key: "tree", tab: "Cat tree", legend: "Cat tree", options: TREE },
  ],
];

const FIRST: Room = { wall: "beach", window: "cottage", frame: "fish", lamp: "desk", pet: "cat", shelf: "shelf", chair: "chair", print: "print", tree: "tree" };

// The dashed outlines of the app's Edit room (screenshot 06), in scene units, wall by wall.
type Spot = { kind: Kind; x: number; y: number; w: number; h: number };
const SPOTS: Spot[][] = [
  [
    { kind: "shelf", x: 330, y: 1336, w: 314, h: 164 },
    { kind: "chair", x: 169, y: 1528, w: 299, h: 258 },
  ],
  [
    { kind: "window", x: 88, y: 904, w: 364, h: 368 },
    { kind: "frame", x: 718, y: 970, w: 176, h: 232 },
    { kind: "lamp", x: 890, y: 1196, w: 124, h: 428 },
    { kind: "pet", x: 306, y: 1326, w: 416, h: 450 },
  ],
  [
    { kind: "print", x: 158, y: 886, w: 318, h: 318 },
    { kind: "tree", x: 394, y: 1362, w: 290, h: 384 },
  ],
];

const VIEW = "0 860 1080 1040";
const PENNANTS = [1, 3, 7, 14, 30, 60, 100];
/** How long a turn's slide takes (globals.css, .deco-layer). */
const SLIDE_MS = 300;

/** A side-wall drawing: ink over a fill printed slightly off register (globals.css, .room-ink-pass). */
function Inked({ children, rotate = "" }: { children: ReactNode; rotate?: string }) {
  return (
    <>
      <g className="room-fill-pass" transform={`translate(6 5) ${rotate}`}>
        {children}
      </g>
      <g className="room-ink-pass" transform={rotate}>
        {children}
      </g>
    </>
  );
}

/** The bunting, board and calendar, the shelf, the armchair and the gift: the app's left wall, drawn closer
    together so that all of it fits the flat room's height. */
function LeftThings({ room, pop }: { room: Room; pop: (kind: Kind) => string | undefined }) {
  return (
    <>
      <g transform="translate(540 876) scale(0.92) translate(-540 -60)">
        <path d="M20 75 Q540 185 1060 75" fill="none" stroke="#c9a978" strokeWidth="5" />
        {PENNANTS.map((n, i) => {
          const cx = 95 + i * 148;
          const top = 70 + 52 * (1 - ((cx - 540) / 540) ** 2);
          return (
            <g key={n} transform={`translate(${cx - 44} ${top})`}>
              <Inked rotate={`rotate(${i % 2 ? 4 : -5} 44 40)`}>
                <PennantInk n={n} first={i === 0} />
              </Inked>
            </g>
          );
        })}
      </g>
      <g transform="translate(540 1032) scale(0.62) translate(-543.5 -443)">
        <g transform="translate(63 443)">
          <ChalkboardArt />
        </g>
        <g transform="translate(713 507)">
          <StreakCalendarArt />
        </g>
      </g>
      {room.shelf !== "nothing" && (
        <g transform="translate(344 1348) scale(0.74)">
          <g className={pop("shelf")}>
            <Inked>
              <ShelfInk />
            </Inked>
          </g>
        </g>
      )}
      {room.chair !== "nothing" && (
        <g transform="translate(181 1540) scale(0.82)">
          <g className={pop("chair")}>
            <Inked>
              <ArmchairFlatArt />
            </Inked>
          </g>
        </g>
      )}
      <g transform="translate(710 1625) scale(0.9)">
        <Inked>
          <GiftInk />
        </Inked>
      </g>
      <text className="deco-label" x="812" y="1803">
        Collect
      </text>
    </>
  );
}

/** The cat-nap print, the plan pennant, the coin jar, the cat tree and the toolbox. */
function RightThings({ room, pop, bare }: { room: Room; pop: (kind: Kind) => string | undefined; bare: string }) {
  return (
    <>
      {room.print !== "nothing" && (
        <g transform="translate(176 896)">
          <g className={pop("print")}>
            <Inked>
              <CatNapFlatArt />
            </Inked>
          </g>
        </g>
      )}
      <g transform="translate(632 924)">
        <PlanRopeArt />
      </g>
      <g transform="translate(680 955)">
        <PlanPennantArt />
      </g>
      <g transform="translate(152 1470)">
        <CoinJarArt />
      </g>
      {room.tree !== "nothing" && (
        <g transform="translate(405 1374)">
          <g className={pop("tree")}>
            <Inked>
              <CatTreeInk bare={bare} />
            </Inked>
          </g>
        </g>
      )}
      <g transform="translate(762 1574)">
        <Inked>
          <ToolboxFlatArt />
        </Inked>
      </g>
      <text className="deco-label" x="248" y="1758">
        Coins
      </text>
      <text className="deco-label" x="870" y="1780">
        Settings
      </text>
    </>
  );
}

function still(id: string) {
  return PETS.find((p) => p.id === id)!.still;
}

/** Fetch a pet before it is shown, so choosing it never leaves the rug empty. */
function preload(id: string) {
  const img = new window.Image();
  img.src = still(id).src;
  return img.decode();
}

/** The tiny picture on an option. */
function Thumb({ kind, id }: { kind: Kind; id: string }) {
  if (kind === "pet") {
    const pet = PETS.find((p) => p.id === id)!;
    return <Image className="deco-thumb" src={pet.thumb} alt="" />;
  }
  let viewBox = "0 0 40 40";
  let art: ReactNode;
  if (kind === "wall") {
    const w = WALLS.find((o) => o.id === id)!;
    art = (
      <>
        <rect width="40" height="40" fill={w.wall} />
        <rect y="25" width="40" height="3" fill={w.base} />
        <rect y="28" width="40" height="12" fill={w.floor} />
      </>
    );
  } else if (kind === "window") {
    viewBox = id === "round" ? "38 36 268 268" : "24 12 298 320";
    art =
      id === "round" ? (
        <RoundWindowArt />
      ) : (
        <>
          <CottageGlassArt />
          <CottageBoxArt />
        </>
      );
  } else if (kind === "frame") {
    viewBox = "0 0 152 203";
    const { Art } = FRAMES.find((o) => o.id === id)!;
    art = <Art />;
  } else if (kind === "lamp") {
    viewBox = "-20 8 132 390";
    const { Art } = LAMPS.find((o) => o.id === id)!;
    art = <Art />;
  } else if (id === "nothing") {
    art = <rect x="8" y="11" width="24" height="18" rx="6" fill="#b9a587" />;
  } else {
    const item = { shelf: SHELF, chair: CHAIR, print: PRINT, tree: TREE }[kind][1];
    if ("Art" in item) {
      viewBox = item.viewBox;
      art = (
        <Inked>
          <item.Art />
        </Inked>
      );
    }
  }
  return (
    <svg className="deco-thumb" viewBox={viewBox} aria-hidden="true">
      {art}
    </svg>
  );
}

export function Decorate() {
  const [room, setRoom] = useState<Room>(FIRST);
  // Only what has just been changed pops in: nothing moves on arrival, or again after a turn.
  const [popped, setPopped] = useState<Partial<Room>>({});
  // Once something has been changed, the outlines step back and leave the finished room.
  const [touched, setTouched] = useState(false);
  const [underWall, setUnderWall] = useState<string | null>(null);
  // The pet on the rug follows the chosen one as soon as its picture is ready.
  const [shownPet, setShownPet] = useState(FIRST.pet);
  // The category whose options a phone shows (wider screens show all of the wall's).
  const [tab, setTab] = useState<Kind>("wall");
  // The wall on show, and the one still sliding away. `turned` stays null until the first turn.
  const [view, setView] = useState(FRONT);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [turned, setTurned] = useState<"left" | "right" | null>(null);
  // Without the script there is nothing to turn with, so the buttons arrive with it.
  const [ready, setReady] = useState(false);
  const petBox = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null);
  const swiped = useRef(false);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (leaving === null) return;
    const done = window.setTimeout(() => setLeaving(null), SLIDE_MS + 20);
    return () => window.clearTimeout(done);
  }, [leaving, view]);

  useEffect(() => {
    if (room.pet === shownPet) return;
    let stale = false;
    const show = () => {
      if (!stale) setShownPet(room.pet);
    };
    preload(room.pet).then(show, show);
    return () => {
      stale = true;
    };
  }, [room.pet, shownPet]);

  // Animated from here, not by remounting the picture, which could blink.
  const lastPet = useRef(shownPet);
  useEffect(() => {
    if (lastPet.current === shownPet) return;
    lastPet.current = shownPet;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    petBox.current?.animate(
      [
        { transform: "scale(0.9)", opacity: 0.4 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 320, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
  }, [shownPet]);

  function turn(step: -1 | 1) {
    const next = view + step;
    if (next < 0 || next >= VIEWS.length) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // A button that goes at an end wall hands its focus to the way back.
    const pressed = buttons.current[step < 0 ? 0 : 1];
    if (pressed && document.activeElement === pressed && (next === 0 || next === VIEWS.length - 1)) {
      const back = buttons.current[step < 0 ? 1 : 0]!;
      back.hidden = false;
      back.focus({ preventScroll: true });
    }
    setLeaving(still ? null : view);
    setTurned(step < 0 ? "left" : "right");
    setView(next);
    setTab((t) => (t === "wall" ? t : GROUPS[next][0].key));
    setPopped({});
    setUnderWall(null);
  }

  function choose(next: Partial<Room>) {
    if (next.wall && next.wall !== room.wall) setUnderWall(room.wall);
    setRoom((r) => ({ ...r, ...next }));
    setPopped((p) => ({ ...p, ...next }));
    setTouched(true);
  }

  function cycle(kind: Kind) {
    const { options } = GROUPS[view].find((g) => g.key === kind)!;
    const next = options[(options.findIndex((o) => o.id === room[kind]) + 1) % options.length].id;
    if (kind === "pet") preload(next).catch(() => {});
    setTab(kind);
    choose({ [kind]: next });
  }

  /** A new wallpaper, and a new pick for each thing on the wall in view. */
  function surprise() {
    const next: Partial<Room> = {};
    for (const { key, options } of [PAPER, ...GROUPS[view]]) {
      const others = options.filter((o) => o.id !== room[key]);
      next[key] = others[Math.floor(Math.random() * others.length)].id;
    }
    choose(next);
  }

  // A sideways swipe turns the room. The browser keeps vertical ones for scrolling (touch-action), and
  // cancels the pointer when it does.
  function down(e: PointerEvent) {
    swiped.current = false;
    swipe.current = e.pointerType !== "mouse" && e.isPrimary ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null;
  }

  function up(e: PointerEvent) {
    const from = swipe.current;
    swipe.current = null;
    if (!from || from.id !== e.pointerId) return;
    const dx = e.clientX - from.x;
    if (Math.abs(dx) < 40 || Math.abs(dx) < 1.5 * Math.abs(e.clientY - from.y)) return;
    swiped.current = true;
    turn(dx < 0 ? 1 : -1);
  }

  const wall = WALLS.find((w) => w.id === room.wall)!;
  const under = WALLS.find((w) => w.id === underWall);
  const { Art: Frame } = FRAMES.find((f) => f.id === room.frame)!;
  const { Art: Lamp } = LAMPS.find((l) => l.id === room.lamp)!;
  const colours = { "--sky": wall.sky, "--hill": wall.hill, "--hill-near": wall.near } as CSSProperties;
  const pop = (kind: Kind) => (popped[kind] ? "deco-pop" : undefined);

  const paint = (w: (typeof WALLS)[number], index: number) => (
    <>
      <rect y="860" width="1080" height="658" fill={w.wall} />
      <rect y="1518" width="1080" height="6" fill={w.lip} />
      <rect y="1524" width="1080" height="26" fill={w.base} />
      <rect y="1550" width="1080" height="350" fill={w.floor} />
      {/* The front view has a sliver of each side wall, turned away, down its edge. */}
      {index === FRONT &&
        [undefined, "translate(1080 0) scale(-1 1)"].map((mirror) => (
          <g key={mirror ?? "left"} transform={mirror}>
            <path d="M0 860 H52 V1519 L0 1554 Z" fill={w.side} />
            <path d="M0 1554 L52 1519 V1550 L0 1589 Z" fill={w.sideBase} />
            <rect x="51" y="860" width="4" height="659" fill={w.edge} />
          </g>
        ))}
    </>
  );

  const layer = (index: number, moving?: string) => (
    <div key={index} className={moving ? `deco-layer ${moving}` : "deco-layer"} data-wall={VIEWS[index].toLowerCase()}>
      <svg className="deco-scene" viewBox={VIEW} style={colours} aria-hidden="true">
        {under && paint(under, index)}
        {/* A new wallpaper is pasted down over the old one. */}
        <g key={wall.id} className={under ? "deco-paste" : undefined}>
          {paint(wall, index)}
        </g>
        {index === 0 && <LeftThings room={room} pop={pop} />}
        {index === 2 && <RightThings room={room} pop={pop} bare={wall.dark ? " deco-bare" : ""} />}
        {index === FRONT && (
          <>
            <g transform="translate(96 918)">
              {room.window === "cottage" ? (
                <g key="cottage" className={pop("window")}>
                  <CottageGlassArt />
                </g>
              ) : (
                <g key="round" className={pop("window")}>
                  <RoundWindowArt />
                </g>
              )}
              <CurtainArt />
              {/* Hung as wide as in the app, with its second knob: there is no half-turned wall to fit here. */}
              <rect x="300" y="2" width="43" height="10" rx="5" fill="#6c6553" />
              <circle cx="339" cy="7" r="9" fill="#6c6553" />
              <g transform="translate(27 0)">
                <RightCurtainArt />
              </g>
              {room.window === "cottage" && (
                <g className={pop("window")}>
                  <CottageBoxArt />
                </g>
              )}
            </g>
            <g transform="translate(730 983)">
              <g key={room.frame} className={pop("frame")}>
                <Frame />
              </g>
            </g>
            <g transform="translate(908 1214)">
              <g key={room.lamp} className={pop("lamp")}>
                <Lamp />
              </g>
            </g>
            <g transform="translate(196 1296)">
              <PlantArt />
            </g>
            <g transform="translate(147 1640)">
              <RugArt />
            </g>
          </>
        )}
      </svg>

      {index === FRONT && (
        <div className="deco-pet" ref={petBox}>
          <Image src={still(shownPet)} alt={`${PETS.find((p) => p.id === shownPet)!.name} sitting on the rug in its room`} sizes="260px" loading={turned ? "eager" : "lazy"} decoding={turned ? "sync" : "async"} />
        </div>
      )}

      {/* Each outline is drawn twice, cut at the baseboard: the wallpaper's colour above, cream on the floor. */}
      <svg className="deco-spots" viewBox={VIEW} data-faded={touched || undefined} style={{ "--line": wall.line } as CSSProperties} aria-hidden="true">
        <clipPath id={`deco-above-${index}`}>
          <rect width="1080" height="1518" />
        </clipPath>
        <clipPath id={`deco-below-${index}`}>
          <rect y="1518" width="1080" height="882" />
        </clipPath>
        {SPOTS[index].map(({ kind, x, y, w, h }) => (
          <g key={kind} className="deco-spot" data-spot={kind} onClick={() => cycle(kind)}>
            <rect className="deco-hit" x={x} y={y} width={w} height={h} />
            <rect className="deco-line" x={x} y={y} width={w} height={h} rx="26" clipPath={`url(#deco-above-${index})`} />
            <rect className="deco-line deco-line--floor" x={x} y={y} width={w} height={h} rx="26" clipPath={`url(#deco-below-${index})`} />
          </g>
        ))}
      </svg>
    </div>
  );

  const groupSet = (group: Group) => (
    <fieldset key={group.key} className="deco-set" data-on={tab === group.key || undefined}>
      <legend>{group.legend}</legend>
      <div className="deco-options" style={{ "--n": group.options.length } as CSSProperties}>
        {group.options.map((o) => {
          const warm = group.key === "pet" ? () => void preload(o.id).catch(() => {}) : undefined;
          return (
            <label key={o.id} className="deco-option" onPointerEnter={warm} onPointerDown={warm}>
              <input
                type="radio"
                name={`deco-${group.key}`}
                value={o.id}
                checked={room[group.key] === o.id}
                onChange={() => choose({ [group.key]: o.id })}
                onFocus={warm}
              />
              <span className="deco-card">
                <Thumb kind={group.key} id={o.id} />
                <span className="deco-name">{o.name}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );

  return (
    // WebKit drops :focus-visible from a radio moved to by arrow key, so note which was used last.
    <div
      className="deco"
      onKeyDownCapture={(e) => (e.currentTarget.dataset.keys = "")}
      onPointerDownCapture={(e) => delete e.currentTarget.dataset.keys}
    >
      <div className="deco-frame">
        <div
          className="deco-room"
          onPointerDown={down}
          onPointerUp={up}
          onPointerCancel={() => (swipe.current = null)}
          onClickCapture={(e) => {
            // A swipe that ends on a thing must not change it. A click from the keyboard or a screen reader
            // (detail 0) is never the end of a swipe.
            if (swiped.current && e.detail) e.stopPropagation();
            swiped.current = false;
          }}
        >
          {leaving !== null && layer(leaving, `deco-out-${turned}`)}
          {layer(view, leaving !== null ? `deco-in-${turned}` : undefined)}

          {ready &&
            ([-1, 1] as const).map((step, i) => (
              <button
                key={step}
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                type="button"
                className={`deco-turn deco-turn--${step < 0 ? "left" : "right"}`}
                style={{ "--line": wall.line } as CSSProperties}
                hidden={!VIEWS[view + step]}
                aria-label={VIEWS[view + step] && `Turn to the ${VIEWS[view + step].toLowerCase()} wall`}
                onClick={() => turn(step)}
              >
                <svg viewBox="0 0 10 18" aria-hidden="true">
                  <path d={step < 0 ? "M8 2 L2 9 L8 16" : "M2 2 L8 9 L2 16"} />
                </svg>
              </button>
            ))}

          <ul className="deco-where" aria-hidden="true">
            {VIEWS.map((name, i) => (
              <li key={name} data-on={view === i || undefined}>
                {name}
              </li>
            ))}
          </ul>
        </div>
        <p className="visually-hidden" aria-live="polite">
          {turned ? `${VIEWS[view]} wall` : ""}
        </p>
      </div>

      <div className="deco-controls">
        <div className="deco-tabs" role="group" aria-label="What to change">
          {[PAPER, ...GROUPS[view]].map((k) => (
            <button key={k.key} type="button" aria-pressed={tab === k.key} onClick={() => setTab(k.key)}>
              {k.tab}
            </button>
          ))}
        </div>

        {groupSet(PAPER)}

        {/* Beside the wallpaper, which every wall has, so it stays put through a turn. A phone shows it last. */}
        <button type="button" className="deco-surprise" onClick={surprise}>
          Surprise me
        </button>

        {/* The front wall's groups stay in the page, unseen, on a side wall: they hold the height, so nothing below moves. */}
        <div className="deco-stack" data-paper={tab === "wall" || undefined}>
          <div className="deco-panel" data-off={view !== FRONT || undefined}>
            {GROUPS[FRONT].map(groupSet)}
          </div>
          {view !== FRONT && <div className="deco-panel">{GROUPS[view].map(groupSet)}</div>}
        </div>
      </div>
    </div>
  );
}
