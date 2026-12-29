// The room's things, as flat SVG, each drawn in the units of its own box in the app's 1080 x 2400 screenshots
// (see Walls.tsx). The first ones are shared with the tour and the device frames; the rest are the shop's other
// choices, redrawn from its cards (screenshots 16 and 17) for the Decorate section.

// The view from the flat room's windows. The app tints it to match the wallpaper: Decorate.tsx sets these
// properties on the room, and anywhere else (the option pictures) shows the day.
const SKY = { fill: "var(--sky, #bfd9e6)" };
const HILL = { fill: "var(--hill, #9fbbb3)" };
const HILL_NEAR = { fill: "var(--hill-near, #769185)" };

/** Cottage window, 316 x 345: the frame and mullions. The sky shows through from behind. */
export function CottageFrameArt() {
  return (
    <>
      <rect x="44" y="24" width="258" height="206" fill="none" stroke="#6f8f72" strokeWidth="30" />
      <rect x="166" y="40" width="12" height="180" fill="#6f8f72" />
      <rect x="60" y="126" width="230" height="10" fill="#6f8f72" />
      <rect x="59" y="39" width="20" height="181" fill="#4e6a51" opacity=".55" />
    </>
  );
}

/** The rod and the left-hand curtain. The curtains stay up whichever window hangs between them. */
export function CurtainArt() {
  return (
    <>
      <rect x="0" y="2" width="316" height="10" rx="5" fill="#6c6553" />
      <circle cx="6" cy="7" r="9" fill="#6c6553" />
      <path d="M2 12 H44 V342 H4 C14 260 6 140 2 12 Z" fill="#e3dcc6" />
      <path d="M26 14 C34 120 30 240 32 342" stroke="#d3c9ad" strokeWidth="5" fill="none" />
    </>
  );
}

/** The right-hand curtain. */
export function RightCurtainArt() {
  return (
    <>
      <path d="M314 12 H272 V342 H312 C302 260 310 140 314 12 Z" fill="#e3dcc6" />
      <path d="M290 14 C282 120 286 240 284 342" stroke="#d3c9ad" strokeWidth="5" fill="none" />
    </>
  );
}

/** The cottage window's flower box and sill. */
export function FlowerBoxArt() {
  return (
    <>
      <path d="M74 214 V196 M114 214 V196 M154 214 V196 M194 214 V196 M234 214 V196" stroke="#4c8a59" strokeWidth="5" />
      <circle cx="74" cy="190" r="10" fill="#e07070" />
      <circle cx="74" cy="190" r="4" fill="#b45a57" />
      <circle cx="114" cy="186" r="10" fill="#e9c24e" />
      <circle cx="114" cy="186" r="4" fill="#b9902e" />
      <circle cx="154" cy="190" r="10" fill="#e07070" />
      <circle cx="154" cy="190" r="4" fill="#b45a57" />
      <circle cx="194" cy="186" r="10" fill="#f4f2e8" />
      <circle cx="194" cy="186" r="4" fill="#9a9a90" />
      <circle cx="234" cy="190" r="10" fill="#e9c24e" />
      <circle cx="234" cy="190" r="4" fill="#b9902e" />
      <path d="M30 228 L286 228 L280 290 L36 290 Z" fill="#ac7059" />
      <rect x="30" y="226" width="256" height="12" fill="#bb8068" />
      <path d="M60 262 H256" stroke="#8d5844" strokeWidth="5" />
      <rect x="32" y="290" width="252" height="34" fill="#f0f1de" />
      <rect x="32" y="314" width="252" height="10" fill="#d8d8c4" />
    </>
  );
}

/** Fish print, 152 x 203. */
export function FishPrintArt() {
  return (
    <>
      <path d="M0 6 L14 0 L14 203 L0 196 Z" fill="#2e2015" />
      <rect x="12" y="0" width="140" height="203" rx="5" fill="#4f3a28" />
      <rect x="28" y="16" width="108" height="170" fill="#f0ece0" />
      <rect x="38" y="28" width="88" height="148" fill="#9ccfcd" />
      <rect x="38" y="80" width="88" height="70" fill="#7dbec9" />
      <path d="M38 152 C70 140 100 146 126 150 V176 H38 Z" fill="#dcc79c" />
      <path d="M60 176 C50 150 66 130 56 106" stroke="#4c8a59" strokeWidth="5" fill="none" />
      <path d="M70 176 C76 160 66 150 72 136" stroke="#4c8a59" strokeWidth="4" fill="none" />
      <ellipse cx="88" cy="90" rx="24" ry="15" fill="#ee8a3c" />
      <path d="M108 90 L126 76 L124 104 Z" fill="#f2a55c" />
      <circle cx="74" cy="86" r="3.5" fill="#2a1d14" />
      <path d="M44 48 C58 44 70 52 86 46" stroke="#fff" strokeWidth="3" fill="none" opacity=".7" />
      <circle cx="82" cy="64" r="4" fill="none" stroke="#fff" strokeWidth="2" />
      <ellipse cx="102" cy="164" rx="6" ry="3" fill="#fff" />
    </>
  );
}

