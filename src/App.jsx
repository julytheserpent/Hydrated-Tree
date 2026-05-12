import { useState, useRef, useEffect } from "react";

const DAILY_GOAL = 2500;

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
  for (const s of treeStages) { if (ml >= s.minMl) stage = s; }
  return stage;
}

// ─── Tree Renderers ────────────────────────────────────────────────────────────

function OakTree({ pct, animating }) {
  const trunkH = 40 + pct * 80, trunkW = 10 + pct * 14;
  const canopyR = 10 + pct * 75, leafOpacity = Math.min(pct * 2.5, 1);
  const bloomOpacity = Math.max(0, (pct - 0.7) * 3.33), rootSpread = pct * 38;
  const skyTop = `hsl(${195 + pct * 20}, ${55 + pct * 20}%, ${60 + pct * 15}%)`;
  const skyBot = `hsl(${160 + pct * 30}, ${40 + pct * 20}%, ${75 + pct * 10}%)`;
  const trunkColor = pct < 0.15 ? "#a8845a" : "#7a5230";
  const leafColor1 = `hsl(${120 + pct * 20}, ${50 + pct * 30}%, ${30 + pct * 15}%)`;
  const leafColor2 = `hsl(${130 + pct * 20}, ${55 + pct * 30}%, ${38 + pct * 12}%)`;
  const groundY = 240, trunkX = 160;
  const trunkTop = groundY - trunkH, canopyCx = trunkX, canopyCy = trunkTop - canopyR * 0.55;

  return (
    <svg viewBox="0 0 320 280" width="100%" height="100%" style={{ display: "block" }}>
      <defs>
        <linearGradient id="sky-oak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} /><stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <radialGradient id="c1-oak" cx="45%" cy="40%">
          <stop offset="0%" stopColor={leafColor2} /><stop offset="100%" stopColor={leafColor1} />
        </radialGradient>
        <radialGradient id="c2-oak" cx="55%" cy="35%">
          <stop offset="0%" stopColor={leafColor2} stopOpacity="0.9" /><stop offset="100%" stopColor={leafColor1} stopOpacity="0.7" />
        </radialGradient>
        <radialGradient id="ground-oak" cx="50%" cy="0%">
          <stop offset="0%" stopColor="#5a8c3a" /><stop offset="100%" stopColor="#3d6b25" />
        </radialGradient>
        <filter id="glow-oak"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="lglow-oak"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="320" height="280" fill="url(#sky-oak)" rx="18" />
      {pct > 0.3 && <circle cx="268" cy="38" r={8 + pct * 14} fill={`hsla(48,95%,${70+pct*20}%,${0.4+pct*0.5})`} filter="url(#glow-oak)" />}
      <ellipse cx="160" cy={groundY+10} rx="145" ry="24" fill="url(#ground-oak)" />
      {pct > 0.1 && <>
        <path d={`M${trunkX} ${groundY} Q${trunkX-rootSpread} ${groundY+14} ${trunkX-rootSpread-12} ${groundY+20}`} stroke={trunkColor} strokeWidth={Math.max(2,trunkW*0.35)} fill="none" strokeLinecap="round" opacity={Math.min(pct*3,0.9)}/>
        <path d={`M${trunkX} ${groundY} Q${trunkX+rootSpread} ${groundY+14} ${trunkX+rootSpread+12} ${groundY+20}`} stroke={trunkColor} strokeWidth={Math.max(2,trunkW*0.35)} fill="none" strokeLinecap="round" opacity={Math.min(pct*3,0.9)}/>
      </>}
      <rect x={trunkX-trunkW/2} y={trunkTop} width={trunkW} height={trunkH} rx={trunkW/2} fill={trunkColor} style={{transition:"all 0.8s cubic-bezier(.34,1.56,.64,1)"}}/>
      {pct > 0.4 && <>
        <path d={`M${trunkX} ${trunkTop+trunkH*0.35} Q${trunkX-30} ${trunkTop+trunkH*0.15} ${trunkX-48} ${trunkTop+trunkH*0.05}`} stroke={trunkColor} strokeWidth={Math.max(2.5,trunkW*0.45)} fill="none" strokeLinecap="round" opacity={Math.min((pct-0.4)*3,1)}/>
        <path d={`M${trunkX} ${trunkTop+trunkH*0.45} Q${trunkX+28} ${trunkTop+trunkH*0.25} ${trunkX+44} ${trunkTop+trunkH*0.12}`} stroke={trunkColor} strokeWidth={Math.max(2.5,trunkW*0.4)} fill="none" strokeLinecap="round" opacity={Math.min((pct-0.4)*3,1)}/>
      </>}
      {pct > 0.04 && <>
        <circle cx={canopyCx+5} cy={canopyCy+8} r={canopyR} fill={leafColor1} opacity={leafOpacity*0.4}/>
        <circle cx={canopyCx} cy={canopyCy} r={canopyR} fill="url(#c1-oak)" opacity={leafOpacity} filter={pct>0.6?"url(#lglow-oak)":undefined} style={{transition:"all 0.8s cubic-bezier(.34,1.56,.64,1)"}}/>
        {pct>0.25&&<circle cx={canopyCx-canopyR*0.6} cy={canopyCy+canopyR*0.2} r={canopyR*0.65} fill="url(#c2-oak)" opacity={leafOpacity*0.85}/>}
        {pct>0.35&&<circle cx={canopyCx+canopyR*0.62} cy={canopyCy+canopyR*0.15} r={canopyR*0.6} fill="url(#c1-oak)" opacity={leafOpacity*0.8}/>}
        {pct>0.5&&<circle cx={canopyCx-canopyR*0.15} cy={canopyCy-canopyR*0.55} r={canopyR*0.55} fill="url(#c2-oak)" opacity={leafOpacity*0.9}/>}
      </>}
      {bloomOpacity > 0 && [[canopyCx-canopyR*0.5,canopyCy-canopyR*0.3],[canopyCx+canopyR*0.45,canopyCy-canopyR*0.1],[canopyCx-canopyR*0.1,canopyCy-canopyR*0.65],[canopyCx+canopyR*0.2,canopyCy+canopyR*0.2],[canopyCx-canopyR*0.55,canopyCy+canopyR*0.15]].map(([bx,by],i)=>(
        <g key={i} opacity={bloomOpacity}>
          {[0,72,144,216,288].map(a=><ellipse key={a} cx={bx+Math.cos(a*Math.PI/180)*5} cy={by+Math.sin(a*Math.PI/180)*5} rx="3.5" ry="2" transform={`rotate(${a} ${bx} ${by})`} fill={`hsl(${330+i*12},80%,80%)`}/>)}
          <circle cx={bx} cy={by} r="2.5" fill="#fff7a0"/>
        </g>
      ))}
      {animating&&[0,1,2].map(i=><circle key={i} cx={trunkX-20+i*20} cy={groundY-20} r="4" fill="#60c8f0" opacity="0.8" style={{animation:`floatUp 1.2s ease-out ${i*0.15}s forwards`}}/>)}
      <style>{`@keyframes floatUp{0%{transform:translateY(0);opacity:0.8}100%{transform:translateY(-80px);opacity:0}}`}</style>
    </svg>
  );
}

