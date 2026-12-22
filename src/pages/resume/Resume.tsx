import ResumeViewer from './sections/ResumeViewer';

const Resume: React.FC = () => (
  <div className="section-shell pb-24 pt-40 sm:pb-32">
    <p className="eyebrow mb-5">CURRICULUM VITAE</p>
    <h1 className="font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl">A closer look at my experience.</h1>
    <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400">View or download my CV for an overview of my experience, projects, education and technical skills.</p>
    <ResumeViewer />
  </div>
);

export default Resume;
