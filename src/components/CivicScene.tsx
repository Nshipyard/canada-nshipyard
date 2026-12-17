// Each block spans one unit in the two street directions.
function project(u: number, v: number, z = 0) {
  return [650 + 36 * (u - v), 415 + 17 * (u + v) - z];
}
function building(u: number, v: number, h: number) {
  const [x, y] = project(u, v);
  const w = 23,
    d = 11;
  return (
    <g
      key={u + "," + v}
      transform={`translate(${x} ${y})`}
      stroke="#78aaca"
      strokeWidth=".8"
      strokeLinejoin="round"
    >
      <path d={`M0 0l-${w} -${d}v-${h}l${w} ${d}Z`} fill="#142d48" />
      <path d={`M0 0l${w} -${d}v-${h}l-${w} ${d}Z`} fill="#0b192c" />
      <path d={`M0 -${h}l-${w} -${d} ${w} -${d} ${w} ${d}Z`} fill="#345473" />
      {Array.from({ length: Math.floor((h - 4) / 9) }, (_, i) => (
        <path
          key={i}
          d={`M-20 ${-i * 9 - 15}l17 8m6 0l17 -8`}
          stroke={i % 7 === 3 ? "#ffc6a4" : "#78b6dc"}
          opacity={i % 7 === 3 ? 0.88 : 0.55}
          strokeDasharray="3 2"
          strokeWidth="2.3"
        />
      ))}
    </g>
  );
}
function tower() {
  return (
    <g
      key="tower"
      transform="translate(650 415)"
      stroke="#ceeaff"
      strokeLinejoin="round"
    >
      <ellipse rx="39" ry="17" fill="#18324b" />
      <path d="M-24 0 Q-7 -75 -5 -229H5 Q7 -75 24 0L0 9Z" fill="#335a77" />
      <path d="M0 9V-228L-5 -228Q-7 -75 -24 0Z" fill="#7999b5" />
      <path d="M-6 -259L-2 -327H2L6 -259Z" fill="#aac9de" />
      <path d="M0 -327V-366" strokeWidth="3" />
      <path
        d="M0 -327V-366"
        stroke="#ff4256"
        strokeDasharray="6 6"
        strokeWidth="4"
      />
      <path d="M-33 -251L-8 -227Q0 -222 8 -227L33 -251Z" fill="#233e5b" />
      <ellipse cy="-253" rx="34" ry="12" fill="#122238" strokeWidth="2" />
      <ellipse cy="-258" rx="28" ry="9" fill="#557994" />
      <path
        d="M-33 -251Q0 -232 33 -251"
        stroke="#ff415a"
        strokeWidth="4"
        fill="none"
      />
      <ellipse cy="-317" rx="8" ry="4" fill="#b3d2e1" />
      <circle cy="-366" r="4" fill="#ff3048" className="civic-beacon" />
    </g>
  );
}
export default function CivicScene() {
  const blocks = [];
  for (let sum = -12; sum <= 7; sum++) {
    for (let u = -10; u <= 10; u++) {
      const v = sum - u;
      if (
        Math.abs(u - v) > 14 ||
        v > 4 ||
        u > 7 ||
        u === 2 ||
        v === 2 ||
        u === -4 ||
        v === -3
      )
        continue;
      if (u === 0 && v === 0) {
        blocks.push(tower());
        continue;
      }
      const seed = Math.abs(u * 73 + v * 41 + u * v * 29) % 101;
      if (seed < 19 || Math.abs(u) + Math.abs(v) < 2) continue;
      const height =
        12 +
        (seed % 37) +
        (sum < 2 && Math.abs(u - v) < 9 && seed > 57 ? seed * 1.34 : 0);
      blocks.push(building(u, v, Math.round(height)));
    }
  }
  const route = "M-34 296L506 551L578 517L614 534L1046 330";
  return (
    <div aria-hidden className="civic-scene">
      <svg viewBox="0 0 1100 720" className="civic-drawing" fill="none">
        <defs>
          <pattern
            id="urbanGrid"
            width="72"
            height="34"
            patternUnits="userSpaceOnUse"
            x="2"
            y="7"
          >
            <path d="M0 0L72 34M0 34L72 0" stroke="#679cc0" opacity=".32" />
          </pattern>
          <linearGradient id="skyline" x2="0" y2="1">
            <stop stopColor="#529ac2" stopOpacity="0" />
            <stop offset="1" stopColor="#529ac2" stopOpacity=".35" />
          </linearGradient>
        </defs>
        <g className="civic-far">
          {[115, 175, 235, 295].map((r) => (
            <circle
              key={r}
              cx="650"
              cy="286"
              r={r}
              stroke="#89b1d1"
              strokeOpacity=".28"
              strokeDasharray="2 6"
            />
          ))}
          {Array.from({ length: 58 }, (_, i) => (
            <rect
              key={i}
              x={i * 20}
              y={115 + ((i * 83) % 132)}
              width={12 + (i % 10)}
              height="250"
              fill="url(#skyline)"
            />
          ))}
        </g>
        <g className="civic-city">
          <path
            d="M0 370L650 63L1130 290V492L935 584L861 549L757 598L650 548L506 616L0 377Z"
            fill="#0d2036"
            stroke="#619fc4"
          />
          <path
            d="M0 370L650 63L1130 290V492L935 584L861 549L757 598L650 548L506 616L0 377Z"
            fill="url(#urbanGrid)"
          />
          <path
            d="M290 453L506 555L1046 300M38 279L650 568M435 177L1119 500"
            stroke="#87abca"
            strokeWidth="3"
            opacity=".4"
          />
          {blocks}
          <path
            d={route}
            stroke="#fc304a"
            strokeWidth="5"
            className="civic-glow"
          />
          <path
            d={route}
            stroke="#ffe7d6"
            strokeWidth="3"
            strokeDasharray="14 1100"
            className="civic-train"
          />
          {[
            [362, 483],
            [506, 551],
            [686, 500],
            [830, 432],
            [974, 364],
          ].map(([x, y]) => (
            <g key={x}>
              <circle
                cx={x}
                cy={y}
                r="10"
                fill="#fa203d"
                stroke="#fff"
                strokeWidth="2"
              />
              <circle cx={x} cy={y} r="3" fill="white" />
            </g>
          ))}
        </g>
        <g className="civic-front" stroke="#7fb9d7" strokeOpacity=".42">
          {Array.from({ length: 42 }, (_, i) => (
            <path
              key={i}
              d={`M${380 + ((i * 157) % 740)} ${625 + ((i * 31) % 87)}h${12 + ((i * 43) % 65)}`}
            />
          ))}
          <path
            d="M593 644l52 -25 61 28-52 25zM785 633l86 -41 88 41-86 41z"
            fill="url(#urbanGrid)"
          />
        </g>
      </svg>
    </div>
  );
}
