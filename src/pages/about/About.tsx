import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Background from './sections/Background';
import { expertise } from '../../data/Skills';

const About: React.FC = () => (
  <div className="section-shell pb-24 pt-40 sm:pb-32">
    <p className="eyebrow mb-5">ABOUT ME</p>
    <h1 className="max-w-4xl font-display text-5xl font-semibold leading-tight tracking-tight text-white sm:text-7xl">The engineer behind the interfaces.</h1>
    <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">I enjoy turning ideas and requirements into digital products that are clear, useful and thoughtfully engineered.</p>
    <Background />
    <section className="mt-24">
      <p className="eyebrow mb-4">CAPABILITIES</p>
      <h2 className="font-display text-3xl font-semibold text-white">What I bring to a team.</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{expertise.map((item) => <div key={item.title} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6"><h3 className="font-display text-lg font-semibold text-white">{item.title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{item.description}</p><div className="mt-5 flex flex-wrap gap-2">{item.skills.map((skill) => <span key={skill} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-slate-400">{skill}</span>)}</div></div>)}</div>
    </section>
    <Link to="/projects" className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-blue-300">Explore my work <ArrowUpRight size={16} /></Link>
  </div>
);

export default About;
