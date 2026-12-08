"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss,
  SiReact,
  SiTanstack,
  SiNextdotjs,
  SiFigma,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiSupabase,
  SiPandas,
  SiNumpy,
  SiCloudflare,
  SiMongodb,
  SiDocker,
  SiGithubactions,
  SiVercel,
  SiRender,
  SiSanity,
  SiVitest,
  SiGit,
  SiJira,
  SiGooglecolab,
  SiOpencode,
} from "react-icons/si";
import {
  BookOpenCheck,
  Bot,
  ChartColumn,
  Database,
  KeyRound,
  PenTool,
  Search,
  ServerCog,
  Sparkles,
  TrendingUp,
  Webhook,
} from "lucide-react";
import javaIcon from "../../assets/skills/java.svg?raw";
import matplotlibIcon from "../../assets/skills/matplotlib.svg?raw";
import seabornIcon from "../../assets/skills/seaborn.svg?raw";
import playwrightIcon from "../../assets/skills/playwright.svg?raw";
import openaiIcon from "../../assets/skills/openai.svg?raw";

type SkillIcon =
  | { kind: "brand"; Icon: IconType }
  | { kind: "lucide"; Icon: LucideIcon }
  | { kind: "svg"; src: string };

function toMonochrome(svg: string) {
  return svg
    .replace(/fill="(?!none")[^"]*"/g, 'fill="currentColor"')
    .replace(/stroke="(?!none")[^"]*"/g, 'stroke="currentColor"')
    .replace(/<svg /, '<svg fill="currentColor" ');
}

interface Skill {
  name: string;
  color: string;
  icon: SkillIcon;
}

interface SkillCategory {
  label: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    label: "Languages",
    skills: [
      { name: "TypeScript", color: "#3178C6", icon: { kind: "brand", Icon: SiTypescript } },
      { name: "JavaScript", color: "#F7DF1E", icon: { kind: "brand", Icon: SiJavascript } },
      { name: "Python", color: "#4B8BBE", icon: { kind: "brand", Icon: SiPython } },
      { name: "Java", color: "#F89820", icon: { kind: "svg", src: javaIcon } },
      { name: "SQL", color: "#38BDF8", icon: { kind: "lucide", Icon: Database } },
      { name: "HTML5", color: "#E34F26", icon: { kind: "brand", Icon: SiHtml5 } },
      { name: "CSS", color: "#2965F1", icon: { kind: "brand", Icon: SiCss } },
    ],
  },
  {
    label: "Frontend",
    skills: [
      { name: "React", color: "#61DAFB", icon: { kind: "brand", Icon: SiReact } },
      { name: "TanStack Start", color: "#ECE8D1", icon: { kind: "brand", Icon: SiTanstack } },
      { name: "Next.js", color: "#E5E7EB", icon: { kind: "brand", Icon: SiNextdotjs } },
      { name: "UI/UX Design", color: "#F472B6", icon: { kind: "lucide", Icon: PenTool } },
      { name: "Figma", color: "#F24E1E", icon: { kind: "brand", Icon: SiFigma } },
      { name: "Tailwind CSS", color: "#06B6D4", icon: { kind: "brand", Icon: SiTailwindcss } },
    ],
  },
  {
    label: "Backend & APIs",
    skills: [
      { name: "Node.js", color: "#5FA04E", icon: { kind: "brand", Icon: SiNodedotjs } },
      { name: "Express", color: "#E5E7EB", icon: { kind: "brand", Icon: SiExpress } },
      { name: "FastAPI", color: "#14B8A6", icon: { kind: "brand", Icon: SiFastapi } },
      { name: "RESTful APIs", color: "#22D3EE", icon: { kind: "lucide", Icon: Webhook } },
      { name: "Supabase", color: "#3FCF8E", icon: { kind: "brand", Icon: SiSupabase } },
      {
        name: "Auth (Clerk, Firebase, Supabase)",
        color: "#F59E0B",
        icon: { kind: "lucide", Icon: KeyRound },
      },
    ],
  },
  {
    label: "AI, ML & Automation",
    skills: [
      { name: "LLM Calling", color: "#A78BFA", icon: { kind: "lucide", Icon: Sparkles } },
      { name: "RAG", color: "#34D399", icon: { kind: "lucide", Icon: BookOpenCheck } },
      { name: "AI Agents", color: "#FB7185", icon: { kind: "lucide", Icon: Bot } },
      { name: "MCP Servers", color: "#60A5FA", icon: { kind: "lucide", Icon: ServerCog } },
      { name: "LightGBM", color: "#84CC16", icon: { kind: "lucide", Icon: ChartColumn } },
      { name: "pandas", color: "#8B7CF6", icon: { kind: "brand", Icon: SiPandas } },
      { name: "NumPy", color: "#4DABCF", icon: { kind: "brand", Icon: SiNumpy } },
      { name: "Matplotlib", color: "#4FA3D1", icon: { kind: "svg", src: matplotlibIcon } },
      { name: "Seaborn", color: "#5DA9E9", icon: { kind: "svg", src: seabornIcon } },
    ],
  },
  {
    label: "Databases & Cloud",
    skills: [
      { name: "Supabase", color: "#3FCF8E", icon: { kind: "brand", Icon: SiSupabase } },
      {
        name: "Cloudflare D1 SQL",
        color: "#F38020",
        icon: { kind: "brand", Icon: SiCloudflare },
      },
      { name: "MongoDB", color: "#47A248", icon: { kind: "brand", Icon: SiMongodb } },
      { name: "Docker", color: "#6172FF", icon: { kind: "brand", Icon: SiDocker } },
      {
        name: "GitHub Actions",
        color: "#2088FF",
        icon: { kind: "brand", Icon: SiGithubactions },
      },
      { name: "Vercel", color: "#E5E7EB", icon: { kind: "brand", Icon: SiVercel } },
      { name: "Render", color: "#46E3B7", icon: { kind: "brand", Icon: SiRender } },
      { name: "Sanity Studio", color: "#F03E2F", icon: { kind: "brand", Icon: SiSanity } },
    ],
  },
  {
    label: "Testing & Tools",
    skills: [
      { name: "Vitest", color: "#00E676", icon: { kind: "brand", Icon: SiVitest } },
      { name: "Playwright", color: "#2EAD33", icon: { kind: "svg", src: playwrightIcon } },
      { name: "Git", color: "#F03C2E", icon: { kind: "brand", Icon: SiGit } },
      { name: "Jira", color: "#2684FF", icon: { kind: "brand", Icon: SiJira } },
      { name: "Google Colab", color: "#F9AB00", icon: { kind: "brand", Icon: SiGooglecolab } },
      { name: "Codex", color: "#E5E7EB", icon: { kind: "svg", src: openaiIcon } },
      { name: "OpenCode", color: "#E5E7EB", icon: { kind: "brand", Icon: SiOpencode } },
      { name: "Moz", color: "#00A6C0", icon: { kind: "lucide", Icon: Search } },
      { name: "Google Trends", color: "#4285F4", icon: { kind: "lucide", Icon: TrendingUp } },
    ],
  },
];

