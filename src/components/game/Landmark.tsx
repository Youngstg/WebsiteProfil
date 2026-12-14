import type { ChapterId } from "@/lib/levels";

const ink = "#14122B";
const cream = "#FBF0DD";
const paper = "#FFF9EE";
const yellow = "#FFD23F";
const coral = "#E9836C";
const teal = "#2E9EA8";
const plum = "#9A6AA6";
const olive = "#6E8C5A";
const blue = "#7FC4E8";

function Shadow({ cx = 120, rx = 72 }: { cx?: number; rx?: number }) {
  return <ellipse cx={cx} cy="246" rx={rx} ry="7" fill={ink} opacity=".14" />;
}

function JamGadang() {
  return (
    <>
      <Shadow />
      <rect x="72" y="196" width="96" height="46" rx="10" fill={paper} stroke={ink} strokeWidth="5" />
      <rect x="84" y="134" width="72" height="64" rx="8" fill={cream} stroke={ink} strokeWidth="5" />
      <rect x="78" y="96" width="84" height="40" rx="8" fill={yellow} stroke={ink} strokeWidth="5" />
      <circle cx="120" cy="116" r="15" fill={paper} stroke={ink} strokeWidth="4" />
      <path d="M120 116v-8M120 116l7 4" stroke={ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M70 96 120 54l50 42Z" fill={coral} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      <rect x="112" y="42" width="16" height="14" rx="4" fill={coral} stroke={ink} strokeWidth="4" />
      <path d="M108 42 120 30l12 12Z" fill={yellow} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
      <rect x="92" y="150" width="18" height="26" rx="5" fill={blue} opacity=".65" />
      <rect x="130" y="150" width="18" height="26" rx="5" fill={blue} opacity=".65" />
      <rect x="106" y="212" width="28" height="30" rx="6" fill={plum} opacity=".6" />
    </>
  );
}

function FishTank() {
  return (
    <>
      <Shadow />
      <rect x="76" y="196" width="10" height="50" rx="4" fill={ink} />
      <rect x="154" y="196" width="10" height="50" rx="4" fill={ink} />
      <rect x="62" y="184" width="116" height="14" rx="7" fill={olive} stroke={ink} strokeWidth="5" />
      <rect x="46" y="112" width="148" height="76" rx="16" fill={blue} opacity=".32" stroke={ink} strokeWidth="5" />
      <path d="M54 134h132" stroke={paper} strokeWidth="4" strokeLinecap="round" opacity=".8" />
      <path d="M88 152c8-10 22-10 30 0-8 10-22 10-30 0Z" fill={yellow} stroke={ink} strokeWidth="3.5" />
      <path d="M88 152l-10-7v14Z" fill={coral} />
      <circle cx="108" cy="148" r="2" fill={ink} />
      <path d="M136 164c7-8 18-8 25 0-7 8-18 8-25 0Z" fill={coral} stroke={ink} strokeWidth="3.5" />
      <path d="M161 164l9-6v12Z" fill={yellow} />
      <circle cx="152" cy="161" r="2" fill={ink} />
      <circle cx="76" cy="142" r="5" fill={paper} opacity=".85" />
      <circle cx="90" cy="128" r="3.5" fill={paper} opacity=".7" />
      <circle cx="128" cy="136" r="4" fill={paper} opacity=".75" />
      <path d="M64 112h18v-12h76v12h18" fill={olive} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    </>
  );
}

function Desk() {
  return (
    <>
      <Shadow />
      <rect x="44" y="170" width="152" height="12" rx="6" fill={olive} stroke={ink} strokeWidth="5" />
      <rect x="56" y="182" width="10" height="64" rx="4" fill={ink} />
      <rect x="174" y="182" width="10" height="64" rx="4" fill={ink} />
      <rect x="82" y="112" width="68" height="46" rx="7" fill={paper} stroke={ink} strokeWidth="4" />
      <rect x="88" y="118" width="56" height="34" rx="4" fill={teal} opacity=".5" />
      <path d="M76 158h80l10 12H66Z" fill={cream} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
      <rect x="158" y="146" width="26" height="24" rx="6" fill={yellow} stroke={ink} strokeWidth="4" />
      <path d="M184 152h8a7 7 0 0 1 0 14h-8" fill="none" stroke={ink} strokeWidth="4" />
      <path d="M166 128c0-10 8-16 8-16s8 6 8 16" fill={olive} stroke={ink} strokeWidth="3.5" />
      <path d="M174 132v14" stroke={ink} strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Tower() {
  return (
    <>
      <Shadow rx={62} />
      <rect x="78" y="198" width="84" height="44" rx="9" fill={paper} stroke={ink} strokeWidth="5" />
      <rect x="84" y="158" width="72" height="40" rx="8" fill={cream} stroke={ink} strokeWidth="5" />
      <rect x="90" y="118" width="60" height="40" rx="8" fill={yellow} stroke={ink} strokeWidth="5" />
      <rect x="96" y="78" width="48" height="40" rx="8" fill={coral} stroke={ink} strokeWidth="5" />
      {[92, 114, 136].map((x) => (
        <rect key={`b-${x}`} x={x} y="210" width="13" height="16" rx="3" fill={plum} opacity=".55" />
      ))}
      {[96, 117, 138].map((x) => (
        <rect key={`m-${x}`} x={x} y="170" width="12" height="14" rx="3" fill={teal} opacity=".6" />
      ))}
      <rect x="106" y="130" width="12" height="14" rx="3" fill={blue} opacity=".8" />
      <rect x="126" y="130" width="12" height="14" rx="3" fill={blue} opacity=".8" />
      <rect x="116" y="56" width="8" height="22" rx="4" fill={ink} />
      <path d="M124 58h24l-7 8 7 8h-24Z" fill={yellow} stroke={ink} strokeWidth="3.5" strokeLinejoin="round" />
    </>
  );
}

function Telescope() {
  return (
    <>
      <Shadow rx={60} />
      <path d="M120 160 92 244M120 160l28 84M120 160v84" stroke={ink} strokeWidth="7" strokeLinecap="round" />
      <circle cx="120" cy="158" r="8" fill={yellow} stroke={ink} strokeWidth="4" />
      <g transform="rotate(-28 120 124)">
        <rect x="72" y="110" width="92" height="28" rx="14" fill={yellow} stroke={ink} strokeWidth="5" />
        <rect x="150" y="104" width="22" height="40" rx="8" fill={coral} stroke={ink} strokeWidth="5" />
        <circle cx="172" cy="124" r="8" fill={paper} stroke={ink} strokeWidth="4" />
      </g>
      <path d="M188 68l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill={yellow} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="54" cy="92" r="4" fill={paper} opacity=".9" />
      <circle cx="74" cy="70" r="3" fill={paper} opacity=".7" />
    </>
  );
}

function Mailbox() {
  return (
    <>
      <Shadow rx={52} />
      <rect x="114" y="156" width="12" height="90" rx="5" fill={ink} />
      <rect x="84" y="118" width="84" height="48" rx="14" fill={coral} stroke={ink} strokeWidth="5" />
      <path d="M100 118v-8a18 18 0 0 1 36 0v8" fill="none" stroke={ink} strokeWidth="5" />
      <rect x="100" y="132" width="38" height="20" rx="4" fill={paper} stroke={ink} strokeWidth="4" />
      <path d="M100 134l19 12 19-12" fill="none" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M168 126h18v20h-18Z" fill={yellow} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
      <path d="M176 126v-14" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <rect x="104" y="206" width="32" height="26" rx="6" fill={yellow} stroke={ink} strokeWidth="4" />
      <path d="M112 218h16" stroke={ink} strokeWidth="3" strokeLinecap="round" opacity=".55" />
    </>
  );
}

export function Landmark({ id, active = true }: { id: ChapterId; active?: boolean }) {
  return (
    <div
      className={`ij-landmark ij-landmark--${id}`}
      data-active={active ? "true" : "false"}
      aria-hidden="true"
    >
      <svg viewBox="0 0 240 260" className="ij-landmark__art">
        {id === "hello" ? <JamGadang /> : null}
        {id === "skills" ? <FishTank /> : null}
        {id === "work" ? <Desk /> : null}
        {id === "projects" ? <Tower /> : null}
        {id === "honors" ? <Telescope /> : null}
        {id === "contact" ? <Mailbox /> : null}
      </svg>
    </div>
  );
}
