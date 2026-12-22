import { projects } from '../../data/Projects';
import ProjectCard from '../../components/ui/ProjectCard';
import SectionHeading from '../../components/ui/SectionHeading';

const Work: React.FC = () => (
	<div className="section-shell pb-24 pt-40 sm:pb-32">
		<SectionHeading eyebrow="THE PROJECTS" title="Projects, experiments and shipped work." description="A collection of products and websites I've contributed to, built or developed as part of my engineering journey." />
		<div className="mt-14 grid gap-x-7 gap-y-12 md:grid-cols-2">
			{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
		</div>
	</div>
);

export default Work;