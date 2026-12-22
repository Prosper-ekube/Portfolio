import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../../../data/PersonalInfo';

const Hero: React.FC = () => (
	<section className="relative flex min-h-[780px] items-center overflow-hidden pb-24 pt-36 sm:min-h-[850px]">
		<div className="pointer-events-none absolute -right-40 top-20 h-[620px] w-[620px] rounded-full blue-glow opacity-80" />
		<div className="pointer-events-none absolute left-[-20%] top-[45%] h-80 w-80 rounded-full bg-blue-600/[0.06] blur-[100px]" />
		<div className="section-shell relative z-10">
			<motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
				<div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 backdrop-blur-xl">
					<span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.7)]" />
					<span className="text-[11px] font-semibold uppercase tracking-[.16em] text-slate-300">{personalInfo.availability}</span>
				</div>
				<p className="eyebrow mb-5">SOFTWARE ENGINEER · NIGERIA</p>
				<h1 className="max-w-5xl font-display text-5xl font-semibold leading-[1.04] tracking-[-.065em] text-white sm:text-6xl md:text-7xl lg:text-[88px]">
					I build digital experiences that work as <span className="text-blue-400">beautifully</span> as they look.
				</h1>
				<p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
					I'm {personalInfo.name}, a frontend-focused Software Engineer building intuitive interfaces and reliable web applications, with the backend skills to bring complete products to life.
				</p>
				<div className="mt-10 flex flex-wrap items-center gap-3">
					<Link to="/projects" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-glow">
						Explore my work
					</Link>
					<a href={personalInfo.resumePath} download className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/[0.07]">
						<Download size={16} /> Download CV
					</a>
				</div>
			</motion.div>

			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8, duration: .8 }}
				className="mt-24 flex flex-col justify-between gap-6 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
				<p className="max-w-xs text-xs leading-6 text-slate-500">Focused on the details that make software useful, intuitive and dependable.</p>				
			</motion.div>
		</div>
	</section>
);

export default Hero;