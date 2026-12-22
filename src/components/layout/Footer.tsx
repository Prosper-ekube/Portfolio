import { Github, Mail, MessageCircle, Phone, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../../data/PersonalInfo';

const Footer: React.FC = () => (
	<footer className="border-t border-white/[0.07]">
		<div className="section-shell flex flex-col gap-8 py-10 sm:flex-row sm:items-end sm:justify-between">
			<div>
				<Link to="/" className="font-display text-xl font-bold text-white">PROSPER EKUBE</Link>
				<p className="mt-2 max-w-sm text-sm text-slate-500">Frontend-focused Software Engineer building thoughtful digital experiences.</p>
				<p className="mt-5 text-xs text-slate-600">© {new Date().getFullYear()} Prosper Ekube. All rights reserved.</p>
			</div>
			<div className="flex flex-wrap items-center gap-3">
				<a aria-label="X / Twitter" href={personalInfo.twitter} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:border-blue-400/40 hover:text-white"><Twitter size={17} /></a>
				<a aria-label="GitHub" href={personalInfo.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:border-blue-400/40 hover:text-white"><Github size={17} /></a>
				<a aria-label="Email" href={`mailto:${personalInfo.email}`} className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:border-blue-400/40 hover:text-white"><Mail size={17} /></a>
				<a aria-label="Phone" href={`tel:${personalInfo.phone}`} className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:border-blue-400/40 hover:text-white"><Phone size={17} /></a>
				<a aria-label="WhatsApp" href={`https://wa.me/${personalInfo.whatsapp}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:border-blue-400/40 hover:text-white"><MessageCircle size={17} /></a>
			</div>
		</div>
	</footer>
);

export default Footer;