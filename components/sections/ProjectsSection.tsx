import { Locale } from "@/types";
import { PROJECTS } from "@/constants";
import Container from "@/components/ui/Container";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCard from "@/components/ui/ProjectCard";

interface ProjectsSectionProps {
  locale: Locale;
  t: {
    projects: {
      title: string;
      subtitle: string;
      featured: string;
      view_github: string;
      view_live: string;
      tech_used: string;
    };
  };
}

export default function ProjectsSection({ locale, t }: ProjectsSectionProps) {
  const pr = t.projects;

  return (
    <SectionWrapper id="projects">
      <Container>
        <SectionTitle title={pr.title} subtitle={pr.subtitle} />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              locale={locale}
              t={pr}
              index={i}
            />
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