function SkillGlyph({ icon, color }: { icon: SkillIcon; color: string }) {
  if (icon.kind === "svg") {
    return (
      <span
        aria-hidden
        className="block h-[18px] w-[18px] shrink-0 [&>svg]:h-full [&>svg]:w-full"
        style={{ color }}
        dangerouslySetInnerHTML={{ __html: toMonochrome(icon.src) }}
      />
    );
  }

  const { Icon } = icon;
  return <Icon aria-hidden className="h-[18px] w-[18px] shrink-0" style={{ color }} />;
}

function CategoryRow({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
      className="grid gap-6 border-b border-white/[0.06] py-10 first:border-t lg:grid-cols-[260px_1fr] lg:gap-12 lg:py-12"
    >
      <div className="self-start lg:sticky lg:top-28">
        <div className="flex items-baseline gap-3">
          <span className="text-[0.6rem] font-medium tracking-[0.25em] text-white/30">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-lg font-light tracking-[-0.01em] text-white/85">
            {category.label}
          </h3>
        </div>
        <p className="mt-1.5 text-xs tracking-wide text-white/35">
          {category.skills.length} {category.skills.length === 1 ? "tool" : "tools"}
        </p>
      </div>

      <ul className="flex flex-wrap gap-2.5">
        {category.skills.map((skill) => (
          <li key={skill.name}>
            <span
              className="skill-chip inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[0.82rem] tracking-wide text-white/80"
              style={{ "--skill": skill.color } as React.CSSProperties}
            >
              <SkillGlyph icon={skill.icon} color={skill.color} />
              <span className="whitespace-nowrap">{skill.name}</span>
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative bg-[#0a0a0a] px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          className="text-[0.7rem] uppercase tracking-[0.25em] text-white/50"
        >
          Skills &amp; Technologies
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
          className="mt-3 max-w-xl text-[clamp(2rem,4vw,3rem)] font-light leading-[1.1] tracking-[-0.02em] text-white"
        >
          The tools behind
          <br />
          <span className="text-white/75">the work</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
          className="mt-4 max-w-lg text-base leading-relaxed text-white/60"
        >
          A practical stack spanning interfaces, APIs, AI automation, data, and
          cloud infrastructure.
        </motion.p>

        <div className="mt-14">
          {skillCategories.map((category, i) => (
            <CategoryRow key={category.label} category={category} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

