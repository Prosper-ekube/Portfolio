import { Github, Mail, MessageCircle, Phone, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../../../data/PersonalInfo';

const methods = [
  { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: Mail },
  { label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}`, icon: Phone },
  { label: 'WhatsApp', value: 'Start a conversation', href: `https://wa.me/${personalInfo.whatsapp}`, icon: MessageCircle },
  { label: 'X / Twitter', value: 'Follow my updates', href: personalInfo.twitter, icon: Twitter },
  { label: 'GitHub', value: 'Explore my code', href: personalInfo.github, icon: Github },
  ...(personalInfo.linkedin ? [{ label: 'LinkedIn', value: 'Connect professionally', href: personalInfo.linkedin, icon: Linkedin }] : []),
];

const ContactMethods: React.FC = () => (
  <div className="mt-14 grid gap-3 sm:grid-cols-2">
    {methods.map((method) => {
      const Icon = method.icon;
      const external = method.href.startsWith('http');
      return <a key={method.label} href={method.href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition hover:border-blue-400/30 hover:bg-blue-500/[0.04]">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-400/[0.08] text-blue-300"><Icon size={19} /></span>
        <span className="min-w-0 flex-1"><span className="block text-xs text-slate-500">{method.label}</span><span className="mt-1 block truncate text-sm font-medium text-slate-200">{method.value}</span></span>
        <ArrowUpRight size={16} className="text-slate-600 transition group-hover:text-blue-300" />
      </a>;
    })}
  </div>
);

export default ContactMethods;
