"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal as TerminalIcon, X } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useLanguage, type Language } from "@/lib/i18n";

type FileType = "file" | "directory" | "link";

interface FileSystemNode {
  name: string;
  type: FileType;
  content?: string;
  children?: Record<string, FileSystemNode>;
  target?: string;
}

interface CommandHistoryEntry {
  id: string;
  type: "input" | "output" | "error" | "system";
  content: React.ReactNode;
}

type TerminalTheme = "graphite" | "matrix" | "paper";

const buildFileSystem = (lang: Language): Record<string, FileSystemNode> => ({
  "~": {
    name: "~",
    type: "directory",
    children: {
      "about.txt": {
        name: "about.txt",
        type: "file",
        content:
          lang === "fr"
            ? "Noam Leclapart-Jublot\nDéveloppeur Backend, IA générative & Mobile\nEFREI Paris (Cycle ingénieur Big Data & ML) | Alternance @ Thales LAS France (2 ans)\nCo-fondateur & Président @ 3GEEKS (SAS)\nDiplômé ECE Paris (Bachelor Data & IA), 7+ ans à l'étranger, EN C1"
            : "Noam Leclapart-Jublot\nBackend, Generative AI & Mobile Developer\nEFREI Paris (Big Data & ML Engineering) | Apprentice @ Thales LAS France (2 yrs)\nCo-founder & President @ 3GEEKS (SAS)\nECE Paris Graduate (B.Sc. Data & AI), 7+ yrs abroad, EN C1",
      },
      "3geeks.md": {
        name: "3geeks.md",
        type: "file",
        content:
          lang === "fr"
            ? "# 3GEEKS (SAS)\nRôle : Co-fondateur & Président (depuis juin 2026)\nActivité : Agence de développement web et mobile\nInfra : Ubuntu, Coolify, Forgejo, Cloudflare\nSite : https://3geeks.fr/\nRéalisations : https://3geeks.fr/realisations"
            : "# 3GEEKS (SAS)\nRole: Co-founder & President (since June 2026)\nFocus: Web and mobile development agency\nInfra: Ubuntu, Coolify, Forgejo, Cloudflare\nWebsite: https://3geeks.fr/\nShowcase: https://3geeks.fr/realisations",
      },
      projects: {
        name: "projects",
        type: "directory",
        children: {
          "express_divorce.md": {
            name: "express_divorce.md",
            type: "file",
            content:
              "Express Divorce USA (3GEEKS)\nStack: React, TypeScript, Tailwind CSS, Python, FastAPI\nReach: 50 US States, Court Approved, several hundred families\nURL: https://www.expressdivorceusa.co/",
          },
          "souvenia.md": {
            name: "souvenia.md",
            type: "file",
            content:
              "Souvenia (3GEEKS)\nStack: Expo, React Native, TypeScript (iPad, iOS, Android)\nStatus: App Store live, Play Store in progress, beta with 4 families\nURL: https://apps.apple.com/fr/app/souvenia/id6826837517",
          },
          "two.md": {
            name: "two.md",
            type: "file",
            content:
              "Two (Personal Project)\nStack: Expo, React Native, TypeScript (iOS)\nStatus: App Store, rated 5.0/5\nURL: https://apps.apple.com/fr/app/two/id6758867716",
          },
          "sonorstudio.md": {
            name: "sonorstudio.md",
            type: "file",
            content:
              "SonorStudio\nBrowser DAW (Channel Rack, Piano Roll, Playlist, Mixer, .flp import)\nURL: https://sonorstudio.vercel.app/",
          },
          "cabinet_dermato.md": {
            name: "cabinet_dermato.md",
            type: "file",
            content:
              "Cabinet Dr. Amel Jellouli Elloumi (Tunis)\nBilingual Dermatology Website (3GEEKS)\nURL: https://www.amel-jellouli-elloumi.com/",
          },
          "traveloo.md": {
            name: "traveloo.md",
            type: "file",
            content:
              "Traveloo AI (ECE Paris)\nStack: React, Python, Booking, Skyscanner, OpenWeather, Gemini\nURL: https://client-traveloo.vercel.app/",
          },
        },
      },
      skills: {
        name: "skills",
        type: "directory",
        children: {
          "genai.txt": {
            name: "genai.txt",
            type: "file",
            content: "LLM, LangChain, LangGraph, ReAct Agents, RAG (Qdrant, BM25, Docling), MCP, Ollama",
          },
          "backend_mobile.txt": {
            name: "backend_mobile.txt",
            type: "file",
            content: "Python, FastAPI, Java, C, PostgreSQL, Supabase, Expo, React Native, React, Next.js, TypeScript",
          },
          "infra_cloud.txt": {
            name: "infra_cloud.txt",
            type: "file",
            content: "Docker, Kubernetes (k8s), Coolify, Forgejo, Cloudflare, Ubuntu, AWS (EC2, S3, IAM), CI/CD",
          },
        },
      },
      "contact.md": {
        name: "contact.md",
        type: "file",
        content:
          "Email: ljnoam@gmail.com\nLinkedIn: https://www.linkedin.com/in/noam-leclapart-jublot/\nGitHub: https://github.com/ljnoam\nStudio: https://3geeks.fr/",
      },
      "cv.pdf": { name: "cv.pdf", type: "link", target: "/cv.pdf" },
      ".secrets": {
        name: ".secrets",
        type: "directory",
        children: {
          "easter_egg.txt": {
            name: "easter_egg.txt",
            type: "file",
            content:
              lang === "fr"
                ? "Tu as trouvé le terminal caché NoamOS v2.0.\nRaccourcis : Cmd/Ctrl+K, touche `, ou le code Konami.\nCommandes utiles : neofetch, 3geeks, ls -a, cat projects/two.md."
                : "You found the hidden NoamOS v2.0 shell.\nShortcuts: Cmd/Ctrl+K, backtick `, or Konami code.\nUseful commands: neofetch, 3geeks, ls -a, cat projects/two.md.",
          },
        },
      },
    },
  },
});