/** Desk lamp, 92 x 394. */
export function DeskLampArt() {
  return (
    <>
      <rect x="41" y="150" width="10" height="226" fill="#5f4b3a" />
      <ellipse cx="46" cy="380" rx="44" ry="13" fill="#8b8668" />
      <path d="M28 2 L64 2 L82 150 L10 150 Z" fill="#d8ad54" />
      <path d="M46 2 L64 2 L82 150 L50 150 Z" fill="#c29a3f" />
      <ellipse cx="46" cy="150" rx="36" ry="8" fill="#967943" />
    </>
  );
}

/** Plant, 150 x 310. */
export function PlantArt() {
  return (
    <>
      <g fill="none" strokeLinecap="round">
        <g stroke="#5f8950" strokeWidth="18">
          <path d="M74 200 C70 140 66 80 66 10" />
          <path d="M74 200 C78 140 84 70 92 12" />
          <path d="M72 200 C50 150 24 110 14 74" />
          <path d="M78 200 C100 150 126 120 140 96" />
          <path d="M70 200 C52 160 40 120 38 70" />
          <path d="M80 200 C96 160 112 120 118 50" />
        </g>
        <g stroke="#7fa56a" strokeWidth="5">
          <path d="M74 196 C70 140 66 80 66 16" />
          <path d="M74 196 C78 140 84 70 92 18" />
          <path d="M72 196 C50 150 24 110 16 80" />
          <path d="M78 196 C100 150 126 120 136 100" />
          <path d="M70 196 C52 160 40 120 38 76" />
          <path d="M80 196 C96 160 112 120 118 56" />
        </g>
      </g>
      <ellipse cx="75" cy="212" rx="50" ry="12" fill="#b5603d" />
      <path d="M26 212 L124 212 L114 306 L36 306 Z" fill="#b5603d" />
      <path d="M84 212 L124 212 L114 306 L92 306 Z" fill="#9d4f33" />
      <ellipse cx="75" cy="210" rx="40" ry="8" fill="#4a2f20" />
    </>
  );
}

/** Rug and pet bed, 786 x 196. */
export function RugArt() {
  return (
    <>
      <ellipse cx="393" cy="98" rx="393" ry="96" fill="#a5674e" />
      <ellipse cx="393" cy="96" rx="360" ry="80" fill="none" stroke="#c38a6f" strokeWidth="8" />
      <ellipse cx="393" cy="96" rx="330" ry="66" fill="none" stroke="#8c5440" strokeWidth="5" strokeDasharray="26 18" />
      <ellipse cx="393" cy="118" rx="240" ry="56" fill="#5f7489" />
      <ellipse cx="393" cy="102" rx="240" ry="54" fill="#8ca1b5" />
      <path
        d="M215 86 L230 116 M300 64 L306 98 M393 58 L393 94 M486 64 L480 98 M571 86 L556 116 M240 136 L262 116 M546 136 L524 116"
        stroke="#6f859b"
        strokeWidth="4"
      />
      <ellipse cx="393" cy="98" rx="140" ry="28" fill="#5f7489" />
      <ellipse cx="393" cy="102" rx="128" ry="24" fill="#efe6d2" />
    </>
  );
}

/**
 * The cottage window's frame and view, drawn to the app's measure for the flat room, where nothing sits
 * behind it to fill a gap. The tour keeps CottageFrameArt, with its sky in HTML so evening can fall on it.
 */
export function CottageGlassArt() {
  return (
    <>
      <rect x="44" y="27" width="257" height="218" fill="#6f8f72" />
      <rect x="64" y="47" width="217" height="181" fill="#43583f" />
      <rect x="77" y="59" width="204" height="169" style={SKY} />
      <circle cx="125" cy="98" r="28" fill="#fdefb6" />
      <g fill="#fff" opacity=".85">
        <rect x="203" y="74" width="64" height="24" rx="12" />
        <circle cx="236" cy="77" r="17" />
      </g>
      <path d="M77 144 C130 126 180 156 281 136 V228 H77 Z" style={HILL} />
      <path d="M77 176 C130 158 180 190 281 170 V228 H77 Z" style={HILL_NEAR} />
      <g fill="#fff" opacity=".18">
        <path d="M168 59 H194 L108 228 H82 Z" />
        <path d="M205 59 H216 L130 228 H119 Z" />
      </g>
      <path d="M167 47 H178 V228 H167 Z M64 127 H281 V138 H64 Z" fill="#6f8f72" />
    </>
  );
}

