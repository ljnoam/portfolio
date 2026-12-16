"use client";

import {useState} from "react";
import {useLanguage} from "@/lib/i18n";
import {CERTIFICATIONS, SKILL_GROUPS, UI_COPY} from "@/data/portfolio-data";

const pads = ["AI","API","APP","OPS"];
const masks = [11,23,38,89,186,308,200,464,416];

function Puzzle({fr}:{fr:boolean}) {
  const [board,setBoard] = useState(masks[0]^masks[4]^masks[8]);
  const [moves,count] = useState(0);
  return <div className="puzzle">
    {!board && <svg className="sleepy" viewBox="0 0 30 16" aria-hidden="true" fill="#ff994c" shapeRendering="crispEdges">
      <path d="M3 3h2v2h2v2h7V5h2V3h2v5h2v5h-2v2H3v-2H1V8h2z"/>
      <path fill="#111416" d="M4 10h4v1H4zm9 0h4v1h-4zm-4 2h3v1H9z"/>
      <path d="M21 5h4v1h-1v1h-1v1h2v1h-4V8h1V7h1V6h-2zm5-5h4v1h-1v1h-1v1h2v1h-4V3h1V2h1V1h-2z"/>
    </svg>}
    <p aria-live="polite">{board ? (fr?"Éteins tout. Chaque touche inverse ses voisines directes et elle-même.":"Lights out. Each key flips itself and adjacent lights.") :
      (fr?"Bravo ! Tu as mis le serveur en veille.":"You did it! The server is asleep.")}</p>
    <div>{masks.map((mask,i)=><button key={i} disabled={!board}
      aria-label={(fr?"Lampe ":"Light ")+(i+1)} aria-pressed={!!(board & (1<<i))}
      onClick={()=>{setBoard(board^mask); count(moves+1)}}/>)}</div>
    <button onClick={()=>{setBoard(masks[0]^masks[4]^masks[8]); count(0)}}>
      {fr?"Recommencer":"Reset"} ({moves})
    </button>
  </div>
}

export function SkillsSection() {
  const {lang} = useLanguage();
  const fr = lang==="fr";
  const [index,choose] = useState(0);
  const [playing,play] = useState(false);
  const group = SKILL_GROUPS[index];
  return <section id="skills" className="bench">
    <h2 className="display-title">{fr?"Ma boîte à outils":"My toolbox"}</h2>
    <div className="deck">
      <div>
        <button className="cartridge" onClick={()=>play(!playing)} aria-pressed={playing}>
          <span className="toy console"/>
          {playing ? (fr?"Quitter le jeu":"Exit game") : "▶ START"}
        </button>
        <div className="pads">{SKILL_GROUPS.map((g,i)=>
          <button key={g.id} aria-label={g.title[lang]} aria-pressed={!playing && index===i}
            onClick={()=>{choose(i);play(false)}}>{pads[i]}</button>)}</div>
      </div>
      <div className="monitor">
        {playing ? <Puzzle fr={fr}/> : <div key={index} aria-live="polite">
          <small>{group.subtitle[lang]}</small>
          <h3>{group.title[lang]}</h3>
          <ul>{group.skills.map(s=><li key={s}>{s}</li>)}</ul>
        </div>}
      </div>
    </div>
    <div className="records">
      <details open><summary>{UI_COPY.skills.certsTitle[lang]}</summary>
        {CERTIFICATIONS.map(c=><p key={c.title}><b>{c.year}</b>{c.title}</p>)}
      </details>
      <details open><summary>{UI_COPY.skills.langsTitle[lang]}</summary>
        {UI_COPY.skills.langsItems.map(i=><p key={i.label.en}><b>{i.label[lang]}</b>{i.value[lang]}</p>)}
      </details>
    </div>
  </section>;
}