function PineTree({ pct, animating }) {
  const trunkH = 30 + pct * 60, trunkW = 7 + pct * 8;
  const groundY = 240, trunkX = 160, trunkTop = groundY - trunkH;
  const leafOpacity = Math.min(pct * 2.5, 1);
  const treeH = 20 + pct * 140;
  const skyTop = `hsl(${210+pct*10},${50+pct*15}%,${45+pct*20}%)`;
  const skyBot = `hsl(${180+pct*20},${40+pct*15}%,${60+pct*15}%)`;
  const snowOpacity = Math.max(0,(pct-0.6)*2.5);
  const layers = pct > 0.04 ? Math.floor(3 + pct * 5) : 0;

  return (
    <svg viewBox="0 0 320 280" width="100%" height="100%" style={{display:"block"}}>
      <defs>
        <linearGradient id="sky-pine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop}/><stop offset="100%" stopColor={skyBot}/>
        </linearGradient>
        <radialGradient id="ground-pine" cx="50%" cy="0%">
          <stop offset="0%" stopColor="#5a8c3a"/><stop offset="100%" stopColor="#3d6b25"/>
        </radialGradient>
        <filter id="glow-pine"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="320" height="280" fill="url(#sky-pine)" rx="18"/>
      {pct > 0.3 && <circle cx="50" cy="45" r={6+pct*10} fill={`hsla(220,80%,90%,${0.3+pct*0.4})`} filter="url(#glow-pine)"/>}
      {pct > 0.5 && [0,1,2,3,4,5].map(i=><circle key={i} cx={40+i*45} cy={30+Math.sin(i)*15} r="1.5" fill="white" opacity={0.4+i*0.08}/>)}
      <ellipse cx="160" cy={groundY+10} rx="145" ry="24" fill="url(#ground-pine)"/>
      {snowOpacity>0&&<ellipse cx="160" cy={groundY+6} rx={80*snowOpacity} ry={8*snowOpacity} fill="white" opacity={snowOpacity*0.7}/>}
      <rect x={trunkX-trunkW/2} y={trunkTop} width={trunkW} height={trunkH} rx={trunkW/3} fill="#6b4423" style={{transition:"all 0.8s ease"}}/>
      {Array.from({length:layers}).map((_,i)=>{
        const layerY = groundY - trunkH - treeH * (i/(layers-1));
        const halfW = (60 - i*(50/layers)) * pct;
        const col = `hsl(${130-i*3},${55+i*3}%,${25+i*4}%)`;
        const snowW = halfW * snowOpacity * 0.8;
        return (
          <g key={i} opacity={leafOpacity}>
            <polygon points={`${trunkX},${layerY-18} ${trunkX-halfW},${layerY+10} ${trunkX+halfW},${layerY+10}`} fill={col}/>
            {snowOpacity>0&&<polygon points={`${trunkX},${layerY-18} ${trunkX-snowW},${layerY} ${trunkX+snowW},${layerY}`} fill="white" opacity={snowOpacity*0.85}/>}
          </g>
        );
      })}
      {animating&&[0,1,2].map(i=><circle key={i} cx={trunkX-20+i*20} cy={groundY-20} r="4" fill="#60c8f0" opacity="0.8" style={{animation:`floatUp2 1.2s ease-out ${i*0.15}s forwards`}}/>)}
      <style>{`@keyframes floatUp2{0%{transform:translateY(0);opacity:0.8}100%{transform:translateY(-80px);opacity:0}}`}</style>
    </svg>
  );
}