/** Round window, in the cottage window's 316 x 345 box. Drawn over its shop card, then scaled into place. */
export function RoundWindowArt() {
  return (
    <g transform="translate(172 170) scale(0.384) translate(-433 -521)">
      <circle cx="433" cy="521" r="339" fill="#9d7a55" />
      <circle cx="433" cy="521" r="284" style={SKY} />
      <circle cx="308" cy="407" r="74" fill="#fdefb6" />
      <g fill="#fff" opacity=".85">
        <circle cx="338" cy="322" r="48" />
        <circle cx="293" cy="339" r="39" />
        <circle cx="380" cy="338" r="39" />
        <rect x="262" y="338" width="150" height="40" />
      </g>
      <path d="M154 575 C270 532 340 558 450 560 C560 575 640 566 716 545 A284 284 0 0 1 154 575 Z" style={HILL} />
      <path d="M188 665 C290 635 370 660 450 663 C540 674 620 670 683 655 A284 284 0 0 1 188 665 Z" style={HILL_NEAR} />
      <g fill="#fff" opacity=".18">
        <path d="M498 245 L573 278 L318 781 L250 740 Z" />
        <path d="M603 298 L630 320 L390 803 L358 795 Z" />
      </g>
      <path d="M418 238 H448 V804 H418 Z M150 506 H716 V536 H150 Z" fill="#9d7a55" />
    </g>
  );
}

// The paw prints' pads and toes, as on the shop card.
const PAWS: [number, number][] = [
  [468, 264],
  [368, 351],
  [436, 447],
  [343, 524],
];
const TOES: [number, number][][] = [
  [[-10, -52], [16, -55], [38, -42], [47, -17]],
  [[-18, -45], [5, -54], [27, -47], [41, -25]],
  [[-9, -47], [15, -51], [36, -39], [46, -15]],
  [[-18, -43], [5, -53], [27, -45], [42, -23]],
];

/** Paw print, 152 x 203: the fish print's frame in oak. */
export function PawPrintArt() {
  return (
    <>
      <path d="M0 9 L14 0 L14 203 L0 196 Z" fill="#7d6440" />
      <rect x="12" y="0" width="140" height="203" rx="5" fill="#c9a26b" />
      <rect x="28" y="16" width="108" height="170" fill="#f5f0e4" />
      <rect x="28" y="16" width="108" height="7" fill="#d8d3c8" />
      <rect x="38" y="27" width="88" height="149" fill="#f3dcc5" />
      <g transform="translate(38 27) scale(0.2812 0.3092) translate(-264 -105)">
        <circle cx="508" cy="200" r="50" fill="#f1c9a9" />
        <path d="M301 191 C325 162 340 176 355 196 C372 218 388 188 398 181 C408 176 415 186 420 198" fill="none" stroke="#c94537" strokeWidth="9" strokeLinecap="round" />
        <path d="M340 261 C322 248 314 236 320 226 C326 218 336 220 340 229 C344 220 354 218 360 226 C366 236 358 248 340 261 Z" fill="#e57070" />
        {PAWS.map(([x, y], i) => (
          <g key={x}>
            <ellipse cx={x} cy={y} rx="28" ry="31" fill="#6b4532" />
            <ellipse cx={x - 2} cy={y + 3} rx="16" ry="15" fill="#e8a0a8" />
            {TOES[i].map(([dx, dy]) => (
              <g key={dx}>
                <ellipse cx={x + dx} cy={y + dy} rx="11.5" ry="14" fill="#6b4532" />
                <ellipse cx={x + dx} cy={y + dy + 1} rx="5.5" ry="7" fill="#e8a0a8" />
              </g>
            ))}
          </g>
        ))}
      </g>
    </>
  );
}

/** Mushroom lamp, on the desk lamp's floor spot. */
export function MushroomLampArt() {
  return (
    <g transform="translate(46 393) scale(0.39) translate(-292 -1130)">
      <ellipse cx="292" cy="1098" rx="101" ry="33" fill="#8a8470" />
      <ellipse cx="292" cy="1083" rx="89" ry="25" fill="#c1ba9f" />
      <path d="M271 440 H325 C310 640 310 860 333 1083 H265 C254 860 255 640 271 440 Z" fill="#efe7c6" />
      <path d="M303 440 H325 C310 640 310 860 333 1083 H312 C295 860 294 640 303 440 Z" fill="#d0c9aa" />
      <ellipse cx="292" cy="429" rx="119" ry="27" fill="#e7ddc0" />
      <path d="M150 429 C153 290 196 165 292 165 C388 165 432 290 435 429 Z" fill="#d9503f" />
      <path d="M329 173 C400 190 434 310 435 429 H376 C379 320 362 225 329 173 Z" fill="#b24032" />
      <g fill="#fbf4e6">
        <ellipse cx="304" cy="244" rx="18" ry="14" />
        <ellipse cx="215" cy="310" rx="23" ry="19" />
        <ellipse cx="352" cy="339" rx="15" ry="12" />
        <ellipse cx="274" cy="376" rx="13" ry="11" />
        <ellipse cx="185" cy="392" rx="11" ry="9" />
      </g>
    </g>
  );
}