const resolvePath = (currentPath: string[], pathStr: string): string[] => {
  if (pathStr === "/" || pathStr === "~") return [];
  const normalized = pathStr.startsWith("~/") ? pathStr.slice(2) : pathStr;
  const parts = normalized.split("/");
  const next = pathStr.startsWith("/") || pathStr.startsWith("~/") ? [] : [...currentPath];

  for (const part of parts) {
    if (!part || part === ".") continue;
    if (part === "..") {
      if (next.length > 0) next.pop();
    } else {
      next.push(part);
    }
  }
  return next;
};

const getNode = (root: FileSystemNode, path: string[]): FileSystemNode | null => {
  let current: FileSystemNode = root;
  for (const part of path) {
    if (current.type !== "directory" || !current.children || !current.children[part]) {
      return null;
    }
    current = current.children[part];
  }
  return current;
};

interface EasterEggTerminalProps {
  open: boolean;
  onClose: () => void;
  konamiTriggered?: boolean;
}

const COMMAND_LIST = [
  "help",
  "ls",
  "cd",
  "cat",
  "open",
  "whoami",
  "3geeks",
  "neofetch",
  "fetch",
  "lang",
  "theme",
  "matrix",
  "sudo",
  "clear",
  "exit",
];

export function EasterEggTerminal({
  open,
  onClose,
  konamiTriggered = false,
}: EasterEggTerminalProps) {
  const { lang, setLang } = useLanguage();
  const fs = useMemo(() => buildFileSystem(lang), [lang]);

  const [history, setHistory] = useState<CommandHistoryEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdCursor, setCmdCursor] = useState<number>(-1);
  const [input, setInput] = useState("");
  const [currentPath, setCurrentPath] = useState<string[]>([]);
  const [theme, setTheme] = useState<TerminalTheme>("graphite");

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (konamiTriggered) {
      setTheme("matrix");
      setHistory((prev) => [
        ...prev,
        {
          id: `konami-${Date.now()}`,
          type: "system",
          content: "KONAMI CODE: Matrix theme enabled. Try `cat .secrets/easter_egg.txt`",
        },
      ]);
    }
  }, [konamiTriggered]);

  useEffect(() => {
    if (open && history.length === 0) {
      setHistory([
        {
          id: "boot-1",
          type: "system",
          content: `Last login: ${format(new Date(), "EEE MMM dd HH:mm:ss")} on ttys001`,
        },
        {
          id: "boot-2",
          type: "system",
          content:
            lang === "fr"
              ? "NoamOS v2.0. Tape 'help' pour les commandes, ou 'neofetch' / '3geeks'."
              : "NoamOS v2.0. Type 'help' for commands, or 'neofetch' / '3geeks'.",
        },
      ]);
    }
  }, [open, history.length, lang]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  const pathLabel = currentPath.length === 0 ? "~" : `~/${currentPath.join("/")}`;

  const renderPrompt = useCallback(
    (label: string) => (
      <span className="mr-2 select-none">
        <span className="text-[#F05D3B] font-semibold">noam@mac</span>
        <span className="text-zinc-500">:</span>
        <span className="text-sky-400 font-semibold">{label}</span>
        <span className="text-zinc-400"> %</span>
      </span>
    ),
    []
  );

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      setHistory((prev) => [
        ...prev,
        { id: `${Date.now()}-empty`, type: "input", content: renderPrompt(pathLabel) },
      ]);
      return;
    }

    setCmdHistory((prev) => [trimmed, ...prev]);
    setCmdCursor(-1);

    setHistory((prev) => [
      ...prev,
      {
        id: `${Date.now()}-in`,
        type: "input",
        content: (
          <>
            {renderPrompt(pathLabel)}
            <span>{trimmed}</span>
          </>
        ),
      },
    ]);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();

    let output: React.ReactNode = null;
    let type: CommandHistoryEntry["type"] = "output";

    switch (cmd) {
      case "help":
        output = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs py-1">
            <div><span className="text-sky-400">ls [-a]</span> : list directory</div>
            <div><span className="text-sky-400">cd [dir]</span> : change directory</div>
            <div><span className="text-sky-400">cat [file]</span> : read file</div>
            <div><span className="text-sky-400">open [section|cv]</span> : jump to section</div>
            <div><span className="text-sky-400">neofetch</span> : system summary</div>
            <div><span className="text-sky-400">3geeks</span> : company details</div>
            <div><span className="text-sky-400">lang [fr|en]</span> : switch language</div>
            <div><span className="text-sky-400">theme [name]</span> : graphite, matrix, paper</div>
            <div><span className="text-sky-400">clear / exit</span> : clear or close</div>
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        return;

      case "exit":
      case "quit":
        onClose();
        return;

      case "ls": {
        const showHidden = args.includes("-a") || args.includes("-la");
        const node = getNode(fs["~"], currentPath);
        if (node && node.type === "directory" && node.children) {
          const entries = Object.entries(node.children).filter(
            ([key]) => showHidden || !key.startsWith(".")
          );
          output = (
            <div className="flex flex-wrap gap-4">
              {entries.map(([key, child]) => (
                <span
                  key={key}
                  className={cn(
                    child.type === "directory"
                      ? "text-sky-400 font-semibold"
                      : child.type === "link"
                      ? "text-amber-400"
                      : "text-emerald-400"
                  )}
                >
                  {key}
                  {child.type === "directory" ? "/" : ""}
                </span>
              ))}
            </div>
          );
        } else {
          output = "ls: cannot access directory";
          type = "error";
        }
        break;
      }

      case "cd": {
        const target = args[0];
        if (!target || target === "~") {
          setCurrentPath([]);
        } else {
          const nextPath = resolvePath(currentPath, target);
          const node = getNode(fs["~"], nextPath);
          if (node && node.type === "directory") {
            setCurrentPath(nextPath);
          } else {
            output = `cd: no such directory: ${target}`;
            type = "error";
          }
        }
        break;
      }

      case "cat": {
        const fileArg = args[0];
        if (!fileArg) {
          output = "usage: cat <file>";
          type = "error";
        } else {
          const filePath = resolvePath(currentPath, fileArg);
          const fileNode = getNode(fs["~"], filePath);
          if (fileNode?.type === "file" && fileNode.content) {
            output = <div className="whitespace-pre-wrap leading-relaxed">{fileNode.content}</div>;
          } else if (fileNode?.type === "link" && fileNode.target) {
            window.open(fileNode.target, "_blank", "noopener,noreferrer");
            output = `Opening ${fileNode.target}...`;
          } else if (fileNode?.type === "directory") {
            output = `cat: ${fileArg}: Is a directory`;
            type = "error";
          } else {
            output = `cat: ${fileArg}: No such file or directory`;
            type = "error";
          }
        }
        break;
      }

      case "whoami":
        output = "noam : Noam Leclapart-Jublot (EFREI Paris, Thales, Co-founder 3GEEKS)";
        break;

      case "3geeks":
        output = (
          <div className="space-y-1 text-xs leading-relaxed">
            <div className="text-[#F05D3B] font-semibold">3GEEKS SAS : Agence Web & Mobile</div>
            <div>Role: Co-founder & President (since June 2026)</div>
            <div>Infra: Ubuntu, Coolify, Forgejo, Cloudflare</div>
            <div>
              Links:{" "}
              <a
                href="https://3geeks.fr/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-sky-400"
              >
                https://3geeks.fr/
              </a>{" "}
              /{" "}
              <a
                href="https://3geeks.fr/realisations"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-sky-400"
              >
                realisations
              </a>
            </div>
          </div>
        );
        break;

      case "open": {
        const target = args[0]?.toLowerCase();
        const sections = ["hero", "projects", "studio", "timeline", "skills", "contact"];
        if (target === "cv" || target === "cv.pdf") {
          window.open("/cv.pdf", "_blank", "noopener,noreferrer");
          output = "Opening /cv.pdf...";
        } else if (target === "3geeks") {
          window.open("https://3geeks.fr/", "_blank", "noopener,noreferrer");
          output = "Opening https://3geeks.fr/...";
        } else if (target && sections.includes(target)) {
          document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
          output = `Scrolling to #${target}...`;
        } else {
          output = `Usage: open [${sections.join(" | ")} | cv | 3geeks]`;
          type = "error";
        }
        break;
      }

      case "lang": {
        const nextLang = args[0]?.toLowerCase();
        if (nextLang === "fr" || nextLang === "en") {
          setLang(nextLang);
          output = `Language switched to ${nextLang.toUpperCase()}`;
        } else {
          output = "Usage: lang [fr | en]";
          type = "error";
        }
        break;
      }

      case "theme": {
        const nextTheme = args[0]?.toLowerCase() as TerminalTheme | undefined;
        if (nextTheme && ["graphite", "matrix", "paper"].includes(nextTheme)) {
          setTheme(nextTheme);
          output = `Terminal theme set to ${nextTheme}`;
        } else {
          output = "Available themes: graphite, matrix, paper";
          type = "error";
        }
        break;
      }

      case "matrix":
        setTheme((prev) => (prev === "matrix" ? "graphite" : "matrix"));
        output = "Matrix palette toggled.";
        break;

      case "sudo":
        output =
          args.join(" ") === "hire noam"
            ? "Permission granted. Reach out at ljnoam@gmail.com or 3geeks.fr."
            : "noam is not in the sudoers file. Email ljnoam@gmail.com instead.";
        break;

      case "neofetch":
      case "fetch":
        output = (
          <div className="flex flex-col sm:flex-row gap-5 py-1 text-xs">
            <pre className="text-[#F05D3B] font-bold leading-tight select-none">
{`   _  __   __
  / |/ /  / /
 /    /  / /__
/_/|_/  /____/`}
            </pre>
            <div className="space-y-0.5">
              <div><span className="text-[#F05D3B] font-semibold">noam</span>@<span className="text-[#F05D3B] font-semibold">portfolio</span></div>
              <div className="text-zinc-500">------------------------</div>
              <div><span className="text-amber-400">OS</span>: NoamOS v2.0</div>
              <div><span className="text-amber-400">School</span>: EFREI Paris (Big Data & ML)</div>
              <div><span className="text-amber-400">Work</span>: Thales LAS France (2 yrs)</div>
              <div><span className="text-amber-400">Company</span>: 3GEEKS SAS (Co-founder)</div>
              <div><span className="text-amber-400">Host</span>: GitHub Pages (Static Next.js)</div>
              <div><span className="text-amber-400">Lang</span>: {lang.toUpperCase()} / EN C1 / DE B1</div>
            </div>
          </div>
        );
        break;

      default:
        output = `zsh: command not found: ${cmd}. Try 'help'.`;
        type = "error";
    }

    if (output) {
      setHistory((prev) => [...prev, { id: `${Date.now()}-out`, type, content: output }]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length > 0 && cmdCursor < cmdHistory.length - 1) {
        const nextIdx = cmdCursor + 1;
        setCmdCursor(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cmdCursor > 0) {
        const nextIdx = cmdCursor - 1;
        setCmdCursor(nextIdx);
        setInput(cmdHistory[nextIdx]);
      } else {
        setCmdCursor(-1);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const parts = input.split(" ");
      if (parts.length === 1) {
        const match = COMMAND_LIST.find((c) => c.startsWith(parts[0].toLowerCase()));
        if (match) setInput(match + " ");
      } else if (parts.length === 2) {
        const node = getNode(fs["~"], currentPath);
        if (node?.children) {
          const match = Object.keys(node.children).find((name) =>
            name.startsWith(parts[1])
          );
          if (match) setInput(`${parts[0]} ${match}`);
        }
      }
    }
  };

  const themeSurface = {
    graphite: "bg-[#121316] text-[#F4F2ED] border-zinc-700",
    matrix: "bg-black text-emerald-400 border-emerald-500/40",
    paper: "bg-[#F7F5F0] text-[#121316] border-[#D5D2CA]",
  }[theme];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="NoamOS Terminal Easter Egg"
            className={cn(
              "relative z-10 flex flex-col overflow-hidden rounded-xl border shadow-2xl font-mono w-full max-w-3xl h-[500px]",
              themeSurface
            )}
            onClick={() => inputRef.current?.focus()}
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-current/15 select-none">
              <div className="flex items-center gap-2 text-xs">
                <TerminalIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>noam@mac : zsh : {pathLabel}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={lang === "fr" ? "Fermer le terminal" : "Close terminal"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-current/10 transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-2 text-xs sm:text-sm terminal-output"
            >
              {history.map((entry) => (
                <div
                  key={entry.id}
                  className={cn(
                    "break-words",
                    entry.type === "error" && "text-rose-400",
                    entry.type === "system" && "opacity-75"
                  )}
                >
                  {entry.content}
                </div>
              ))}

              <div className="flex items-center pt-1">
                {renderPrompt(pathLabel)}
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label="Terminal command input"
                  className="flex-1 bg-transparent outline-none text-inherit"
                />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
