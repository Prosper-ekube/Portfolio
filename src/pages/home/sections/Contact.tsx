import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../../../data/PersonalInfo';

const Contact: React.FC = () => (
	<section className="section-shell pb-24 sm:pb-32">
		<div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#111722] px-7 py-14 sm:px-12 sm:py-20">
			<div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />
			<div className="relative max-w-3xl">
				<p className="eyebrow mb-5">HAVE SOMETHING IN MIND?</p>
				<h2 className="font-display text-4xl font-semibold leading-tight text-white sm:text-6xl">Let's build something meaningful.</h2>
				<p className="mt-6 max-w-xl text-base leading-7 text-slate-400">Have a role, project or idea you'd like to discuss? I'd like to hear about it.</p>
				<div className="mt-9 flex flex-wrap gap-3">
					<a href={`mailto:${personalInfo.email}`} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"><Mail size={16} />Email me</a>
					<Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/[0.06]">Contact details</Link>
				</div>
			</div>
		</div>
	</section>
);

export default Contact;