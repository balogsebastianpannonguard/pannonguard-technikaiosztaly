export type Mood = "idle" | "think" | "talk" | "happy";

import { useId } from "react";

/**
 * Pajzsi, a Technikai osztály műszerésze: türkiz pajzs-test, narancs jelzőfényes antenna, sisakrostély-szerű szemsáv
 * világító pupillákkal és LED-szájjal. Pislog; gondolkodáskor felfelé néz és pöttyök jelennek meg, beszéléskor mozog a szája,
 * örömkor mosolygó szemei és szikrái vannak. Tiszta SVG.
 */
export function Mascot({ size = 56, mood = "idle", float = false }: { size?: number; mood?: Mood; float?: boolean }) {
  // Egyedi azonosító a színátmenetekhez, hogy több figura egymás mellett se ütközzön.
  const id = `pzi${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const look = mood === "think" ? { x: 1.2, y: -1.2 } : { x: 0.5, y: 0.4 };
  const pupil = (cx: number) => (
    <g className="pg-blink">
      <circle cx={cx + look.x} cy={36 + look.y} r="3.1" fill="#2ee6c8" />
      <circle cx={cx + look.x} cy={36 + look.y} r="3.1" fill="none" stroke="#a6f7e8" strokeWidth="0.8" opacity="0.7" />
      <circle cx={cx + 0.9 + look.x} cy={35 + look.y} r="0.9" fill="#fff" />
    </g>
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Pajzsi, a Technikai osztály műszerésze"
      className={float ? "pg-float" : undefined}
      overflow="visible"
    >
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#7ff3dd" />
          <stop offset="0.45" stopColor="#1aa896" />
          <stop offset="1" stopColor="#06222b" />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d8fff7" />
          <stop offset="1" stopColor="#2ee6c8" />
        </linearGradient>
        <linearGradient id={`${id}o`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb48a" />
          <stop offset="1" stopColor="#ff7a3d" />
        </linearGradient>
        <radialGradient id={`${id}s`} cx="0.3" cy="0.2" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* antenna */}
      <path d="M32 9.5V3.5" stroke={`url(#${id}g)`} strokeWidth="2" strokeLinecap="round" />
      <circle className={mood === "think" ? "pg-dot" : undefined} cx="32" cy="3" r="2.6" fill={`url(#${id}o)`} />
      <circle cx="31.2" cy="2.2" r="0.8" fill="#fff" opacity="0.8" />

      {/* pajzs-test */}
      <path
        d="M32 8 55 15v16c0 14.5-9.8 24-23 28C18.8 55 9 45.5 9 31V15L32 8Z"
        fill={`url(#${id}b)`}
        stroke={`url(#${id}g)`}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M32 11.5 51.5 17.5v13.5c0 12.5-8.4 20.4-19.5 24" fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="22" cy="22" rx="12" ry="9" fill={`url(#${id}s)`} />

      {/* szemsáv (rostély) */}
      <rect x="16" y="28" width="32" height="15" rx="7.5" fill="#06151b" stroke="#2ee6c8" strokeOpacity="0.55" strokeWidth="1.2" />
      {mood === "happy" ? (
        <>
          <path d="M21.5 38c1.2-3 4.8-3 6 0" fill="none" stroke="#2ee6c8" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M36.5 38c1.2-3 4.8-3 6 0" fill="none" stroke="#2ee6c8" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          {pupil(24.5)}
          {pupil(39.5)}
        </>
      )}
      {mood === "think" && <path d="M37 26.5c2-1.6 5-1.8 7.2-.4" fill="none" stroke="#d8fff7" strokeWidth="1.6" strokeLinecap="round" />}

      {/* LED-száj */}
      {mood === "talk" ? (
        <ellipse className="pg-talk" cx="32" cy="48" rx="3.6" ry="2.8" fill="#06151b" stroke="#a6f7e8" strokeWidth="1.4" />
      ) : mood === "think" ? (
        <path d="M28 48h8" stroke="#a6f7e8" strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <path d="M26.5 46.5c2.2 3.4 8.8 3.4 11 0" fill="none" stroke="#a6f7e8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      )}

      {/* gondolkodás pöttyei és örömszikrák */}
      {mood === "think" && (
        <g fill="#ffb48a">
          {[0, 1, 2].map((n) => (
            <circle key={n} className="pg-dot" cx={46 + n * 5.5} cy={9 - n * 2} r={1.6 + n * 0.5} style={{ animationDelay: `${n * 0.2}s` }} />
          ))}
        </g>
      )}
      {mood === "happy" && (
        <g fill="#ffb48a">
          <path className="pg-dot" d="M54 14l1.6 3.4 3.4 1.6-3.4 1.6L54 24l-1.6-3.4L49 19l3.4-1.6L54 14Z" />
          <path className="pg-dot" style={{ animationDelay: "0.4s" }} d="M9 18l1.1 2.4 2.4 1.1-2.4 1.1L9 25l-1.1-2.4L5.5 21.5l2.4-1.1L9 18Z" />
        </g>
      )}
    </svg>
  );
}