/** Paper lantern, on the desk lamp's floor spot. */
export function PaperLanternArt() {
  return (
    <g transform="translate(46 393) scale(0.39) translate(-290 -1055)">
      <path d="M277 805 H303 L296 1042 H283 Z" fill="#332318" />
      <g fill="#4f3a29">
        <path d="M190 800 H216 L190 1055 H169 Z M364 800 H390 L411 1055 H390 Z" />
        <path d="M200 927 H378 V943 H200 Z" />
        <rect x="279" y="96" width="21" height="70" />
      </g>
      <rect x="181" y="177" width="217" height="605" fill="#f2ead7" />
      <rect x="315" y="177" width="65" height="605" fill="#dbd3c0" />
      <path d="M181 177 H199 V782 H181 Z M380 177 H398 V782 H380 Z M285 177 H295 V782 H285 Z M181 325 H398 V335 H181 Z M181 477 H398 V487 H181 Z M181 629 H398 V639 H181 Z" fill="#4f3a29" />
      <rect x="162" y="157" width="255" height="28" rx="7" fill="#4f3a29" />
      <rect x="162" y="778" width="255" height="28" rx="7" fill="#4f3a29" />
    </g>
  );
}

/** The cottage window's flower box and sill, to the app's measure (screenshot 03), for the flat room. */
export function CottageBoxArt() {
  return (
    <>
      {[
        [64, 211, "#e57070", "#7f3b39"],
        [115, 200, "#f2c24e", "#856a28"],
        [172, 211, "#e57070", "#7f3b39"],
        [223, 200, "#f5f0e4", "#8b877d"],
        [274, 211, "#f2c24e", "#856a28"],
      ].map(([cx, cy, petal, heart]) => (
        <g key={cx}>
          <path d={`M${cx} ${cy} V230`} stroke="#4c7f45" strokeWidth="4" />
          <ellipse cx={Number(cx) - 8} cy={Number(cy) + 13} rx="8" ry="3.5" fill="#5f8c4a" />
          <circle cx={cx} cy={cy} r="9" fill={String(petal)} />
          <circle cx={cx} cy={cy} r="3.5" fill={String(heart)} />
        </g>
      ))}
      <path d="M30 231 H314 L312 293 H32 Z" fill="#a5674e" />
      <rect x="30" y="226" width="284" height="12" rx="4" fill="#b8816c" />
      <path d="M46 253 H298" stroke="#7a4b3a" strokeWidth="4" />
      <rect x="32" y="290" width="280" height="14" rx="3" fill="#f6f2e8" />
      <rect x="33" y="303" width="278" height="20" fill="#e3d8c4" />
      <rect x="34" y="322" width="276" height="2.5" fill="#bfb3a3" />
    </>
  );
}

/** Fish print as on its shop card (the tour keeps the simpler FishPrintArt). */
export function CardFishArt() {
  return (
    <>
      <path d="M0 9 L14 0 L14 203 L0 196 Z" fill="#2e2016" />
      <rect x="12" y="0" width="140" height="203" rx="5" fill="#4f3a28" />
      <rect x="28" y="16" width="108" height="170" fill="#f5f0e4" />
      <rect x="28" y="16" width="108" height="7" fill="#d8d3c8" />
      <g transform="translate(38 27) scale(0.2812 0.3092) translate(-258 -105)">
        <path d="M258 105 H571 V587 H258 Z" fill="#9fd3de" />
        <path d="M258 370 H571 V587 H258 Z" fill="#7fc0cd" />
        <path d="M258 520 C340 500 470 505 571 530 V587 H258 Z" fill="#e8d2a0" />
        <g fill="none" strokeLinecap="round">
          <path d="M283 249 C305 238 322 239 345 250 C368 261 396 261 419 250" stroke="#cdebf1" strokeWidth="9" />
          <circle cx="402" cy="283" r="8" stroke="#fff" strokeWidth="6" />
          <path d="M294 352 C322 395 320 425 303 455 C285 498 290 535 314 574" stroke="#4f8f5a" strokeWidth="23" />
          <path d="M330 493 C355 520 357 548 339 578" stroke="#5fa368" strokeWidth="17" />
        </g>
        <path d="M416 286 C438 270 458 267 473 278 L454 298 Z M484 325 C512 293 540 283 566 287 C551 325 551 370 567 406 C535 415 508 398 484 368 Z" fill="#f6a35a" />
        <path d="M330 348 C340 305 375 288 415 288 C462 288 490 315 490 345 C490 385 455 406 412 406 C372 406 342 385 330 348 Z" fill="#ee8a3c" />
        <path d="M346 354 C375 376 440 385 488 364 C472 390 444 399 412 398 C384 397 360 381 346 354 Z" fill="#f9c27e" />
        <path d="M420 364 C445 359 465 366 478 374 C460 383 438 379 420 364 Z" fill="#f6a35a" />
        <path d="M381 312 C368 335 372 355 381 381" fill="none" stroke="#d9732c" strokeWidth="9" strokeLinecap="round" />
        <circle cx="363" cy="333" r="13" fill="#2c3840" />
        <circle cx="359" cy="328" r="4" fill="#fff" />
        <ellipse cx="514" cy="540" rx="19" ry="12" fill="#f2b5a0" />
        <ellipse cx="477" cy="554" rx="14" ry="10" fill="#fff" />
      </g>
    </>
  );
}