function CherryTree({ pct, animating }) {
  const trunkH = 35 + pct * 75, trunkW = 9 + pct * 13;
  const canopyR = 8 + pct * 70, leafOpacity = Math.min(pct * 2.5, 1);
  const bloomOpacity = Math.min(pct * 1.8, 1);
  const groundY = 240, trunkX = 160, trunkTop = groundY - trunkH;
  const canopyCy = trunkTop - canopyR * 0.5;
  const skyTop = `hsl(${340+pct*20},${40+pct*20}%,${70+pct*10}%)`;
  const skyBot = `hsl(${10+pct*10},${30+pct*20}%,${80+pct*8}%)`;
  const petalCount = Math.floor(bloomOpacity * 30);
  const trunkColor = "#5c3317";

  return (
    <svg viewBox="0 0 320 280" width="100%" height="100%" style={{display:"block"}}>
      <defs>
        <linearGradient id="sky-cherry" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop}/><stop offset="100%" stopColor={skyBot}/>
        </linearGradient>
        <radialGradient id="ground-cherry" cx="50%" cy="0%">
          <stop offset="0%" stopColor="#7ab84a"/><stop offset="100%" stopColor="#4a7a28"/>
        </radialGradient>
        <radialGradient id="bloom-cherry" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#ffb7d4"/><stop offset="100%" stopColor="#f07baa"/>
        </radialGradient>
        <filter id="glow-cherry"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="320" height="280" fill="url(#sky-cherry)" rx="18"/>
      {pct>0.2&&<circle cx="60" cy="40" r={5+pct*8} fill={`hsla(50,90%,80%,${0.3+pct*0.4})`}/>}
      <ellipse cx="160" cy={groundY+10} rx="145" ry="24" fill="url(#ground-cherry)"/>
      {bloomOpacity>0.2&&[...Array(8)].map((_,i)=>(
        <ellipse key={i} cx={trunkX-60+i*18} cy={groundY+5} rx="4" ry="2.5" fill="#ffb7d4" opacity={bloomOpacity*0.5} transform={`rotate(${i*25} ${trunkX-60+i*18} ${groundY+5})`}/>
      ))}
      <rect x={trunkX-trunkW/2} y={trunkTop} width={trunkW} height={trunkH} rx={trunkW/2} fill={trunkColor} style={{transition:"all 0.8s ease"}}/>
      {pct>0.35&&<>
        <path d={`M${trunkX} ${trunkTop+trunkH*0.3} Q${trunkX-35} ${trunkTop+trunkH*0.1} ${trunkX-55} ${trunkTop}`} stroke={trunkColor} strokeWidth={Math.max(2,trunkW*0.4)} fill="none" strokeLinecap="round" opacity={Math.min((pct-0.35)*4,1)}/>
        <path d={`M${trunkX} ${trunkTop+trunkH*0.4} Q${trunkX+32} ${trunkTop+trunkH*0.2} ${trunkX+50} ${trunkTop+trunkH*0.05}`} stroke={trunkColor} strokeWidth={Math.max(2,trunkW*0.38)} fill="none" strokeLinecap="round" opacity={Math.min((pct-0.35)*4,1)}/>
      </>}
      {pct > 0.04 && <>
        <circle cx={trunkX+4} cy={canopyCy+6} r={canopyR} fill="#e8709a" opacity={leafOpacity*0.35}/>
        <circle cx={trunkX} cy={canopyCy} r={canopyR} fill="url(#bloom-cherry)" opacity={leafOpacity} filter={pct>0.5?"url(#glow-cherry)":undefined} style={{transition:"all 0.8s cubic-bezier(.34,1.56,.64,1)"}}/>
        {pct>0.25&&<circle cx={trunkX-canopyR*0.55} cy={canopyCy+canopyR*0.18} r={canopyR*0.62} fill="#ffb7d4" opacity={leafOpacity*0.8}/>}
        {pct>0.35&&<circle cx={trunkX+canopyR*0.58} cy={canopyCy+canopyR*0.12} r={canopyR*0.58} fill="url(#bloom-cherry)" opacity={leafOpacity*0.75}/>}
        {pct>0.5&&<circle cx={trunkX-canopyR*0.1} cy={canopyCy-canopyR*0.5} r={canopyR*0.52} fill="#ffb7d4" opacity={leafOpacity*0.9}/>}
        {bloomOpacity > 0.15 && [...Array(petalCount)].map((_,i)=>{
          const angle=(i/petalCount)*Math.PI*2, r=canopyR*(0.3+((i*17)%100)/100*0.65);
          const bx=trunkX+Math.cos(angle)*r, by=canopyCy+Math.sin(angle)*r*0.8;
          return <circle key={i} cx={bx} cy={by} r="3.5" fill={i%3===0?"#fff0f5":"#ffb7d4"} opacity={bloomOpacity*0.9}/>;
        })}
      </>}
      {animating&&[0,1,2].map(i=><circle key={i} cx={trunkX-20+i*20} cy={groundY-20} r="4" fill="#f0a0c8" opacity="0.8" style={{animation:`floatUp3 1.2s ease-out ${i*0.15}s forwards`}}/>)}
      <style>{`@keyframes floatUp3{0%{transform:translateY(0);opacity:0.8}100%{transform:translateY(-80px);opacity:0}}`}</style>
    </svg>
  );
}

