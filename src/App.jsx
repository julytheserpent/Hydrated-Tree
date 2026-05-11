import { useState, useEffect, useRef } from "react";

const DAILY_GOAL = 2500; // ml

const treeStages = [
  { minMl: 0,    label: "Seedling",    desc: "Just a tiny sprout..." },
  { minMl: 250,  label: "Sapling",     desc: "First leaves appear!" },
  { minMl: 600,  label: "Sprout",      desc: "Growing strong." },
  { minMl: 1000, label: "Young Tree",  desc: "Branches reaching out." },
  { minMl: 1500, label: "Mature Tree", desc: "Thick and leafy!" },
  { minMl: 2000, label: "Flourishing", desc: "Nearly at your goal!" },
  { minMl: 2500, label: "Thriving!",   desc: "Goal reached. You're amazing 🎉" },
];

function getStage(ml) {
  let stage = treeStages[0];
  for (const s of treeStages) {
    if (ml >= s.minMl) stage = s;
  }
  return stage;
}

function Tree({ ml, animating }) {
  const pct = Math.min(ml / DAILY_GOAL, 1);

  // Colors
  const trunkH = 40 + pct * 80;
  const trunkW = 10 + pct * 14;
  const canopyR = 10 + pct * 75;
  const leafOpacity = Math.min(pct * 2.5, 1);
  const bloomOpacity = Math.max(0, (pct - 0.7) * 3.33);
  const rootSpread = pct * 38;

  // Sky gradient shifts from dawn to bright day
  const skyTop = `hsl(${195 + pct * 20}, ${55 + pct * 20}%, ${60 + pct * 15}%)`;
  const skyBot = `hsl(${160 + pct * 30}, ${40 + pct * 20}%, ${75 + pct * 10}%)`;

  const trunkColor = pct < 0.15 ? "#a8845a" : "#7a5230";
  const leafColor1 = `hsl(${120 + pct * 20}, ${50 + pct * 30}%, ${30 + pct * 15}%)`;
  const leafColor2 = `hsl(${130 + pct * 20}, ${55 + pct * 30}%, ${38 + pct * 12}%)`;

  const groundY = 240;
  const trunkX = 160;
  const trunkTop = groundY - trunkH;
  const canopyCx = trunkX;
  const canopyCy = trunkTop - canopyR * 0.55;

  return (
    <svg
      viewBox="0 0 320 280"
      width="100%"
      height="100%"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <radialGradient id="canopy1" cx="45%" cy="40%">
          <stop offset="0%" stopColor={leafColor2} />
          <stop offset="100%" stopColor={leafColor1} />
        </radialGradient>
        <radialGradient id="canopy2" cx="55%" cy="35%">
          <stop offset="0%" stopColor={leafColor2} stopOpacity="0.9" />
          <stop offset="100%" stopColor={leafColor1} stopOpacity="0.7" />
        </radialGradient>
        <radialGradient id="ground" cx="50%" cy="0%">
          <stop offset="0%" stopColor="#5a8c3a" />
          <stop offset="100%" stopColor="#3d6b25" />
        </radialGradient>
        <filter id="softglow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="leafglow">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Sky */}
      <rect width="320" height="280" fill="url(#sky)" rx="18" />

      {/* Sun */}
      {pct > 0.3 && (
        <circle
          cx="268" cy="38"
          r={8 + pct * 14}
          fill={`hsla(48, 95%, ${70 + pct * 20}%, ${0.4 + pct * 0.5})`}
          filter="url(#softglow)"
        />
      )}

      {/* Ground */}
      <ellipse cx="160" cy={groundY + 10} rx="145" ry="24" fill="url(#ground)" />

      {/* Roots */}
      {pct > 0.1 && (
        <>
          <path
            d={`M${trunkX} ${groundY} Q${trunkX - rootSpread} ${groundY + 14} ${trunkX - rootSpread - 12} ${groundY + 20}`}
            stroke={trunkColor} strokeWidth={Math.max(2, trunkW * 0.35)} fill="none" strokeLinecap="round" opacity={Math.min(pct * 3, 0.9)}
          />
          <path
            d={`M${trunkX} ${groundY} Q${trunkX + rootSpread} ${groundY + 14} ${trunkX + rootSpread + 12} ${groundY + 20}`}
            stroke={trunkColor} strokeWidth={Math.max(2, trunkW * 0.35)} fill="none" strokeLinecap="round" opacity={Math.min(pct * 3, 0.9)}
          />
        </>
      )}

      {/* Trunk */}
      <rect
        x={trunkX - trunkW / 2}
        y={trunkTop}
        width={trunkW}
        height={trunkH}
        rx={trunkW / 2}
        fill={trunkColor}
        style={{ transition: "all 0.8s cubic-bezier(.34,1.56,.64,1)" }}
      />

      {/* Side branches */}
      {pct > 0.4 && (
        <>
          <path
            d={`M${trunkX} ${trunkTop + trunkH * 0.35} Q${trunkX - 30} ${trunkTop + trunkH * 0.15} ${trunkX - 48} ${trunkTop + trunkH * 0.05}`}
            stroke={trunkColor} strokeWidth={Math.max(2.5, trunkW * 0.45)} fill="none" strokeLinecap="round"
            opacity={Math.min((pct - 0.4) * 3, 1)}
          />
          <path
            d={`M${trunkX} ${trunkTop + trunkH * 0.45} Q${trunkX + 28} ${trunkTop + trunkH * 0.25} ${trunkX + 44} ${trunkTop + trunkH * 0.12}`}
            stroke={trunkColor} strokeWidth={Math.max(2.5, trunkW * 0.4)} fill="none" strokeLinecap="round"
            opacity={Math.min((pct - 0.4) * 3, 1)}
          />
        </>
      )}

      {/* Canopy layers */}
      {pct > 0.04 && (
        <>
          {/* Back shadow */}
          <circle
            cx={canopyCx + 5} cy={canopyCy + 8}
            r={canopyR}
            fill={leafColor1}
            opacity={leafOpacity * 0.4}
          />
          {/* Main canopy */}
          <circle
            cx={canopyCx} cy={canopyCy}
            r={canopyR}
            fill="url(#canopy1)"
            opacity={leafOpacity}
            filter={pct > 0.6 ? "url(#leafglow)" : undefined}
            style={{ transition: "all 0.8s cubic-bezier(.34,1.56,.64,1)" }}
          />
          {/* Secondary cluster left */}
          {pct > 0.25 && (
            <circle
              cx={canopyCx - canopyR * 0.6} cy={canopyCy + canopyR * 0.2}
              r={canopyR * 0.65}
              fill="url(#canopy2)"
              opacity={leafOpacity * 0.85}
            />
          )}
          {/* Secondary cluster right */}
          {pct > 0.35 && (
            <circle
              cx={canopyCx + canopyR * 0.62} cy={canopyCy + canopyR * 0.15}
              r={canopyR * 0.6}
              fill="url(#canopy1)"
              opacity={leafOpacity * 0.8}
            />
          )}
          {/* Top cluster */}
          {pct > 0.5 && (
            <circle
              cx={canopyCx - canopyR * 0.15} cy={canopyCy - canopyR * 0.55}
              r={canopyR * 0.55}
              fill="url(#canopy2)"
              opacity={leafOpacity * 0.9}
            />
          )}
        </>
      )}

      {/* Blooms / flowers */}
      {bloomOpacity > 0 && [
        [canopyCx - canopyR * 0.5, canopyCy - canopyR * 0.3],
        [canopyCx + canopyR * 0.45, canopyCy - canopyR * 0.1],
        [canopyCx - canopyR * 0.1, canopyCy - canopyR * 0.65],
        [canopyCx + canopyR * 0.2, canopyCy + canopyR * 0.2],
        [canopyCx - canopyR * 0.55, canopyCy + canopyR * 0.15],
      ].map(([bx, by], i) => (
        <g key={i} opacity={bloomOpacity}>
          {[0,72,144,216,288].map(angle => (
            <ellipse
              key={angle}
              cx={bx + Math.cos((angle * Math.PI) / 180) * 5}
              cy={by + Math.sin((angle * Math.PI) / 180) * 5}
              rx="3.5" ry="2"
              transform={`rotate(${angle} ${bx} ${by})`}
              fill={`hsl(${330 + i * 12}, 80%, 80%)`}
            />
          ))}
          <circle cx={bx} cy={by} r="2.5" fill="#fff7a0" />
        </g>
      ))}

      {/* Water droplets floating up when animating */}
      {animating && [0,1,2].map(i => (
        <circle
          key={i}
          cx={trunkX - 20 + i * 20}
          cy={groundY - 20}
          r="4"
          fill="#60c8f0"
          opacity="0.8"
          style={{
            animation: `floatUp 1.2s ease-out ${i * 0.15}s forwards`,
          }}
        />
      ))}

      <style>{`
        @keyframes floatUp {
          0%   { transform: translateY(0);   opacity: 0.8; }
          100% { transform: translateY(-80px); opacity: 0; }
        }
      `}</style>
    </svg>
  );
}

