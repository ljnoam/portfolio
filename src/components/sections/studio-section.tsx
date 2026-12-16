"use client";

import {useState} from "react";
import {motion,useReducedMotion} from "framer-motion";
import {useLanguage} from "@/lib/i18n";
import {INFRA_NODES} from "@/data/portfolio-data";

const pipeline = [INFRA_NODES[2],INFRA_NODES[1],INFRA_NODES[0],INFRA_NODES[3]];

export function StudioSection(){
  const fr=useLanguage().lang==="fr";
  const [step,select]=useState(0);
  const node=pipeline[step];
  const reduced=useReducedMotion();
  return <section id="studio" className="lab">
    <div className="lab-inner">
      <div>
        <h2>3GEEKS</h2>
        <p>{fr?"J’ai cofondé une agence web et mobile. Mon boulot commence au premier appel avec le client et continue jusque dans la salle des machines.":"I co-founded a web and mobile agency. My work starts with the first client call and goes all the way down to the server rack."}</p>
        <a href="https://3geeks.fr/realisations" target="_blank" rel="noreferrer">{fr?"Nos réalisations":"Our work"} ↗</a>
        <a href="https://3geeks.fr/" target="_blank" rel="noreferrer">3geeks.fr ↗</a>
      </div>
      <div className="rack">
        <motion.div className="toy server" animate={reduced?{}:{y:[0,-10,0],scale:[1,1.04,1]}} key={step}/>
        <h3>{fr?"Du code à la mise en ligne":"From code to launch"}</h3>
        <div className="bus">{pipeline.map((n,i)=><button key={n.id} aria-pressed={i===step} onClick={()=>select(i)}>
          <span/>{n.name}</button>)}</div>
        <div className="packet" key={node.id} aria-live="polite">
          <strong>{node.role[fr?"fr":"en"]}</strong>
          <p>{node.detail[fr?"fr":"en"]}</p>
        </div>
      </div>
    </div>
  </section>
}