function PalmTree({ pct, animating }) {
  const trunkH = 30 + pct * 110, trunkW = 8 + pct * 10;
  const groundY = 240, trunkX = 160, trunkTop = groundY - trunkH;
  const leafOpacity = Math.min(pct * 2.5, 1);
  const skyTop = `hsl(${195+pct*15},${60+pct*20}%,${55+pct*20}%)`;
  const skyBot = `hsl(${175+pct*15},${50+pct*15}%,${70+pct*15}%)`;
  const coconutOpacity = Math.max(0,(pct-0.65)*3);
  const frondCount = Math.floor(2 + pct * 5);

  const fronds = [
    {dx:-70,dy:-30,cx:-35,cy:-50},{dx:70,dy:-30,cx:35,cy:-50},
    {dx:-50,dy:-70,cx:-20,cy:-80},{dx:50,dy:-70,cx:20,cy:-80},
    {dx:0,dy:-90,cx:0,cy:-100},{dx:-80,dy:10,cx:-40,cy:-20},{dx:80,dy:10,cx:40,cy:-20},
  ].slice(0, frondCount);

  return (
    <svg viewBox="0 0 320 280" width="100%" height="100%" style={{display:"block"}}>
      <defs>
        <linearGradient id="sky-palm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop}/><stop offset="100%" stopColor={skyBot}/>
        </linearGradient>
        <radialGradient id="ground-palm" cx="50%" cy="0%">
          <stop offset="0%" stopColor="#e8c87a"/><stop offset="100%" stopColor="#c8a050"/>
        </radialGradient>
        <filter id="glow-palm"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="320" height="280" fill="url(#sky-palm)" rx="18"/>
      {pct>0.2&&<circle cx="260" cy="35" r={10+pct*18} fill={`hsla(45,100%,70%,${0.5+pct*0.4})`} filter="url(#glow-palm)"/>}
      {pct>0.1&&<rect x="0" y={groundY-8} width="320" height="30" fill={`hsla(200,70%,${50+pct*15}%,${0.3+pct*0.3})`} rx="4"/>}
      <ellipse cx="160" cy={groundY+10} rx="145" ry="22" fill="url(#ground-palm)"/>
      <path d={`M${trunkX} ${groundY} Q${trunkX+20} ${trunkTop+trunkH*0.5} ${trunkX+10} ${trunkTop}`} stroke="#8B6914" strokeWidth={trunkW} fill="none" strokeLinecap="round" style={{transition:"all 0.8s ease"}}/>
      {pct>0.15&&[...Array(Math.floor(pct*6))].map((_,i)=>{
        const t=(i+1)/(Math.floor(pct*6)+1);
        const x=trunkX+20*t+10*(1-t), y=groundY-trunkH*t;
        return <line key={i} x1={x-trunkW*0.6} y1={y} x2={x+trunkW*0.6} y2={y} stroke="#6b4f10" strokeWidth="1.5" opacity="0.6"/>;
      })}
      {fronds.map((f,i)=>{
        const leafCol=`hsl(${118+i*4},${55+pct*20}%,${28+pct*12}%)`;
        const tx=trunkX+10, ty=trunkTop;
        return (
          <g key={i} opacity={leafOpacity}>
            <path d={`M${tx} ${ty} Q${tx+f.cx} ${ty+f.cy} ${tx+f.dx} ${ty+f.dy}`} stroke={leafCol} strokeWidth={Math.max(2,3+pct*3)} fill="none" strokeLinecap="round"/>
            {[0.2,0.4,0.6,0.8].map(t=>{
              const lx=tx+f.cx*t*0.5+(f.dx-f.cx*0.5)*t;
              const ly=ty+f.cy*t*0.5+(f.dy-f.cy*0.5)*t;
              const perp=Math.atan2(f.dy-f.cy,f.dx-f.cx)+Math.PI/2;
              const len=8+pct*6;
              return <g key={t}>
                <line x1={lx} y1={ly} x2={lx+Math.cos(perp)*len} y2={ly+Math.sin(perp)*len} stroke={leafCol} strokeWidth="1.5" opacity="0.8"/>
                <line x1={lx} y1={ly} x2={lx-Math.cos(perp)*len} y2={ly-Math.sin(perp)*len} stroke={leafCol} strokeWidth="1.5" opacity="0.8"/>
              </g>;
            })}
          </g>
        );
      })}
      {coconutOpacity>0&&[[-12,8],[8,4],[0,-10]].slice(0,Math.ceil(coconutOpacity*3)).map(([ox,oy],i)=>(
        <circle key={i} cx={trunkX+10+ox} cy={trunkTop+oy} r="5" fill="#8B5E3C" opacity={coconutOpacity}/>
      ))}
      {animating&&[0,1,2].map(i=><circle key={i} cx={trunkX-20+i*20} cy={groundY-20} r="4" fill="#60c8f0" opacity="0.8" style={{animation:`floatUp4 1.2s ease-out ${i*0.15}s forwards`}}/>)}
      <style>{`@keyframes floatUp4{0%{transform:translateY(0);opacity:0.8}100%{transform:translateY(-80px);opacity:0}}`}</style>
    </svg>
  );
}

