import Container from './Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-slate-200/70 bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="projects-title"
          eyebrow="Projects"
          title="Layihələrim"
          intro="Son vaxtlar üzərində işlədiyim seçilmiş işlər."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.title}>
              <ProjectCard {...p} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
