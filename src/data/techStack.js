import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiCplusplus,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
  SiFirebase,
  SiSocketdotio,
} from 'react-icons/si'
import { FaCode } from 'react-icons/fa6'

/**
 * Central tech icon + brand color registry.
 * Consumed by Skills, Projects, and Certifications so icon usage stays consistent.
 */
export const techStack = {
  html5: { label: 'HTML5', icon: SiHtml5, color: '#e34f26' },
  css3: { label: 'CSS3', icon: SiCss, color: '#1572b6' },
  javascript: { label: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
  typescript: { label: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
  react: { label: 'React', icon: SiReact, color: '#61dafb' },
  tailwind: { label: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
  node: { label: 'Node.js', icon: SiNodedotjs, color: '#3c873a' },
  express: { label: 'Express.js', icon: SiExpress, color: '#a8a8ad' },
  python: { label: 'Python', icon: SiPython, color: '#3776ab' },
  cpp: { label: 'C++', icon: SiCplusplus, color: '#00599c' },
  mongodb: { label: 'MongoDB', icon: SiMongodb, color: '#47a248' },
  postgresql: { label: 'PostgreSQL', icon: SiPostgresql, color: '#4169e1' },
  mysql: { label: 'MySQL', icon: SiMysql, color: '#4479a1' },
  git: { label: 'Git', icon: SiGit, color: '#f05032' },
  github: { label: 'GitHub', icon: SiGithub, color: '#e6e6e6' },
  vscode: { label: 'VS Code', icon: FaCode, color: '#007acc' },
  postman: { label: 'Postman', icon: SiPostman, color: '#ff6c37' },
  firebase: { label: 'Firebase', icon: SiFirebase, color: '#ffca28' },
  socketio: { label: 'Socket.io', icon: SiSocketdotio, color: '#e6e6e6' },
}

export function getTech(key) {
  return techStack[key] ?? { label: key, icon: FaCode, color: '#a8a8ad' }
}
