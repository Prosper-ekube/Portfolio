import { ArrowUpRight, Layers3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../data/Projects';

type ProjectCardProps = { project: Project; index?: number };

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index = 0 }) => (
  <Link to={`/projects/${project.slug}`} className="group block">
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111722]">
      {project.coverImage ? (
        <img src={project.coverImage} alt={`${project.name} project preview`} loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_70%_30%,rgba(37,99,235,.22),transparent_55%),linear-gradient(135deg,#151c29,#0c1018)]">
          <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border border-blue-400/10" />
          <div className="absolute -right-2 -top-8 h-40 w-40 rounded-full border border-blue-400/10" />
          <div className="relative flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-6 py-5 backdrop-blur-md">
            <Layers3 className="text-blue-400" size={22} />
            <span className="font-display text-xl font-semibold text-white">{project.name}</span>
          </div>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
      <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white backdrop-blur-lg transition-all group-hover:border-blue-400/50 group-hover:bg-accent">
        <ArrowUpRight size={18} />
      </span>
      <span className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-[11px] text-slate-200 backdrop-blur-lg">
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>
    <div className="flex items-start justify-between gap-4 pt-5">
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-[.14em] text-blue-400">{project.category}</p>
        <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-blue-300">{project.name}</h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{project.description}</p>
      </div>
      <span className="mt-1 shrink-0 rounded-full border border-white/10 px-3 py-1 text-[10px] text-slate-400">{project.status}</span>
    </div>
  </Link>
);

export default ProjectCard;