/** Desk lamp as on its shop card (the tour keeps the simpler DeskLampArt). */
export function CardDeskLampArt() {
  return (
    <g transform="translate(46 393) scale(1.17) translate(-261.5 -711)">
      <rect x="224" y="691" width="75" height="20" rx="6" fill="#5a4a3a" />
      <ellipse cx="261.5" cy="691" rx="37.5" ry="8" fill="#8f8276" />
      <rect x="257" y="495" width="9" height="194" rx="4" fill="#5a4a3a" />
      <path d="M247 374 H276 L291 498 H232 Z" fill="#e0b040" />
      <path d="M264 374 H276 L291 498 H275 Z" fill="#bd9333" />
      <ellipse cx="261.5" cy="498" rx="29.5" ry="8" fill="#8a6c26" />
    </g>
  );
}

/** Book shelf, 385 x 195. */
export function ShelfInk() {
  return (
    <>
      <rect x="42" y="2" width="36" height="106" fill="#c95f45" />
      <path className="line" d="M42 22 H78 M42 88 H78" />
      <rect x="82" y="24" width="30" height="84" fill="#7f9fbd" />
      <path className="line" d="M82 40 H112" />
      <path d="M120 106 L148 2 L176 10 L150 108 Z" fill="#e9c24e" />
      <rect x="186" y="34" width="30" height="74" fill="#5f9150" />
      <path className="line" d="M186 52 H216" />
      <path d="M252 66 L312 66 L304 108 L260 108 Z" fill="#c8704d" />
      <path d="M282 64 C262 40 262 18 270 4 C286 22 292 44 282 64 Z" fill="#5f9150" />
      <path d="M284 62 C298 40 316 32 334 32 C326 52 306 62 284 62 Z" fill="#5f9150" />
      <rect x="2" y="108" width="383" height="28" rx="3" fill="#8b6340" />
      <path d="M34 136 L80 136 L34 186 Z" fill="#6e4b30" />
      <path d="M353 136 L307 136 L353 186 Z" fill="#6e4b30" />
      <path className="hatch" d="M30 120 H160 M220 120 H360" />
    </>
  );
}

/** Armchair, 335 x 262. */
export function ArmchairInk() {
  return (
    <>
      <path d="M34 128 V40 C34 14 50 4 82 4 H252 C284 4 300 14 300 40 V128 Z" fill="#6e89a6" />
      <rect x="70" y="158" width="196" height="64" fill="#93abc2" />
      <path d="M2 116 C2 96 14 90 38 90 C62 90 76 96 76 116 V240 H2 Z" fill="#7f9ab6" />
      <path d="M259 116 C259 96 273 90 297 90 C321 90 333 96 333 116 V240 H259 Z" fill="#7f9ab6" />
      <path className="line" d="M76 222 H259" />
      <path className="line" d="M20 240 V258 M315 240 V258" />
      <circle className="solid" cx="128" cy="68" r="8" />
      <circle className="solid" cx="206" cy="68" r="8" />
      <circle className="solid" cx="167" cy="104" r="8" />
      <path
        className="hatch"
        d="M100 32 C150 22 200 22 236 32 M14 170 L32 152 M14 200 L32 182 M300 170 L318 152 M300 200 L318 182 M100 200 L118 184 M218 200 L236 184"
      />
    </>
  );
}

