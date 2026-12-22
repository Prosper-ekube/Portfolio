import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => (
  <div className="section-shell flex min-h-[75vh] flex-col items-start justify-center pt-24">
    <p className="eyebrow">404 / PAGE NOT FOUND</p>
    <h1 className="mt-4 font-display text-6xl font-semibold text-white">Lost in the interface.</h1>
    <p className="mt-5 text-slate-400">The page you're looking for doesn't exist or may have moved.</p>
    <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white"><ArrowLeft size={16} /> Back home</Link>
  </div>
);

export default NotFound;
