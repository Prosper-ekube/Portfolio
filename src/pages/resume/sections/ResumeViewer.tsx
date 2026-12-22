import { Download, ExternalLink, FileText } from 'lucide-react';
import { personalInfo } from '../../../data/PersonalInfo';

const ResumeViewer: React.FC = () => (
  <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#11151D]">
    <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-blue-400/10 p-3 text-blue-300"><FileText size={20} /></span>
        <div>
          <p className="text-sm font-semibold text-white">Prosper Ekube — CV</p>
          <p className="mt-1 text-xs text-slate-500">PDF document</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <a href={personalInfo.resumePath} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/[0.05]"><ExternalLink size={14} /> Open PDF</a>
        <a href={personalInfo.resumePath} download className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500"><Download size={14} /> Download</a>
      </div>
    </div>
    <iframe
      title="Prosper Ekube CV"
      src={personalInfo.resumePath}
      className="h-[760px] w-full bg-[#0D1119]"
    />
    <p className="border-t border-white/[0.08] px-5 py-4 text-xs leading-5 text-slate-500">
      If the document does not appear, add your final PDF at <code className="text-blue-300">public/documents/prosper-ekube-cv.pdf</code>.
    </p>
  </div>
);

export default ResumeViewer;