/** Gift box, 228 x 152. */
export function GiftInk() {
  return (
    <>
      <path d="M114 30 C92 2 62 8 64 22 C66 34 96 34 114 30 Z" fill="#f1eede" />
      <path d="M114 30 C136 2 166 8 164 22 C162 34 132 34 114 30 Z" fill="#f1eede" />
      <rect x="16" y="56" width="196" height="96" fill="#e08f50" />
      <rect x="2" y="30" width="224" height="30" fill="#c8793e" />
      <rect x="100" y="30" width="28" height="122" fill="#f1eede" />
      <path className="line" d="M114 30 L100 56 M114 30 L128 56" />
      <circle className="solid room-dot" cx="52" cy="84" r="7" />
      <circle className="solid room-dot" cx="176" cy="84" r="7" />
      <circle className="solid room-dot" cx="70" cy="128" r="7" />
      <circle className="solid room-dot" cx="160" cy="130" r="7" />
    </>
  );
}

/** Cat-nap print, 282 x 298. */
export function CatNapInk() {
  return (
    <>
      <rect x="12" y="20" width="262" height="276" fill="#f4efd8" />
      <path className="line thin" d="M30 34 L256 30 L258 270 M30 270 L250 268" />
      <path d="M60 236 C40 236 44 196 70 186 L64 150 L90 170 C120 140 200 128 236 162 C262 190 252 236 216 238 Z" fill="#e8a46c" />
      <path className="line" d="M96 238 H220 C238 238 246 226 244 212" />
      <path className="hatch" d="M140 214 L156 198 M162 214 L178 198 M184 214 L200 198 M206 214 L220 200" />
      <path className="line" d="M168 166 C176 180 176 194 172 204 M196 160 C204 176 204 190 200 200 M222 176 C228 186 228 196 224 204" />
      <path className="line" d="M80 206 C86 210 92 210 96 206 M104 204 C108 208 114 208 118 204" />
      <circle className="solid" cx="100" cy="222" r="4" />
      <path className="line" d="M164 70 L184 70 L164 94 L186 94 M196 46 L208 46 L196 60 L210 60" />
      <rect className="solid room-tape" x="-6" y="0" width="64" height="28" transform="rotate(-24 26 14)" />
      <rect className="solid room-tape" x="230" y="0" width="64" height="28" transform="rotate(22 262 14)" />
    </>
  );
}

/** Cat tree, 268 x 362. */
export function CatTreeInk({ bare = "" }: { bare?: string }) {
  return (
    <>
      <path d="M10 6 H136 C130 48 108 62 74 62 C40 62 16 48 10 6 Z" fill="#b9845e" />
      <rect x="2" y="66" width="148" height="30" fill="#c49a6c" />
      <rect x="54" y="96" width="38" height="252" fill="#dcc39a" />
      <path className="hatch" d="M54 120 L92 108 M54 150 L92 138 M54 180 L92 168 M54 210 L92 198 M54 240 L92 228 M54 270 L92 258 M54 300 L92 288 M54 330 L92 318" />
      <rect x="130" y="176" width="136" height="28" fill="#c49a6c" />
      <rect x="182" y="204" width="34" height="144" fill="#dcc39a" />
      <path className="hatch" d="M182 230 L216 218 M182 260 L216 248 M182 290 L216 278 M182 320 L216 308" />
      <path className={`line thin${bare}`} d="M250 204 V268" />
      <circle cx="250" cy="282" r="14" fill="#c9553e" />
      <rect x="4" y="342" width="258" height="18" fill="#c49a6c" />
    </>
  );
}

/** Toolbox, 218 x 160. */
export function ToolboxInk() {
  return (
    <>
      <path className="line" d="M68 50 V18 H150 V50" />
      <path className="line thin" d="M80 50 V30 H140 V50" />
      <path className="line" d="M30 4 C22 14 26 22 34 22 L52 52" />
      <rect x="4" y="50" width="210" height="108" fill="#b5513c" />
      <path className="line" d="M4 80 H214" />
      <rect x="94" y="66" width="30" height="30" fill="#e6c352" />
      <circle className="solid" cx="109" cy="81" r="5" />
      <path className="hatch" d="M24 108 H72 M30 140 L46 124 M168 140 L184 124" />
    </>
  );
}

/** The rod the plan pennant hangs from, 264 x 40. */
export function PlanRopeArt() {
  return (
    <>
      <path d="M8 12 C80 36 184 36 256 12" fill="none" stroke="#6b4a33" strokeWidth="5" />
      <circle cx="8" cy="12" r="9" fill="#6b4a33" />
      <circle cx="256" cy="12" r="9" fill="#6b4a33" />
    </>
  );
}

