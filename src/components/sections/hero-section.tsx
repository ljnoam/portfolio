"use client";

import {useTheme} from "next-themes";
import {useState} from "react";
import {motion,useMotionValue,useReducedMotion,useScroll,useSpring,useTransform} from "framer-motion";
import {useLanguage} from "@/lib/i18n";

export function HeroSection({open}:{open:()=>void}) {
  const fr = useLanguage().lang==="fr";
  const reduced = useReducedMotion();
  const [hint,setHint] = useState("");
  const [cups,drink] = useState(0);
  const {resolvedTheme,setTheme} = useTheme();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx);
  const y = useSpring(my);
  const {scrollY} = useScroll();
  const lift = useTransform(scrollY,[0,800],[0,130]);
  const scale = useTransform(scrollY,[0,700],[1,.77]);
  const spots = [
    ["timeline",fr?"Mon parcours":"My journey",16,34],
    ["skills",fr?"Console de jeux":"Game console",18,81],
    ["web",fr?"Disquettes web":"Web disks",36,81],
    ["studio","3GEEKS",75,39],
    ["projects",fr?"Mes applis":"My apps",49,68],
  ] as const;
  return <section id="hero" className="island">
    <div className="signature">Noam Leclapart-Jublot</div>
    <div className="role">{fr?"Développeur IA & mobile":"AI & mobile developer"} · <a href="#studio">3GEEKS</a></div>
    <div className="island-core">
      <h1>Noam<span>.</span></h1>
      <motion.div className="mini" style={reduced?{}:{x,y,scale}}
        onPointerMove={e=>{
          if(e.pointerType!=="mouse")return;
          const b=e.currentTarget.getBoundingClientRect();
          mx.set(((e.clientX-b.left)/b.width-.5)*20);
          my.set(((e.clientY-b.top)/b.height-.5)*14);
        }} onPointerLeave={()=>{mx.set(0);my.set(0);setHint("")}}>
        <img src="/workshop.png" width="1536" height="1024" alt="" fetchPriority="high"/>
        {spots.map(([id,label,left,top])=><a key={id} href={"#"+id} aria-label={label}
          style={{left:left+"%",top:top+"%"}} onFocus={()=>setHint(label)} onBlur={()=>setHint("")}
          onMouseEnter={()=>setHint(label)} onMouseLeave={()=>setHint("")}><i/></a>)}
        <button className="lamp" aria-label={fr?"Changer de thème":"Toggle theme"}
          onClick={()=>setTheme(resolvedTheme==="dark"?"light":"dark")}/>
        <button className="coffee" aria-label={fr?"Prendre un café":"Have coffee"} onClick={()=>drink(n=>n+1)}>
          {cups>0 && <span key={cups} className="bonus" onAnimationEnd={e=>e.currentTarget.hidden=true}>
            <svg viewBox="0 0 16 14" fill="#ff5318" shapeRendering="crispEdges" aria-hidden="true">
              <path d="M2 0h4v2h4V0h4v2h2v5h-2v2h-2v2h-2v2H6v-2H4V9H2V7H0V2h2z"/>
            </svg>+{cups}
          </span>}
        </button>
        <button aria-label="Terminal" onClick={open} onFocus={()=>setHint("Terminal")}
          onBlur={()=>setHint("")} onMouseEnter={()=>setHint("Terminal")} onMouseLeave={()=>setHint("")}/>
      </motion.div>
      <motion.p aria-live="polite" style={reduced?{}:{y:lift}}>{hint || (cups ? (fr?"Cafés compilés : ":"Coffees compiled: ")+cups : fr?"Clique sur un objet du bureau":"Click an object on the desk")}</motion.p>
    </div>
    <a className="descend" href="#projects">{fr?"Voir les projets":"See projects"} ↓</a>
  </section>
}
