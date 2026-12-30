import { FaJava, FaAws, FaGitAlt, FaGithub, FaHtml5, FaCss3Alt, FaBootstrap } from "react-icons/fa";
import {
  SiSpringboot,
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiPostman,
  SiVite,
} from "react-icons/si";

const ICON_MAP = {
  java: { Icon: FaJava, color: "#F89820" },
  springboot: { Icon: SiSpringboot, color: "#6DB33F" },
  react: { Icon: SiReact, color: "#61DAFB" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  html5: { Icon: FaHtml5, color: "#E34F26" },
  css3: { Icon: FaCss3Alt, color: "#1572B6" },
  tailwindcss: { Icon: SiTailwindcss, color: "#06B6D4" },
  bootstrap: { Icon: FaBootstrap, color: "#7952B3" },
  vite: { Icon: SiVite, color: "#646CFF" },
  mysql: { Icon: SiMysql, color: "#4479A1" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  postman: { Icon: SiPostman, color: "#FF6C37" },
  git: { Icon: FaGitAlt, color: "#F05032" },
  github: { Icon: FaGithub, color: "#FFFFFF" },
  aws: { Icon: FaAws, color: "#FF9900" },
};

export default function TechBrandIcon({ iconKey, className = "h-5 w-5" }) {
  const entry = ICON_MAP[iconKey];
  if (!entry) return null;
  const { Icon, color } = entry;
  return <Icon style={{ color }} className={className} aria-hidden="true" />;
}