/** Coin jar, 192 x 250. Coins, never a balance. */
export function CoinJarArt() {
  return (
    <>
      <rect x="34" y="0" width="124" height="34" rx="6" fill="#8b6a4e" />
      <path d="M18 34 H174 C186 34 192 50 192 70 V236 C192 246 184 250 174 250 H18 C8 250 0 246 0 236 V70 C0 50 6 34 18 34 Z" fill="#dae3e0" />
      <g fill="#e6c352" stroke="#c9a53a" strokeWidth="3">
        {[232, 208, 184].map((cy) =>
          [50, 96, 142].map((cx) => <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="28" ry="11" />),
        )}
      </g>
      <rect x="22" y="60" width="18" height="90" rx="9" fill="#fff" opacity=".5" />
    </>
  );
}

/** One streak pennant, 88 x 96. */
export function PennantInk({ n, first }: { n: number; first: boolean }) {
  return (
    <>
      <path d="M4 6 L84 10 L44 92 Z" fill={first ? "#f2c4a6" : "#f2efe0"} />
      <text className="solid room-pennant-text" x="44" y="46" textAnchor="middle" fontSize={n > 99 ? 24 : n > 9 ? 28 : 30}>
        {n}
      </text>
    </>
  );
}

/** The chalkboard, 595 x 430, as SVG for the flat room (the tour's is HTML). Screenshot 04b. */
export function ChalkboardArt() {
  return (
    <>
      <rect width="595" height="430" rx="10" fill="#8a6a4a" />
      <rect x="24" y="24" width="547" height="382" fill="#2e3d33" />
      <g className="deco-hand" fill="#f2efe0">
        <text x="62" y="106" fontSize="46" fontWeight="800">
          Today
        </text>
        <text x="495" y="103" fontSize="32" textAnchor="end" fill="#d4d6c8">
          this week
        </text>
        <text x="62" y="236" fontSize="120" fontWeight="700">
          1
        </text>
        <text x="62" y="312" fontSize="44">
          25 min
        </text>
        <text x="62" y="366" fontSize="30" fill="#d4d6c8">
          sessions
        </text>
        {["F", "S", "S", "M", "T", "W", "T"].map((day, i) => (
          <text key={i} x={362 + i * 30.6} y="371" fontSize="22" textAnchor="middle" fill={i === 6 ? "#e5cf72" : "#bfc1b4"}>
            {day}
          </text>
        ))}
      </g>
      <path d="M351 340 h22 m9 0 h22 m9 0 h22 m9 0 h22 m9 0 h22 m9 0 h22" stroke="#cfd1c2" strokeWidth="7" />
      <rect x="535" y="196" width="22" height="150" fill="#e5cf72" />
      <rect x="454" y="398" width="74" height="16" rx="3" fill="#f2efe0" />
    </>
  );
}

/** The streak calendar, 311 x 370, pin above. */
export function StreakCalendarArt() {
  return (
    <>
      <rect width="311" height="370" rx="10" fill="#f5f1e6" />
      <path d="M0 10 Q0 0 10 0 H301 Q311 0 311 10 V74 H0 Z" fill="#823626" />
      <circle cx="155" cy="-15" r="14" fill="#823626" />
      <g className="deco-hand" textAnchor="middle" fill="#2c3f29">
        <text x="155" y="55" fontSize="40" fontWeight="800" fill="#f5f1e6">
          streak
        </text>
        <text x="155" y="216" fontSize="120" fontWeight="800">
          1
        </text>
        <text x="155" y="272" fontSize="34">
          days in a row
        </text>
      </g>
      <g fill="none" stroke="#823626" strokeWidth="4">
        {Array.from({ length: 7 }, (_, i) => (
          <circle key={i} cx={43 + i * 37.3} cy="321" r="12" fill={i ? "none" : "#823626"} />
        ))}
      </g>
    </>
  );
}

/** The plan pennant, 168 x 200. */
export function PlanPennantArt() {
  return (
    <>
      <path d="M0 0 H168 V144 L84 200 L0 144 Z" fill="#f2efe0" />
      <g className="deco-hand" textAnchor="middle" fill="#2c3f29">
        <text x="84" y="94" fontSize="52" fontWeight="800">
          Free
        </text>
        <text x="84" y="132" fontSize="32">
          plan
        </text>
      </g>
    </>
  );
}

// Decorate's own side-wall drawings, closer to the app than the tour's: traced from screenshots 04b and 05.
// Inked draws each twice, the fills a little off register. A "wash" is colour with no ink line round it.

