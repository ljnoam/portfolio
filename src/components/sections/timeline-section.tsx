"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { TIMELINE_ITEMS, UI_COPY } from "@/data/portfolio-data";

const year = (period: string) => period.match(/\d{4}/)?.[0] ?? "";
const chapters = [...TIMELINE_ITEMS].reverse().sort((a,b) =>
  Number(year(a.period.fr)) - Number(year(b.period.fr)));

export function TimelineSection() {
  const { lang } = useLanguage();
  const [filter,setFilter] = useState<"all"|"education"|"work">("all");
  const items = chapters.filter(item => filter === "all" || item.category === filter);
  const [current,select] = useState(0);
  const active = items[current] ?? items[0];
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target:track,offset:["start center","end center"]});

  return <section id="timeline" className="journey">
    <div className="dial">
      <h2>{lang === "fr" ? "Mon parcours" : "My journey"}</h2>
      <div className="switches">
        {UI_COPY.timeline.filters.map(tab =>
          <button key={tab.key} aria-pressed={filter===tab.key} onClick={()=>{
            setFilter(tab.key);
            select(0);
            track.current?.scrollIntoView({block:"start"});
          }}>{tab.label[lang]}</button>)}
      </div>
      <div className="year" aria-hidden="true">
        {year(active.period.fr)}
        <motion.div key={active.id} className={"toy "+(active.category==="education"?"books":"server")}
          initial={reduced ? false : {y:12,opacity:0}}
          animate={{y:0,opacity:1}} transition={{duration:.48}}/>
      </div>
      <div className="stops">
        {items.map((item,i)=><a key={item.id} href={"#stop-"+item.id}
          aria-label={item.organization} aria-current={active.id===item.id?"step":undefined}>{i+1}</a>)}
      </div>
    </div>
    <div className="track" ref={track}>
      <motion.div aria-hidden className="wire" style={{scaleY:scrollYProgress}}/>
      {items.map((item,i)=><motion.article key={filter+item.id} id={"stop-"+item.id}
        viewport={{margin:"-40% 0px -40% 0px"}} onViewportEnter={()=>select(i)}
        data-school={item.category==="education"} data-current={active.id===item.id}>
        <small>{item.period[lang]}</small>
        <h3>{item.organization}</h3>
        <strong>{item.title[lang]}</strong>
        <p>{item.description[lang]}</p>
        <small>{item.location[lang]}</small>
      </motion.article>)}
    </div>
  </section>;
}
