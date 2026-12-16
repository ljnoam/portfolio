"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { UI_COPY, type ProjectItem } from "@/data/portfolio-data";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({project,onClose}: ProjectModalProps) {
  const {lang} = useLanguage();
  const [slide,setSlide] = useState(0);
  if (!project) return null;
  const fr = lang==="fr";
  const labels = UI_COPY.projects;
  const family = project.id==="souvenia";
  return <Dialog.Root open onOpenChange={open=>{if(!open){ setSlide(0); onClose(); }}}>
    <Dialog.Portal>
      <Dialog.Overlay className="case-shade"/>
      <Dialog.Content className="case-file">
        <Dialog.Close className="close-case" aria-label={fr?"Fermer":"Close"}><X/></Dialog.Close>
        <div className={"case-art "+project.id}>
          {project.appStoreUrl ? <>
            <div className="slide">
              <img src={"/"+project.id+".png"} alt={project.title+" "+(slide+1)}
                style={{left:-(120+slide*(family?108:109))+"%",top:family?"-118%":"-117%"}}/>
            </div>
            <div className="stops">{[0,1,2,3,4].map(n=>
              <button key={n} aria-label={(fr?"Capture ":"Screenshot ")+(n+1)}
                aria-pressed={slide===n} onClick={()=>setSlide(n)}>{n+1}</button>)}</div>
          </> : project.id==="traveloo-ai" ? <img src="/travel_planner.png" alt="Traveloo AI"/> :
            <div className={"toy "+(project.id==="sonorstudio"?"console":"server")} aria-hidden/>}
        </div>
        <div className="case-copy">
          <small>{project.year} / {project.statusLabel[lang]}</small>
          <Dialog.Title>{project.title}</Dialog.Title>
          <Dialog.Description>{project.description[lang]}</Dialog.Description>
          <h3>{labels.factsLabel[lang]}</h3>
          <ul>{project.facts[lang].map(f=><li key={f}>{f}</li>)}</ul>
          <h3>{labels.stackLabel[lang]}</h3>
          <p>{project.stack.join(" · ")}</p>
          {project.appStoreUrl && <a href={project.appStoreUrl} target="_blank" rel="noreferrer">App Store ↗</a>}
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">{labels.visitLive[lang]} ↗</a>}
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
}