/** Armchair, 335 x 286, on two tapered legs. */
export function ArmchairFlatArt() {
  return (
    <>
      <path d="M34 128 V56 C34 22 56 0 92 0 H244 C280 0 302 22 302 56 V128 Z" fill="#6e89a6" />
      <rect className="wash" x="80" y="100" width="174" height="141" fill="#6e89a6" />
      <rect x="80" y="158" width="174" height="63" fill="#93abc2" />
      <path d="M18 241 H44 L40 284 H23 Z" fill="#6e5238" />
      <path d="M290 241 H317 L313 284 H295 Z" fill="#6e5238" />
      <path d="M2 241 V122 C2 102 14 94 34 94 H52 C72 94 82 106 82 122 V241 Z" fill="#7f9ab6" />
      <path d="M254 241 V122 C254 106 264 94 284 94 H302 C322 94 335 106 335 122 V241 Z" fill="#7f9ab6" />
      <path className="line" d="M82 158 H254 M82 221 H254 M82 241 H254" />
      <circle className="solid" cx="128" cy="68" r="8" />
      <circle className="solid" cx="207" cy="68" r="8" />
      <circle className="solid" cx="167" cy="105" r="8" />
      <path
        className="hatch"
        d="M101 37 Q167 27 234 37 M18 184 L34 168 M18 210 L34 194 M306 184 L322 168 M306 210 L322 194 M101 205 L117 189 M217 205 L233 189"
      />
    </>
  );
}

/** Cat-nap print, 282 x 298: a curled cat on a pale oval, on a taped sheet. */
export function CatNapFlatArt() {
  return (
    <>
      <path className="wash" d="M8 288 L281 283 V291 L10 296 Z" fill="#ddd6b6" />
      <path className="wash" d="M16 22 L274 20 L281 283 L8 288 Z" fill="#f4efd8" />
      <ellipse className="wash" cx="149" cy="185" rx="97" ry="67" fill="#e8dfbb" />
      <path d="M121 150 C136 139 156 133 177 134 C211 134 239 157 239 194 C240 222 224 239 190 239 H110 Z" fill="#e8a46c" />
      <path d="M238 204 C250 220 248 240 232 248 C218 256 190 258 165 257 C140 256 122 252 108 246 L110 239 H190 C224 239 240 222 239 194 Z" fill="#e8a46c" />
      <path d="M60 143 L81 162 Q93 159 105 165 L121 146 L119 174 C124 188 125 206 115 222 C106 234 92 240 77 239 C60 238 52 222 51 205 C50 188 54 176 64 169 Z" fill="#e8a46c" />
      <path className="line" d="M60 143 L81 162 Q93 159 105 165 L121 146 L119 174 C124 188 125 206 115 222 C106 234 92 240 77 239 C60 238 52 222 51 205 C50 188 54 176 64 169 Z" />
      <path className="line" d="M121 150 C136 139 156 133 177 134 C211 134 239 157 239 194 C240 222 224 239 190 239 H110" />
      <path className="line" d="M238 204 C246 217 245 234 232 243 C218 254 190 254 165 254 C140 254 122 250 110 246" />
      <path className="line" d="M159 139 Q166 152 160 165 M184 137 Q194 152 189 168 M210 147 Q218 161 210 176" />
      <path className="line" d="M69 199 Q76 204 84 199 M94 196 Q102 201 111 196" />
      <circle className="solid" cx="92" cy="212" r="4" />
      <path className="line" d="M177 68 H200 L177 89 H203 M212 38 H226 L211 52 H227" />
      <path className="hatch" d="M136 230 L153 215 M157 230 L174 215 M178 230 L195 215 M200 228 L213 215" />
      <path className="hatch" d="M37 28 L165 22 M260 29 L268 269 M37 264 Q144 270 258 262 M52 272 H147" />
      <rect className="solid room-tape" x="-6" y="0" width="64" height="28" transform="rotate(-24 26 14)" />
      <rect className="solid room-tape" x="230" y="0" width="64" height="28" transform="rotate(22 262 14)" />
    </>
  );
}

/** Toolbox, 218 x 160: a wrench poking out, a red handle. */
export function ToolboxFlatArt() {
  return (
    <>
      <path d="M12 11 L20 6 L23 17 L31 18 L30 6 C37 9 41 16 38 22 L36 27 L44 50 H34 L25 29 C17 27 11 19 12 11 Z" fill="#9aa3a9" />
      <path d="M68 50 V19 H154 V50 H140 V33 H82 V50 Z" fill="#722e23" />
      <rect x="4" y="50" width="210" height="108" fill="#b5513c" />
      <rect className="wash" x="4" y="79" width="210" height="12" fill="#94412f" />
      <path className="line thin" d="M4 78 H94 M126 78 H214 M4 91 H94 M126 91 H214" />
      <rect x="94" y="67" width="32" height="32" fill="#e6c352" />
      <circle className="solid" cx="110" cy="83" r="4" />
      <circle className="solid" cx="20" cy="64" r="4" />
      <circle className="solid" cx="199" cy="64" r="4" />
      <path className="hatch" d="M25 109 H79 M20 146 L36 131 M41 146 L57 131 M162 146 L178 131 M183 146 L199 131" />
    </>
  );
}