function BambooTree({ pct, animating }) {
  const groundY = 240, trunkX = 160;
  const leafOpacity = Math.min(pct * 2, 1);
  const skyTop = `hsl(${155+pct*20},${45+pct*20}%,${50+pct*20}%)`;
  const skyBot = `hsl(${140+pct*15},${40+pct*20}%,${65+pct*15}%)`;
  const stalks = [
    {x:trunkX-18, h:50+pct*130, w:7+pct*3, segments:5+Math.floor(pct*6)},
    {x:trunkX,    h:40+pct*150, w:8+pct*4, segments:5+Math.floor(pct*7)},
    {x:trunkX+20, h:45+pct*120, w:6+pct*3, segments:4+Math.floor(pct*5)},
  ];

  return (
    <svg viewBox="0 0 320 280" width="100%" height="100%" style={{display:"block"}}>
      <defs>
        <linearGradient id="sky-bam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop}/><stop offset="100%" stopColor={skyBot}/>
        </linearGradient>
        <radialGradient id="ground-bam" cx="50%" cy="0%">
          <stop offset="0%" stopColor="#6aaa3a"/><stop offset="100%" stopColor="#3d7520"/>
        </radialGradient>
      </defs>
      <rect width="320" height="280" fill="url(#sky-bam)" rx="18"/>
      {pct>0.4&&<circle cx="260" cy="40" r={6+pct*12} fill={`hsla(50,95%,75%,${0.3+pct*0.45})`}/>}
      <ellipse cx="160" cy={groundY+10} rx="145" ry="24" fill="url(#ground-bam)"/>
      {stalks.map((s,si)=>{
        const col=`hsl(${100+si*8},${55+pct*15}%,${30+pct*15}%)`;
        const darkCol=`hsl(${100+si*8},${55+pct*15}%,${22+pct*10}%)`;
        const top=groundY-s.h;
        return (
          <g key={si} opacity={Math.min(pct*(1.5+si*0.3),1)}>
            <rect x={s.x-s.w/2} y={top} width={s.w} height={s.h} rx={s.w/2} fill={col}/>
            {[...Array(s.segments)].map((_,i)=>{
              const segY=top+s.h*(i+1)/s.segments;
              return <rect key={i} x={s.x-s.w/2} y={segY-2} width={s.w} height={3} rx="1.5" fill={darkCol} opacity="0.7"/>;
            })}
            {leafOpacity>0.1&&[0.15,0.35,0.55].map((t,li)=>{
              const ly=top+s.h*t;
              const dir=li%2===0?1:-1;
              return <g key={li} opacity={leafOpacity*Math.min(t*5,1)}>
                <path d={`M${s.x} ${ly} Q${s.x+dir*35} ${ly-15} ${s.x+dir*55} ${ly-5}`} stroke={col} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              </g>;
            })}
          </g>
        );
      })}
      {animating&&[0,1,2].map(i=><circle key={i} cx={trunkX-20+i*20} cy={groundY-20} r="4" fill="#60c8f0" opacity="0.8" style={{animation:`floatUp5 1.2s ease-out ${i*0.15}s forwards`}}/>)}
      <style>{`@keyframes floatUp5{0%{transform:translateY(0);opacity:0.8}100%{transform:translateY(-80px);opacity:0}}`}</style>
    </svg>
  );
}

// ─── Tree Types Config ─────────────────────────────────────────────────────────
const TREE_TYPES = [
  { id: "oak",    label: "Oak",    emoji: "🌳", component: OakTree },
  { id: "pine",   label: "Pine",   emoji: "🌲", component: PineTree },
  { id: "cherry", label: "Cherry", emoji: "🌸", component: CherryTree },
  { id: "palm",   label: "Palm",   emoji: "🌴", component: PalmTree },
  { id: "bamboo", label: "Bamboo", emoji: "🎋", component: BambooTree },
];

const presets = [
  { label: "Sip",    ml: 50,  icon: "💧" },
  { label: "Glass",  ml: 250, icon: "🥛" },
  { label: "Bottle", ml: 500, icon: "🍶" },
  { label: "Large",  ml: 750, icon: "🫙" },
];

