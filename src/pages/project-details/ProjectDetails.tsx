import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../../data/Projects';

const ProjectDetails: React.FC = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <div className="section-shell min-h-[70vh] pb-20 pt-48"><h1 className="font-display text-4xl text-white">Project not found.</h1><Link to="/projects" className="mt-6 inline-flex items-center gap-2 text-blue-300"><ArrowLeft size={16} /> Back to projects</Link></div>;
  }

  return (
    <article className="section-shell pb-24 pt-40 sm:pb-32">
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"><ArrowLeft size={16} /> All projects</Link>
      <div className="mt-12 max-w-4xl">
        <p className="eyebrow">{project.category}</p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-white sm:text-7xl">{project.name}</h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">{project.description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400">{project.status}</span>
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white">Visit project <ExternalLink size={13} /></a>}
          {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-white">Source code <Github size={13} /></a>}
        </div>
      </div>
      <div className="mt-14 flex aspect-[16/8] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_70%_30%,rgba(37,99,235,.22),transparent_55%),linear-gradient(135deg,#151c29,#0c1018)]">
        {project.coverImage ? <img src={project.coverImage} alt={`${project.name} preview`} className="h-full w-full object-cover" /> : <div className="text-center"><p className="font-display text-3xl font-semibold text-white">{project.name}</p><p className="mt-2 text-xs text-slate-500">Add project cover image URL in Projects.ts</p></div>}
      </div>
      <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_280px]">
        <div className="space-y-12">
          <section><p className="eyebrow mb-4">OVERVIEW</p><h2 className="font-display text-2xl font-semibold text-white">About the project</h2><p className="mt-4 leading-8 text-slate-400">{project.overview}</p></section>
          <section><p className="eyebrow mb-4">THE CHALLENGE</p><h2 className="font-display text-2xl font-semibold text-white">What needed solving</h2><p className="mt-4 leading-8 text-slate-400">{project.challenge}</p></section>
          <section><p className="eyebrow mb-4">THE APPROACH</p><h2 className="font-display text-2xl font-semibold text-white">How it came together</h2><p className="mt-4 leading-8 text-slate-400">{project.solution}</p></section>
          <section><p className="eyebrow mb-4">MY CONTRIBUTION</p><p className="leading-8 text-slate-400">{project.contribution}</p></section>
        </div>
        <aside className="h-fit rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
          <p className="eyebrow mb-5">TECHNOLOGIES</p>
          <div className="flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300">{item}</span>)}</div>
          <div className="mt-8 border-t border-white/[0.08] pt-5"><p className="text-xs text-slate-500">PROJECT STATUS</p><p className="mt-2 text-sm text-white">{project.status}</p></div>
        </aside>
      </div>
      <Link to="/projects" className="mt-16 inline-flex items-center gap-2 text-sm text-blue-300 hover:text-blue-200">Explore more projects <ArrowUpRight size={16} /></Link>
    </article>
  );
};

export default ProjectDetails;
