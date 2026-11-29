"use client";

import ProjectShowcase, { type Project } from "../../components/ProjectShowcase";
import projectsData from "../assets/projects.json";
import funProjectsData from "../assets/funProjects.json";

type Raw = Omit<Project, "category">;

const toList = (d: unknown): Raw[] => (Array.isArray(d) ? (d as Raw[]) : [d as Raw]);

const projects: Project[] = [
  ...toList(projectsData).map((p) => ({ ...p, category: "work" as const })),
  ...toList(funProjectsData).map((p) => ({ ...p, category: "fun" as const })),
];

export default function Work() {
  return <ProjectShowcase id="work" title="Projects" projects={projects} />;
}