// ─── Main App ──────────────────────────────────────────────────────────────────
export default function WaterTreeApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [isSignupMode, setIsSignupMode] = useState(false);

  const [totalMl, setTotalMl] = useState(0);
  const [input, setInput] = useState("");
  const [log, setLog] = useState([]);
  const [animating, setAnimating] = useState(false);
  const [ripple, setRipple] = useState(false);
  const [treeTypeId, setTreeTypeId] = useState("oak");
  const inputRef = useRef();

  // Load user data on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      setIsLoggedIn(true);
      loadUserData(user.email);
    }
  }, []);

  // Save user data to localStorage
  function saveUserData() {
    if (currentUser) {
      const userData = { totalMl, log, treeTypeId };
      localStorage.setItem(`user_${currentUser.email}`, JSON.stringify(userData));
    }
  }

  // Load user data from localStorage
  function loadUserData(email) {
    const userData = localStorage.getItem(`user_${email}`);
    if (userData) {
      const { totalMl: ml, log: l, treeTypeId: tid } = JSON.parse(userData);
      setTotalMl(ml);
      setLog(l);
      setTreeTypeId(tid);
    }
  }

  // Sign up function
  function handleSignup() {
    if (!signupEmail || !signupPassword) {
      alert("Please fill in all fields");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.email === signupEmail)) {
      alert("Email already registered");
      return;
    }
    const newUser = { email: signupEmail, password: signupPassword };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    setCurrentUser(newUser);
    setIsLoggedIn(true);
    setSignupEmail("");
    setSignupPassword("");
  }

  // Sign in function
  function handleSignin() {
    if (!loginEmail || !loginPassword) {
      alert("Please fill in all fields");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === loginEmail && u.password === loginPassword);
    if (!user) {
      alert("Invalid email or password");
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify(user));
    setCurrentUser(user);
    setIsLoggedIn(true);
    setLoginEmail("");
    setLoginPassword("");
    loadUserData(user.email);
  }

  // Sign out function
  function handleSignout() {
    saveUserData();
    localStorage.removeItem("currentUser");
    setIsLoggedIn(false);
    setCurrentUser(null);
    setTotalMl(0);
    setLog([]);
    setTreeTypeId("oak");
    setSignupEmail("");
    setSignupPassword("");
    setLoginEmail("");
    setLoginPassword("");
    setIsSignupMode(false);
  }

  const pct = Math.min(totalMl / DAILY_GOAL, 1);
  const stage = getStage(totalMl);
  const remaining = Math.max(0, DAILY_GOAL - totalMl);
  const currentTree = TREE_TYPES.find(t => t.id === treeTypeId);
  const TreeComponent = currentTree.component;

  function addWater(ml) {
    if (!ml || ml <= 0) return;
    setTotalMl(prev => prev + ml);
    setLog(prev => [{ ml, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }, ...prev].slice(0, 10));
    setAnimating(true); setRipple(true);
    setTimeout(() => setAnimating(false), 1300);
    setTimeout(() => setRipple(false), 600);
    setInput(""); inputRef.current?.focus();
    
    // Auto-save data
    setTimeout(() => saveUserData(), 100);
  }

  function handleSubmit() {
    const val = parseInt(input);
    if (!isNaN(val) && val > 0) addWater(val);
  }

  // Auth UI
  if (!isLoggedIn) {
    return (
      <div style={{
        width: "100%",
        height: "100vh",
        background: "linear-gradient(135deg, #0d1f2d 0%, #1a3a4a 50%, #0f2a1e 100%)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "20px", fontFamily: "'Georgia', serif",
        boxSizing: "border-box",
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');
          *{box-sizing:border-box}html{margin:0;padding:0;height:100%}body{margin:0;padding:0;height:100%}
          .auth-card{background:rgba(255,255,255,0.06);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.12);border-radius:24px;padding:32px;max-width:380px;width:100%}
          .auth-title{font-family:'Playfair Display',serif;font-size:28px;color:#c8f0e8;margin:0 0 24px;text-align:center}
          .auth-input{background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.18);border-radius:12px;color:white;font-family:'DM Sans',sans-serif;font-size:14px;padding:12px 16px;outline:none;width:100%;margin-bottom:12px;transition:border 0.2s;box-sizing:border-box}
          .auth-input:focus{border-color:rgba(96,200,240,0.6)}
          .auth-input::placeholder{color:rgba(255,255,255,0.3)}
          .auth-btn{background:linear-gradient(135deg,#2ecc8e,#1a9e6a);border:none;color:white;border-radius:12px;padding:12px;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:600;width:100%;transition:all 0.2s;margin-top:8px}
          .auth-btn:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(46,204,142,0.35)}
          .toggle-mode{background:transparent;border:none;color:rgba(96,200,240,0.8);cursor:pointer;font-family:'DM Sans',sans-serif;font-size:13px;margin-top:16px;width:100%;text-align:center;text-decoration:underline;transition:color 0.2s}
          .toggle-mode:hover{color:#60c8f0}
        `}</style>

        <div className="auth-card">
          <h1 className="auth-title">🌳 Hydration Grove</h1>
          
          {isSignupMode ? (
            <>
              <p style={{ textAlign: "center", color: "rgba(255,255,255,0.6)", fontFamily: "'DM Sans', sans-serif", fontSize: 14, marginBottom: 20 }}>Create your account</p>
              <input className="auth-input" type="email" placeholder="Email" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} />
              <input className="auth-input" type="password" placeholder="Password" value={signupPassword} onChange={e => setSignupPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSignup()} />
              <button className="auth-btn" onClick={handleSignup}>Sign Up</button>
              <button className="toggle-mode" onClick={() => setIsSignupMode(false)}>Already have an account? Sign In</button>
            </>
          ) : (
            <>
              <p style={{ textAlign: "center", color: "rgba(255,255,255,0.6)", fontFamily: "'DM Sans', sans-serif", fontSize: 14, marginBottom: 20 }}>Sign in to your account</p>
              <input className="auth-input" type="email" placeholder="Email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} />
              <input className="auth-input" type="password" placeholder="Password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSignin()} />
              <button className="auth-btn" onClick={handleSignin}>Sign In</button>
              <button className="toggle-mode" onClick={() => setIsSignupMode(true)}>Don't have an account? Sign Up</button>
            </>
          )}
        </div>
      </div>
    );
  }

  // Main App UI

  function handleReset() { setTotalMl(0); setLog([]); setInput(""); }

  return (
    <div style={{
      width: "100%",
      height: "100%",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: "20px", fontFamily: "'Georgia', serif", position: "relative",
      boxSizing: "border-box",
    }}>
      <button onClick={handleSignout} 
        style={{ position: "fixed", top: 20, right: 20, background: "rgba(255,100,100,0.15)", border: "1px solid rgba(255,100,100,0.3)", color: "rgba(255,150,150,0.8)", borderRadius: 10, padding: "8px 16px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: 12, transition: "all 0.2s", zIndex: 1000 }}
        onMouseEnter={e => { e.target.style.background = "rgba(255,100,100,0.25)"; e.target.style.color = "rgba(255,200,200,0.9)"; }}
        onMouseLeave={e => { e.target.style.background = "rgba(255,100,100,0.15)"; e.target.style.color = "rgba(255,150,150,0.8)"; }}>
        Sign Out
      </button>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');
        *{box-sizing:border-box}html{margin:0;padding:0;height:100%}body{margin:0;padding:0;height:100%}
        .card{background:rgba(255,255,255,0.06);backdrop-filter:blur(16px);border-radius:24px}
        .btn-preset{background:rgba(96,200,240,0.12);border:1px solid rgba(96,200,240,0.3);color:#a8e6f8;border-radius:12px;padding:10px 14px;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;transition:all 0.2s;display:flex;flex-direction:column;align-items:center;gap:3px}
        .btn-preset:hover{background:rgba(96,200,240,0.25);transform:translateY(-2px)}
        .btn-add{background:linear-gradient(135deg,#2ecc8e,#1a9e6a);border:none;color:white;border-radius:14px;padding:13px 28px;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:600;transition:all 0.2s;letter-spacing:0.3px}
        .btn-add:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(46,204,142,0.35)}
        .water-input{background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.18);border-radius:12px;color:white;font-family:'DM Sans',sans-serif;font-size:16px;padding:12px 16px;outline:none;width:120px;text-align:center;transition:border 0.2s}
        .water-input:focus{border-color:rgba(96,200,240,0.6)}
        .water-input::placeholder{color:rgba(255,255,255,0.3)}
        .ripple{animation:rippleAnim 0.5s ease-out}
        @keyframes rippleAnim{0%{transform:scale(1)}50%{transform:scale(1.04)}100%{transform:scale(1)}}
        .stage-badge{animation:badgePop 0.4s cubic-bezier(.34,1.56,.64,1)}
        @keyframes badgePop{0%{transform:scale(0.8);opacity:0}100%{transform:scale(1);opacity:1}}
        .progress-fill{transition:width 0.9s cubic-bezier(.34,1.56,.64,1)}
        .tree-btn{background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.6);border-radius:14px;padding:10px 8px;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:11px;font-weight:500;transition:all 0.22s;display:flex;flex-direction:column;align-items:center;gap:4px;width:100%}
        .tree-btn:hover{background:rgba(255,255,255,0.1);transform:translateY(-2px);color:rgba(255,255,255,0.9)}
        .tree-btn.active{background:rgba(46,204,142,0.18);border-color:rgba(46,204,142,0.5);color:#5de8b0;box-shadow:0 0 12px rgba(46,204,142,0.15)}
        .reward-banner{animation:slideDown 0.6s cubic-bezier(.34,1.56,.64,1);background:linear-gradient(135deg,rgba(46,204,142,0.25),rgba(96,200,240,0.15));border:2px solid rgba(46,204,142,0.5);border-radius:16px;padding:18px;margin:0 0 20px;text-align:center;box-shadow:0 8px 32px rgba(46,204,142,0.2)}
        @keyframes slideDown{0%{transform:translateY(-20px);opacity:0}100%{transform:translateY(0);opacity:1}}
        .reward-title{font-family:'Playfair Display',serif;font-size:24px;color:#5de8b0;margin:0 0 8px;font-weight:700}
        .reward-text{font-family:'DM Sans',sans-serif;font-size:13px;color:rgba(255,255,255,0.7)}
        .warning-banner{animation:shake 0.4s ease-in-out;background:linear-gradient(135deg,rgba(255,100,100,0.15),rgba(255,150,100,0.1));border:2px solid rgba(255,100,100,0.5);border-radius:16px;padding:14px;margin:0 0 20px;text-align:center;box-shadow:0 8px 24px rgba(255,100,100,0.15)}
        @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
        .warning-title{font-family:'DM Sans',sans-serif;font-weight:600;color:#ffb3b3;margin:0 0 4px;font-size:14px}
        .warning-text{font-family:'DM Sans',sans-serif;font-size:12px;color:rgba(255,200,200,0.8)}
      `}</style>

      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px,5vw,36px)", color: "#c8f0e8", margin: 0, letterSpacing: "0.5px", textShadow: "0 2px 20px rgba(46,204,142,0.3)" }}>
          Hydration Grove
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.4)", fontSize: 13, margin: "6px 0 0" }}>
          Water your tree. Water yourself.
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.5)", fontSize: 12, margin: "8px 0 0" }}>
          Welcome, <span style={{ color: "#5de8b0", fontWeight: 600 }}>{currentUser?.email}</span>
        </p>
      </div>

      {/* Reward Banner */}
      {pct >= 1 && (
        <div className="reward-banner">
          <div className="reward-title">🎉 Daily Goal Complete! 🎉</div>
          <div className="reward-text">Amazing work! You've reached your hydration goal. Keep it up tomorrow! 💚</div>
        </div>
      )}

      {/* Warning Banner */}
      {totalMl > DAILY_GOAL * 1.5 && (
        <div className="warning-banner">
          <div className="warning-title">⚠️ Excessive Water Intake Alert</div>
          <div className="warning-text">You've consumed {totalMl} ml, which is {Math.round((totalMl / DAILY_GOAL) * 100)}% of your daily goal. Stay hydrated, but drink safely!</div>
        </div>
      )}

      <div style={{ display: "flex", gap: 18, width: "100%", maxWidth: 780, alignItems: "flex-start", flexWrap: "wrap", justifyContent: "center" }}>

        {/* Tree Panel */}
        <div className={`card ${ripple ? "ripple" : ""}`} style={{ flex: "1 1 280px", maxWidth: 340, padding: "16px 16px 8px" }}>
          <div style={{ textAlign: "center", marginBottom: 8 }}>
            <span key={stage.label} className="stage-badge" style={{ display: "inline-block", background: "rgba(46,204,142,0.18)", border: "1px solid rgba(46,204,142,0.35)", color: "#5de8b0", borderRadius: 20, padding: "4px 14px", fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: "0.5px" }}>
              {currentTree.emoji} {stage.label}
            </span>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)", fontSize: 12, margin: "6px 0 0" }}>{stage.desc}</p>
          </div>

          <div style={{ width: "100%", aspectRatio: "1.14", position: "relative" }}>
            <TreeComponent pct={pct} animating={animating} />
          </div>

          <div style={{ marginTop: 8 }}>
            <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 99, height: 8, overflow: "hidden" }}>
              <div className="progress-fill" style={{ height: "100%", width: `${pct * 100}%`, background: "linear-gradient(90deg,#2ecc8e,#60c8f0)", borderRadius: 99 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 5 }}>
              <span>{totalMl} ml</span>
              <span>{remaining > 0 ? `${remaining} ml to go` : "Goal reached! 🎉"}</span>
            </div>
          </div>
        </div>

        {/* Controls Panel */}
        <div style={{ flex: "1 1 260px", maxWidth: 340, display: "flex", flexDirection: "column", gap: 14 }}>

          {/* Stats */}
          <div className="card" style={{ padding: "16px 20px" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, color: "#60c8f0", textAlign: "center", lineHeight: 1, textShadow: "0 0 30px rgba(96,200,240,0.4)" }}>
              {totalMl}<span style={{ fontSize: 18, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}> ml</span>
            </div>
            <div style={{ textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>
              of {DAILY_GOAL} ml daily goal — {Math.round(pct * 100)}%
            </div>
          </div>

          {/* Tree Type Selector */}
          <div className="card" style={{ padding: "14px 16px" }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "1px" }}>
              Choose Your Tree
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 }}>
              {TREE_TYPES.map(t => (
                <button
                  key={t.id}
                  className={`tree-btn${treeTypeId === t.id ? " active" : ""}`}
                  onClick={() => setTreeTypeId(t.id)}
                >
                  <span style={{ fontSize: 22 }}>{t.emoji}</span>
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick presets */}
          <div className="card" style={{ padding: "14px 16px" }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "1px" }}>Quick Add</div>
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
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "1px" }}>Custom Amount</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input ref={inputRef} className="water-input" type="number" min="1" max="2000" placeholder="ml"
                value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
              <button className="btn-add" onClick={handleSubmit} style={{ flex: 1 }}>+ Add Water</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
