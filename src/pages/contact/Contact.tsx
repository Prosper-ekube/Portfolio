import ContactMethods from './sections/ContactMethods';
import { personalInfo } from '../../data/PersonalInfo';

const Contact: React.FC = () => (
  <div className="section-shell min-h-[75vh] pb-24 pt-40 sm:pb-32">
    <p className="eyebrow mb-5">GET IN TOUCH</p>
    <h1 className="max-w-4xl font-display text-5xl font-semibold leading-tight tracking-tight text-white sm:text-7xl">Let's start a conversation.</h1>
    <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">For opportunities, collaborations, project enquiries or a thoughtful conversation about software, you can reach me through any of these channels.</p>
    <ContactMethods />
    <div className="mt-10 rounded-2xl border border-blue-400/15 bg-blue-500/[0.05] p-6">
      <p className="text-sm font-semibold text-white">{personalInfo.availability}</p>
      <p className="mt-2 text-sm leading-6 text-slate-400">I'm interested in opportunities where I can contribute to building useful, well-engineered digital products.</p>
    </div>
  </div>
);

export default Contact;