const presets = [
  { label: "Sip", ml: 50, icon: "💧" },
  { label: "Glass", ml: 250, icon: "🥛" },
  { label: "Bottle", ml: 500, icon: "🍶" },
  { label: "Large", ml: 750, icon: "🫙" },
];

export default function WaterTreeApp() {
  const [totalMl, setTotalMl] = useState(0);
  const [input, setInput] = useState("");
  const [log, setLog] = useState([]);
  const [animating, setAnimating] = useState(false);
  const [ripple, setRipple] = useState(false);
  const inputRef = useRef();

  const pct = Math.min(totalMl / DAILY_GOAL, 1);
  const stage = getStage(totalMl);
  const remaining = Math.max(0, DAILY_GOAL - totalMl);

  function addWater(ml) {
    if (!ml || ml <= 0) return;
    setTotalMl(prev => prev + ml);
    setLog(prev => [{ ml, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }, ...prev].slice(0, 10));
    setAnimating(true);
    setRipple(true);
    setTimeout(() => setAnimating(false), 1300);
    setTimeout(() => setRipple(false), 600);
    setInput("");
    inputRef.current?.focus();
  }

  function handleSubmit() {
    const val = parseInt(input);
    if (!isNaN(val) && val > 0) addWater(val);
  }

  function handleReset() {
    setTotalMl(0);
    setLog([]);
    setInput("");
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0d1f2d 0%, #1a3a4a 50%, #0f2a1e 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      fontFamily: "'Georgia', 'Times New Roman', serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        .card { background: rgba(255,255,255,0.06); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.12); border-radius: 24px; }
        .btn-preset {
          background: rgba(96,200,240,0.12);
          border: 1px solid rgba(96,200,240,0.3);
          color: #a8e6f8;
          border-radius: 12px;
          padding: 10px 14px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 20px;
          font-weight: 500;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
        }
        .btn-preset:hover { background: rgba(96,200,240,0.25); transform: translateY(-2px); }
        .btn-add {
          background: linear-gradient(135deg, #2ecc8e, #1a9e6a);
          border: none;
          color: white;
          border-radius: 14px;
          padding: 13px 28px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 20px;
          font-weight: 600;
          transition: all 0.2s;
          letter-spacing: 0.3px;
        }
        .btn-add:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(46,204,142,0.35); }
        .btn-add:active { transform: translateY(0); }
        .water-input {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 12px;
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 20px;
          padding: 12px 16px;
          outline: none;
          width: 120px;
          text-align: center;
          transition: border 0.2s;
        }
        .water-input:focus { border-color: rgba(96,200,240,0.6); }
        .water-input::placeholder { color: rgba(255,255,255,0.3); }
        .log-entry {
          display: flex;
          justify-content: space-between;
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          color: rgba(255,255,255,0.5);
          padding: 4px 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .ripple {
          animation: rippleAnim 0.5s ease-out;
        }
        @keyframes rippleAnim {
          0%   { transform: scale(1); }
          50%  { transform: scale(1.04); }
          100% { transform: scale(1); }
        }
        .stage-badge {
          animation: badgePop 0.4s cubic-bezier(.34,1.56,.64,1);
        }
        @keyframes badgePop {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .progress-fill {
          transition: width 0.9s cubic-bezier(.34,1.56,.64,1);
        }
      `}</style>

      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(24px, 5vw, 36px)",
          color: "#c8f0e8",
          margin: 0,
          letterSpacing: "0.5px",
          textShadow: "0 2px 20px rgba(46,204,142,0.3)",
        }}>
          Hydration Grove
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.4)", fontSize: 13, margin: "6px 0 0" }}>
          Water your tree. Water yourself.
        </p>
      </div>

      <div style={{ display: "flex", gap: 18, width: "100%", maxWidth: 780, alignItems: "flex-start", flexWrap: "wrap", justifyContent: "center" }}>

        {/* Tree Panel */}
        <div className={`card ${ripple ? "ripple" : ""}`} style={{ flex: "1 1 280px", maxWidth: 340, padding: "16px 16px 8px" }}>
          {/* Stage label */}
          <div style={{ textAlign: "center", marginBottom: 8 }}>
            <span
              key={stage.label}
              className="stage-badge"
              style={{
                display: "inline-block",
                background: "rgba(46,204,142,0.18)",
                border: "1px solid rgba(46,204,142,0.35)",
                color: "#5de8b0",
                borderRadius: 20,
                padding: "4px 14px",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.5px",
              }}
            >
              🌱 {stage.label}
            </span>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)", fontSize: 12, margin: "6px 0 0" }}>
              {stage.desc}
            </p>
          </div>

          {/* Tree SVG */}
          <div style={{ width: "100%", aspectRatio: "1.14", position: "relative" }}>
            <Tree ml={totalMl} animating={animating} />
          </div>

          {/* Progress bar */}
          <div style={{ marginTop: 8 }}>
            <div style={{
              background: "rgba(255,255,255,0.08)",
              borderRadius: 99,
              height: 8,
              overflow: "hidden",
            }}>
              <div
                className="progress-fill"
                style={{
                  height: "100%",
                  width: `${pct * 100}%`,
                  background: "linear-gradient(90deg, #2ecc8e, #60c8f0)",
                  borderRadius: 99,
                }}
              />
            </div>
            <div style={{
              display: "flex", justifyContent: "space-between",
              fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 5,
            }}>
              <span>{totalMl} ml</span>
              <span>{remaining > 0 ? `${remaining} ml to go` : "Goal reached! 🎉"}</span>
            </div>
          </div>
        </div>

        {/* Controls Panel */}
        <div style={{ flex: "1 1 260px", maxWidth: 340, display: "flex", flexDirection: "column", gap: 14 }}>

          {/* Stats card */}
          <div className="card" style={{ padding: "16px 20px" }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 42,
              color: "#60c8f0",
              textAlign: "center",
              lineHeight: 1,
              textShadow: "0 0 30px rgba(96,200,240,0.4)",
            }}>
              {totalMl}
              <span style={{ fontSize: 18, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}> ml</span>
            </div>
            <div style={{
              textAlign: "center",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              color: "rgba(255,255,255,0.4)",
              marginTop: 4,
            }}>
              of {DAILY_GOAL} ml daily goal — {Math.round(pct * 100)}%
            </div>
          </div>

          {/* Quick presets */}
          <div className="card" style={{ padding: "14px 16px" }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "1px" }}>
              Quick Add
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {presets.map(p => (
                <button key={p.label} className="btn-preset" onClick={() => addWater(p.ml)}>
                  <span style={{ fontSize: 18 }}>{p.icon}</span>
                  <span>{p.label}</span>
                  <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>{p.ml} ml</span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom amount */}
          <div className="card" style={{ padding: "14px 16px" }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "1px" }}>
              Custom Amount
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                ref={inputRef}
                className="water-input"
                type="number"
                min="1"
                max="2000"
                placeholder="ml"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
              />
              <button className="btn-add" onClick={handleSubmit} style={{ flex: 1 }}>
                + Add Water
              </button>
            </div>
          </div>

          {/* Log */}
          {log.length > 0 && (
            <div className="card" style={{ padding: "14px 16px", maxHeight: 160, overflowY: "auto" }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "1px" }}>
                Today's Log
              </div>
              {log.map((entry, i) => (
                <div key={i} className="log-entry">
                  <span>💧 {entry.ml} ml</span>
                  <span>{entry.time}</span>
                </div>
              ))}
            </div>
          )}

          {/* Reset */}
          <button
            onClick={handleReset}
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.3)",
              borderRadius: 12,
              padding: "8px",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              transition: "all 0.2s",
            }}
            onMouseEnter={e => e.target.style.color = "rgba(255,100,100,0.7)"}
            onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.3)"}
          >
            Reset Day
          </button>
        </div>
      </div>
    </div>
  );
}
