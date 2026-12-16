"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import {
  PROJECTS,
  type ProjectItem,
} from "@/data/portfolio-data";
import { ProjectModal } from "@/components/project-modal";

export function ProjectsSection() {
  const { lang } = useLanguage();
  const reduced = useReducedMotion();
  const fr = lang === "fr";
  const apps = PROJECTS.filter(p => p.appStoreUrl);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const web = PROJECTS.filter(p=>!p.appStoreUrl);
  const [disk,loadDisk] = useState(0);
  const current = web[disk];
  const names = ["Express Divorce USA","SonorStudio","Dr Jellouli Elloumi","3GEEKS","Traveloo AI",fr?"Orientation":"Course finder"];
  const colors = ["#ffa372","#c9acff","#7bd8c3","#bcf557","#8fcbff","#ffc859"];
  return (
    <section
      id="projects"
      className="border-t border-border mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <h2 className="display-title">{fr ? "Dans ta poche." : "In your pocket."}</h2>
      {apps.map(project => {
        const family = project.id === "souvenia";
        return <article className={family ? "app-show family" : "app-show"} key={project.id}>
          <div>
            <h3>{project.title}</h3>
            <p>{family
              ? fr ? "Tu prends une photo. Elle arrive sur la tablette de tes grands-parents, sans qu’ils aient à ouvrir quoi que ce soit. J’ai aussi ajouté des petits mots et un agenda partagé." : "Take a picture and it lands on your grandparents’ tablet without them opening an app. I added notes and a shared calendar too."
              : fr ? "On regarde quoi ce soir ? J’ai mis un sélecteur de films dans Two pour trancher à deux. On y retrouve aussi ses photos sur une carte et les dépenses du couple." : "What are we watching tonight? I built a movie picker into Two to help couples decide. There’s also a map of shared memories and a place to split expenses."}</p>
            <div className="flex flex-wrap gap-5">
              <a href={project.appStoreUrl}>App Store ↗</a>
              <button onClick={() => setModalProject(project)}>{fr ? "Fiche technique" : "Technical details"}</button>
            </div>
          </div>
          <div className="screens">
            {[0,1,2].map(i => <motion.div key={i} initial={reduced ? false : {y:48,rotate:0}}
              whileInView={{y:i===1 ? -14 : 12,rotate:reduced ? 0 : (i-1)*7}}
              viewport={{once:true}} transition={{duration:.8,delay:i*.08,ease:[.2,.8,.2,1]}}>
              <img loading="lazy" src={"/"+project.id+".png"} alt={project.title+" · "+(i+1)}
                style={{left:-(family ? 120+i*108 : 120+i*109)+"%",top:family ? "-118%" : "-117%"}}/>
            </motion.div>)}
          </div>
        </article>
      })}
      <div id="web" className="library">
        <h2 className="display-title">{fr?"Mes disquettes web":"My web disks"}</h2>
        <div className="disk-reader">
          <div className="disk-rack">
            {web.map((p,i)=><button key={p.id} aria-pressed={i===disk} onClick={()=>loadDisk(i)}>
              <i style={{background:colors[i]}}/>{names[i]}
            </button>)}
          </div>
          <div className="disk-stage" aria-live="polite">
            <motion.button className="floppy" key={current.id} style={{background:colors[disk]}}
              initial={reduced?false:{y:40,opacity:0,rotate:-9}}
              animate={{y:0,opacity:1,rotate:reduced?0:5}}
              whileHover={reduced?{}:{rotate:0,y:-9}} onClick={()=>setModalProject(current)}
              aria-label={(fr?"Ouvrir la fiche de ":"Open details for ")+current.title}>
              <span className="shutter"/>
              <span className="sticker">
                <svg viewBox="0 0 32 16" aria-hidden="true" fill="currentColor" shapeRendering="crispEdges">
                  <path d={[
                    "M3 6V4h4V2h5V0h8v2h5v2h4v2H3zm2 2h3v5H5zm6 0h3v5h-3zm7 0h3v5h-3zm6 0h3v5h-3zM2 14h28v2H2z",
                    "M1 7h2v3H1zm4-4h2v10H5zm4 2h2v6H9zm4-5h2v16h-2zm4 3h2v10h-2zm4 3h2v4h-2zm4-4h2v12h-2zm4 5h2v3h-2z",
                    "M13 0h6v5h5v6h-5v5h-6v-5H8V5h5z",
                    "M3 2h26v12H3zM7 5v6h6V5zm12 0v6h6V5z",
                    "M0 13h4v-3h3V7h3V4h3V1h3v3h3v3h3V5h3v3h3v3h3v4H0z",
                    "M15 0h2v3h9v2h2v9H4V5h2V3h9zM8 6v4h4V6zm12 0v4h4V6z"
                  ][disk]} fillRule="evenodd"/>
                </svg>
                {names[disk]}<small>{current.year} / {current.stack[0]}</small>
              </span>
            </motion.button>
            <div key={disk} className="disk-info">
              <h3>{current.title}</h3>
              <p>{current.subtitle[lang]}</p>
              <button onClick={()=>setModalProject(current)}>{fr?"Fiche technique":"Details"}</button>
              {current.liveUrl && <a href={current.liveUrl} target="_blank" rel="noreferrer">{fr?"Visiter":"Visit"} ↗</a>}
            </div>
          </div>
        </div>
      </div>
      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  );
}
