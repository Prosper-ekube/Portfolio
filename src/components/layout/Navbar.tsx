import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';
import { navigation } from '../../data/Navigation';
import { personalInfo } from '../../data/PersonalInfo';

const Navbar: React.FC = () => {
	const [open, setOpen] = useState(false);

	const linkClass = ({ isActive }: { isActive: boolean }) =>
		`text-sm transition-colors ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`;

	return (
		<header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
			<nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 shadow-2xl shadow-black/20">
				<Link to="/" onClick={() => setOpen(false)} className="font-display text-lg font-bold tracking-tight text-white">PROSPER EKUBE</Link>

				<div className="hidden items-center gap-8 md:flex">
					{navigation.map((item) => (
						<NavLink key={item.href} to={item.href} className={linkClass}>{item.label}</NavLink>
					))}
				</div>

				<div className="hidden items-center gap-3 md:flex">
					<a href={personalInfo.resumePath} download className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-blue-400/40 hover:text-white">
						<Download size={14} /> CV
					</a>
					<Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500">
						Let's talk
					</Link>
				</div>

				<button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
					onClick={() => setOpen(!open)} className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white md:hidden">
					{open ? <X size={19} /> : <Menu size={19} />}
				</button>
			</nav>

			{open && (
				<div className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-4 shadow-2xl md:hidden">
					<div className="flex flex-col gap-1">
						{navigation.map((item) => (
							<NavLink key={item.href} to={item.href} onClick={() => setOpen(false)}
								className={({ isActive }) => `rounded-xl px-4 py-3 text-sm ${isActive ? 'bg-white/[0.07] text-white' : 'text-slate-400'}`}>
								{item.label}
							</NavLink>
						))}
						<a href={personalInfo.resumePath} download className="mt-2 flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-200">
							<Download size={16} /> Download CV
						</a>
					</div>
				</div>
			)}
		</header>
	);
};

export default Navbar;