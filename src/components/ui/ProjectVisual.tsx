import {
  BookOpen,
  Box,
  Cpu,
  Droplets,
  FileText,
  Flame,
  FlaskConical,
  Layers3,
  PanelsTopLeft,
  type LucideIcon,
} from "lucide-react";
import type { Project } from "../../data/projects";

const projectVisuals: Record<Project["visual"], LucideIcon> = {
  water: Droplets,
  lpg: Flame,
  materials: Layers3,
  cad: Box,
  robotics: Cpu,
  portfolio: PanelsTopLeft,
  companion: BookOpen,
  research: FlaskConical,
  documents: FileText,
};

export function ProjectVisual({ visual }: { visual: Project["visual"] }) {
  const Icon = projectVisuals[visual];
  return (
    <figure className="project-illustration">
      <span className="project-illustration__icon" aria-hidden="true">
        <Icon size={48} strokeWidth={1.5} />
      </span>
      <figcaption className="project-illustration__note">
        Illustrative placeholder; not project evidence
      </figcaption>
    </figure>
  );
}
