import { ArrowUpRight, Code2, Database, Workflow } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../../../components/ui/SectionHeading';
import { expertise } from '../../../data/Skills';

const icons = [Code2, Database, Workflow];

const Expertise: React.FC = () => (
	<section className="border-y border-white/[0.06] bg-[#0D1119] py-24 sm:py-32">
		<div className="section-shell">
			<SectionHeading eyebrow="WHAT I DO" title="Frontend is my focus. Full-stack is my range." description="I care about the complete experience: the interface people use and the engineering that makes it work." />
			<div className="mt-14 grid gap-4 lg:grid-cols-3">
				{expertise.map((item, index) => {
					const Icon = icons[index];
					return (
						<div key={item.title} className={`rounded-2xl border p-7 ${item.featured ? 'border-blue-400/25 bg-blue-500/[0.07] shadow-glow' : 'border-white/[0.07] bg-white/[0.02]'}`}>
							<div className="mb-8 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-300"><Icon size={20} /></div>
							<h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
							<p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-400">{item.description}</p>
							<div className="mt-7 flex flex-wrap gap-2">
								{item.skills.map((skill) => <span key={skill} className="rounded-full border border-white/[0.09] bg-black/10 px-3 py-1.5 text-xs text-slate-300">{skill}</span>)}
							</div>
						</div>
					);
				})}
			</div>
			<Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-blue-200">More about my approach <ArrowUpRight size={16} /></Link>
		</div>
	</section>
);

export default Expertise;