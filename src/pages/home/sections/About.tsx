import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../../../data/PersonalInfo';

const About: React.FC = () => (
	<section className="section-shell py-24 sm:py-32">
		<div className="grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
			<div className="relative mx-auto w-full max-w-[420px]">
				<div className="absolute -inset-4 rounded-[2rem] border border-blue-400/10" />
				<div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(ellipse_at_70%_20%,rgba(37,99,235,.25),transparent_55%),#151b26]">
					{personalInfo.portraitUrl ? (
						<img src={personalInfo.portraitUrl} alt="Prosper Ekube" loading="lazy" className="h-full w-full object-cover" />
					) : (
						<div className="flex h-full flex-col items-center justify-center gap-3 text-center">
							<div className="flex h-24 w-24 items-center justify-center rounded-full border border-blue-400/20 bg-blue-400/10 font-display text-3xl font-semibold text-blue-300">PE</div>
							<p className="text-xs uppercase tracking-[.18em] text-slate-500">Portrait image placeholder</p>
							<p className="max-w-[220px] text-xs leading-5 text-slate-600">Add your Cloudinary portrait URL in PersonalInfo.ts</p>
						</div>
					)}
					<div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
				</div>
			</div>
			<div>
				<p className="eyebrow mb-4">A LITTLE ABOUT ME</p>
				<h2 className="font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">Good software starts with understanding the details.</h2>
				<p className="mt-7 text-base leading-8 text-slate-400">{personalInfo.about}</p>
				<p className="mt-5 text-base leading-8 text-slate-400">I enjoy working through the details of a product, from the first interface decisions to the data and application logic behind them. My goal is to build software that is clear to use and solid underneath.</p>
				<Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-blue-300">More about me <ArrowUpRight size={16} /></Link>
			</div>
		</div>
	</section>
);

export default About;