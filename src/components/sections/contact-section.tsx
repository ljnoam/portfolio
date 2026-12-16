"use client";

import React, { useState } from "react";

import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/lib/i18n";


const EMAIL = "ljnoam@gmail.com";

export function ContactSection() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const fr = lang==="fr";
  return <section id="contact" className="post">
    <div>
      <div>
        <h2>{fr?"On se parle ?":"Let’s talk."}</h2>
        <p>{fr?"Un projet, une offre ou une photo de ton serveur maison ?":"A project, a job offer or a photo of your home server?"}</p>
        <div className="address">
          <a href={"mailto:"+EMAIL}>{EMAIL}</a>
          <button onClick={handleCopyEmail} aria-label={fr?"Copier l’adresse":"Copy address"}>
            {copied?<Check/>:<Copy/>}
          </button>
        </div>
        <nav aria-label={fr?"Liens de contact":"Contact links"}>
          <a href="/cv.pdf" download>{fr?"Mon CV":"Résumé"} ↓</a>
          <a href="https://github.com/ljnoam">GitHub</a>
          <a href="https://www.linkedin.com/in/noam-leclapart-jublot/">LinkedIn</a>
          <a href="https://3geeks.fr/">3GEEKS</a>
        </nav>
      </div>
      <a className="toy mailbox" href={"mailto:"+EMAIL} aria-label={fr?"Envoyer un mail":"Send email"}/>
    </div>
  </section>;
}
