import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../../../data/Projects';
import ProjectCard from '../../../components/ui/ProjectCard';
import SectionHeading from '../../../components/ui/SectionHeading';

const SelectedWork: React.FC = () => (
	<section id="selected-work" className="section-shell py-24 sm:py-32">
		<div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
			<SectionHeading eyebrow="SELECTED WORK" title="A selection of things I've built." description="A mix of product development, client work and engineering experiments." />
			<Link to="/projects" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-blue-300">View all projects <ArrowUpRight size={16} /></Link>
		</div>
		<div className="grid gap-x-7 gap-y-12 md:grid-cols-2">
			{featuredProjects.slice(0, 4).map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
		</div>
	</section>
);

export default SelectedWork;